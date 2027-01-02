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
from typing import Any, Iterator, NamedTuple

ROOT_DIR = Path(__file__).resolve().parent.parent

BANNED_CLIPS = (
    "broll_02_cart.mp4",
    "broll_12_grill.mp4",
    "broll_11_rotisserie.mp4",
    "broll_04_card_tap.mp4",
)
BANNED_DRAMATIC_BGM_FILES = (
    "bgm_nbe_tension_a.mp3",
    "bgm_nbe_tension_b.mp3",
)
RETIRED_NBE_BGM_FILES = (
    "bgm_nbe_forensic_b.mp3",
    "bgm_nbe_payoff_a.mp3",
    "bgm_nbe_payoff_b.mp3",
)


def _prev_completed_bgm_opener(ep_num: int) -> tuple[str | None, str | None]:
    """Return (prev_ep_id, prev_act1_filename) for latest completed episode before ep_num."""
    reg_path = ROOT_DIR / "data" / "episode_registry.json"
    if not reg_path.exists():
        return None, None
    try:
        reg = json.loads(reg_path.read_text(encoding="utf-8"))
        prev_eps = []
        for entry in reg.get("episodes") or []:
            if entry.get("status") != "completed":
                continue
            m = re.match(r"ep(\d+)$", str(entry.get("id") or "").strip().lower())
            if m and int(m.group(1)) < ep_num:
                prev_eps.append((int(m.group(1)), entry))
        if not prev_eps:
            return None, None
        prev_eps.sort(key=lambda item: item[0])
        last_entry = prev_eps[-1][1]
        acts = last_entry.get("bgmActs") or []
        if acts and isinstance(acts, list):
            return str(last_entry.get("id")), Path(str(acts[0])).name.lower()
    except Exception:
        pass
    return None, None


VISUAL_ANCHOR_RE = re.compile(
    r"(SplitFootageDesk|Diorama|DioramaEditorialLayer|Chart|MarkerSplitBar|MarkerFlowDiagram|Cutout|Receipt|Video|<Img\b|<svg\b|"
    r"EvidenceHighlightCard|DeskCameraCanvas|ComparisonScaleBoard|PriceTagFlipCompare|"
    r"PerforatedStubTeardown|ForensicStamp|VerticalFullBleedBroll|"
    r"VerticalSplitStack|PnLStatement|VisualScaleGrid|EndorsedChequeChain|"
    r"DoctrineAuditDossier|StampScripDecayCard|FranchiseFeeSplitCard|"
    r"EscalationBidLadder|DualPriceStickerTicker|MarketplaceFloatSiphonCard|CommodityBarterRateBoard|HotellingLineArena|RazorBladeLockInBoard|PositionalScarcityBoard|SeigniorageFloorLedger|PaperVsCashReconciler|AssetCapCeilingBoard|MatchingChainBoard|WaitlistAllocationLedger|PropertyLeaseStackBoard|DeliveryBottleneckTrapBoard|DigitalTollRegistryBoard|"
    r"ForensicMapCanvas|StagedMarkerLineChart|SplitFlapCounterNBE|VerticalForensicSlab|BrollStickerPopupNBE|BrollFloatingStatChartNBE|BrollRedMarkerSpotNBE|FloatYieldLedgerBoard|CommonsTerritoryBoard|CheckoutLeakageLedgerBoard|PaymentRailFeeSplitBoard|HubFareArbitrageBoard|PrimeCostSqueezeBoard|CaptiveSupplyChainBoard|AsymmetricLemonCollapseBoard|FlatFeeAdverseSelectionBoard|OversoldCapacityGridBoard|BubbleReEntryTrapBoard|ReboundElasticityBoard|UnitMarginLadderBoard|CreditPassThroughBoard|AsymmetricDecoyMenuBoard|EscrowFloatCalendarBoard|ArbitrageLoopLedgerBoard|NetworkEquilibriumBoard|CapexBacklogBridgeBoard)"
)

COMPACT_PRIMARY_EXHIBITS = frozenset({"ForensicStamp", "SplitFlapCounterNBE", "HeroMetricCard"})
NON_FULL_HEIGHT_ANCHORS = frozenset({
    "ForensicStamp",
    "SplitFlapCounterNBE",
    "HeroMetricCard",
    "MarkerFlowDiagram",
    "BrollStickerPopupNBE",
    "BrollFloatingStatChartNBE",
    "BrollRedMarkerSpotNBE",
})
LOWER_ANCHOR_RE = re.compile(r"<(?:LowerLedgerAnchor|CutoutSpecimenStrip|ThermalReceipt|VerticalEvidenceStrip)\b")
ALL_CHART_TYPES_RE = re.compile(
    r"<(MarkerChart|EditorialBarChart|MarkerLineChart|StagedMarkerLineChart|"
    r"MarkerWaterfallChart|MarkerDonutChart|MarkerSplitBar|MarkerFlowDiagram|ForensicMapCanvas)\b"
)
ALT_CHART_TYPES_RE = re.compile(
    r"<(EditorialBarChart|MarkerLineChart|StagedMarkerLineChart|"
    r"MarkerWaterfallChart|MarkerDonutChart|MarkerSplitBar|MarkerFlowDiagram|ForensicMapCanvas)\b"
)
DARK_RED_TEXT_RE = re.compile(
    r"(?<![A-Za-z0-9_])(?:color|noteColor|valueColor|textColor)\s*[:=]\s*\{?\s*"
    r"(?:NBE_COLORS\.red|['\"]#[dD]7261[eE]['\"])\s*\}?"
)
LIGHT_CARD_BG_RE = re.compile(
    r"backgroundColor\s*:\s*(?:NBE_COLORS\.(?:paper|cream)|NBE_SURFACES\.cream|"
    r"['\"](?:#(?:fff(?:fff)?|fafaf7|fdfdfb|f7f6f2|f5f3ec|f2efe9|ffffff)|"
    r"rgba\(\s*25\d\s*,\s*25\d\s*,\s*2[45]\d\s*,\s*(?:0?\.[89]\d*|1(?:\.0+)?)\s*\))['\"])",
    re.I,
)


def _strip_ts_comments(code: str) -> str:
    """Strip // and /* ... */ comments while preserving URLs (://) and exact line breaks."""
    no_block = re.sub(r"/\*.*?\*/", lambda m: "\n" * m.group(0).count("\n"), code, flags=re.S)
    return re.sub(r"(?<!:)//[^\n]*", "", no_block)


class JsxTag(NamedTuple):
    start: int
    end: int
    name: str
    attrs: str
    text: str
    self_closing: bool


class JsxElement(NamedTuple):
    tag: JsxTag
    body: str
    end: int


def _skip_quoted(code: str, idx: int) -> int:
    """Advance past a single- or double-quoted string literal starting at idx."""
    quote = code[idx]
    n = len(code)
    i = idx + 1
    while i < n:
        ch = code[i]
        if ch == "\\":
            i += 2
            continue
        if ch == quote:
            return i + 1
        i += 1
    return n


def _skip_template(code: str, idx: int) -> int:
    """Advance past a template literal `...` (including nested ${...}) starting at idx."""
    n = len(code)
    i = idx + 1
    while i < n:
        ch = code[i]
        if ch == "\\":
            i += 2
            continue
        if ch == "`":
            return i + 1
        if ch == "$" and i + 1 < n and code[i + 1] == "{":
            i += 2
            depth = 1
            while i < n and depth > 0:
                c = code[i]
                if c in ('"', "'"):
                    i = _skip_quoted(code, i)
                elif c == "`":
                    i = _skip_template(code, i)
                elif c == "/" and i + 1 < n and code[i + 1] == "/":
                    nl = code.find("\n", i + 2)
                    i = n if nl == -1 else nl + 1
                elif c == "/" and i + 1 < n and code[i + 1] == "*":
                    end_c = code.find("*/", i + 2)
                    i = n if end_c == -1 else end_c + 2
                elif c == "{":
                    depth += 1
                    i += 1
                elif c == "}":
                    depth -= 1
                    i += 1
                else:
                    i += 1
            continue
        i += 1
    return n


def _iter_jsx_tags(code: str, tag_re: re.Pattern[str]) -> Iterator[JsxTag]:
    """Quote- and brace-aware JSX opening-tag scanner.

    Properly skips string literals ("...", '...', `...`), comments, and balanced {...}
    expressions (including arrow functions `=>` and ASCII `->` inside strings) so
    <*Diorama ...> and <RedPenWrap ...> never terminate prematurely on `>`.
    """
    n = len(code)
    for m in tag_re.finditer(code):
        start = m.start()
        if start > 0 and (code[start - 1].isalnum() or code[start - 1] in "_$"):
            continue
        i = m.end()
        if i >= n or code[i] not in (" ", "\t", "\r", "\n", ">", "/"):
            continue
        tag_name = m.group(0).lstrip("<").strip()
        brace_depth = 0
        while i < n:
            ch = code[i]
            if ch in ('"', "'"):
                i = _skip_quoted(code, i)
            elif ch == "`":
                i = _skip_template(code, i)
            elif ch == "/" and i + 1 < n and code[i + 1] == "/":
                nl = code.find("\n", i + 2)
                i = n if nl == -1 else nl + 1
            elif ch == "/" and i + 1 < n and code[i + 1] == "*":
                end_c = code.find("*/", i + 2)
                i = n if end_c == -1 else end_c + 2
            elif ch == "{":
                brace_depth += 1
                i += 1
            elif ch == "}":
                if brace_depth > 0:
                    brace_depth -= 1
                i += 1
            elif ch == ">" and brace_depth == 0:
                end = i + 1
                raw_inner = code[m.end():i]
                stripped = raw_inner.rstrip()
                self_closing = stripped.endswith("/")
                attrs = stripped[:-1] if self_closing else raw_inner
                yield JsxTag(
                    start=start,
                    end=end,
                    name=tag_name,
                    attrs=attrs,
                    text=code[start:end],
                    self_closing=self_closing,
                )
                break
            else:
                i += 1


def _iter_jsx_elements(code: str, tag_re: re.Pattern[str]) -> Iterator[JsxElement]:
    """Yield matched JSX elements (opening tag + body + closing position) using _iter_jsx_tags."""
    for tag in _iter_jsx_tags(code, tag_re):
        if tag.self_closing:
            yield JsxElement(tag=tag, body="", end=tag.end)
            continue
        same_open_re = re.compile(rf"<{re.escape(tag.name)}\b")
        close_re = re.compile(rf"</{re.escape(tag.name)}\s*>")
        events: list[tuple[int, int, str]] = []
        for nested in _iter_jsx_tags(code[tag.end:], same_open_re):
            if not nested.self_closing:
                events.append((tag.end + nested.start, tag.end + nested.end, "open"))
        for cm in close_re.finditer(code, tag.end):
            events.append((cm.start(), cm.end(), "close"))
        events.sort(key=lambda e: e[0])
        depth = 1
        close_start = len(code)
        close_end = len(code)
        for ev_start, ev_end, kind in events:
            if kind == "open":
                depth += 1
            else:
                depth -= 1
                if depth == 0:
                    close_start = ev_start
                    close_end = ev_end
                    break
        yield JsxElement(tag=tag, body=code[tag.end:close_start], end=close_end)


def _strip_light_card_divs(body: str) -> str:
    """Replace nested light-paper card <div> subtrees with spaces (preserving newlines) for ink contrast checks."""
    spans: list[tuple[int, int]] = []
    for elem in _iter_jsx_elements(body, re.compile(r"<div\b")):
        if LIGHT_CARD_BG_RE.search(elem.tag.attrs):
            spans.append((elem.tag.start, elem.end))
    if not spans:
        return body
    spans.sort()
    merged: list[tuple[int, int]] = []
    for s, e in spans:
        if merged and s <= merged[-1][1]:
            merged[-1] = (merged[-1][0], max(merged[-1][1], e))
        else:
            merged.append((s, e))
    parts: list[str] = []
    cursor = 0
    for s, e in merged:
        parts.append(body[cursor:s])
        parts.append("\n" * body[s:e].count("\n"))
        cursor = e
    parts.append(body[cursor:])
    return "".join(parts)


def load_vault_bans() -> tuple[set[str], set[str]]:
    """Load banned clip filenames (excluding '(retired)' reused slots) and banned pixabayIds."""
    clips = set(BANNED_CLIPS)
    pids: set[str] = set()
    vault_path = ROOT_DIR / "data" / "asset_vault.json"
    if not vault_path.exists():
        return clips, pids
    try:
        vault = json.loads(vault_path.read_text(encoding="utf-8"))
        for entry in vault.get("bannedClips") or []:
            f = str(entry.get("file") or "").strip()
            # Entries tagged "(retired)" had their filename replaced in-place; block them by pixabayId only.
            if f and "(retired)" not in f.lower():
                clips.add(f)
            pid = str(entry.get("pixabayId") or "").strip().lower()
            if pid:
                pids.add(pid)
    except Exception:
        pass
    return clips, pids


def _enclosing_sequence_window(code: str, pos: int) -> str:
    """Return innermost enclosing <Sequence ...>...</Sequence> block around pos, else +-90 lines."""
    best: str | None = None
    best_span = len(code) + 1
    for elem in _iter_jsx_elements(code, re.compile(r"<Sequence\b")):
        if elem.tag.start <= pos <= elem.end:
            span = elem.end - elem.tag.start
            if span < best_span:
                best_span = span
                best = code[elem.tag.start:elem.end]
    if best is not None:
        return best
    lines = code.splitlines()
    lineno = code[:pos].count("\n")
    lo = max(0, lineno - 90)
    hi = min(len(lines), lineno + 91)
    return "\n".join(lines[lo:hi])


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

    ep_match = re.match(r"ep(\d+)$", ep)
    ep_num = int(ep_match.group(1)) if ep_match else 0
    spoken_errors_active = ep_num >= 12

    text_blobs: list[tuple[str, str]] = []
    if full_script.exists():
        txt = full_script.read_text(encoding="utf-8", errors="ignore")
        text_blobs.append((f"data/{ep}_full_script.md", txt))
        wc = len(txt.split())
        if wc < 1800 or wc > 3200:
            warnings.append(f"16:9 script word count {wc} outside typical 1,900-2,800 sweet spot")

    if chapters_json.exists():
        data = json.loads(chapters_json.read_text(encoding="utf-8"))
        ch_bgms: list[str] = []
        for ch in data.get("chapters") or []:
            bgm_f = str(ch.get("bgmFile") or ch.get("bgmSrc") or "").strip()
            if bgm_f:
                ch_bgms.append(bgm_f)
                bgm_low = Path(bgm_f).name.lower()
                if ep_num >= 21 and bgm_low in BANNED_DRAMATIC_BGM_FILES:
                    errors.append(f"NBE v5.2: Banned dramatic BGM '{bgm_f}' in data/{ep}_chapters.json ({ch.get('id')})")
                if ep_num >= 22 and bgm_low in RETIRED_NBE_BGM_FILES:
                    errors.append(f"NBE v5.2.1: Retired unapproved BGM '{bgm_f}' in data/{ep}_chapters.json ({ch.get('id')}) — use 3-track bank only")
            parts = ch.get("parts") or []
            if parts:
                body = " ".join(str(p) for p in parts if p)
            else:
                body = str(ch.get("narration") or ch.get("script") or "")
            clean_body = re.sub(r"\[\[[^\]]+\]\]", "", body).strip()
            if clean_body:
                text_blobs.append((f"{ep}:{ch.get('id')}", clean_body))
        if ep_num >= 21 and ch_bgms:
            uniq_bgms = sorted(set(ch_bgms))
            if ep_num >= 23 and len(uniq_bgms) > 1:
                errors.append(
                    f"NBE v5.3 single-track BGM violation: {ep} uses {len(uniq_bgms)} distinct tracks "
                    f"(EP23+ requires strictly 1 continuous BGM track per 16:9 episode): {uniq_bgms}"
                )
            elif len(uniq_bgms) > 3:
                errors.append(f"NBE v5.2: {ep} uses {len(uniq_bgms)} distinct BGM tracks (> 3 cap; prefer 1-2): {uniq_bgms}")
            elif len(uniq_bgms) == 3:
                warnings.append(f"NBE v5.2: {ep} uses 3 distinct BGM tracks (prefer 1-2 for minimal transitions)")
            if ep_num >= 22:
                prev_ep_id, prev_opener = _prev_completed_bgm_opener(ep_num)
                curr_opener = Path(ch_bgms[0]).name.lower()
                if prev_opener and curr_opener == prev_opener:
                    errors.append(
                        f"NBE v5.2.1: Cross-episode BGM rotation repeat — {ep} Act-1 opener '{curr_opener}' "
                        f"repeats previous episode {prev_ep_id} (rotate to a different track from the 3-track bank)"
                    )

    if verticals_json.exists():
        vdata = json.loads(verticals_json.read_text(encoding="utf-8"))
        for item in vdata.get("clips") or vdata.get("verticals") or []:
            vbgm = str(item.get("bgmFile") or item.get("bgmSrc") or "").strip()
            vbgm_low = Path(vbgm).name.lower() if vbgm else ""
            if ep_num >= 21 and vbgm_low in BANNED_DRAMATIC_BGM_FILES:
                errors.append(f"NBE v5.2: Banned dramatic BGM '{vbgm}' in data/{ep}_verticals.json ({item.get('id')})")
            if ep_num >= 22 and vbgm_low in RETIRED_NBE_BGM_FILES:
                errors.append(f"NBE v5.2.1: Retired unapproved BGM '{vbgm}' in data/{ep}_verticals.json ({item.get('id')}) — use 3-track bank only")
            vtitle = str(item.get("title") or "")
            if "launch teaser" in vtitle.lower():
                msg = f"Vertical {item.get('id')} title uses banned 'Launch Teaser' suffix (use standalone paradox hook)"
                (errors if spoken_errors_active else warnings).append(msg)
            vparts = item.get("parts") or []
            body = " ".join(str(p) for p in vparts if p) if vparts else str(item.get("narration") or item.get("script") or "")
            clean_v = re.sub(r"\[\[[^\]]+\]\]", "", body).strip()
            if clean_v:
                text_blobs.append((f"{ep}:vertical:{item.get('id')}", clean_v))

    for src, txt in text_blobs:
        low = txt.lower()
        for pat in ADVICE_PATTERNS:
            if re.search(pat, low):
                errors.append(f"Financial-advice trigger '{pat}' found in {src}")

    # Single source of truth for Spoken-Ear, Number-Wall, HookScore, Shorts hygiene & TTS hazards:
    # delegate directly to scripts/audit_script_craft.py so pre_flight_lint and audit_script_craft never diverge.
    try:
        sys.path.insert(0, str(ROOT_DIR / "scripts"))
        import audit_script_craft as craft_mod  # noqa: E402

        c_errs, c_warns, _ = craft_mod.audit_nbe_episode(ep, strict=(ep_num >= 21), root_dir=ROOT_DIR)
        errors.extend(c_errs)
        warnings.extend(c_warns)
    except Exception as exc:
        errors.append(f"ScriptCraft audit failed to run: {exc}")


def _collect_editorial_bar_display_values(code: str, tag: JsxTag) -> list[str]:
    """Extract displayValue string literals from an <EditorialBarChart> tag (inline or hoisted const rows)."""
    vals = [
        m.group(1) if m.group(1) is not None else m.group(2)
        for m in re.finditer(r'displayValue\s*:\s*(?:"([^"]*)"|\'([^\']*)\')', tag.attrs)
    ]
    if vals:
        return vals
    rm = re.search(r"\brows\s*=\s*\{\s*([A-Za-z_][A-Za-z0-9_]*)\s*\}", tag.attrs)
    if not rm:
        return vals
    ident = rm.group(1)
    cm = re.search(rf"\bconst\s+{re.escape(ident)}\b[^=]*=\s*\[", code)
    if not cm:
        return vals
    i = cm.end()
    depth = 1
    n = len(code)
    while i < n and depth > 0:
        ch = code[i]
        if ch in ('"', "'"):
            i = _skip_quoted(code, i)
        elif ch == "`":
            i = _skip_template(code, i)
        elif ch == "[":
            depth += 1
            i += 1
        elif ch == "]":
            depth -= 1
            i += 1
        else:
            i += 1
    arr_body = code[cm.end():max(cm.end(), i - 1)]
    return [
        m.group(1) if m.group(1) is not None else m.group(2)
        for m in re.finditer(r'displayValue\s*:\s*(?:"([^"]*)"|\'([^\']*)\')', arr_body)
    ]


def _strip_source_badge_tags(body: str) -> str:
    """Remove <SourceBadge .../> tags so a tiny citation pill does not mask an empty lower half."""
    spans = [(t.start, t.end) for t in _iter_jsx_tags(body, re.compile(r"<SourceBadge\b"))]
    if not spans:
        return body
    parts: list[str] = []
    cursor = 0
    for s, e in spans:
        parts.append(body[cursor:s])
        parts.append(" ")
        cursor = e
    parts.append(body[cursor:])
    return "".join(parts)


def lint_pre_still(ep: str, errors: list[str], warnings: list[str]) -> None:
    valid_fonts = parse_valid_nbe_fonts()
    banned_clips, banned_pids = load_vault_bans()
    ep_dir = ROOT_DIR / "src" / "episodes" / ep
    if not ep_dir.exists():
        errors.append(f"Episode source directory missing: src/episodes/{ep}")
        return

    ep_match = re.match(r"ep(\d+)$", ep)
    ep_num = int(ep_match.group(1)) if ep_match else 0

    tsx_files = sorted(ep_dir.rglob("*.tsx"))
    for fp in tsx_files:
        rel = fp.relative_to(ROOT_DIR).as_posix()
        txt = fp.read_text(encoding="utf-8", errors="ignore")

        # 1. Banned B-roll clips & pixabay IDs (ignore comments!)
        code_no_comments = _strip_ts_comments(txt)
        for clip in sorted(banned_clips):
            if clip in code_no_comments:
                msg = f"Banned clip '{clip}' referenced in {rel}"
                if ep == "ep01":
                    warnings.append(f"[legacy-ep01] {msg}")
                else:
                    errors.append(msg)
        for pid in sorted(banned_pids):
            if re.search(rf"\b{re.escape(pid)}\b", code_no_comments, re.I):
                errors.append(f"Banned asset_vault ID '{pid}' referenced in {rel}")

        # 2. Valid NBE_FONTS keys
        for fk in sorted(set(re.findall(r"NBE_FONTS\.([A-Za-z_][A-Za-z0-9_]*)", code_no_comments))):
            if fk not in valid_fonts:
                errors.append(f"Invalid NBE_FONTS.{fk} in {rel} (valid: {sorted(valid_fonts)})")

        # 3. Vertical checks
        is_vertical = "verticals" in fp.parts
        if is_vertical:
            for tag in _iter_jsx_tags(code_no_comments, re.compile(r"<ForensicStamp\b")):
                wm = re.search(r"\bwidth\s*=\s*\{\s*(\d+)\s*\}", tag.attrs)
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

    # 5. Visual Craft v4/v5.4 diversity & static craft gates
    if ep_num >= 5 and tsx_files:
        shared_dir = ROOT_DIR / "src" / "components" / "nbe"
        if shared_dir.exists():
            for sfp in sorted(shared_dir.glob("*.tsx")):
                low_name = sfp.name.lower()
                if "diorama" in low_name or "thumbnail" in low_name:
                    continue
                srel = sfp.relative_to(ROOT_DIR).as_posix()
                for lineno, ln in enumerate(sfp.read_text(encoding="utf-8", errors="ignore").splitlines(), start=1):
                    if re.search(r"#(ffd43b|f5b800)\b", ln, re.I) and "highlightColor" not in ln:
                        errors.append(f"2D gold token prohibited in shared NBE component ({srel}:{lineno}): {ln.strip()[:80]}")
        combined_clean_parts: list[str] = []
        chapter_broll_usage: dict[int, tuple[str, list[str]]] = {}
        for fp in tsx_files:
            rel = fp.relative_to(ROOT_DIR).as_posix()
            raw_text = fp.read_text(encoding="utf-8", errors="ignore")
            raw_lines = raw_text.splitlines()
            if "thumb" not in fp.name.lower() and "diorama" not in fp.name.lower():
                for lineno, ln in enumerate(raw_lines, start=1):
                    if re.search(r"#(ffd43b|f5b800)\b", ln, re.I) and "highlightColor" not in ln:
                        errors.append(f"2D gold token prohibited in EP05+ ({rel}:{lineno}): {ln.strip()[:80]}")
                    if ep_num >= 16 and re.search(r'highlightColor\s*[:=]\s*["\']yellow["\']', ln):
                        errors.append(f"Yellow EvidenceHighlightCard wash prohibited in EP16+ (use highlightColor='red') at {rel}:{lineno}")
            code_clean = _strip_ts_comments(raw_text)
            combined_clean_parts.append(code_clean)
            is_chapter = "chapters" in fp.parts
            is_vertical = "verticals" in fp.parts
            if is_chapter or is_vertical:
                if not re.search(r"export\s+const\s+brollDurationFrames\s*=\s*\d+\s*;", raw_text):
                    warnings.append(f"Missing bare-integer 'export const brollDurationFrames = <INT>;' in {rel}")
                # Catch bare <HeroMetricCard beats with zero accompanying visual anchor
                for hm in _iter_jsx_tags(code_clean, re.compile(r"<HeroMetricCard\b")):
                    win = _enclosing_sequence_window(code_clean, hm.start)
                    if not VISUAL_ANCHOR_RE.search(win):
                        ln_no = code_clean[: hm.start].count("\n") + 1
                        errors.append(f"Bare HeroMetricCard beat (no visual anchor in enclosing Sequence/beat) at {rel}:{ln_no}")
            # Catch tight <RedPenWrap padY={<8}> causing stroke-over-text clipping (skip intentional x-strike)
            for rp in _iter_jsx_tags(code_clean, re.compile(r"<RedPenWrap\b")):
                if re.search(r'mode\s*=\s*["\']x-strike["\']', rp.attrs):
                    continue
                pm = re.search(r"\bpadY\s*=\s*\{\s*(\d+)\s*\}", rp.attrs)
                if pm and int(pm.group(1)) < 8:
                    pv = int(pm.group(1))
                    ln_no = code_clean[: rp.start].count("\n") + 1
                    msg = f"RedPenWrap padY={pv} < 8 (risk of stroke-over-text clip) at {rel}:{ln_no}"
                    if ep_num >= 7:
                        errors.append(msg)
                    else:
                        warnings.append(f"[legacy-{ep}] {msg}")
            # Catch multi-word / long-string <RedPenWrap mode="circle"> (use underline/highlighter instead; 0 false positives on dynamic {expr})
            for rpm in _iter_jsx_elements(code_clean, re.compile(r"<RedPenWrap\b")):
                if rpm.tag.self_closing:
                    continue
                attrs, inner = rpm.tag.attrs, rpm.body
                mode_m = re.search(r'\bmode\s*=\s*["\']([^"\']+)["\']', attrs)
                mode_val = mode_m.group(1).strip().lower() if mode_m else "circle"
                if mode_val != "circle":
                    continue
                # Strip nested JSX tags & dynamic {expr} so only static literal text is measured
                no_tags = re.sub(r"<[^>]+>", " ", inner)
                no_expr = re.sub(r"\{[^{}]*\}", " ", no_tags)
                literal = " ".join(no_expr.split())
                if not literal:
                    continue
                word_cnt = len(re.findall(r"[A-Za-z]{2,}", literal))
                if len(literal) > 18 or word_cnt >= 3:
                    ln_no = code_clean[: rpm.tag.start].count("\n") + 1
                    msg = (
                        f"RedPenWrap mode='circle' wraps long/multi-word text "
                        f"({len(literal)} chars, {word_cnt} words: '{literal[:32]}') at {rel}:{ln_no} "
                        f"— use mode='underline' or mode='highlighter'"
                    )
                    if ep_num >= 8:
                        errors.append(msg)
                    else:
                        warnings.append(f"[legacy-{ep}] {msg}")

            # EditorialBarChart right-label length guard (WARN > 14c / > 10c 9:16; ERROR > 20c / > 14c 9:16 on EP26+)
            warn_lim = 10 if is_vertical else 14
            err_lim = 14 if is_vertical else 20
            for ebc in _iter_jsx_tags(code_clean, re.compile(r"<EditorialBarChart\b")):
                ln_no = code_clean[: ebc.start].count("\n") + 1
                for dv in _collect_editorial_bar_display_values(code_clean, ebc):
                    dv_len = len(dv)
                    if dv_len > err_lim:
                        msg = (
                            f"EditorialBarChart displayValue '{dv}' ({dv_len} chars > {err_lim} cap in "
                            f"{'9:16' if is_vertical else '16:9'}) risks right-edge clip at {rel}:{ln_no}"
                        )
                        (errors if ep_num >= 26 else warnings).append(msg)
                    elif dv_len > warn_lim:
                        warnings.append(
                            f"EditorialBarChart displayValue '{dv}' ({dv_len} chars > {warn_lim} target in "
                            f"{'9:16' if is_vertical else '16:9'}) at {rel}:{ln_no}"
                        )

            # EP26+ v5.4 Dark-surface contrast, empty lower-half, early-frame & layout collision guards
            if ep_num >= 26:
                # Dark-surface contrast guard: hardcoded NBE_COLORS.red / #D7261E text directly inside <GraphPaperDesk surface="ink">
                for desk in _iter_jsx_elements(code_clean, re.compile(r"<GraphPaperDesk\b")):
                    if not re.search(r'\bsurface\s*=\s*(?:\{\s*)?["\']ink["\']', desk.tag.attrs):
                        continue
                    dark_direct = _strip_light_card_divs(desk.body)
                    for rm in DARK_RED_TEXT_RE.finditer(dark_direct):
                        ln_no = code_clean[: desk.tag.end + rm.start()].count("\n") + 1
                        errors.append(
                            f"NBE v5.4 dark-surface contrast: hardcoded red text ({rm.group(0).strip()}) "
                            f"directly inside <GraphPaperDesk surface='ink'> at {rel}:{ln_no} "
                            "— use NBE_SURFACES.ink.accentText / #FF625B / #FF524A"
                        )

                # Empty lower-half static detector
                if is_chapter:
                    for seq in _iter_jsx_elements(code_clean, re.compile(r"<Sequence\b")):
                        if re.search(r"<Sequence\b", seq.body):
                            continue
                        if not re.search(r"<GraphPaperDesk\b", seq.body):
                            continue
                        has_compact_primary = any(
                            re.search(rf"<{name}\b", seq.body) for name in COMPACT_PRIMARY_EXHIBITS
                        )
                        has_tall_flow = False
                        for mf in _iter_jsx_tags(seq.body, re.compile(r"<MarkerFlowDiagram\b")):
                            hm = re.search(r"\bheight\s*=\s*\{\s*(\d+)\s*\}", mf.attrs)
                            if hm and int(hm.group(1)) <= 560:
                                has_compact_primary = True
                            else:
                                has_tall_flow = True
                        if not has_compact_primary:
                            continue
                        has_full_height = has_tall_flow
                        if not has_full_height:
                            for comp_m in re.finditer(r"<([A-Z][A-Za-z0-9_]*)\b", seq.body):
                                cname = comp_m.group(1)
                                if cname in NON_FULL_HEIGHT_ANCHORS:
                                    continue
                                if VISUAL_ANCHOR_RE.search(cname):
                                    has_full_height = True
                                    break
                        has_lower_anchor = bool(LOWER_ANCHOR_RE.search(seq.body))
                        if not has_lower_anchor:
                            body_no_sb = _strip_source_badge_tags(seq.body)
                            for bm in re.finditer(r"\bbottom\s*(?::\s*(\d+)\b|=\s*\{\s*(\d+)\s*\})", body_no_sb):
                                bval = int(bm.group(1) or bm.group(2))
                                if 0 <= bval <= 220:
                                    has_lower_anchor = True
                                    break
                        if not has_full_height and not has_lower_anchor:
                            ln_no = code_clean[: seq.tag.start].count("\n") + 1
                            errors.append(
                                f"NBE v5.4 empty lower-half: compact exhibit in <GraphPaperDesk> Sequence lacks "
                                f"full-height exhibit or lower anchor (LowerLedgerAnchor/CutoutSpecimenStrip/ThermalReceipt/bottom<=220) at {rel}:{ln_no}"
                            )

                if is_vertical:
                    for slab in _iter_jsx_elements(code_clean, re.compile(r"<VerticalForensicSlab\b")):
                        has_bc = bool(re.search(r"\bbottomCallout\s*=", slab.tag.attrs))
                        has_kids = (not slab.tag.self_closing) and bool(slab.body.strip())
                        if not has_bc and not has_kids:
                            ln_no = code_clean[: slab.tag.start].count("\n") + 1
                            errors.append(
                                f"NBE v5.4 empty lower-half (9:16): <VerticalForensicSlab> omits both bottomCallout and children at {rel}:{ln_no}"
                            )

                # Early-frame & layout collision guards
                for tr in _iter_jsx_tags(code_clean, re.compile(r"<ThermalReceipt\b")):
                    pm = re.search(r"\bprintStartFrame\s*=\s*\{\s*(-?\d+)\s*\}", tr.attrs)
                    if pm and int(pm.group(1)) >= 0:
                        ln_no = code_clean[: tr.start].count("\n") + 1
                        errors.append(
                            f"NBE v5.4 early-frame guard: <ThermalReceipt printStartFrame={{{pm.group(1)}}}> >= 0 "
                            f"(omit or pass negative frame e.g. -18) at {rel}:{ln_no}"
                        )
                for vfs in _iter_jsx_tags(code_clean, re.compile(r"<VerticalForensicSlab\b")):
                    rm = re.search(r"\brevealStartFrame\s*=\s*\{\s*(-?\d+)\s*\}", vfs.attrs)
                    if rm and int(rm.group(1)) > 0:
                        ln_no = code_clean[: vfs.start].count("\n") + 1
                        errors.append(
                            f"NBE v5.4 early-frame guard: <VerticalForensicSlab revealStartFrame={{{rm.group(1)}}}> > 0 "
                            f"(omit or pass <= 0) at {rel}:{ln_no}"
                        )
                for sfd in _iter_jsx_elements(code_clean, re.compile(r"<SplitFootageDesk\b")):
                    if not re.search(r"\bbadgeSub\s*=", sfd.tag.attrs):
                        continue
                    for cpt in _iter_jsx_tags(sfd.body, re.compile(r"<ContrastPenTag\b")):
                        if re.search(r"\bleft\s*[:=]", cpt.attrs) and re.search(r"\bbottom\s*[:=]", cpt.attrs):
                            ln_no = code_clean[: sfd.tag.end + cpt.start].count("\n") + 1
                            errors.append(
                                f"NBE v5.4 layout collision: <SplitFootageDesk badgeSub=...> collides with bottom-left <ContrastPenTag> at {rel}:{ln_no}"
                            )
                for cs in _iter_jsx_tags(code_clean, re.compile(r"<CutoutStage\b")):
                    if re.search(r'\bmode\s*=\s*(?:\{\s*)?["\']callout-pin["\']', cs.attrs):
                        for ym in re.finditer(r"\bnoteY\s*:\s*(-?\d+)", cs.attrs):
                            if int(ym.group(1)) < 185:
                                ln_no = code_clean[: cs.start].count("\n") + 1
                                errors.append(
                                    f"NBE v5.4 layout collision: <CutoutStage mode='callout-pin'> noteY={ym.group(1)} < 185 "
                                    f"(collides with SafeKicker) at {rel}:{ln_no}"
                                )
                    if re.search(r'\bmode\s*=\s*(?:\{\s*)?["\']z-depth-sandwich["\']', cs.attrs):
                        win = _enclosing_sequence_window(code_clean, cs.start)
                        if re.search(r"<EvidenceHighlightCard\b", win):
                            ln_no = code_clean[: cs.start].count("\n") + 1
                            errors.append(
                                f"NBE v5.4 layout collision: <CutoutStage mode='z-depth-sandwich'> coexists with <EvidenceHighlightCard> at {rel}:{ln_no}"
                            )

            # Collect chapter B-roll clip refs for EP26+ diversity guard
            if is_chapter:
                ch_m = re.search(r"ch(\d+)", fp.stem, re.I)
                if ch_m:
                    ch_idx = int(ch_m.group(1))
                    ch_clips = re.findall(r"""["'](?:[^"']*/)?broll/([A-Za-z0-9_.-]+\.mp4)["']""", code_clean)
                    chapter_broll_usage[ch_idx] = (rel, ch_clips)

        # B-roll chapter diversity guard (EP26+)
        if ep_num >= 26 and chapter_broll_usage:
            sorted_chs = sorted(chapter_broll_usage)
            clip_to_chs: dict[str, list[int]] = {}
            for ch_idx in sorted_chs:
                ch_rel, ch_clips = chapter_broll_usage[ch_idx]
                counts: dict[str, int] = {}
                for c in ch_clips:
                    counts[c] = counts.get(c, 0) + 1
                dups = sorted(c for c, cnt in counts.items() if cnt > 1)
                if dups:
                    errors.append(f"NBE v5.4 B-roll diversity: within-chapter duplicate B-roll clip(s) {dups} in {ch_rel}")
                for c in sorted(counts):
                    clip_to_chs.setdefault(c, []).append(ch_idx)
            for idx in range(len(sorted_chs) - 1):
                c_a, c_b = sorted_chs[idx], sorted_chs[idx + 1]
                if c_b == c_a + 1:
                    overlap = sorted(set(chapter_broll_usage[c_a][1]) & set(chapter_broll_usage[c_b][1]))
                    if overlap:
                        errors.append(
                            f"NBE v5.4 B-roll diversity: adjacent-chapter overlap between ch{c_a:02d} and ch{c_b:02d}: {overlap}"
                        )
            for clip_name, ch_list in sorted(clip_to_chs.items()):
                if len(ch_list) > 2:
                    ch_labels = [f"ch{n:02d}" for n in ch_list]
                    warnings.append(
                        f"NBE v5.4 B-roll diversity: '{clip_name}' reused across {len(ch_list)} chapters (> 2 target): {ch_labels}"
                    )

        combined_code = "\n".join(combined_clean_parts)
        bar_uses = len(re.findall(r"<MarkerChart\b", combined_code))
        alt_charts = len(ALT_CHART_TYPES_RE.findall(combined_code))
        distinct_charts = sorted(set(ALL_CHART_TYPES_RE.findall(combined_code)))
        if ep_num >= 26:
            if len(distinct_charts) < 3:
                errors.append(
                    f"NBE v5.4 chart diversity gate: found only {len(distinct_charts)} distinct chart types (< 3 required): {distinct_charts}"
                )
        elif bar_uses >= 3 and alt_charts == 0:
            warnings.append(f"Visual diversity: {bar_uses}x MarkerChart with 0 alternate MarkerCharts.tsx types (see nbe-visual-craft/SKILL.md)")
        if not re.search(r"(NBETransitions|TransitionSeries|BeatTransitionWrap|EvidenceHighlightCard)", combined_code):
            warnings.append("Visual diversity: no NBETransitions/TransitionSeries or EvidenceHighlightCard detected (EP05+ budget)")

        # EP19+ v5.0 Studio Audio & Selective Motion Gates (strictly opt-in by episode number; EP01-EP18 unaffected)
        if ep_num >= 19:
            for m_vol in re.finditer(r"bgmUnderVoVol\s*=\s*\{\s*([0-9.]+)\s*\}", combined_code):
                if float(m_vol.group(1)) < 0.22:
                    errors.append(
                        f"NBE v5 audio floor violation: bgmUnderVoVol={m_vol.group(1)} < 0.22 in {ep} "
                        "(keep 0.25-0.30 or omit to use CinemaAudioBedNBE default 0.28)"
                    )
            if "audio/nbe_grooves/" in combined_code:
                errors.append(f"NBE v5 audio violation: legacy 'audio/nbe_grooves/' referenced in {ep} (use 'audio/nbe_studio/' CC0 studio bank)")
            broll_overlays = len(re.findall(r"<(BrollStickerPopupNBE|BrollFloatingStatChartNBE|BrollRedMarkerSpotNBE)\b", combined_code))
            if broll_overlays < 2:
                errors.append(f"NBE v5 B-roll richness gate: found {broll_overlays} B-roll overlays (< 2 required in EP19+)")
            v5_motion = len(re.findall(r"<(ForensicMapCanvas|StagedMarkerLineChart|SplitFlapCounterNBE)\b", combined_code))
            if v5_motion < 1:
                warnings.append("NBE v5 selective motion: consider adding >= 1 ForensicMapCanvas, StagedMarkerLineChart, or SplitFlapCounterNBE")

        # EP21+ v5.1/v5.2 Shorts Promo Ban, Banned Dramatic BGM, <=3 Track Cap, bgmMode="master" & Anti-Static 3D Gate
        if ep_num >= 21:
            promo_tsx_re = re.compile(
                r"(?:full\s+\d+-minute|on\s+not\s+boring\s+economics|watch\s+the\s+full|link\s+in\s+(?:bio|description)|subscribe\s+for\s+more)",
                re.I,
            )
            # Check timeline JSON for banned dramatic BGM & > 3 distinct tracks
            if tl_path.exists():
                tl_doc = json.loads(tl_path.read_text(encoding="utf-8"))
                tl_bgms: list[str] = []
                for ch in tl_doc.get("chapters") or []:
                    bsrc = str(ch.get("bgmSrc") or ch.get("bgmFile") or "").strip()
                    if bsrc:
                        tl_bgms.append(bsrc)
                        bname = Path(bsrc).name.lower()
                        if bname in BANNED_DRAMATIC_BGM_FILES:
                            errors.append(f"NBE v5.2: Banned dramatic BGM '{bsrc}' in {tl_path.name} ({ch.get('id')})")
                        if ep_num >= 22 and bname in RETIRED_NBE_BGM_FILES:
                            errors.append(f"NBE v5.2.1: Retired unapproved BGM '{bsrc}' in {tl_path.name} ({ch.get('id')}) — use 3-track bank only")
                uniq_tl_bgms = sorted(set(tl_bgms))
                if ep_num >= 23 and len(uniq_tl_bgms) > 1:
                    errors.append(
                        f"NBE v5.3 single-track BGM violation: {tl_path.name} uses {len(uniq_tl_bgms)} distinct tracks "
                        f"(EP23+ requires strictly 1 continuous BGM track per 16:9 episode): {uniq_tl_bgms}"
                    )
                elif len(uniq_tl_bgms) > 3:
                    errors.append(f"NBE v5.2: {tl_path.name} uses {len(uniq_tl_bgms)} distinct BGM tracks (> 3 cap; prefer 1-2): {uniq_tl_bgms}")
                elif len(uniq_tl_bgms) == 3:
                    warnings.append(f"NBE v5.2: {tl_path.name} uses 3 distinct BGM tracks (prefer 1-2)")
                if ep_num >= 23:
                    ch_wpms: list[tuple[str, float]] = []
                    for ch in tl_doc.get("chapters") or []:
                        cid = str(ch.get("id") or "ch?")
                        cwpm = ch.get("wpm")
                        if cwpm is None:
                            w_cnt = len(ch.get("words") or [])
                            vdur = float(ch.get("voDurationSec") or 0.0)
                            if w_cnt > 0 and vdur > 0.5:
                                cwpm = round(w_cnt / (vdur / 60.0), 1)
                        if cwpm is not None:
                            wf = float(cwpm)
                            ch_wpms.append((cid, wf))
                            if not (180.0 <= wf <= 204.0):
                                errors.append(
                                    f"NBE v5.3 VO tempo lock: {tl_path.name} {cid} WPM {wf:.1f} outside 180-204 band (target 192)"
                                )
                    if len(ch_wpms) >= 2:
                        vals = [v for _, v in ch_wpms]
                        spread = round(max(vals) - min(vals), 1)
                        if spread > 12.0:
                            errors.append(
                                f"NBE v5.3 VO tempo spread violation: {tl_path.name} chapter WPM spread {spread:.1f} > 12.0 max "
                                f"(min={min(vals):.1f}, max={max(vals):.1f})"
                            )
                        for idx in range(1, len(ch_wpms)):
                            jump = round(abs(ch_wpms[idx][1] - ch_wpms[idx - 1][1]), 1)
                            if jump > 10.0:
                                errors.append(
                                    f"NBE v5.3 VO chapter tempo jump: {ch_wpms[idx - 1][0]} ({ch_wpms[idx - 1][1]:.1f}) -> "
                                    f"{ch_wpms[idx][0]} ({ch_wpms[idx][1]:.1f}) delta {jump:.1f} > 10.0 WPM"
                                )
                if ep_num >= 35:
                    tl_chapters = tl_doc.get("chapters") or []
                    total_dur = float(
                        tl_doc.get("totalDurationSec")
                        or sum(float(c.get("durationSec") or c.get("voDurationSec") or 0.0) for c in tl_chapters)
                    )
                    if total_dur > 0.0 and total_dur < 510.0:
                        errors.append(
                            f"NBE v5.5 mid-roll duration floor: {tl_path.name} total runtime {total_dur:.1f}s < 510.0s "
                            f"(8m 30s floor protects YouTube's 8:00 mid-roll threshold; target 1600-1800w @ 192 WPM)"
                        )
                if ep_num >= 22 and tl_bgms:
                    prev_ep_id, prev_opener = _prev_completed_bgm_opener(ep_num)
                    curr_opener = Path(tl_bgms[0]).name.lower()
                    if prev_opener and curr_opener == prev_opener:
                        errors.append(
                            f"NBE v5.2.1: Cross-episode BGM rotation repeat — {ep} Act-1 opener '{curr_opener}' "
                            f"repeats previous episode {prev_ep_id} (rotate to a different track from the 3-track bank)"
                        )

            # Also scan verticals timeline JSON for banned dramatic BGM (and retired tracks on ep >= 22)
            vtl_path = ROOT_DIR / "src" / "data" / f"{ep}_verticals_timeline.json"
            if vtl_path.exists():
                vtl_doc = json.loads(vtl_path.read_text(encoding="utf-8"))
                for vch in vtl_doc.get("verticals") or vtl_doc.get("chapters") or []:
                    vbsrc = str(vch.get("bgmSrc") or vch.get("bgmFile") or "").strip()
                    vbname = Path(vbsrc).name.lower() if vbsrc else ""
                    if vbname in BANNED_DRAMATIC_BGM_FILES:
                        errors.append(f"NBE v5.2: Banned dramatic BGM '{vbsrc}' in {vtl_path.name} ({vch.get('id')})")
                    if ep_num >= 22 and vbname in RETIRED_NBE_BGM_FILES:
                        errors.append(f"NBE v5.2.1: Retired unapproved BGM '{vbsrc}' in {vtl_path.name} ({vch.get('id')}) — use 3-track bank only")

            for fp in tsx_files:
                rel = fp.relative_to(ROOT_DIR).as_posix()
                vtxt = fp.read_text(encoding="utf-8", errors="ignore")
                vcode = _strip_ts_comments(vtxt)
                for bfile in BANNED_DRAMATIC_BGM_FILES:
                    if bfile in vcode:
                        errors.append(f"NBE v5.2: Banned dramatic BGM '{bfile}' referenced in {rel}")
                if ep_num >= 22:
                    for rfile in RETIRED_NBE_BGM_FILES:
                        if rfile in vcode:
                            errors.append(f"NBE v5.2.1: Retired unapproved BGM '{rfile}' referenced in {rel} — use 3-track bank only")
                if "chapters" in fp.parts:
                    for bed_tag in _iter_jsx_tags(vcode, re.compile(r"<CinemaAudioBedNBE\b")):
                        if not re.search(r'\bbgmMode\s*=\s*["\']master["\']', bed_tag.attrs):
                            errors.append(
                                f'NBE v5.2: 16:9 chapter {rel} must pass bgmMode="master" on <CinemaAudioBedNBE> '
                                "so master_v5_singlepass.py mixes seamless continuous BGM with 0 chapter seams"
                            )
                    # Anti-Static 3D Diorama Gate: > 210f continuous diorama hold (or unresolved non-literal chapter hold)
                    # must mount editorialLayer / DioramaEditorialLayer / timed kinetic overlays.
                    const_ints: dict[str, int] = {
                        cm.group(1): int(cm.group(2))
                        for cm in re.finditer(r"\bconst\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(\d+)\s*;", vcode)
                    }
                    for dio_tag in _iter_jsx_tags(vcode, re.compile(r"<[A-Za-z0-9_]*Diorama\b")):
                        tag = dio_tag.text
                        win = _enclosing_sequence_window(vcode, dio_tag.start)
                        sw_expr_m = re.search(r"\bsweepDurationFrames\s*=\s*\{([^}]+)\}", dio_tag.attrs)
                        dur_expr_m = re.search(r"\bdurationInFrames\s*=\s*\{([^}]+)\}", win)

                        def _resolve_frames(expr: str | None) -> int | None:
                            if not expr:
                                return None
                            raw = expr.strip()
                            if raw.isdigit():
                                return int(raw)
                            if raw in const_ints:
                                return const_ints[raw]
                            return None

                        sw_val = _resolve_frames(sw_expr_m.group(1) if sw_expr_m else None)
                        dur_val = _resolve_frames(dur_expr_m.group(1) if dur_expr_m else None)
                        known_vals = [v for v in (sw_val, dur_val) if v is not None]
                        has_unresolved_expr = (
                            (sw_expr_m is not None and sw_val is None)
                            or (dur_expr_m is not None and dur_val is None)
                        )
                        is_long_hold = (max(known_vals) > 210) if known_vals else has_unresolved_expr
                        if has_unresolved_expr and not (known_vals and max(known_vals) <= 210 and sw_val is not None and dur_val is not None):
                            is_long_hold = True
                        hold_label = f"{max(known_vals)}f" if known_vals else "dynamic"
                        has_editorial = bool(
                            re.search(r"\beditorialLayer\s*=|<DioramaEditorialLayer\b", tag)
                            or re.search(r"<(DioramaEditorialLayer|RedPenArrow|RedPenNote|BrollStickerPopupNBE|BrollFloatingStatChartNBE)\b", win)
                        )
                        if is_long_hold and not has_editorial:
                            ln_no = vcode[: dio_tag.start].count("\n") + 1
                            errors.append(
                                f"NBE v5.2: Static 3D diorama hold ({hold_label} > 210f) missing editorialLayer / DioramaEditorialLayer at {rel}:{ln_no}"
                            )
                if "verticals" not in fp.parts:
                    continue
                pm = promo_tsx_re.search(vtxt)
                if pm:
                    errors.append(
                        f"NBE v5.1 Shorts promo end-card banned in {rel}: '{pm.group(0)}' "
                        "(end on payoff/loop seam with zero channel promo card)"
                    )
                if not re.search(r"<(BrollStickerPopupNBE|BrollFloatingStatChartNBE|BrollRedMarkerSpotNBE)\b", vtxt):
                    warnings.append(f"NBE v5.1 Shorts B-roll richness: {rel} has 0 BrollOverlayKitNBE overlays")

    # 6. B-roll manifest, banned Pixabay IDs, freshness of broll_verify.jpg & active size ceiling
    broll_dir = ROOT_DIR / "public" / "media" / ep / "broll"
    manifest = broll_dir / "broll_manifest.json"
    vault_manifest = broll_dir / "vault_manifest.json"
    if not manifest.exists():
        warnings.append(f"Missing {manifest.relative_to(ROOT_DIR)}")
    for meta_name in ("broll_manifest.json", "credits.json"):
        meta_fp = broll_dir / meta_name
        if meta_fp.exists():
            meta_txt = meta_fp.read_text(encoding="utf-8", errors="ignore").lower()
            for pid in sorted(banned_pids):
                num_only = pid.replace("pixabay_", "")
                if pid in meta_txt or (num_only.isdigit() and re.search(rf'"id"\s*:\s*"?{num_only}"?\b', meta_txt)):
                    errors.append(f"Banned Pixabay ID '{pid}' found in {meta_fp.relative_to(ROOT_DIR).as_posix()}")
    if not vault_manifest.exists() and broll_dir.exists():
        mp4s = list(broll_dir.glob("*.mp4"))
        total_mb = sum(p.stat().st_size for p in mp4s) / (1024 * 1024)
        if total_mb > 45.0:
            errors.append(f"Active B-roll exceeds 45 MB cap: {total_mb:.2f} MB in {broll_dir.relative_to(ROOT_DIR)}")
        elif total_mb > 40.0:
            warnings.append(f"Active B-roll nearing 40 MB target: {total_mb:.2f} MB")
        if mp4s:
            verify_jpg = ROOT_DIR / "out" / f"{ep}_broll_verify.jpg"
            newest_mp4 = max(p.stat().st_mtime for p in mp4s)
            if not verify_jpg.exists():
                warnings.append(f"Missing {verify_jpg.relative_to(ROOT_DIR)} (generate full-res B-roll screening sheet before Gate B)")
            elif verify_jpg.stat().st_mtime < newest_mp4:
                errors.append(f"Stale {verify_jpg.relative_to(ROOT_DIR)} (older than newest MP4 in {broll_dir.relative_to(ROOT_DIR)}) — regenerate after swapping clips")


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
