#!/usr/bin/env python3
"""Not Boring Economics v5.5 — Deterministic Pre-TTS Script Craft & Anti-Slop Auditor.

Runs BEFORE spending Gemini TTS quota (Gate S prerequisite, synced 100% with Gate S):
  1. Hook scoring via repo `.agents/skills/nbe-yt-hooks/hookscore.py` on Ch01, Short1, and Short2 (>= 65),
     plus N-1 Ch01 opener clone check and Short1/Short2 opener stem diversity.
  2. Expanded Spoken-Word + Digit Number Wall audit:
     - First 60 words <= 3 numeric concepts.
     - Per-chapter <= 14.0/300w hard ERROR (<= 12.0/300w target WARN).
     - Per-[[BEAT:...]] <= 4 hard ERROR (<= 3 target WARN).
     - 3-sentence sliding window >= 6 ERROR (Gate S Auto-Fail #3; >= 5 WARN).
  3. Direct "you" engagement (>= 5/7 chapters, 0 consecutive middle-chapter ch02-ch06 deserts) & both Shorts.
  4. Anti-Monotony & Rhythm checks: maxRunNoShort (<= 14 WARN, <= 20 ERROR), stdev(sent_words) >= 5.5,
     >= 12% punchy <= 8w hits, >= 1 causal turn per 120w, ch05 <= 250w 3D render budget.
  5. Standalone Shorts hygiene: 125-155w sweet spot (< 105 or > 165 ERROR), <= 6 numeric concepts
     (<= 5 WARN), >= 1 [[PAUSE:0.45..0.65]] mandatory twist breath, zero promo outros,
     open-bridge loop seam, and VerticalCaptionBand token <= 16 chars safety.
  6. TTS pronunciation hazard scanner (`audit_tts_hazards`): bans phonetic hack leakage (`dot-AI` / `dot A-I`)
     and flags known Puck slur/diction traps (`cautiously`, sentence-initial `Add <noun>`, `single-`, etc.).
  7. Deterministic `sources.md` numeric grounding cross-check (`ungroundedFigures[]`).

Usage:
  python3 scripts/audit_script_craft.py --episode ep26 --strict
  python3 scripts/audit_script_craft.py --episode ep25 --json
  python3 scripts/audit_script_craft.py --episode ep25 --warn-only
"""

from __future__ import annotations

import argparse
import json
import re
import statistics
import subprocess
import sys
from collections import Counter
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
HOOKSCORE_SCRIPT = ROOT_DIR / ".agents" / "skills" / "nbe-yt-hooks" / "hookscore.py"

BEAT_OR_PAUSE_RE = re.compile(r"\[\[(?:BEAT|PAUSE):[^\]]+\]\]", re.I)
BEAT_TAG_RE = re.compile(r"\[\[\s*BEAT\s*:\s*([A-Za-z0-9_-]+)\s*\]\]", re.I)
PAUSE_TAG_RE = re.compile(r"\[\[PAUSE:([0-9]+(?:\.[0-9]+)?)\]\]", re.I)

YOU_RE = re.compile(r"\b(?:you|your|you're|you'll|you've|yourself)\b", re.I)
CAUSAL_TURN_RE = re.compile(r"\b(?:but|so|yet|instead|until|however)\b", re.I)
ENCYCLOPEDIC_TRANSITION_RE = re.compile(r"\b(?:furthermore|moreover|additionally|in addition)\b", re.I)

CONTRACTED_RE = re.compile(
    r"\b(?:don't|doesn't|didn't|won't|wouldn't|can't|couldn't|isn't|aren't|wasn't|weren't|"
    r"it's|that's|here's|there's|you're|you'll|we're|they're|they'll|what's|who's|haven't|hasn't)\b",
    re.I,
)
UNCONTRACTED_RE = re.compile(
    r"\b(?:do not|does not|did not|will not|would not|cannot|could not|is not|are not|was not|were not|"
    r"it is|that is|here is|there is|you are|you will|we are|they are|they will|what is|who is|have not|has not)\b",
    re.I,
)

# Spoken-word + digit quantitative number concepts (1 compound phrase = 1 concept)
_NUM_WORD = (
    r"(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|"
    r"sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)"
)
_SCALE_UNIT = (
    r"(?:percent|billion|million|trillion|thousand|hundred|dollars?|cents?|years?|months?|weeks?|days?|hours?|minutes?|"
    r"times|fold|basis\s+points?|branches|employees|accounts|stores|banks|shares|tons?|"
    r"decades?|centur(?:y|ies)|pounds?|euros?|francs?|bucks?|grand|carloads?|sacks?|bags?|"
    r"sites?|clinics?|hospitals?|transplants?|watches?|countries|residents|people|families|deals?|contracts?)"
)
_DIGITS = r"\d+(?:,\d{3})*(?:\.\d+)?"
NUMERIC_CONCEPT_RE = re.compile(
    rf"(?:"
    rf"\${_DIGITS}(?:\s*(?:trillion|billion|million|thousand|[bmkBMK]\b))?|"
    rf"\b{_DIGITS}(?:\s*(?:%|percent\b|x\b|times\b|trillion\b|billion\b|million\b|thousand\b))?|"
    rf"\b(?:nineteen|twenty)\s+(?:hundred|oh\s+{_NUM_WORD}|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|"
    rf"seventeen|eighteen|nineteen|twenty(?:[-\s]+{_NUM_WORD})?|thirty(?:[-\s]+{_NUM_WORD})?|"
    rf"forty(?:[-\s]+{_NUM_WORD})?|fifty(?:[-\s]+{_NUM_WORD})?|sixty(?:[-\s]+{_NUM_WORD})?|"
    rf"seventy(?:[-\s]+{_NUM_WORD})?|eighty(?:[-\s]+{_NUM_WORD})?|ninety(?:[-\s]+{_NUM_WORD})?)\b|"
    rf"\bhalf\s+a\s+(?:billion|million|thousand|dollar)\b|"
    rf"\ba\s+(?:hundred|thousand|million|billion|trillion|quarter|third|fifth|tenth|dozen)\b|"
    rf"\b{_NUM_WORD}(?:[-\s]+(?:point|and|{_NUM_WORD}|hundred|thousand|million|billion|trillion))*\s+{_SCALE_UNIT}\b|"
    rf"\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)[-\s]+(?:year|month|day|way|grand|hundred)s?\b|"
    rf"\b(?!unfold|enfold|refold|blindfold|scaffold|billfold|penfold|infold|outfold|overfold)[a-z]+fold\b|"
    rf"\b(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-{_NUM_WORD}\b"
    rf")",
    re.I,
)

ING_RIDER_RE = re.compile(
    r",\s+(?:letting|locking|turning|making|forcing|creating|leaving|pushing|pulling|causing|"
    r"triggering|meaning|sending|proving|showing|explaining|giving|taking|keeping|building|"
    r"holding|eating|killing|draining|fueling|highlighting|underscoring|reflecting|"
    r"quietly\s+\w+ing)\b[^.!?]{4,95}",
    re.I,
)
STAGED_RUNUP_RE = re.compile(
    r"\b(?:here's the (?:hidden |real |systemic )?(?:catch|twist|thing|trick|kicker)|"
    r"here's why|here is the part|notice why|the scariest part\??|and that's where|"
    r"the culprit turned out|plot twist|slam open|flip inside|pause and compare|"
    r"let's dive in|let that sink in|read that again|that distinction matters|"
    r"at its core|fundamentally)\b",
    re.I,
)
AI_BUZZWORD_RE = re.compile(
    r"\b(?:pivotal|tapestry|underscore[sd]?|delve[sd]?|testament|seamlessly|intricate|"
    r"paramount|game[- ]changer|double[- ]edged|meticulously|quietly|robust)\b",
    re.I,
)
NOT_X_BUT_Y_RE = re.compile(
    r"\b(?:it's not just|this isn't just|wasn't just|doesn't just|don't just)\b[^.!?]{3,60}\b(?:it's|they're|but)\b",
    re.I,
)
SHORT_PROMO_OUTRO_RE = re.compile(
    r"\b(?:full\s+\d+-minute|on\s+not\s+boring\s+economics|watch\s+the\s+full|subscribe|"
    r"link\s+in\s+(?:the\s+)?(?:bio|description|comments)|part\s+two|launch\s+teaser)\b",
    re.I,
)
# NBE v5.6 Option 1A micro-pointer & mid-video open-loop escalations (EP36+)
RELATED_POINTER_RE = re.compile(r"\blinked\s+(?:right\s+)?below\b", re.I)
MID_ESCALATION_RE = re.compile(
    r"(?:\?|\b(?:except|until|backfires?|breaks?|collapses?|worse|trapped|hidden\s+catch|turns\s+out)\b)",
    re.I,
)
CLICHE_RE = re.compile(
    r"\b(?:every single|with zero warning|in one stroke|without lifting a finger|"
    r"vanish into thin air|slap on the wrist)\b",
    re.I,
)
# NBE v5.5 anti-template opener filler & closing cliché guards (EP35+)
CH01_FILLER_RE = re.compile(
    r"(?:^|[.!?]\s+)(wait a second|sounds (?:backward|like free money|absurd|crazy)|"
    r"look past the|think about that)\b",
    re.I,
)
CLOSER_CLICHE_RE = re.compile(
    r"\b(?:you aren't really|next time you|didn't die because[^.!?]{2,60}it died because)\b",
    re.I,
)

# TTS pronunciation hazard patterns (NBE v5.4)
PHONETIC_HACK_RE = re.compile(
    r"\bdot-(?!com\s+(?:bubble|era|boom|crash|bust|money|stocks?|mania|wave|meltdown)\b)"
    r"(?:[A-Za-z](?:-[A-Za-z])+|[A-Za-z]{2,5})\b|\bdot\s+[A-Z](?:-[A-Z])+\b"
)
CAUTIOUSLY_RE = re.compile(r"\bcautiously\b", re.I)
SENT_INIT_ADD_RE = re.compile(r"(?:^|[.!?]\s+)(Add\s+[A-Za-z][a-z]+)")
SINGLE_COMPOUND_RE = re.compile(r"\bsingle-[A-Za-z]+\b", re.I)
TRIPLE_HYPHEN_RE = re.compile(r"\b[A-Za-z]+(?:-[A-Za-z]+){2,}\b")
_NON_PROPER_LEADERS = (
    r"Because|When|While|After|Before|Once|Until|Since|Unless|Although|Though|Then|Now|Yet|Still|Even|"
    r"Inside|Across|Through|Under|Over|Every|Most|Many|Some|All|Both|That|This|These|Those|Here|There|"
    r"Where|What|Which|Who|Why|How|From|Into|With|Without|About|Against|Between|During|Behind|Beyond|"
    r"Nearly|Almost|Barely|Roughly|Only|Just|Instead|However|Meanwhile|Finally|Better|Worse|Unlike|Like|The|And|But|For|Nor"
)
MULTI_PROPER_POSS_RE = re.compile(rf"\b(?!{_NON_PROPER_LEADERS}\b)[A-Z][a-z]+\s+[A-Z][a-z]+['’]s\b")
SLASH_TOKEN_RE = re.compile(r"(?<!https:)(?<!http:)(?<!/)\b[A-Za-z0-9]+/[A-Za-z0-9]+\b(?!/)")
LATIN_ABBREV_RE = re.compile(r"\b(?:e\.g\.|i\.e\.|etc\.|vs\.)", re.I)
ROMAN_NUMERAL_RE = re.compile(
    r"\b(?:(?:Title|Category|Chapter|Part|Act|Phase|Stage|Tier|World War|Article|Section|Amendment|"
    r"King|Queen|Pope|Henry|Louis|Charles|George|Edward|Richard|Elizabeth)\s+"
    r"(?:II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)|(?:II|III|IV|VI|VII|VIII|IX|XI|XII))\b"
)
NON_BUILTIN_TLD_RE = re.compile(
    r"(?<!\w)\.(?:agent|gg|app|dev|xyz|crypto|tech|cloud|store|shop|online|site|me|uk|ca|de|fr|jp)\b",
    re.I,
)

OPEN_LOOP_TAIL_RE = re.compile(
    r"(?:\b(?:where|why|yet|so|that|though|when|which|how|because|until|while|since|if|unless|"
    r"but|and|or|before|after|without|every|into|from|for|to|of|with|than|as)|[—:,\-])$",
    re.I,
)
CLOSED_LOOP_STOP_RE = re.compile(r"[.!][\"'”’)\]]*$")
IF_WHY_OPENER_RE = re.compile(r"^if\b.*\bwhy\b.*\?$", re.I)

FILING_FORM_RE = re.compile(r"\b(?:Form\s+)?(?:10-K|10-Q|20-F|8-K|S-1)s?\b|\bQ[1-4]\b|\bFY\s*20\d{2}\b", re.I)

# Grounding extractors for sources.md cross-check
_GROUND_DOLLAR_RE = re.compile(
    r"(?:US\$|EC\$|A\$|C\$|HK\$|S\$|\$)\s*(\d[\d,]*(?:\.\d+)?)\s*"
    r"(trillion|billion|million|thousand|[TBMK](?![a-z]))?",
    re.I,
)
_GROUND_PERCENT_RE = re.compile(r"[-+]?(\d[\d,]*(?:\.\d+)?)\s*(%|percent\b)", re.I)
_GROUND_YEAR_RE = re.compile(r"\b(1[6-9]\d{2}|20\d{2})\b")
_SCALE_MULT = {
    "": 1.0,
    "k": 1e3,
    "thousand": 1e3,
    "m": 1e6,
    "million": 1e6,
    "b": 1e9,
    "billion": 1e9,
    "t": 1e12,
    "trillion": 1e12,
}


def strip_markers(text: str) -> str:
    return " ".join(BEAT_OR_PAUSE_RE.sub(" ", text or "").split()).strip()


def split_sentences(text: str) -> list[str]:
    clean = strip_markers(text)
    if not clean:
        return []
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", clean) if s.strip()]


def first_sentence(text: str) -> str:
    parts = split_sentences(text)
    return parts[0] if parts else ""


def last_sentence(text: str) -> str:
    parts = split_sentences(text)
    return parts[-1] if parts else ""


def count_numeric_concepts(text: str) -> list[str]:
    clean = FILING_FORM_RE.sub(" ", strip_markers(text))
    return [m.group(0).strip() for m in NUMERIC_CONCEPT_RE.finditer(clean)]


def split_beat_segments(raw_text: str) -> list[tuple[str, str]]:
    """Split raw script text into [(beat_name, clean_segment_text), ...] by [[BEAT:...]] tags."""
    if not raw_text:
        return []
    matches = list(BEAT_TAG_RE.finditer(raw_text))
    if not matches:
        return []
    out: list[tuple[str, str]] = []
    for idx, m in enumerate(matches):
        start = m.end()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(raw_text)
        seg = strip_markers(raw_text[start:end])
        if seg:
            out.append((m.group(1).strip(), seg))
    return out


def audit_tts_hazards(
    text: str,
    overrides: dict[str, str] | None = None,
) -> dict[str, Any]:
    """Scan display script text for phonetic-hack leakage (ERROR) and Puck slur hazards (WARN)."""
    clean = strip_markers(text)
    ov_keys = [str(k).strip().lower() for k in (overrides or {}) if str(k).strip()]

    def _overridden(phrase: str) -> bool:
        low = phrase.strip().lower()
        return any(low == k or low in k or k in low for k in ov_keys)

    err_items: list[dict[str, str]] = []
    warn_items: list[dict[str, str]] = []

    hack_matches: set[str] = set()
    for m in PHONETIC_HACK_RE.finditer(clean):
        val = m.group(0).strip()
        hack_matches.add(val.lower())
        err_items.append(
            {
                "kind": "phonetic_hack_leak",
                "match": val,
                "hint": f"Remove phonetic hack '{val}' from visible text; write clean '.tld' (tts_pronunciation.py expands automatically)",
            }
        )

    for m in CAUTIOUSLY_RE.finditer(clean):
        val = m.group(0)
        if not _overridden(val):
            warn_items.append(
                {
                    "kind": "puck_slur_cautiously",
                    "match": val,
                    "hint": "Puck slurs 'cautiously' as 'costly' — swap to 'slowly' or 'carefully'",
                }
            )

    for m in SENT_INIT_ADD_RE.finditer(clean):
        val = m.group(1)
        if not _overridden(val):
            warn_items.append(
                {
                    "kind": "puck_slur_sent_init_add",
                    "match": val,
                    "hint": f"Sentence-initial '{val}' can slur — swap to 'Plus ...'",
                }
            )

    for m in SINGLE_COMPOUND_RE.finditer(clean):
        val = m.group(0)
        if not _overridden(val):
            warn_items.append(
                {
                    "kind": "puck_slur_single_compound",
                    "match": val,
                    "hint": f"Swap '{val}' to 'individual ...' or 'one ...' for crisp Puck diction",
                }
            )

    for m in TRIPLE_HYPHEN_RE.finditer(clean):
        val = m.group(0)
        if val.lower() in hack_matches or _overridden(val):
            continue
        warn_items.append(
            {
                "kind": "triple_hyphen_chain",
                "match": val,
                "hint": f"Break up 3+-part hyphen compound '{val}' for crisp Puck diction",
            }
        )

    for m in MULTI_PROPER_POSS_RE.finditer(clean):
        val = m.group(0)
        if not _overridden(val):
            warn_items.append(
                {
                    "kind": "multi_proper_possessive",
                    "match": val,
                    "hint": f"Multi-word proper-noun possessive '{val}' can clip in Puck — rephrase or add pronunciationOverrides",
                }
            )

    for m in SLASH_TOKEN_RE.finditer(clean):
        val = m.group(0)
        if not _overridden(val):
            warn_items.append(
                {
                    "kind": "slash_token",
                    "match": val,
                    "hint": f"Spell out slash phrase '{val}' ('per'/'or') or add pronunciationOverrides",
                }
            )

    for m in LATIN_ABBREV_RE.finditer(clean):
        val = m.group(0)
        if not _overridden(val):
            warn_items.append(
                {
                    "kind": "latin_abbrev",
                    "match": val,
                    "hint": f"Spell out Latin abbreviation '{val}' ('for example', 'that is', 'versus') for Puck",
                }
            )

    for m in ROMAN_NUMERAL_RE.finditer(clean):
        val = m.group(0)
        if not _overridden(val):
            warn_items.append(
                {
                    "kind": "roman_numeral",
                    "match": val,
                    "hint": f"Spell out Roman numeral '{val}' or add pronunciationOverrides",
                }
            )

    for m in NON_BUILTIN_TLD_RE.finditer(clean):
        val = m.group(0)
        if not _overridden(val):
            warn_items.append(
                {
                    "kind": "non_builtin_tld",
                    "match": val,
                    "hint": f"Add pronunciationOverrides entry for '{val}' (e.g. 'dot {val[1:]}') so Puck never says 'point {val[1:]}'",
                }
            )

    return {
        "errors": err_items,
        "warnings": warn_items,
        "errorCount": len(err_items),
        "warningCount": len(warn_items),
    }


def _parse_dollar_matches(text: str) -> list[tuple[str, float, float]]:
    """Return list of (raw, usd_value, unit_step) for currency mentions."""
    out: list[tuple[str, float, float]] = []
    for m in _GROUND_DOLLAR_RE.finditer(text):
        num_str = m.group(1).replace(",", "")
        unit = (m.group(2) or "").strip().lower()
        try:
            base = float(num_str)
        except ValueError:
            continue
        mult = _SCALE_MULT.get(unit, 1.0)
        dec_places = len(num_str.split(".")[1]) if "." in num_str else 0
        unit_step = mult * (10.0 ** (-dec_places))
        out.append((m.group(0).strip(), base * mult, unit_step))
    return out


def audit_sources_grounding(
    units: dict[str, str],
    sources_text: str,
) -> list[dict[str, Any]]:
    """Cross-check $, %, and 4-digit years in script units against data/<ep>_sources.md."""
    if not sources_text.strip():
        return []

    src_dollars = _parse_dollar_matches(sources_text)
    src_percents = []
    for m in _GROUND_PERCENT_RE.finditer(sources_text):
        try:
            src_percents.append(abs(float(m.group(1).replace(",", ""))))
        except ValueError:
            pass
    src_years = {m.group(1) for m in _GROUND_YEAR_RE.finditer(sources_text)}

    ungrounded: list[dict[str, Any]] = []
    seen: set[tuple[str, str]] = set()

    for loc, txt in units.items():
        clean = FILING_FORM_RE.sub(" ", strip_markers(txt))

        # Dollar figures
        for raw, val, step in _parse_dollar_matches(clean):
            key = (loc, raw.lower())
            if key in seen:
                continue
            matched = raw.lower() in sources_text.lower()
            if not matched:
                tol = max(0.015 * abs(val), 0.55 * step)
                for _, sval, _ in src_dollars:
                    if abs(val - sval) <= max(tol, 0.015 * abs(sval)):
                        matched = True
                        break
            if not matched:
                seen.add(key)
                ungrounded.append({"location": loc, "kind": "dollar", "raw": raw})

        # Percentages
        for m in _GROUND_PERCENT_RE.finditer(clean):
            raw = m.group(0).strip()
            key = (loc, raw.lower())
            if key in seen:
                continue
            try:
                val = abs(float(m.group(1).replace(",", "")))
            except ValueError:
                continue
            matched = any(abs(val - sv) <= max(0.6, 0.015 * max(val, sv)) for sv in src_percents)
            if not matched:
                seen.add(key)
                ungrounded.append({"location": loc, "kind": "percent", "raw": raw})

        # 4-digit years
        for m in _GROUND_YEAR_RE.finditer(clean):
            yr = m.group(1)
            key = (loc, yr)
            if key in seen:
                continue
            if yr not in src_years:
                seen.add(key)
                ungrounded.append({"location": loc, "kind": "year", "raw": yr})

    return ungrounded


def score_hook(line: str, hookscore_path: Path | None = None) -> dict[str, Any] | None:
    hs = hookscore_path or HOOKSCORE_SCRIPT
    if not line or not hs.exists():
        return None
    proc = subprocess.run(
        [sys.executable, str(hs), "--hook", line],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        return None
    out = proc.stdout or ""
    m_ver = re.search(r"VERDICT\s+(\d+)\s+(\w+)", out)
    m_form = re.search(r"formula\s+(.+)", out)
    m_weak = re.search(r"weakest\s+(.+)", out)
    if not m_ver:
        return None
    return {
        "score": int(m_ver.group(1)),
        "verdict": m_ver.group(2).strip(),
        "formula": m_form.group(1).strip() if m_form else "",
        "weakest": m_weak.group(1).strip() if m_weak else "",
        "line": line,
    }


def load_episode_scripts(ep: str, root_dir: Path = ROOT_DIR) -> tuple[dict[str, str], dict[str, str], dict[str, str]]:
    """Return (chapters_raw, verticals_raw, vertical_titles) from data/ JSONs (fallback: src/data/ timelines)."""
    ch_raw: dict[str, str] = {}
    vt_raw: dict[str, str] = {}
    vt_titles: dict[str, str] = {}

    ch_json = root_dir / "data" / f"{ep}_chapters.json"
    vt_json = root_dir / "data" / f"{ep}_verticals.json"

    if ch_json.exists():
        doc = json.loads(ch_json.read_text(encoding="utf-8"))
        for ch in doc.get("chapters") or []:
            cid = str(ch.get("id") or "?")
            parts = ch.get("parts") or []
            body = " ".join(str(p) for p in parts if p) if parts else str(ch.get("narration") or ch.get("script") or "")
            ch_raw[cid] = body
    else:
        tl_json = root_dir / "src" / "data" / f"{ep}_timeline.json"
        if tl_json.exists():
            doc = json.loads(tl_json.read_text(encoding="utf-8"))
            for ch in doc.get("chapters") or []:
                cid = str(ch.get("id") or "?")
                ws = ch.get("words") or []
                ch_raw[cid] = str(ch.get("text") or " ".join(str(w.get("word", "")) for w in ws))

    if vt_json.exists():
        vdoc = json.loads(vt_json.read_text(encoding="utf-8"))
        for item in vdoc.get("verticals") or vdoc.get("clips") or []:
            vid = str(item.get("id") or "?")
            vparts = item.get("parts") or []
            body = " ".join(str(p) for p in vparts if p) if vparts else str(item.get("text") or item.get("narration") or "")
            vt_raw[vid] = body
            vt_titles[vid] = str(item.get("title") or "")
    else:
        vtl_json = root_dir / "src" / "data" / f"{ep}_verticals_timeline.json"
        if vtl_json.exists():
            vdoc = json.loads(vtl_json.read_text(encoding="utf-8"))
            for item in vdoc.get("verticals") or []:
                vid = str(item.get("id") or "?")
                ws = item.get("words") or []
                vt_raw[vid] = str(item.get("text") or " ".join(str(w.get("word", "")) for w in ws))
                vt_titles[vid] = str(item.get("title") or "")

    return ch_raw, vt_raw, vt_titles


def load_episode_overrides(ep: str, root_dir: Path = ROOT_DIR) -> dict[str, dict[str, str]]:
    """Load merged pronunciationOverrides keyed by unit id (`ch01`, `short1`, etc.)."""
    out: dict[str, dict[str, str]] = {}
    for fname, list_keys in (
        (f"{ep}_chapters.json", ("chapters",)),
        (f"{ep}_verticals.json", ("verticals", "clips")),
    ):
        fpath = root_dir / "data" / fname
        if not fpath.exists():
            continue
        try:
            doc = json.loads(fpath.read_text(encoding="utf-8"))
        except Exception:
            continue
        top_ov = doc.get("pronunciationOverrides") if isinstance(doc.get("pronunciationOverrides"), dict) else {}
        items = []
        for lk in list_keys:
            if isinstance(doc.get(lk), list):
                items = doc[lk]
                break
        for item in items:
            uid = str(item.get("id") or "?")
            merged = dict(top_ov)
            if isinstance(item.get("pronunciationOverrides"), dict):
                merged.update(item["pronunciationOverrides"])
            if merged:
                out[uid] = {str(k): str(v) for k, v in merged.items()}
    return out


def _two_word_stem(sentence: str) -> str:
    toks = re.findall(r"[a-zA-Z']+", (sentence or "").lower())
    return f"{toks[0]} {toks[1]}" if len(toks) >= 2 else ""


def audit_script_spec(
    chapters_raw: dict[str, str],
    verticals_raw: dict[str, str],
    vertical_titles: dict[str, str] | None = None,
    *,
    strict: bool = False,
    v54_strict: bool = False,
    v55_strict: bool = False,
    v56_strict: bool = False,
    min_hook_score: int = 65,
    hookscore_path: Path | None = None,
    episode_title: str = "",
    enforce_unique_short_stems: bool = False,
    prev_ch01_opener: str = "",
    sources_text: str = "",
    overrides_by_unit: dict[str, dict[str, str]] | None = None,
) -> tuple[list[str], list[str], dict[str, Any]]:
    """Run all NBE v5.5 deterministic script craft checks. Returns (errors, warnings, report)."""
    errors: list[str] = []
    warnings: list[str] = []
    bucket = errors if strict else warnings
    v54_bucket = errors if (strict and v54_strict) else warnings
    v55_bucket = errors if (strict and v55_strict) else warnings
    v56_bucket = errors if (strict and v56_strict) else warnings
    titles = vertical_titles or {}
    ov_map = overrides_by_unit or {}

    chapters_clean = {cid: strip_markers(txt) for cid, txt in chapters_raw.items()}
    verticals_clean = {vid: strip_markers(txt) for vid, txt in verticals_raw.items()}
    full_long = "\n".join(chapters_clean.values()).strip()

    # 1. Hookscore on Ch01 + Short1 + Short2 + N-1 opener clone check
    hooks_report: dict[str, Any] = {}
    ch01_id = "ch01" if "ch01" in chapters_clean else (next(iter(chapters_clean), "") if chapters_clean else "")
    ch01_opener = first_sentence(chapters_clean[ch01_id]) if ch01_id else ""
    hook_targets: list[tuple[str, str]] = []
    if ch01_id:
        hook_targets.append((ch01_id, ch01_opener))
    for vid, vtxt in verticals_raw.items():
        hook_targets.append((vid, first_sentence(vtxt)))

    for label, line in hook_targets:
        res = score_hook(line, hookscore_path=hookscore_path)
        if res:
            hooks_report[label] = res
            if res["score"] < min_hook_score:
                bucket.append(f"ScriptCraft: {label} hookscore {res['score']} < {min_hook_score} ({res['weakest']})")

    prev_opener_report: dict[str, Any] = {}
    if ch01_opener and prev_ch01_opener:
        cur_stem = _two_word_stem(ch01_opener)
        prev_stem = _two_word_stem(prev_ch01_opener)
        cur_if_why = bool(IF_WHY_OPENER_RE.match(ch01_opener.strip()))
        prev_if_why = bool(IF_WHY_OPENER_RE.match(prev_ch01_opener.strip()))
        prev_opener_report = {
            "currentStem": cur_stem,
            "prevStem": prev_stem,
            "stemMatch": bool(cur_stem and cur_stem == prev_stem),
            "consecutiveIfWhy": bool(cur_if_why and prev_if_why),
        }
        if prev_opener_report["stemMatch"]:
            v54_bucket.append(
                f"ScriptCraft: Ch01 repeats N-1 2-word opener stem '{cur_stem}' — vary cold-open syntax"
            )
        if prev_opener_report["consecutiveIfWhy"]:
            v54_bucket.append(
                "ScriptCraft: Ch01 repeats N-1 'If ..., why ...?' opener formula back-to-back"
            )

    # 2. Spoken + Digit Number Wall audit (opening 60w, per-chapter, per-beat, 3-sentence sliding window)
    first60 = " ".join(full_long.split()[:60])
    opening_nums = count_numeric_concepts(first60)
    if len(opening_nums) > 3:
        bucket.append(
            f"ScriptCraft: {len(opening_nums)} numeric concepts in first 60 words > 3 cap "
            f"(hook before number wall: {opening_nums[:5]})"
        )

    nums_by_chapter: dict[str, dict[str, Any]] = {}
    beat_numbers: dict[str, list[dict[str, Any]]] = {}
    three_sent_windows: dict[str, dict[str, Any]] = {}

    for cid, raw_txt in chapters_raw.items():
        txt = chapters_clean[cid]
        wc = len(txt.split())
        found = count_numeric_concepts(txt)
        per_300 = round(len(found) * 300.0 / max(1, wc), 1)
        nums_by_chapter[cid] = {"words": wc, "count": len(found), "per300Words": per_300}
        if wc >= 150 and per_300 > 18.0:
            bucket.append(
                f"ScriptCraft: {cid} Bloomberg number wall ({len(found)} numeric concepts in {wc}w = "
                f"{per_300}/300w > 18.0 cap — offload secondary figures to charts/receipts)"
            )
        elif wc >= 120 and per_300 > 14.0:
            v54_bucket.append(
                f"ScriptCraft: {cid} number density ({len(found)} in {wc}w = {per_300}/300w > 14.0/300w Gate S hard cap; target <= 12/300w)"
            )
        elif wc >= 120 and per_300 > 12.0:
            warnings.append(
                f"ScriptCraft: {cid} dense numbers ({len(found)} in {wc}w = {per_300}/300w; target <= 12/300w)"
            )

        # Per-[[BEAT:...]] numeric cap
        segs = split_beat_segments(raw_txt)
        if segs:
            b_rows: list[dict[str, Any]] = []
            for bname, btxt in segs:
                bnums = count_numeric_concepts(btxt)
                b_rows.append({"beat": bname, "count": len(bnums), "numbers": bnums})
                if len(bnums) > 4:
                    v54_bucket.append(
                        f"ScriptCraft: {cid}:[[BEAT:{bname}]] packs {len(bnums)} numeric concepts > 4 hard cap (target <= 3: {bnums[:6]})"
                    )
                elif len(bnums) > 3:
                    warnings.append(
                        f"ScriptCraft: {cid}:[[BEAT:{bname}]] has {len(bnums)} numeric concepts (target <= 3 per beat: {bnums[:5]})"
                    )
            beat_numbers[cid] = b_rows

        # 3-sentence sliding window (Gate S Auto-Fail #3)
        ch_sents = split_sentences(txt)
        max_w_cnt = 0
        max_w_nums: list[str] = []
        if ch_sents:
            span_n = min(3, len(ch_sents))
            for idx in range(0, max(1, len(ch_sents) - span_n + 1)):
                wnums = count_numeric_concepts(" ".join(ch_sents[idx : idx + span_n]))
                if len(wnums) > max_w_cnt:
                    max_w_cnt = len(wnums)
                    max_w_nums = wnums
        three_sent_windows[cid] = {"maxIn3Sentences": max_w_cnt, "sample": max_w_nums[:8]}
        if max_w_cnt >= 6:
            v54_bucket.append(
                f"ScriptCraft: {cid} stacks {max_w_cnt} numeric concepts in 3 consecutive sentences >= 6 "
                f"(Gate S Auto-Fail #3: {max_w_nums[:6]})"
            )
        elif max_w_cnt >= 5:
            warnings.append(
                f"ScriptCraft: {cid} stacks {max_w_cnt} numeric concepts in 3 consecutive sentences (warn >= 5: {max_w_nums[:5]})"
            )

    # 3. Direct "you" engagement across chapters + consecutive middle-chapter desert check
    you_by_ch = {cid: len(YOU_RE.findall(txt)) for cid, txt in chapters_clean.items()}
    if len(chapters_clean) >= 5:
        missing_you = [cid for cid, cnt in you_by_ch.items() if cnt == 0]
        min_you_chs = max(5, len(chapters_clean) - 2)
        present_chs = len(chapters_clean) - len(missing_you)
        if present_chs < min_you_chs:
            bucket.append(
                f"ScriptCraft: direct 'you' engagement missing in {missing_you} "
                f"({present_chs}/{len(chapters_clean)} chapters < {min_you_chs} target)"
            )

    mid_ids = [cid for cid in ("ch02", "ch03", "ch04", "ch05", "ch06") if cid in chapters_clean]
    consec_you_deserts: list[list[str]] = []
    run_desert: list[str] = []
    for cid in mid_ids:
        if you_by_ch.get(cid, 0) == 0:
            run_desert.append(cid)
        else:
            if len(run_desert) >= 2:
                consec_you_deserts.append(list(run_desert))
            run_desert = []
    if len(run_desert) >= 2:
        consec_you_deserts.append(list(run_desert))
    if consec_you_deserts:
        v54_bucket.append(
            f"ScriptCraft: consecutive middle chapters with 0 'you' address: {consec_you_deserts} "
            f"(pull the viewer back onto the desk)"
        )

    # 4. AI-tell, Anti-Monotony & Rhythm checks across Long-Form
    sents = split_sentences(full_long)
    wc_list = [len(s.split()) for s in sents]
    avg_w = round(sum(wc_list) / max(1, len(wc_list)), 1)
    pct_gt25 = round(100.0 * sum(1 for w in wc_list if w > 25) / max(1, len(wc_list)), 1)
    pct_punchy = round(100.0 * sum(1 for w in wc_list if w <= 8) / max(1, len(wc_list)), 1)
    sent_stdev = round(statistics.stdev(wc_list), 2) if len(wc_list) >= 2 else 0.0
    max_run_no_short = 0
    cur_run = 0
    for w in wc_list:
        cur_run = cur_run + 1 if w > 9 else 0
        if cur_run > max_run_no_short:
            max_run_no_short = cur_run

    em_dashes = full_long.count("\u2014") + full_long.count(" -- ")
    contr = len(CONTRACTED_RE.findall(full_long))
    uncontr = len(UNCONTRACTED_RE.findall(full_long))
    contr_rate = round(100.0 * contr / max(1, contr + uncontr), 1)

    ing_hits = [m.group(0).strip() for m in ING_RIDER_RE.finditer(full_long)]
    staged_hits = [m.group(0).strip() for m in STAGED_RUNUP_RE.finditer(full_long)]
    buzz_counts = dict(Counter(m.group(0).lower() for m in AI_BUZZWORD_RE.finditer(full_long)))
    not_xy_hits = [m.group(0).strip() for m in NOT_X_BUT_Y_RE.finditer(full_long)]
    cliche_counts = dict(Counter(m.group(0).lower() for m in CLICHE_RE.finditer(full_long)))
    encyc_hits = [m.group(0).lower() for m in ENCYCLOPEDIC_TRANSITION_RE.finditer(full_long)]

    if avg_w > 20.5:
        bucket.append(f"ScriptCraft: avg sentence length {avg_w}w > 20.5w max (target 12-18w)")
    if pct_gt25 > 22.0:
        warnings.append(f"ScriptCraft: {pct_gt25}% of sentences > 25w (target <= 20%)")
    if max_run_no_short > 20:
        v54_bucket.append(
            f"ScriptCraft: monotone run of {max_run_no_short} consecutive sentences > 9w (> 20 hard cap; inject punchy <= 8w hits)"
        )
    elif max_run_no_short > 14:
        warnings.append(
            f"ScriptCraft: {max_run_no_short} consecutive sentences > 9w (> 14 target; vary rhythm with <= 8w punchlines)"
        )
    if len(wc_list) >= 10 and sent_stdev < 5.5:
        warnings.append(
            f"ScriptCraft: flat sentence length stdev {sent_stdev} < 5.5 target (mix crisp <= 8w punches with medium setups)"
        )
    if len(wc_list) >= 10 and pct_punchy < 12.0:
        warnings.append(
            f"ScriptCraft: only {pct_punchy}% punchy sentences (<= 8w) < 12% target"
        )
    if em_dashes > 6:
        bucket.append(f"ScriptCraft: {em_dashes} em-dashes > 6 cap")
    if (contr + uncontr) >= 6 and contr_rate < 60.0:
        bucket.append(f"ScriptCraft: contraction rate {contr_rate}% ({contr}/{contr + uncontr}) < 60% target for Puck")
    if len(ing_hits) > 4:
        bucket.append(f"ScriptCraft: §15 participle-rider monotony ({len(ing_hits)} > 4 cap)")
    if len(staged_hits) > 2:
        bucket.append(f"ScriptCraft: §4 staged run-ups ({len(staged_hits)} > 2 cap: {staged_hits[:4]})")
    if buzz_counts:
        bucket.append(f"ScriptCraft: §12 stock AI buzzwords banned ({buzz_counts})")
    if len(not_xy_hits) > 2:
        warnings.append(f"ScriptCraft: §1 'not just X, but Y' pattern repeated {len(not_xy_hits)}x")
    if sum(cliche_counts.values()) > 3:
        bucket.append(f"ScriptCraft: too many stock clichés ({cliche_counts})")
    if encyc_hits:
        warnings.append(f"ScriptCraft: encyclopedic transitions detected ({dict(Counter(encyc_hits))}) — prefer 'but/so/yet/instead'")

    causal_by_ch: dict[str, dict[str, Any]] = {}
    for cid, txt in chapters_clean.items():
        wc = len(txt.split())
        turns = len(CAUSAL_TURN_RE.findall(txt))
        per_120 = round(turns * 120.0 / max(1, wc), 2)
        causal_by_ch[cid] = {"turns": turns, "per120Words": per_120}
        if wc >= 100 and per_120 < 1.0:
            warnings.append(
                f"ScriptCraft: {cid} low causal-turn density ({turns} in {wc}w = {per_120}/120w < 1.0 target; link beats with 'but/so/yet/instead')"
            )

    if "ch05" in chapters_clean:
        ch05_wc = len(chapters_clean["ch05"].split())
        if ch05_wc > 250:
            warnings.append(
                f"ScriptCraft: ch05 has {ch05_wc}w > 250w target (~78s @ 192 WPM) — keep 3D diorama chapter tight for fast cloud render"
            )

    # 4b. NBE v5.5 mid-roll word floor (>= 1,550w @ 192 WPM -> >= 8m30s) & anti-template opener/closer guards
    total_master_words = sum(len(t.split()) for t in chapters_clean.values())
    if len(chapters_clean) >= 5:
        if total_master_words < 1550:
            v55_bucket.append(
                f"ScriptCraft: total 16:9 spoken words {total_master_words} < 1550 mid-roll floor "
                f"(NBE v5.5 requires >= 1550w @ 192 WPM to stay >= 8m30s; target 1600-1800w)"
            )
        elif total_master_words < 1600:
            warnings.append(
                f"ScriptCraft: total 16:9 spoken words {total_master_words} < 1600 sweet spot (target 1600-1800w)"
            )
        elif total_master_words > 2100:
            warnings.append(
                f"ScriptCraft: total 16:9 spoken words {total_master_words} > 2100 target (tighten toward 1600-1800w)"
            )

    ch01_filler_hits: list[str] = []
    if ch01_id and chapters_clean.get(ch01_id):
        ch01_head40 = " ".join(chapters_clean[ch01_id].split()[:40])
        ch01_filler_hits = [m.group(1).strip() for m in CH01_FILLER_RE.finditer(ch01_head40)]
        if ch01_filler_hits:
            v55_bucket.append(
                f"ScriptCraft: {ch01_id} opening 40w contains banned AI reaction filler(s) {ch01_filler_hits} "
                f"(cut 'Wait a second.' / 'Sounds...' fillers — let the paradox speak directly)"
            )

    closer_cliche_hits: list[str] = []
    if chapters_clean:
        last_ch_id = "ch07" if "ch07" in chapters_clean else list(chapters_clean.keys())[-1]
        closer_tail55 = " ".join(chapters_clean[last_ch_id].split()[-55:])
        closer_cliche_hits = [m.group(0).strip() for m in CLOSER_CLICHE_RE.finditer(closer_tail55)]
        if closer_cliche_hits:
            v55_bucket.append(
                f"ScriptCraft: {last_ch_id} closing 55w contains banned essay wrap cliché(s) {closer_cliche_hits} "
                f"(replace with a 10-15s forward curiosity bridge to the End Screen)"
            )

    # 5. Standalone Shorts breathability, number cap, pause tag, promo ban, loop seam & caption safety
    shorts_report: dict[str, Any] = {}
    for vid, raw_txt in verticals_raw.items():
        clean_v = verticals_clean[vid]
        vwords = len(clean_v.split())
        vnums = count_numeric_concepts(clean_v)
        vpauses = [float(m.group(1)) for m in PAUSE_TAG_RE.finditer(raw_txt)]
        valid_pauses = [p for p in vpauses if 0.45 <= p <= 0.65]
        vyou = len(YOU_RE.findall(clean_v))
        promo_hits = [m.group(0) for m in SHORT_PROMO_OUTRO_RE.finditer(clean_v + " " + titles.get(vid, ""))]
        tail_trimmed = clean_v.rstrip()
        has_related_pointer = bool(RELATED_POINTER_RE.search(last_sentence(clean_v)))
        closed_stop = bool(CLOSED_LOOP_STOP_RE.search(tail_trimmed))
        open_bridge = (not closed_stop) and bool(OPEN_LOOP_TAIL_RE.search(tail_trimmed))
        long_tokens = [
            tok.strip(".,!?;:\"'“”‘’()[]—–")
            for tok in clean_v.split()
            if len(tok.strip(".,!?;:\"'“”‘’()[]—–")) > 16
        ]

        # Short 3-sentence window check
        vsents = split_sentences(clean_v)
        vmax_3s = 0
        vmax_3s_nums: list[str] = []
        if vsents:
            span_n = min(3, len(vsents))
            for idx in range(0, max(1, len(vsents) - span_n + 1)):
                wnums = count_numeric_concepts(" ".join(vsents[idx : idx + span_n]))
                if len(wnums) > vmax_3s:
                    vmax_3s = len(wnums)
                    vmax_3s_nums = wnums
        three_sent_windows[vid] = {"maxIn3Sentences": vmax_3s, "sample": vmax_3s_nums[:6]}
        if vmax_3s >= 6:
            v54_bucket.append(
                f"ScriptCraft: {vid} stacks {vmax_3s} numeric concepts in 3 consecutive sentences >= 6 (Gate S Auto-Fail #3)"
            )

        # Short per-beat check
        vsegs = split_beat_segments(raw_txt)
        if vsegs:
            vb_rows: list[dict[str, Any]] = []
            for bname, btxt in vsegs:
                bnums = count_numeric_concepts(btxt)
                vb_rows.append({"beat": bname, "count": len(bnums), "numbers": bnums})
                if len(bnums) > 4:
                    v54_bucket.append(
                        f"ScriptCraft: {vid}:[[BEAT:{bname}]] packs {len(bnums)} numeric concepts > 4 hard cap"
                    )
                elif len(bnums) > 3:
                    warnings.append(
                        f"ScriptCraft: {vid}:[[BEAT:{bname}]] has {len(bnums)} numeric concepts (target <= 3 per beat)"
                    )
            beat_numbers[vid] = vb_rows

        seam = f"{last_sentence(clean_v)[-80:]}  -->  {first_sentence(clean_v)[:80]}"
        shorts_report[vid] = {
            "words": vwords,
            "numberCount": len(vnums),
            "numbers": vnums,
            "pauseTags": vpauses,
            "validPauseCount": len(valid_pauses),
            "youCount": vyou,
            "promoHits": promo_hits,
            "hasRelatedPointer": has_related_pointer,
            "openLoopBridge": open_bridge,
            "closedLoopStop": closed_stop,
            "longTokensGt16": long_tokens,
            "loopSeam": seam,
        }
        if v56_strict:
            if vwords > 125:
                v56_bucket.append(f"ScriptCraft: {vid} has {vwords} spoken words > 125 v5.6 30-38s Short cap (target 90-115w)")
            elif vwords < 75:
                v56_bucket.append(f"ScriptCraft: {vid} has only {vwords} spoken words < 75 v5.6 floor (target 90-115w)")
            elif vwords < 90 or vwords > 115:
                warnings.append(f"ScriptCraft: {vid} has {vwords} spoken words outside ideal 90-115w v5.6 Short sweet spot")
            s_open = first_sentence(clean_v)
            s_open_wc = len(s_open.split())
            s_open_nums = count_numeric_concepts(s_open)
            if s_open_wc > 14:
                v56_bucket.append(f"ScriptCraft: {vid} Short opener has {s_open_wc}w > 14w v5.6 0-2s anti-swipe cap (target <= 11w)")
            elif s_open_wc > 11:
                warnings.append(f"ScriptCraft: {vid} Short opener has {s_open_wc}w > 11w target (tighten for 0-2s scroll stop)")
            if len(s_open_nums) >= 2:
                warnings.append(f"ScriptCraft: {vid} Short opener packs {len(s_open_nums)} numeric concepts (keep <= 1 for 0-2s punch)")
        elif vwords > 165:
            bucket.append(f"ScriptCraft: {vid} has {vwords} spoken words > 165 crisp Short cap (target 125-155w)")
        elif vwords < 105:
            v54_bucket.append(f"ScriptCraft: {vid} has only {vwords} spoken words < 105 floor (target 125-155w)")
        elif vwords < 125 or vwords > 155:
            warnings.append(f"ScriptCraft: {vid} has {vwords} spoken words outside 125-155w sweet spot")

        if len(vnums) > 8:
            bucket.append(f"ScriptCraft: {vid} packs {len(vnums)} numeric concepts > 8 cap ({vnums[:8]})")
        elif len(vnums) > 6:
            v54_bucket.append(f"ScriptCraft: {vid} packs {len(vnums)} numeric concepts > 6 Gate S hard cap ({vnums[:7]})")
        elif len(vnums) > 5:
            warnings.append(f"ScriptCraft: {vid} has {len(vnums)} numeric concepts (target <= 5 for breathability)")

        if promo_hits:
            bucket.append(f"ScriptCraft: {vid} contains banned promo outro phrase(s): {promo_hits}")
        if vyou == 0:
            bucket.append(f"ScriptCraft: {vid} has 0 direct 'you' address (Shorts need personal stakes)")
        if not valid_pauses:
            if not vpauses:
                v54_bucket.append(f"ScriptCraft: {vid} has 0 [[PAUSE:0.45..0.65]] twist breath markers (mandatory 1-2)")
            else:
                v54_bucket.append(
                    f"ScriptCraft: {vid} pause markers {vpauses} outside required 0.45..0.65s window"
                )
        if not (v56_strict and has_related_pointer):
            if closed_stop:
                v54_bucket.append(
                    f"ScriptCraft: {vid} final sentence ends with closed '.'/'!' instead of an open grammatical loop connector"
                )
            elif not open_bridge:
                warnings.append(
                    f"ScriptCraft: {vid} loop tail '{tail_trimmed[-36:]}' lacks an explicit open grammatical connector"
                )
        if long_tokens:
            too_huge = [t for t in long_tokens if len(t) > 20]
            if too_huge:
                v54_bucket.append(
                    f"ScriptCraft: {vid} contains >20-char caption token(s) {too_huge} (VerticalCaptionBand overflow risk)"
                )
            else:
                warnings.append(
                    f"ScriptCraft: {vid} contains >16-char display token(s) {long_tokens} (VerticalCaptionBand safety)"
                )

    # 5b. NBE v5.2+ YouTube Packaging & Shorts Opener Variety
    if episode_title and len(episode_title.strip()) > 44:
        warnings.append(
            f"ScriptCraft: episode title is {len(episode_title.strip())} chars (> 44c target; verify core twist survives 40-char mobile feed cut)"
        )
    short_stems: dict[str, str] = {}
    for vid, raw_txt in verticals_raw.items():
        st = _two_word_stem(first_sentence(raw_txt))
        if st:
            short_stems[vid] = st
    stem_vals = list(short_stems.values())
    if len(stem_vals) >= 2 and len(set(stem_vals)) < len(stem_vals):
        dup_msg = f"ScriptCraft: Shorts share identical 2-word opener stem ({short_stems}) — vary hook structures"
        (errors if (strict and enforce_unique_short_stems) else warnings).append(dup_msg)

    # 6. TTS Pronunciation Hazards (Chapters + Shorts)
    tts_hazards_report: dict[str, Any] = {}
    all_units_raw = {**chapters_raw, **verticals_raw}
    for uid, raw_txt in all_units_raw.items():
        hz = audit_tts_hazards(raw_txt, overrides=ov_map.get(uid))
        if hz["errorCount"] or hz["warningCount"]:
            tts_hazards_report[uid] = hz
        for item in hz["errors"]:
            v54_bucket.append(f"TTSHazard[{uid}]: {item['hint']}")
        for item in hz["warnings"]:
            warnings.append(f"TTSHazard[{uid}]: {item['hint']}")

    # 7. Deterministic sources.md numeric grounding cross-check
    all_units_clean = {**chapters_clean, **verticals_clean}
    ungrounded = audit_sources_grounding(all_units_clean, sources_text)
    if ungrounded:
        sample = [f"{u['location']}:{u['raw']}" for u in ungrounded[:8]]
        warnings.append(
            f"ScriptCraft: {len(ungrounded)} figure(s) not directly matched in sources.md (verify in Gate S): {sample}"
        )

    # 7b. NBE v5.6 Mid-video open-loop escalation check (ch02-ch04 anti-slide)
    mid_chs = [chapters_clean[k] for k in ("ch02", "ch03", "ch04") if k in chapters_clean]
    mid_escalation_hits = sum(len(MID_ESCALATION_RE.findall(t)) for t in mid_chs)
    if mid_chs and mid_escalation_hits == 0:
        warnings.append(
            "ScriptCraft: v5.6 mid-video slide risk — 0 open-loop escalation pivots across ch02-ch04 "
            "(plant at least 2 nested mysteries/reversals to hold 0:30 -> 4:30 retention)"
        )

    report: dict[str, Any] = {
        "strict": strict,
        "v54Strict": v54_strict,
        "v55Strict": v55_strict,
        "v56Strict": v56_strict,
        "midEscalationHits": mid_escalation_hits,
        "totalMasterWords": total_master_words,
        "ch01FillerHits": ch01_filler_hits,
        "closerClicheHits": closer_cliche_hits,
        "hooks": hooks_report,
        "prevOpenerCheck": prev_opener_report,
        "openingNumbers": opening_nums,
        "numbersByChapter": nums_by_chapter,
        "beatNumbers": beat_numbers,
        "threeSentenceWindows": three_sent_windows,
        "youByChapter": you_by_ch,
        "consecutiveMiddleYouDeserts": consec_you_deserts,
        "causalTurnsByChapter": causal_by_ch,
        "cadence": {
            "sentences": len(sents),
            "avgWords": avg_w,
            "sentWordStdev": sent_stdev,
            "pctPunchyLe8w": pct_punchy,
            "maxRunNoShort": max_run_no_short,
            "pctGt25Words": pct_gt25,
            "contractionRatePct": contr_rate,
            "emDashes": em_dashes,
        },
        "slop": {
            "ingRiders": len(ing_hits),
            "ingSamples": ing_hits[:4],
            "stagedRunups": len(staged_hits),
            "stagedSamples": staged_hits[:4],
            "aiBuzzwords": buzz_counts,
            "notXButY": len(not_xy_hits),
            "cliches": cliche_counts,
        },
        "shorts": shorts_report,
        "ttsHazards": tts_hazards_report,
        "ungroundedFigures": ungrounded,
    }
    return errors, warnings, report


def _load_prev_ch01_opener(ep_num: int, root_dir: Path) -> str:
    if ep_num <= 1:
        return ""
    prev_ep = f"ep{ep_num - 1:02d}"
    prev_ch, _, _ = load_episode_scripts(prev_ep, root_dir=root_dir)
    if not prev_ch:
        return ""
    cid = "ch01" if "ch01" in prev_ch else next(iter(prev_ch))
    return first_sentence(prev_ch[cid])


def audit_nbe_episode(
    ep: str,
    *,
    strict: bool = False,
    v54_strict: bool | None = None,
    v55_strict: bool | None = None,
    v56_strict: bool | None = None,
    min_hook_score: int = 65,
    root_dir: Path = ROOT_DIR,
) -> tuple[list[str], list[str], dict[str, Any]]:
    ch_raw, vt_raw, vt_titles = load_episode_scripts(ep, root_dir=root_dir)
    if not ch_raw and not vt_raw:
        return [f"ScriptCraft: no chapters or verticals script found for {ep}"], [], {"episode": ep}
    ep_title = ""
    for cand in (root_dir / "data" / f"{ep}_chapters.json", root_dir / "src" / "data" / f"{ep}_timeline.json"):
        if cand.exists():
            try:
                ep_title = str(json.loads(cand.read_text(encoding="utf-8")).get("title") or "")
                if ep_title:
                    break
            except Exception:
                pass
    ep_m = re.match(r"ep(\d+)$", ep.strip().lower())
    ep_num = int(ep_m.group(1)) if ep_m else 0
    eff_v54 = (ep_num == 0 or ep_num >= 26) if v54_strict is None else bool(v54_strict)
    eff_v55 = (ep_num >= 35) if v55_strict is None else bool(v55_strict)
    eff_v56 = (ep_num >= 36) if v56_strict is None else bool(v56_strict)

    prev_opener = _load_prev_ch01_opener(ep_num, root_dir) if ep_num >= 2 else ""
    sources_path = root_dir / "data" / f"{ep}_sources.md"
    sources_text = sources_path.read_text(encoding="utf-8", errors="ignore") if sources_path.exists() else ""
    ov_by_unit = load_episode_overrides(ep, root_dir=root_dir)

    errs, warns, rep = audit_script_spec(
        ch_raw,
        vt_raw,
        vt_titles,
        strict=strict,
        v54_strict=eff_v54,
        v55_strict=eff_v55,
        v56_strict=eff_v56,
        min_hook_score=min_hook_score,
        hookscore_path=root_dir / ".agents" / "skills" / "nbe-yt-hooks" / "hookscore.py",
        episode_title=ep_title,
        enforce_unique_short_stems=(ep_num >= 22),
        prev_ch01_opener=prev_opener,
        sources_text=sources_text,
        overrides_by_unit=ov_by_unit,
    )
    rep["episode"] = ep
    return errs, warns, rep


def main() -> None:
    ap = argparse.ArgumentParser(description="Not Boring Economics v5.6 Pre-TTS Script Craft Auditor")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep36")
    ap.add_argument("--strict", action="store_true", help="Fail with exit code 1 on craft violations")
    ap.add_argument("--v54-strict", action="store_true", help="Force v5.4 strict caps even on historical EP01-EP25")
    ap.add_argument("--v55-strict", action="store_true", help="Force v5.5 strict caps even on historical EP01-EP34")
    ap.add_argument("--v56-strict", action="store_true", help="Force v5.6 strict caps even on historical EP01-EP35")
    ap.add_argument("--warn-only", action="store_true", help="Report all findings as warnings (exit 0)")
    ap.add_argument("--json", action="store_true", help="Emit JSON output (default format; kept for CLI compatibility)")
    ap.add_argument("--min-hook-score", type=int, default=65)
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    ep_m = re.match(r"ep(\d+)$", ep)
    ep_num = int(ep_m.group(1)) if ep_m else 0
    strict = bool(args.strict or (not args.warn_only and ep_num >= 21))
    v54_strict = True if args.v54_strict else None
    v55_strict = True if args.v55_strict else None
    v56_strict = True if args.v56_strict else None

    errs, warns, rep = audit_nbe_episode(
        ep,
        strict=strict,
        v54_strict=v54_strict,
        v55_strict=v55_strict,
        v56_strict=v56_strict,
        min_hook_score=args.min_hook_score,
    )
    out = {
        "pass": len(errs) == 0,
        "episode": ep,
        "errorCount": len(errs),
        "warningCount": len(warns),
        "errors": errs,
        "warnings": warns,
        "report": rep,
    }
    print(json.dumps(out, indent=2))
    sys.exit(0 if out["pass"] else 1)


if __name__ == "__main__":
    main()
