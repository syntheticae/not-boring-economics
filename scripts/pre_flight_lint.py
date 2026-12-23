#!/usr/bin/env python3
"""Not Boring Economics v3 — Pre-TTS & Pre-Still Static Lint Gate (< 2s).

Catches recurring Ep01 bugs BEFORE burning Gemini TTS quota or Remotion/cloud render minutes:
  - UTF-8 BOM on `.env` or `data/*.json`
  - Financial-advice trigger phrases & out-of-range word counts (`--pre-tts`)
  - Banned B-roll clips (`broll_02_cart.mp4`, `broll_12_grill.mp4`)
  - Invalid `NBE_FONTS.<key>` references vs `src/design/tokens.ts`
  - Oversized `ForensicStamp` (`width > 680`) in 9:16 verticals
  - Legacy `start`/`end` word timestamp keys instead of `startSec`/`endSec`
  - Missing `broll_manifest.json` or oversized active B-roll (`> 45 MB` when unarchived)
  - Insufficient surface contrast variety inside 9:16 vertical TSX files

Usage:
  py scripts/pre_flight_lint.py --episode ep01 --pre-tts
  py scripts/pre_flight_lint.py --episode ep01 --pre-still
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent

BANNED_CLIPS = (
    "broll_02_cart.mp4",
    "broll_12_grill.mp4",
    "broll_11_rotisserie.mp4",
    "broll_04_card_tap.mp4",
)
ADVICE_PATTERNS = (
    r"\bbuy this stock\b",
    r"\binvest in this\b",
    r"\bguaranteed returns?\b",
    r"\bnot too late to buy\b",
    r"\bfree money glitch\b",
    r"\bfinancial advice:\s*buy\b",
)


def has_utf8_bom(path: Path) -> bool:
    return path.exists() and path.read_bytes().startswith(b"\xef\xbb\xbf")


def parse_valid_nbe_fonts() -> set[str]:
    tokens_path = ROOT_DIR / "src" / "design" / "tokens.ts"
    if not tokens_path.exists():
        return {"serif", "condensed", "body", "mono", "hand"}
    txt = tokens_path.read_text(encoding="utf-8", errors="ignore")
    m = re.search(r"export const NBE_FONTS\s*=\s*\{([^}]+)\}", txt, re.S)
    if not m:
        return {"serif", "condensed", "body", "mono", "hand"}
    return set(re.findall(r"^\s*([A-Za-z_][A-Za-z0-9_]*)\s*:", m.group(1), re.M))


def lint_common(errors: list[str], warnings: list[str]) -> None:
    env_path = ROOT_DIR / ".env"
    if has_utf8_bom(env_path):
        errors.append(".env contains UTF-8 BOM — re-save as plain UTF-8 (no BOM)")
    for jp in sorted((ROOT_DIR / "data").glob("*.json")):
        if has_utf8_bom(jp):
            errors.append(f"{jp.relative_to(ROOT_DIR)} contains UTF-8 BOM")


def lint_pre_tts(ep: str, errors: list[str], warnings: list[str]) -> None:
    chapters_json = ROOT_DIR / "data" / f"{ep}_chapters.json"
    full_script = ROOT_DIR / "data" / f"{ep}_full_script.md"
    verticals_json = ROOT_DIR / "data" / f"{ep}_verticals.json"

    if not chapters_json.exists() and not full_script.exists():
        errors.append(f"Missing both data/{ep}_chapters.json and data/{ep}_full_script.md")
        return

    text_blobs: list[tuple[str, str]] = []
    if full_script.exists():
        txt = full_script.read_text(encoding="utf-8", errors="ignore")
        text_blobs.append((f"data/{ep}_full_script.md", txt))
        wc = len(txt.split())
        if wc < 1800 or wc > 3200:
            warnings.append(f"16:9 script word count {wc} outside typical 1,900-2,800 sweet spot")

    if chapters_json.exists():
        data = json.loads(chapters_json.read_text(encoding="utf-8"))
        for ch in data.get("chapters") or []:
            body = str(ch.get("narration") or ch.get("script") or "")
            if body:
                text_blobs.append((f"{ep}:{ch.get('id')}", body))

    if verticals_json.exists():
        vdata = json.loads(verticals_json.read_text(encoding="utf-8"))
        for item in vdata.get("clips") or vdata.get("verticals") or []:
            body = str(item.get("narration") or item.get("script") or "")
            if body:
                wc = len(body.split())
                text_blobs.append((f"{ep}:vertical:{item.get('id')}", body))
                if wc < 85 or wc > 190:
                    warnings.append(f"Vertical {item.get('id')} word count {wc} outside 100-175 target")

    for src, txt in text_blobs:
        low = txt.lower()
        for pat in ADVICE_PATTERNS:
            if re.search(pat, low):
                errors.append(f"Financial-advice trigger '{pat}' found in {src}")


def lint_pre_still(ep: str, errors: list[str], warnings: list[str]) -> None:
    valid_fonts = parse_valid_nbe_fonts()
    ep_dir = ROOT_DIR / "src" / "episodes" / ep
    if not ep_dir.exists():
        errors.append(f"Episode source directory missing: src/episodes/{ep}")
        return

    tsx_files = sorted(ep_dir.rglob("*.tsx"))
    for fp in tsx_files:
        rel = fp.relative_to(ROOT_DIR).as_posix()
        txt = fp.read_text(encoding="utf-8", errors="ignore")

        # 1. Banned B-roll clips (ignore comments!)
        code_no_comments = re.sub(r"//.*", "", txt)
        code_no_comments = re.sub(r"/\*.*?\*/", "", code_no_comments, flags=re.S)
        for clip in BANNED_CLIPS:
            if clip in code_no_comments:
                msg = f"Banned clip '{clip}' referenced in {rel}"
                if ep == "ep01":
                    warnings.append(f"[legacy-ep01] {msg}")
                else:
                    errors.append(msg)

        # 2. Valid NBE_FONTS keys
        for fk in sorted(set(re.findall(r"NBE_FONTS\.([A-Za-z_][A-Za-z0-9_]*)", code_no_comments))):
            if fk not in valid_fonts:
                errors.append(f"Invalid NBE_FONTS.{fk} in {rel} (valid: {sorted(valid_fonts)})")

        # 3. Vertical checks
        is_vertical = "verticals" in fp.parts
        if is_vertical:
            for m in re.finditer(r"<ForensicStamp\b[^>]*>", code_no_comments, re.S):
                wm = re.search(r"width=\{(\d+)\}", m.group(0))
                if wm and int(wm.group(1)) > 680:
                    errors.append(f"ForensicStamp width={wm.group(1)} > 680px in 9:16 {rel}")

            surfaces = set()
            for marker in ("VerticalFullBleedBroll", "VerticalSplitStack", "GraphPaperDesk", "NBE_COLORS.red", "NBE_COLORS.ink", "#111111", "#D7261E"):
                if marker in code_no_comments:
                    surfaces.add(marker)
            if len(surfaces) < 2:
                warnings.append(f"Low surface-contrast variety ({len(surfaces)}) in {rel}")

    # 4. Timeline word-timestamp schema check
    tl_path = ROOT_DIR / "src" / "data" / f"{ep}_timeline.json"
    if tl_path.exists():
        tl = json.loads(tl_path.read_text(encoding="utf-8"))
        for ch in tl.get("chapters") or []:
            words = ch.get("words") or []
            if words and ("startSec" not in words[0] or "endSec" not in words[0]):
                errors.append(f"Timeline {tl_path.name} chapter {ch.get('id')} uses legacy word keys (require startSec/endSec)")

    # 5. Visual Craft v4 diversity warnings & EP05+ 2D gold / bare-int B-roll gates
    ep_match = re.match(r"ep(\d+)$", ep)
    ep_num = int(ep_match.group(1)) if ep_match else 0
    if ep_num >= 5 and tsx_files:
        for fp in tsx_files:
            rel = fp.relative_to(ROOT_DIR).as_posix()
            raw_lines = fp.read_text(encoding="utf-8", errors="ignore").splitlines()
            if "thumb" not in fp.name.lower():
                for lineno, ln in enumerate(raw_lines, start=1):
                    if re.search(r"#(ffd43b|f5b800)\b", ln, re.I) and "highlightColor" not in ln:
                        errors.append(f"2D gold token prohibited in EP05+ ({rel}:{lineno}): {ln.strip()[:80]}")
            if "chapters" in fp.parts or "verticals" in fp.parts:
                joined = "\n".join(raw_lines)
                if not re.search(r"export\s+const\s+brollDurationFrames\s*=\s*\d+\s*;", joined):
                    warnings.append(f"Missing bare-integer 'export const brollDurationFrames = <INT>;' in {rel}")
        combined_code = "\n".join(fp.read_text(encoding="utf-8", errors="ignore") for fp in tsx_files)
        bar_uses = len(re.findall(r"<MarkerChart\b", combined_code))
        alt_charts = len(re.findall(r"<(MarkerLineChart|MarkerWaterfallChart|MarkerDonutChart|MarkerSplitBar|MarkerFlowDiagram)\b", combined_code))
        if bar_uses >= 3 and alt_charts == 0:
            warnings.append(f"Visual diversity: {bar_uses}x MarkerChart with 0 alternate MarkerCharts.tsx types (see nbe-visual-craft/SKILL.md)")
        if not re.search(r"(NBETransitions|TransitionSeries|BeatTransitionWrap|EvidenceHighlightCard)", combined_code):
            warnings.append("Visual diversity: no NBETransitions/TransitionSeries or EvidenceHighlightCard detected (EP05+ budget)")

    # 6. B-roll manifest & active size ceiling
    broll_dir = ROOT_DIR / "public" / "media" / ep / "broll"
    manifest = broll_dir / "broll_manifest.json"
    vault_manifest = broll_dir / "vault_manifest.json"
    if not manifest.exists():
        warnings.append(f"Missing {manifest.relative_to(ROOT_DIR)}")
    if not vault_manifest.exists() and broll_dir.exists():
        total_mb = sum(p.stat().st_size for p in broll_dir.glob("*.mp4")) / (1024 * 1024)
        if total_mb > 45.0:
            errors.append(f"Active B-roll exceeds 45 MB cap: {total_mb:.2f} MB in {broll_dir.relative_to(ROOT_DIR)}")
        elif total_mb > 40.0:
            warnings.append(f"Active B-roll nearing 40 MB target: {total_mb:.2f} MB")


def main() -> None:
    ap = argparse.ArgumentParser(description="NBE v3 Pre-TTS & Pre-Still Static Lint Gate")
    ap.add_argument("--episode", required=True)
    ap.add_argument("--pre-tts", action="store_true")
    ap.add_argument("--pre-still", action="store_true")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    errors: list[str] = []
    warnings: list[str] = []

    lint_common(errors, warnings)
    if args.pre_tts:
        lint_pre_tts(ep, errors, warnings)
    if args.pre_still or not args.pre_tts:
        lint_pre_still(ep, errors, warnings)

    result: dict[str, Any] = {
        "ok": len(errors) == 0,
        "episode": ep,
        "errorCount": len(errors),
        "warningCount": len(warnings),
        "errors": errors,
        "warnings": warnings,
    }
    print(json.dumps(result, indent=2))
    sys.exit(0 if result["ok"] else 1)


if __name__ == "__main__":
    main()
