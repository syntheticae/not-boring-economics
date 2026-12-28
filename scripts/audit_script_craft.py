#!/usr/bin/env python3
"""Not Boring Economics v5.1 — Deterministic Pre-TTS Script Craft & Anti-Slop Auditor.

Runs BEFORE spending Gemini TTS quota (Gate S prerequisite):
  1. Hook scoring via repo `.agents/skills/nbe-yt-hooks/hookscore.py` on Ch01, Short1, and Short2 (>= 65).
  2. Spoken-Word + Digit Number Counter (catches spelled-out numbers like "one point nine five trillion"
     that bypassed legacy digit-only regexes) to prevent "Bloomberg Number Walls".
  3. Direct "you" engagement across chapters (>= 5/7 chapters) and Shorts.
  4. Standalone Shorts hygiene: 125-155w sweet spot (<= 165w cap), <= 6 numeric concepts,
     1-2 [[PAUSE:0.45..0.65]] twist breaths, zero promo outro phrases, and visible END -> OPEN loop seam.
  5. AI-tell hygiene: §1 not-X-but-Y, §4 staged run-ups, §12 stock AI buzzwords, §15 trailing -ing riders,
     em-dashes (<= 6), contractions (>= 60%), and sentence cadence (12-18w).

Usage:
  py -3 scripts/audit_script_craft.py --episode ep21 --strict
  py -3 scripts/audit_script_craft.py --episode ep20 --warn-only
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
HOOKSCORE_SCRIPT = ROOT_DIR / ".agents" / "skills" / "nbe-yt-hooks" / "hookscore.py"

BEAT_OR_PAUSE_RE = re.compile(r"\[\[(?:BEAT|PAUSE):[^\]]+\]\]", re.I)
PAUSE_TAG_RE = re.compile(r"\[\[PAUSE:([0-9]+(?:\.[0-9]+)?)\]\]", re.I)

YOU_RE = re.compile(r"\b(?:you|your|you're|you'll|you've|yourself)\b", re.I)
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
    r"times|fold|basis\s+points?|branches|employees|accounts|stores|banks|shares|tons?)"
)
NUMERIC_CONCEPT_RE = re.compile(
    rf"(?:"
    rf"\$\d[\d,\.]*(?:\s*(?:[bmkBMK]|billion|million|trillion|thousand))?|"
    rf"\b\d[\d,\.]*(?:\s*(?:%|percent|x|times|billion|million|trillion|thousand))?\b|"
    rf"\b(?:nineteen|twenty)\s+(?:hundred|oh\s+{_NUM_WORD}|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|"
    rf"seventeen|eighteen|nineteen|twenty(?:[-\s]+{_NUM_WORD})?|thirty(?:[-\s]+{_NUM_WORD})?|"
    rf"forty(?:[-\s]+{_NUM_WORD})?|fifty(?:[-\s]+{_NUM_WORD})?|sixty(?:[-\s]+{_NUM_WORD})?|"
    rf"seventy(?:[-\s]+{_NUM_WORD})?|eighty(?:[-\s]+{_NUM_WORD})?|ninety(?:[-\s]+{_NUM_WORD})?)\b|"
    rf"\b{_NUM_WORD}(?:[-\s]+(?:point|and|{_NUM_WORD}|hundred|thousand|million|billion|trillion))*\s+{_SCALE_UNIT}\b|"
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
CLICHE_RE = re.compile(
    r"\b(?:every single|with zero warning|in one stroke|without lifting a finger|"
    r"vanish into thin air|slap on the wrist)\b",
    re.I,
)


def strip_markers(text: str) -> str:
    return " ".join(BEAT_OR_PAUSE_RE.sub(" ", text or "").split()).strip()


def first_sentence(text: str) -> str:
    clean = strip_markers(text)
    if not clean:
        return ""
    parts = [s.strip() for s in re.split(r"(?<=[.!?])\s+", clean) if s.strip()]
    return parts[0] if parts else clean


def last_sentence(text: str) -> str:
    clean = strip_markers(text)
    if not clean:
        return ""
    parts = [s.strip() for s in re.split(r"(?<=[.!?])\s+", clean) if s.strip()]
    return parts[-1] if parts else clean


FILING_FORM_RE = re.compile(r"\b(?:Form\s+)?(?:10-K|10-Q|20-F|8-K|S-1)s?\b|\bQ[1-4]\b|\bFY\s*20\d{2}\b", re.I)


def count_numeric_concepts(text: str) -> list[str]:
    clean = FILING_FORM_RE.sub(" ", strip_markers(text))
    return [m.group(0).strip() for m in NUMERIC_CONCEPT_RE.finditer(clean)]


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


def audit_script_spec(
    chapters_raw: dict[str, str],
    verticals_raw: dict[str, str],
    vertical_titles: dict[str, str] | None = None,
    *,
    strict: bool = False,
    min_hook_score: int = 65,
    hookscore_path: Path | None = None,
    episode_title: str = "",
    enforce_unique_short_stems: bool = False,
) -> tuple[list[str], list[str], dict[str, Any]]:
    """Run all NBE v5.1 deterministic script craft checks. Returns (errors, warnings, report)."""
    errors: list[str] = []
    warnings: list[str] = []
    bucket = errors if strict else warnings
    titles = vertical_titles or {}

    chapters_clean = {cid: strip_markers(txt) for cid, txt in chapters_raw.items()}
    full_long = "\n".join(chapters_clean.values()).strip()

    # 1. Hookscore on Ch01 + Short1 + Short2
    hooks_report: dict[str, Any] = {}
    ch01_id = "ch01" if "ch01" in chapters_clean else (next(iter(chapters_clean), "") if chapters_clean else "")
    hook_targets: list[tuple[str, str]] = []
    if ch01_id:
        hook_targets.append((ch01_id, first_sentence(chapters_clean[ch01_id])))
    for vid, vtxt in verticals_raw.items():
        hook_targets.append((vid, first_sentence(vtxt)))

    for label, line in hook_targets:
        res = score_hook(line, hookscore_path=hookscore_path)
        if res:
            hooks_report[label] = res
            if res["score"] < min_hook_score:
                bucket.append(f"ScriptCraft: {label} hookscore {res['score']} < {min_hook_score} ({res['weakest']})")

    # 2. Spoken + Digit Number Wall audit (Ch01 opening + per-chapter density)
    first60 = " ".join(full_long.split()[:60])
    opening_nums = count_numeric_concepts(first60)
    if len(opening_nums) > 3:
        bucket.append(
            f"ScriptCraft: {len(opening_nums)} numeric concepts in first 60 words > 3 cap "
            f"(hook before number wall: {opening_nums[:5]})"
        )

    nums_by_chapter: dict[str, dict[str, Any]] = {}
    for cid, txt in chapters_clean.items():
        wc = len(txt.split())
        found = count_numeric_concepts(txt)
        per_300 = round(len(found) * 300.0 / max(1, wc), 1)
        nums_by_chapter[cid] = {"words": wc, "count": len(found), "per300Words": per_300}
        if wc >= 150 and per_300 > 18.0:
            bucket.append(
                f"ScriptCraft: {cid} Bloomberg number wall ({len(found)} numeric concepts in {wc}w = "
                f"{per_300}/300w > 18.0 cap — offload secondary figures to charts/receipts)"
            )
        elif wc >= 150 and per_300 > 14.0:
            warnings.append(
                f"ScriptCraft: {cid} dense numbers ({len(found)} in {wc}w = {per_300}/300w; target <= 14/300w)"
            )

    # 3. Direct "you" engagement across chapters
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

    # 4. AI-tell & cadence metrics across Long-Form
    sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", full_long) if s.strip()]
    wc_list = [len(s.split()) for s in sents]
    avg_w = round(sum(wc_list) / max(1, len(wc_list)), 1)
    pct_gt25 = round(100.0 * sum(1 for w in wc_list if w > 25) / max(1, len(wc_list)), 1)
    em_dashes = full_long.count("\u2014") + full_long.count(" -- ")
    contr = len(CONTRACTED_RE.findall(full_long))
    uncontr = len(UNCONTRACTED_RE.findall(full_long))
    contr_rate = round(100.0 * contr / max(1, contr + uncontr), 1)

    ing_hits = [m.group(0).strip() for m in ING_RIDER_RE.finditer(full_long)]
    staged_hits = [m.group(0).strip() for m in STAGED_RUNUP_RE.finditer(full_long)]
    buzz_counts = dict(Counter(m.group(0).lower() for m in AI_BUZZWORD_RE.finditer(full_long)))
    not_xy_hits = [m.group(0).strip() for m in NOT_X_BUT_Y_RE.finditer(full_long)]
    cliche_counts = dict(Counter(m.group(0).lower() for m in CLICHE_RE.finditer(full_long)))

    if avg_w > 20.5:
        bucket.append(f"ScriptCraft: avg sentence length {avg_w}w > 20.5w max (target 12-18w)")
    if pct_gt25 > 22.0:
        warnings.append(f"ScriptCraft: {pct_gt25}% of sentences > 25w (target <= 20%)")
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

    # 5. Standalone Shorts breathability, number cap, promo outro ban & loop seam
    shorts_report: dict[str, Any] = {}
    for vid, raw_txt in verticals_raw.items():
        clean_v = strip_markers(raw_txt)
        vwords = len(clean_v.split())
        vnums = count_numeric_concepts(clean_v)
        vpauses = [float(m.group(1)) for m in PAUSE_TAG_RE.finditer(raw_txt)]
        vyou = len(YOU_RE.findall(clean_v))
        promo_hits = [m.group(0) for m in SHORT_PROMO_OUTRO_RE.finditer(clean_v + " " + titles.get(vid, ""))]
        seam = f"{last_sentence(clean_v)[-80:]}  -->  {first_sentence(clean_v)[:80]}"
        shorts_report[vid] = {
            "words": vwords,
            "numberCount": len(vnums),
            "numbers": vnums,
            "pauseTags": vpauses,
            "youCount": vyou,
            "promoHits": promo_hits,
            "loopSeam": seam,
        }
        if vwords > 165:
            bucket.append(f"ScriptCraft: {vid} has {vwords} spoken words > 165 crisp Short cap (target 125-155w)")
        elif vwords < 105:
            warnings.append(f"ScriptCraft: {vid} has only {vwords} spoken words (target 125-155w)")
        if len(vnums) > 8:
            bucket.append(f"ScriptCraft: {vid} packs {len(vnums)} numeric concepts > 8 cap ({vnums[:8]})")
        elif len(vnums) > 6:
            warnings.append(f"ScriptCraft: {vid} has {len(vnums)} numeric concepts (target <= 6 for breathability)")
        if promo_hits:
            bucket.append(f"ScriptCraft: {vid} contains banned promo outro phrase(s): {promo_hits}")
        if vyou == 0:
            bucket.append(f"ScriptCraft: {vid} has 0 direct 'you' address (Shorts need personal stakes)")
        if not vpauses:
            warnings.append(f"ScriptCraft: {vid} has 0 [[PAUSE:0.45..0.65]] twist breath markers (recommended 1-2)")

    # 5b. NBE v5.2 YouTube Packaging & Shorts Opener Variety
    if episode_title and len(episode_title.strip()) > 44:
        warnings.append(
            f"ScriptCraft: episode title is {len(episode_title.strip())} chars (> 44c target; verify core twist survives 40-char mobile feed cut)"
        )
    short_stems: dict[str, str] = {}
    for vid, raw_txt in verticals_raw.items():
        toks = re.findall(r"[a-zA-Z']+", first_sentence(raw_txt).lower())
        if len(toks) >= 2:
            short_stems[vid] = f"{toks[0]} {toks[1]}"
    stem_vals = list(short_stems.values())
    if len(stem_vals) >= 2 and len(set(stem_vals)) < len(stem_vals):
        dup_msg = f"ScriptCraft: Shorts share identical 2-word opener stem ({short_stems}) — vary hook structures"
        (errors if (strict and enforce_unique_short_stems) else warnings).append(dup_msg)

    report: dict[str, Any] = {
        "strict": strict,
        "hooks": hooks_report,
        "openingNumbers": opening_nums,
        "numbersByChapter": nums_by_chapter,
        "youByChapter": you_by_ch,
        "cadence": {
            "sentences": len(sents),
            "avgWords": avg_w,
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
    }
    return errors, warnings, report


def audit_nbe_episode(
    ep: str,
    *,
    strict: bool = False,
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
    errs, warns, rep = audit_script_spec(
        ch_raw,
        vt_raw,
        vt_titles,
        strict=strict,
        min_hook_score=min_hook_score,
        hookscore_path=root_dir / ".agents" / "skills" / "nbe-yt-hooks" / "hookscore.py",
        episode_title=ep_title,
        enforce_unique_short_stems=(ep_num >= 22),
    )
    rep["episode"] = ep
    return errs, warns, rep


def main() -> None:
    ap = argparse.ArgumentParser(description="Not Boring Economics v5.1 Pre-TTS Script Craft Auditor")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep21")
    ap.add_argument("--strict", action="store_true", help="Fail with exit code 1 on craft violations")
    ap.add_argument("--warn-only", action="store_true", help="Report all findings as warnings (exit 0)")
    ap.add_argument("--min-hook-score", type=int, default=65)
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    ep_m = re.match(r"ep(\d+)$", ep)
    ep_num = int(ep_m.group(1)) if ep_m else 0
    strict = bool(args.strict or (not args.warn_only and ep_num >= 21))

    errs, warns, rep = audit_nbe_episode(ep, strict=strict, min_hook_score=args.min_hook_score)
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
