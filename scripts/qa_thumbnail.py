#!/usr/bin/env python3
"""Not Boring Economics — Direct Nano Banana Thumbnail Normalizer & QA Gate.

Normalizes any generated image to exact 1280x720 PNG, generates 320x180 & 160x90
mobile feed previews plus a 140x44 bottom-right YouTube timestamp safe-zone overlay,
and optionally installs to Final/Thumbnails/EpXX_Thumb_A_v5.png + Final/EpXX_Thumb_A.png.

Usage:
  py scripts/qa_thumbnail.py --episode ep02 --src path/to/gen.png --label OptA --out-dir out/thumb_options
  py scripts/qa_thumbnail.py --episode ep02 --src path/to/winner.png --install
"""

from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path
from PIL import Image, ImageDraw

ROOT_DIR = Path(__file__).resolve().parent.parent
TARGET_W, TARGET_H = 1280, 720


def draw_dashed_rect(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    color: tuple[int, int, int, int],
    width: int = 3,
    dash: int = 10,
    gap: int = 6,
) -> None:
    x0, y0, x1, y1 = box
    step = dash + gap
    for x in range(x0, x1, step):
        draw.line([(x, y0), (min(x + dash, x1), y0)], fill=color, width=width)
        draw.line([(x, y1), (min(x + dash, x1), y1)], fill=color, width=width)
    for y in range(y0, y1, step):
        draw.line([(x0, y), (x0, min(y + dash, y1))], fill=color, width=width)
        draw.line([(x1, y), (x1, min(y + dash, y1))], fill=color, width=width)


def normalize_16x9(src: Path) -> Image.Image:
    im = Image.open(src).convert("RGB")
    w, h = im.size
    target_ratio = TARGET_W / TARGET_H
    cur_ratio = w / h
    if abs(cur_ratio - target_ratio) > 0.01:
        if cur_ratio > target_ratio:
            new_w = round(h * target_ratio)
            left = (w - new_w) // 2
            im = im.crop((left, 0, left + new_w, h))
        else:
            new_h = round(w / target_ratio)
            top = (h - new_h) // 2
            im = im.crop((0, top, w, top + new_h))
    if im.size != (TARGET_W, TARGET_H):
        im = im.resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)
    return im


def main() -> None:
    ap = argparse.ArgumentParser(description="Normalize & QA NBE 16:9 YouTube Thumbnails")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep02")
    ap.add_argument("--src", required=True, type=Path, help="Source image path")
    ap.add_argument("--label", default="", help="Optional label suffix, e.g. OptA")
    ap.add_argument("--out-dir", type=Path, default=None, help="Output directory for QA images")
    ap.add_argument("--install", action="store_true", help="Copy normalized PNG to Final/ targets")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    ep_cap = ep[:1].upper() + ep[1:]
    label_part = f"_{args.label.strip()}" if args.label.strip() else ""
    out_dir = args.out_dir if args.out_dir else ROOT_DIR / "out" / f"thumb_qa_{ep}"
    out_dir.mkdir(parents=True, exist_ok=True)

    im = normalize_16x9(args.src)
    full_path = out_dir / f"{ep_cap}_Thumb{label_part}_1280x720.png"
    p320 = out_dir / f"{ep_cap}_thumb{label_part}_320x180.png"
    p160 = out_dir / f"{ep_cap}_thumb{label_part}_160x90.png"
    psafe = out_dir / f"{ep_cap}_thumb{label_part}_safe_check.png"

    im.save(full_path, format="PNG")
    im.resize((320, 180), Image.Resampling.LANCZOS).save(p320, format="PNG")
    im.resize((160, 90), Image.Resampling.LANCZOS).save(p160, format="PNG")

    safe = im.convert("RGBA")
    ov = Image.new("RGBA", safe.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    d.rectangle([1040, 610, 1280, 720], fill=(215, 38, 30, 52))
    draw_dashed_rect(d, (1040, 610, 1278, 718), (255, 255, 255, 190), width=2, dash=10, gap=8)
    d.rectangle([1140, 676, 1280, 720], fill=(215, 38, 30, 96))
    draw_dashed_rect(d, (1140, 676, 1278, 718), (255, 212, 59, 255), width=4, dash=10, gap=6)
    d.text((1144, 658), "140x44", fill=(255, 212, 59, 255))
    Image.alpha_composite(safe, ov).convert("RGB").save(psafe, format="PNG")

    installed: list[str] = []
    if args.install:
        thumb_dir = ROOT_DIR / "Final" / "Thumbnails"
        final_dir = ROOT_DIR / "Final"
        thumb_dir.mkdir(parents=True, exist_ok=True)
        final_dir.mkdir(parents=True, exist_ok=True)
        targets = [
            thumb_dir / f"{ep_cap}_Thumb_A_v5.png",
            final_dir / f"{ep_cap}_Thumb_A.png",
        ]
        for dst in targets:
            tmp = dst.with_suffix(dst.suffix + ".tmp")
            shutil.copy2(full_path, tmp)
            tmp.replace(dst)
            installed.append(str(dst))

    print(
        json.dumps(
            {
                "ok": True,
                "size": [im.width, im.height],
                "files": {
                    "full": str(full_path),
                    "320x180": str(p320),
                    "160x90": str(p160),
                    "safeCheck": str(psafe),
                },
                "installed": installed,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
