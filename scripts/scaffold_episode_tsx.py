#!/usr/bin/env python3
"""Not Boring Economics v5.4 — Deterministic Episode TSX Scaffolder & B-Roll/Chart Planner.

Generates thin episode wrappers (re-exporting src/lib/episodeHelpers.ts), entry.ts,
EpXXThumbnails.tsx (skipping existing source files unless --force), and emits
out/<ep>_tsx_plan.json pre-allocating all B-roll clips (0 within-chapter dupes,
0 adjacent-chapter overlap, <= 2 chapters/clip) and >= 5 distinct chart types.

Usage:
  python3 scripts/scaffold_episode_tsx.py --episode ep26
  python3 scripts/scaffold_episode_tsx.py --episode ep25 --dry-run
  python3 scripts/scaffold_episode_tsx.py --episode ep26 --force
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent

# Ordered editorial chart rotation ensuring >= 5 distinct chart types across 7 chapters
CHAPTER_CHART_SLOTS: tuple[tuple[str, ...], ...] = (
    ("EditorialBarChart", "StagedMarkerLineChart"),
    ("MarkerWaterfallChart", "EditorialBarChart"),
    ("StagedMarkerLineChart", "MarkerFlowDiagram"),
    ("ForensicMapCanvas", "MarkerSplitBar"),
    ("MarkerFlowDiagram", "EditorialBarChart"),
    ("MarkerSplitBar", "MarkerDonutChart"),
    ("MarkerDonutChart", "EditorialBarChart"),
)


def _slice_subshots(beat_id: str, duration_frames: int, max_len: int) -> list[dict[str, Any]]:
    total = max(1, int(duration_frames))
    if total <= max_len:
        return [{"id": f"{beat_id}_s01", "startFrame": 0, "durationFrames": total}]
    count = (total + max_len - 1) // max_len
    base = total // count
    rem = total - base * count
    out: list[dict[str, Any]] = []
    cursor = 0
    for i in range(count):
        dur = base + (1 if i < rem else 0)
        out.append({"id": f"{beat_id}_s{i + 1:02d}", "startFrame": cursor, "durationFrames": dur})
        cursor += dur
    return out


def _load_broll_pool(ep: str) -> list[dict[str, Any]]:
    broll_dir = ROOT_DIR / "public" / "media" / ep / "broll"
    manifest = broll_dir / "broll_manifest.json"
    pool: list[dict[str, Any]] = []
    if manifest.exists():
        doc = json.loads(manifest.read_text(encoding="utf-8"))
        for c in doc.get("clips") or []:
            sp = str(c.get("staticPath") or "").strip()
            if not sp:
                fname = Path(str(c.get("file") or "")).name
                if fname:
                    sp = f"media/{ep}/broll/{fname}"
            if sp:
                pool.append({
                    "staticPath": sp,
                    "fileName": Path(sp).name,
                    "durationSec": float(c.get("durationSec") or 0.0),
                    "meanLuma": float(c.get("meanLuma") or 0.0),
                    "id": str(c.get("id") or ""),
                })
    if not pool and broll_dir.exists():
        for mp4 in sorted(broll_dir.glob("*.mp4")):
            pool.append({
                "staticPath": f"media/{ep}/broll/{mp4.name}",
                "fileName": mp4.name,
                "durationSec": 0.0,
                "meanLuma": 0.0,
                "id": mp4.stem,
            })
    return pool


def _allocate_chapter_broll(pool: list[dict[str, Any]], num_chapters: int) -> list[list[str]]:
    """Pre-allocate B-roll clips across chapters with 0 within-ch dupes, 0 adjacent overlap, <= 2 ch/clip."""
    n_clips = len(pool)
    if n_clips == 0 or num_chapters == 0:
        return [[] for _ in range(num_chapters)]

    # Each clip can appear in at most 2 chapters, and adjacent chapters must be disjoint (k_i + k_{i+1} <= n_clips).
    max_per_ch = min(5, max(1, n_clips // 2))
    total_budget = min(2 * n_clips, max_per_ch * num_chapters)
    base_k = total_budget // num_chapters
    rem = total_budget - base_k * num_chapters
    targets = [base_k + (1 if i < rem else 0) for i in range(num_chapters)]

    usage: dict[str, int] = {c["staticPath"]: 0 for c in pool}
    last_ch: dict[str, int] = {c["staticPath"]: -99 for c in pool}
    idx_map: dict[str, int] = {c["staticPath"]: i for i, c in enumerate(pool)}
    paths = [c["staticPath"] for c in pool]

    allocs: list[list[str]] = []
    prev_set: set[str] = set()
    for ch_i in range(num_chapters):
        want = targets[ch_i]
        eligible = [p for p in paths if usage[p] < 2 and p not in prev_set]
        eligible.sort(key=lambda p: (usage[p], last_ch[p], idx_map[p]))
        chosen = eligible[:want]
        for p in chosen:
            usage[p] += 1
            last_ch[p] = ch_i
        allocs.append(chosen)
        prev_set = set(chosen)
    return allocs


def _allocate_vertical_broll(pool: list[dict[str, Any]], num_verticals: int) -> list[list[str]]:
    """Assign unique non-repeating B-roll clips per vertical Short, staggered across Shorts."""
    paths = [c["staticPath"] for c in pool]
    n_clips = len(paths)
    if n_clips == 0 or num_verticals == 0:
        return [[] for _ in range(num_verticals)]
    per_short = min(8, n_clips)
    allocs: list[list[str]] = []
    for v_i in range(num_verticals):
        offset = (v_i * (n_clips // max(1, num_verticals))) % n_clips
        rotated = paths[offset:] + paths[:offset]
        allocs.append(rotated[:per_short])
    return allocs


def _render_chapter_helpers(ep: str, chapters: list[dict[str, Any]]) -> str:
    ep_upper = ep.upper()
    ep_cap = ep.capitalize()
    comp_lines = [f'  {c["id"]}: "{c["compId"]}",' for c in chapters]
    return "\n".join([
        f'import timelineRaw from "../../../data/{ep}_timeline.json";',
        'import { createChapterHelpers } from "../../../lib/episodeHelpers";',
        "",
        "export type {",
        "  BeatSpec,",
        "  ChapterTimeline,",
        "  EpisodeTimeline,",
        "  PauseBloomWindow,",
        "  SfxCue,",
        "  SubBeatSpec,",
        "  WordTiming,",
        '} from "../../../lib/episodeHelpers";',
        "",
        f"export const {ep_upper}_CHAPTER_COMP_IDS: Record<string, string> = {{",
        *comp_lines,
        "};",
        "",
        "const helpers = createChapterHelpers(timelineRaw);",
        f"export const {ep_upper}_TIMELINE = helpers.timeline;",
        f"export const get{ep_cap}Chapter = helpers.getChapter;",
        "export const { getBeat, sliceSubShots, wordCueLocal, buildBeatSfx, buildBeatBlooms } = helpers;",
        "",
    ])


def _render_vertical_helpers(ep: str, verticals: list[dict[str, Any]]) -> str:
    ep_upper = ep.upper()
    ep_cap = ep.capitalize()
    comp_lines = [f'  {v["id"]}: "{v["compId"]}",' for v in verticals]
    return "\n".join([
        f'import timelineRaw from "../../../data/{ep}_verticals_timeline.json";',
        'import { createVerticalHelpers } from "../../../lib/episodeHelpers";',
        "",
        "export type {",
        "  BeatSpec,",
        "  PauseBloomWindow,",
        "  SfxCue,",
        "  SubBeatSpec,",
        "  VerticalPackTimeline,",
        "  VerticalTimeline,",
        "  WordTiming,",
        '} from "../../../lib/episodeHelpers";',
        "",
        f"export const {ep_upper}_VERTICAL_COMP_IDS: Record<string, string> = {{",
        *comp_lines,
        "};",
        "",
        "const helpers = createVerticalHelpers(timelineRaw);",
        f"export const {ep_upper}_VERTICALS_TIMELINE = helpers.timeline;",
        f"export const get{ep_cap}Vertical = helpers.getVertical;",
        "export const { getVBeat, sliceVSubShots, vWordCueLocal, buildVerticalSfx, buildVerticalBlooms } = helpers;",
        "",
    ])


def _render_thumbnails(ep: str) -> str:
    ep_cap = ep.capitalize()
    return "\n".join([
        'import React from "react";',
        'import { AbsoluteFill, Img, staticFile } from "remotion";',
        "",
        f"export const {ep_cap}ThumbA: React.FC = () => (",
        "  <AbsoluteFill>",
        "    <Img",
        f'      src={{staticFile("media/{ep}/{ep_cap}_Thumb_A.png")}}',
        '      style={{ width: "100%", height: "100%", objectFit: "cover" }}',
        "    />",
        "  </AbsoluteFill>",
        ");",
        "",
    ])


def _render_entry(ep: str, chapters: list[dict[str, Any]], verticals: list[dict[str, Any]]) -> str:
    ep_upper = ep.upper()
    ep_cap = ep.capitalize()
    ch_imports = [f'import {{ {c["compId"]} }} from "./chapters/{c["compId"]}";' for c in chapters]
    vt_imports = [f'import {{ {v["compId"]} }} from "./verticals/{v["compId"]}";' for v in verticals]
    ch_rows = [f'  {{ id: "{c["id"]}", comp: {c["compId"]} }},' for c in chapters]
    vt_rows = [f'  {{ id: "{v["id"]}", comp: {v["compId"]} }},' for v in verticals]

    lines = [
        'import React from "react";',
        'import { Composition, Folder, Still, registerRoot } from "remotion";',
        f'import {{ {ep_cap}ThumbA }} from "./{ep_cap}Thumbnails";',
        *ch_imports,
        f'import {{ {ep_upper}_CHAPTER_COMP_IDS, get{ep_cap}Chapter }} from "./chapters/chapterHelpers";',
    ]
    if verticals:
        lines.extend([
            *vt_imports,
            f'import {{ {ep_upper}_VERTICAL_COMP_IDS, get{ep_cap}Vertical }} from "./verticals/verticalHelpers";',
        ])
    lines.extend([
        "",
        "const CHAPTER_COMPS: Array<{ id: string; comp: React.FC }> = [",
        *ch_rows,
        "];",
        "",
    ])
    if verticals:
        lines.extend([
            "const VERTICAL_COMPS: Array<{ id: string; comp: React.FC }> = [",
            *vt_rows,
            "];",
            "",
        ])
    lines.extend([
        f"export const {ep_cap}Compositions: React.FC = () =>",
        "  React.createElement(",
        "    Folder,",
        f'    {{ name: "NotBoringEconomics-{ep_upper}" }},',
        "    ...CHAPTER_COMPS.map(({ id, comp }) => {",
        f"      const ch = get{ep_cap}Chapter(id);",
        f"      const compId = ch.compId || {ep_upper}_CHAPTER_COMP_IDS[id];",
        "      return React.createElement(Composition, {",
        "        key: compId,",
        "        id: compId,",
        "        component: comp,",
        "        durationInFrames: ch.durationFrames,",
        "        fps: 30,",
        "        width: 1920,",
        "        height: 1080,",
        "      });",
        "    }),",
    ])
    if verticals:
        lines.extend([
            "    ...VERTICAL_COMPS.map(({ id, comp }) => {",
            f"      const v = get{ep_cap}Vertical(id);",
            f"      const compId = v.compId || {ep_upper}_VERTICAL_COMP_IDS[id];",
            "      return React.createElement(Composition, {",
            "        key: compId,",
            "        id: compId,",
            "        component: comp,",
            "        durationInFrames: v.durationFrames,",
            "        fps: 30,",
            "        width: 1080,",
            "        height: 1920,",
            "      });",
            "    }),",
        ])
    lines.extend([
        "    React.createElement(Still, {",
        f'      id: "{ep_cap}ThumbA",',
        f"      component: {ep_cap}ThumbA,",
        "      width: 1280,",
        "      height: 720,",
        "    }),",
        "  );",
        "",
        f"registerRoot({ep_cap}Compositions);",
        "",
    ])
    return "\n".join(lines)


def _write_or_plan(path: Path, content: str, *, dry_run: bool, force: bool, always_overwrite: bool = False) -> str:
    existed = path.exists()
    if existed and not force and not always_overwrite:
        return "skipped_exists"
    if dry_run:
        return "would_overwrite" if existed else "would_create"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    return "overwritten" if existed else "created"


def build_tsx_plan(
    ep: str,
    tl: dict[str, Any],
    vtl: dict[str, Any] | None,
    pool: list[dict[str, Any]],
    rnd_brief: dict[str, Any] | None,
) -> dict[str, Any]:
    chapters = tl.get("chapters") or []
    verticals = (vtl.get("verticals") or []) if vtl else []
    ch_broll = _allocate_chapter_broll(pool, len(chapters))
    vt_broll = _allocate_vertical_broll(pool, len(verticals))

    ch_plans: list[dict[str, Any]] = []
    all_charts: set[str] = set()
    clip_ch_counts: dict[str, int] = {}
    within_ch_dups = 0
    adjacent_overlaps = 0
    prev_broll: set[str] = set()

    for idx, ch in enumerate(chapters):
        clips = ch_broll[idx]
        if len(clips) != len(set(clips)):
            within_ch_dups += len(clips) - len(set(clips))
        if idx > 0 and (set(clips) & prev_broll):
            adjacent_overlaps += len(set(clips) & prev_broll)
        prev_broll = set(clips)
        for c in set(clips):
            clip_ch_counts[c] = clip_ch_counts.get(c, 0) + 1

        charts = list(CHAPTER_CHART_SLOTS[idx % len(CHAPTER_CHART_SLOTS)])
        all_charts.update(charts)
        beats_plan = [
            {
                "id": b.get("id"),
                "role": b.get("role"),
                "startFrame": int(b.get("startFrame") or 0),
                "endFrame": int(b.get("endFrame") or 0),
                "durationFrames": int(b.get("durationFrames") or 0),
                "subShots": _slice_subshots(str(b.get("id") or "b"), int(b.get("durationFrames") or 1), 136),
            }
            for b in (ch.get("beats") or [])
        ]
        ch_plans.append({
            "id": ch.get("id"),
            "compId": ch.get("compId"),
            "title": ch.get("title"),
            "durationFrames": int(ch.get("durationFrames") or 0),
            "durationSec": float(ch.get("durationSec") or 0.0),
            "brollClips": clips,
            "assignedCharts": charts,
            "beats": beats_plan,
        })

    vt_plans: list[dict[str, Any]] = []
    within_vt_dups = 0
    for idx, v in enumerate(verticals):
        clips = vt_broll[idx]
        if len(clips) != len(set(clips)):
            within_vt_dups += len(clips) - len(set(clips))
        beats_plan = [
            {
                "id": b.get("id"),
                "role": b.get("role"),
                "startFrame": int(b.get("startFrame") or 0),
                "endFrame": int(b.get("endFrame") or 0),
                "durationFrames": int(b.get("durationFrames") or 0),
                "subShots": _slice_subshots(str(b.get("id") or "b"), int(b.get("durationFrames") or 1), 92),
            }
            for b in (v.get("beats") or [])
        ]
        vt_plans.append({
            "id": v.get("id"),
            "compId": v.get("compId"),
            "title": v.get("title"),
            "durationFrames": int(v.get("durationFrames") or 0),
            "durationSec": float(v.get("durationSec") or 0.0),
            "brollClips": clips,
            "beats": beats_plan,
        })

    return {
        "episode": ep,
        "title": (rnd_brief or {}).get("title") or tl.get("title") or "",
        "pillar": (rnd_brief or {}).get("pillar") or "",
        "bgmActs": (rnd_brief or {}).get("bgmActs") or sorted({str(c.get("bgmSrc") or "") for c in chapters if c.get("bgmSrc")}),
        "innovationBet": (rnd_brief or {}).get("innovationBet"),
        "brollPoolCount": len(pool),
        "brollPool": pool,
        "chapters": ch_plans,
        "verticals": vt_plans,
        "validation": {
            "withinChapterDuplicates": within_ch_dups,
            "adjacentChapterOverlaps": adjacent_overlaps,
            "maxChaptersPerClip": max(clip_ch_counts.values()) if clip_ch_counts else 0,
            "withinVerticalDuplicates": within_vt_dups,
            "distinctChartCount": len(all_charts),
            "distinctChartTypes": sorted(all_charts),
        },
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="NBE v5.4 Episode TSX Scaffolder & B-Roll/Chart Planner")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep26")
    ap.add_argument("--dry-run", action="store_true", help="Preview scaffold actions & plan without writing files")
    ap.add_argument("--force", action="store_true", help="Overwrite existing scaffolded TS/TSX files")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    if not re.match(r"^ep\d+$", ep):
        raise SystemExit(f"Invalid --episode '{ep}' (expected epXX)")

    tl_path = ROOT_DIR / "src" / "data" / f"{ep}_timeline.json"
    if not tl_path.exists():
        raise SystemExit(f"Missing timeline: {tl_path.relative_to(ROOT_DIR)}")
    tl = json.loads(tl_path.read_text(encoding="utf-8"))

    vtl_path = ROOT_DIR / "src" / "data" / f"{ep}_verticals_timeline.json"
    vtl = json.loads(vtl_path.read_text(encoding="utf-8")) if vtl_path.exists() else None

    rnd_path = ROOT_DIR / "out" / f"{ep}_rnd_brief.json"
    rnd_brief = json.loads(rnd_path.read_text(encoding="utf-8")) if rnd_path.exists() else None

    pool = _load_broll_pool(ep)
    chapters = tl.get("chapters") or []
    verticals = (vtl.get("verticals") or []) if vtl else []

    ep_dir = ROOT_DIR / "src" / "episodes" / ep
    ep_cap = ep.capitalize()
    actions: dict[str, str] = {}

    ch_helpers_path = ep_dir / "chapters" / "chapterHelpers.ts"
    actions[ch_helpers_path.relative_to(ROOT_DIR).as_posix()] = _write_or_plan(
        ch_helpers_path,
        _render_chapter_helpers(ep, chapters),
        dry_run=args.dry_run,
        force=args.force,
    )

    if verticals:
        vt_helpers_path = ep_dir / "verticals" / "verticalHelpers.ts"
        actions[vt_helpers_path.relative_to(ROOT_DIR).as_posix()] = _write_or_plan(
            vt_helpers_path,
            _render_vertical_helpers(ep, verticals),
            dry_run=args.dry_run,
            force=args.force,
        )

    thumbs_path = ep_dir / f"{ep_cap}Thumbnails.tsx"
    actions[thumbs_path.relative_to(ROOT_DIR).as_posix()] = _write_or_plan(
        thumbs_path,
        _render_thumbnails(ep),
        dry_run=args.dry_run,
        force=args.force,
    )

    entry_path = ep_dir / "entry.ts"
    actions[entry_path.relative_to(ROOT_DIR).as_posix()] = _write_or_plan(
        entry_path,
        _render_entry(ep, chapters, verticals),
        dry_run=args.dry_run,
        force=args.force,
    )

    plan = build_tsx_plan(ep, tl, vtl, pool, rnd_brief)
    plan_path = ROOT_DIR / "out" / f"{ep}_tsx_plan.json"
    actions[plan_path.relative_to(ROOT_DIR).as_posix()] = _write_or_plan(
        plan_path,
        json.dumps(plan, indent=2) + "\n",
        dry_run=args.dry_run,
        force=args.force,
        always_overwrite=True,
    )

    summary = {
        "ok": True,
        "episode": ep,
        "dryRun": args.dry_run,
        "force": args.force,
        "files": actions,
        "planSummary": {
            "brollPoolCount": plan["brollPoolCount"],
            "chapterCount": len(plan["chapters"]),
            "verticalCount": len(plan["verticals"]),
            "chapterBrollCounts": {c["id"]: len(c["brollClips"]) for c in plan["chapters"]},
            "verticalBrollCounts": {v["id"]: len(v["brollClips"]) for v in plan["verticals"]},
            "validation": plan["validation"],
        },
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
