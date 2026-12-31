#!/usr/bin/env python3
"""Not Boring Economics v5.4 — Compact (<2 KB) Timeline Summary CLI.

Summarizes `src/data/<ep>_timeline.json` & `src/data/<ep>_verticals_timeline.json`
without dumping 11,000-line word arrays so Wave 3 parallel TSX workers stay lean.

Usage:
  python3 scripts/timeline_summary.py --episode ep25
  python3 scripts/timeline_summary.py --episode ep25 --ids ch01,ch02,ch03 --out out/w1_timeline.json
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent


def _pack_items(items: list[dict[str, Any]], only_ids: set[str] | None = None) -> list[dict[str, Any]]:
    packed: list[dict[str, Any]] = []
    for item in items:
        cid = str(item.get("id") or "")
        if only_ids and cid.lower() not in only_ids:
            continue
        entry: dict[str, Any] = {
            "id": cid,
            "durationSec": round(float(item.get("durationSec") or 0.0), 1),
            "durationFrames": int(item.get("durationFrames") or 0),
            "beats": [
                [
                    str(b.get("id") or ""),
                    int(b.get("startFrame") or 0),
                    int(b.get("endFrame") or 0),
                    int(b.get("durationFrames") or 0),
                ]
                for b in (item.get("beats") or [])
            ],
        }
        dips = item.get("silenceDipsSec") or []
        if dips:
            entry["silenceDipsSec"] = [round(float(x), 2) if isinstance(x, (int, float)) else x for x in dips]
        packed.append(entry)
    return packed


def build_timeline_summary(
    episode: str,
    root_dir: Path = ROOT_DIR,
    only_ids: set[str] | None = None,
) -> dict[str, Any]:
    ep_low = episode.strip().lower()
    t1_path = root_dir / "src" / "data" / f"{ep_low}_timeline.json"
    t2_path = root_dir / "src" / "data" / f"{ep_low}_verticals_timeline.json"
    if not t1_path.exists() and not t2_path.exists():
        raise FileNotFoundError(f"Timeline JSON not found for {ep_low} in src/data/")

    t1 = json.loads(t1_path.read_text(encoding="utf-8")) if t1_path.exists() else {}
    t2 = json.loads(t2_path.read_text(encoding="utf-8")) if t2_path.exists() else {}
    return {
        "episode": ep_low,
        "beatFields": ["id", "startFrame", "endFrame", "durationFrames"],
        "chapters": _pack_items(t1.get("chapters") or [], only_ids),
        "verticals": _pack_items(t2.get("verticals") or [], only_ids),
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="NBE v5.4 Compact (<2 KB) Timeline Summary CLI")
    ap.add_argument("--episode", required=True, help="Episode ID (e.g., ep25)")
    ap.add_argument("--ids", default="", help="Optional comma-separated filter (e.g., ch01,ch02,short1)")
    ap.add_argument("--out", type=Path, default=None, help="Optional output JSON path")
    args = ap.parse_args()

    only = {s.strip().lower() for s in args.ids.split(",") if s.strip()} or None
    summary = build_timeline_summary(args.episode, ROOT_DIR, only)
    payload = json.dumps(summary, ensure_ascii=False, separators=(",", ":")) + "\n"
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(payload, encoding="utf-8")
    sys.stdout.write(payload)


if __name__ == "__main__":
    main()
