#!/usr/bin/env python3
"""Not Boring Economics v5.4 — Pronunciation Layer (TTS Text vs. Display Text).

Separates what narrator `Puck` speaks from what viewers see in 9:16 captions
(`VerticalCaptionBand`) and 16:9 YouTube `.en.srt` subtitles:
  1. `build_tts_text(text, overrides)` expands standalone TLD tokens
     (`.ai`, `.io`, `.tv`, `.si`, `.com`, `.org`, `.net`, `.co`, `.gov`, `.edu`)
     into crisp spoken forms (`dot A I`, `dot I O`, `dot com`, etc.) while
     preserving punctuation/possessives, and applies optional per-episode
     `pronunciationOverrides` (`{display_phrase: spoken_phrase}`).
  2. `remap_aligned_words(aligned_words, display_text, spans)` collapses
     multi-token spoken expansions (`dot`, `A`, `I`) back 1:1 onto the single
     display token (`.ai`) with merged `[startSec_first, endSec_last]`.
"""

from __future__ import annotations

import re
from typing import Any

TLD_SPOKEN_MAP: dict[str, str] = {
    "ai": "dot A I",
    "io": "dot I O",
    "tv": "dot T V",
    "si": "dot S I",
    "com": "dot com",
    "org": "dot org",
    "net": "dot net",
    "co": "dot co",
    "gov": "dot gov",
    "edu": "dot E D U",
}

TLD_TOKEN_RE = re.compile(
    r"(?<!\w)\.(ai|io|tv|si|com|org|net|co|gov|edu)\b",
    re.IGNORECASE,
)

_LEAD_PUNCT_RE = re.compile(r"^([\"'“‘(\[]*)(.*)$")
_TRAIL_PUNCT_RE = re.compile(r"^(.*?)([.,!?;:\"”’)\]]*)$")
_POSS_RE = re.compile(r"^(.*?)((?:'|’)s)$", re.IGNORECASE)


def _norm_tok(tok: str) -> str:
    return re.sub(r"[^a-z0-9]", "", tok.lower())


def _split_lead(tok: str) -> tuple[str, str]:
    m = _LEAD_PUNCT_RE.match(tok)
    return (m.group(1), m.group(2)) if m else ("", tok)


def _split_trail(tok: str) -> tuple[str, str]:
    m = _TRAIL_PUNCT_RE.match(tok)
    return (m.group(1), m.group(2)) if m else (tok, "")


def _match_override_at(
    disp_tokens: list[str],
    start: int,
    key_tokens: list[str],
) -> tuple[str, str, str] | None:
    """Match key_tokens starting at disp_tokens[start], preserving outer punct & possessive.

    Returns (lead_punct, possessive_suffix, trail_punct) on match, else None.
    """
    m = len(key_tokens)
    if start + m > len(disp_tokens):
        return None

    first_raw = disp_tokens[start]
    if key_tokens[0] and key_tokens[0][0] in "\"'“‘([":
        lead, first_body = "", first_raw
    else:
        lead, first_body = _split_lead(first_raw)

    last_raw = first_body if m == 1 else disp_tokens[start + m - 1]
    if key_tokens[-1] and key_tokens[-1][-1] in ".,!?;:\"”’)]":
        last_body, trail = last_raw, ""
    else:
        last_body, trail = _split_trail(last_raw)

    if m == 1:
        cand = last_body
        if cand.lower() == key_tokens[0].lower():
            return lead, "", trail
        pm = _POSS_RE.match(cand)
        if pm and pm.group(1).lower() == key_tokens[0].lower():
            return lead, pm.group(2), trail
        return None

    if first_body.lower() != key_tokens[0].lower():
        return None
    for k in range(1, m - 1):
        if disp_tokens[start + k].lower() != key_tokens[k].lower():
            return None
    if last_body.lower() == key_tokens[-1].lower():
        return lead, "", trail
    pm = _POSS_RE.match(last_body)
    if pm and pm.group(1).lower() == key_tokens[-1].lower():
        return lead, pm.group(2), trail
    return None


def build_tts_text(
    text: str,
    overrides: dict[str, str] | None = None,
) -> tuple[str, list[dict[str, Any]]]:
    """Convert display text to spoken TTS text plus reversible span mappings."""
    disp_tokens = [t for t in re.split(r"\s+", (text or "").strip()) if t]
    if not disp_tokens:
        return "", []

    parsed_overrides: list[tuple[list[str], list[str]]] = []
    if overrides:
        clean_items = [
            (str(k).strip(), str(v).strip())
            for k, v in overrides.items()
            if str(k).strip() and str(v).strip()
        ]
        clean_items.sort(key=lambda kv: (-len(kv[0].split()), -len(kv[0])))
        for k_str, v_str in clean_items:
            parsed_overrides.append((k_str.split(), v_str.split()))

    tts_tokens: list[str] = []
    spans: list[dict[str, Any]] = []
    i = 0
    n = len(disp_tokens)

    while i < n:
        matched_ov = False
        for k_toks, v_toks in parsed_overrides:
            hit = _match_override_at(disp_tokens, i, k_toks)
            if hit is None:
                continue
            lead, poss, trail = hit
            m = len(k_toks)
            disp_slice = disp_tokens[i : i + m]
            spoken_slice = list(v_toks)
            spoken_slice[0] = f"{lead}{spoken_slice[0]}"
            spoken_slice[-1] = f"{spoken_slice[-1]}{poss}{trail}"
            spans.append(
                {
                    "display": " ".join(disp_slice),
                    "displayTokens": disp_slice,
                    "spoken": " ".join(spoken_slice),
                    "spokenTokens": spoken_slice,
                    "displayStart": i,
                    "displayEnd": i + m,
                    "spokenStart": len(tts_tokens),
                    "spokenEnd": len(tts_tokens) + len(spoken_slice),
                    "source": "override",
                }
            )
            tts_tokens.extend(spoken_slice)
            i += m
            matched_ov = True
            break

        if matched_ov:
            continue

        tok = disp_tokens[i]
        replaced = TLD_TOKEN_RE.sub(
            lambda m: TLD_SPOKEN_MAP[m.group(1).lower()],
            tok,
        )
        if replaced != tok:
            spoken_slice = [t for t in replaced.split() if t]
            spans.append(
                {
                    "display": tok,
                    "displayTokens": [tok],
                    "spoken": " ".join(spoken_slice),
                    "spokenTokens": spoken_slice,
                    "displayStart": i,
                    "displayEnd": i + 1,
                    "spokenStart": len(tts_tokens),
                    "spokenEnd": len(tts_tokens) + len(spoken_slice),
                    "source": "tld",
                }
            )
            tts_tokens.extend(spoken_slice)
        else:
            tts_tokens.append(tok)
        i += 1

    return " ".join(tts_tokens), spans


def _normalize_aligned_entry(item: dict[str, Any]) -> dict[str, Any]:
    s = float(item.get("startSec", item.get("start", 0.0)))
    e = float(item.get("endSec", item.get("end", s)))
    return {
        "word": str(item.get("word", "")).strip(),
        "startSec": round(s, 3),
        "endSec": round(max(s, e), 3),
    }


def _emit_span_words(
    disp_slice: list[str],
    group: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    if not disp_slice or not group:
        return []
    t_start = group[0]["startSec"]
    t_end = max(max(g["endSec"] for g in group), t_start + 0.03)

    if len(disp_slice) == 1:
        return [{"word": disp_slice[0], "startSec": round(t_start, 3), "endSec": round(t_end, 3)}]
    if len(disp_slice) == len(group):
        return [
            {"word": dw, "startSec": g["startSec"], "endSec": g["endSec"]}
            for dw, g in zip(disp_slice, group)
        ]

    weights = [max(1.0, float(len(re.sub(r"[^A-Za-z0-9]", "", dw)))) for dw in disp_slice]
    total_w = sum(weights) or 1.0
    span_dur = max(0.03 * len(disp_slice), t_end - t_start)
    cur = t_start
    out: list[dict[str, Any]] = []
    for idx, (dw, w) in enumerate(zip(disp_slice, weights)):
        nxt = t_end if idx == len(disp_slice) - 1 else min(t_end, cur + span_dur * (w / total_w))
        out.append({"word": dw, "startSec": round(cur, 3), "endSec": round(max(cur + 0.02, nxt), 3)})
        cur = nxt
    return out


def remap_aligned_words(
    aligned_words: list[dict[str, Any]],
    display_text: str,
    spans: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    """Collapse spoken multi-token expansions back 1:1 onto clean display tokens."""
    norm_words = [_normalize_aligned_entry(w) for w in (aligned_words or []) if str(w.get("word", "")).strip()]
    disp_tokens = [t for t in re.split(r"\s+", (display_text or "").strip()) if t]
    if not norm_words:
        return []
    if not spans:
        if len(norm_words) == len(disp_tokens):
            return [
                {"word": dw, "startSec": nw["startSec"], "endSec": nw["endSec"]}
                for dw, nw in zip(disp_tokens, norm_words)
            ]
        return norm_words

    # Fast exact-index path when spans carry spokenStart/spokenEnd and counts match 1:1
    has_indices = all("spokenStart" in sp and "spokenEnd" in sp and "displayStart" in sp for sp in spans)
    expected_spoken = len(disp_tokens) + sum(
        len(sp.get("spokenTokens") or []) - len(sp.get("displayTokens") or [sp.get("display", "")])
        for sp in spans
    )
    if has_indices and len(norm_words) == expected_spoken:
        by_spoken_start = {int(sp["spokenStart"]): sp for sp in spans}
        out: list[dict[str, Any]] = []
        si = 0
        di = 0
        while si < len(norm_words):
            sp = by_spoken_start.get(si)
            if sp is not None:
                s_end = int(sp["spokenEnd"])
                disp_slice = list(sp.get("displayTokens") or [sp["display"]])
                out.extend(_emit_span_words(disp_slice, norm_words[si:s_end]))
                si = s_end
                di += len(disp_slice)
            else:
                dw = disp_tokens[di] if di < len(disp_tokens) else norm_words[si]["word"]
                out.append({"word": dw, "startSec": norm_words[si]["startSec"], "endSec": norm_words[si]["endSec"]})
                si += 1
                di += 1
        return out

    # Defensive sequence-matching fallback if caller passed spans without indices or altered word count
    out = []
    cursor = 0
    for sp in spans:
        spoken_toks = list(sp.get("spokenTokens") or str(sp.get("spoken", "")).split())
        disp_slice = list(sp.get("displayTokens") or str(sp.get("display", "")).split())
        if not spoken_toks or not disp_slice:
            continue
        target_norms = [_norm_tok(t) for t in spoken_toks]
        k = len(target_norms)
        found = -1
        for pos in range(cursor, len(norm_words) - k + 1):
            if [_norm_tok(norm_words[pos + j]["word"]) for j in range(k)] == target_norms:
                found = pos
                break
        if found < 0:
            continue
        out.extend(norm_words[cursor:found])
        out.extend(_emit_span_words(disp_slice, norm_words[found : found + k]))
        cursor = found + k
    out.extend(norm_words[cursor:])
    return out
