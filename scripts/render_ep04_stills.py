"""Fast parallel EP04 stills QA renderer.

Bundles `src/episodes/ep04/entry.ts` once into `out/ep04-bundle` (if missing or
when `--build` is passed), renders `Ep04ThumbA` + mobile downscales + safe-zone
check, 28 chapter stills (4 per chapter across all 7 chapters), and 15 vertical
stills (5 per vertical across all 3 verticals) in parallel against the single
bundle via `ThreadPoolExecutor(max_workers=4)`, and packs two compact contact
sheets for fast visual QA.
"""

from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import json
import re
import shutil
import subprocess
import time
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ENTRY = ROOT / "src" / "episodes" / "ep04" / "entry.ts"
DEFAULT_BUNDLE = ROOT / "out" / "ep04-bundle"
OUT = ROOT / "out" / "ep04_stills"
THUMB_DIR = ROOT / "Final" / "Thumbnails"

CHAPTER_COMP_IDS = {
    "ch01": "Ep04Ch01ColdOpen",
    "ch02": "Ep04Ch02WalmartFlip",
    "ch03": "Ep04Ch03AdTollbooth",
    "ch04": "Ep04Ch04SellerSqueeze",
    "ch05": "Ep04Ch05CashFloat",
    "ch06": "Ep04Ch06AwsCapexBet",
    "ch07": "Ep04Ch07Verdict",
}

VERTICAL_COMP_IDS = {
    "teaser1": "Ep04Teaser1Vertical",
    "short1": "Ep04Short1Vertical",
    "short2": "Ep04Short2Vertical",
}

DIORAMA_TAG_RE = re.compile(r"(diorama|_3d)", re.IGNORECASE)


def sanitize_tag(text: str, max_len: int = 16) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9_]+", "_", text).strip("_")
    return (cleaned or "beat")[:max_len]


def ensure_bundle(bundle_dir: Path, force_build: bool = False) -> None:
    if not force_build and (bundle_dir / "index.html").exists():
        print(f"[bundle] reusing {bundle_dir}", flush=True)
        return
    print(f"[bundle] building {ENTRY.relative_to(ROOT)} -> {bundle_dir}", flush=True)
    subprocess.run(
        [
            "npx",
            "remotion",
            "bundle",
            str(ENTRY),
            "--out-dir",
            str(bundle_dir),
            "--loglevel=error",
        ],
        cwd=str(ROOT),
        check=True,
    )


def render_still(bundle_dir: Path, comp: str, frame: int, out_png: Path) -> Path:
    print(f"[still] {out_png.name} ({comp} f{frame})", flush=True)
    subprocess.run(
        [
            "npx",
            "remotion",
            "still",
            str(bundle_dir),
            comp,
            str(out_png),
            f"--frame={frame}",
            "--gl=swangle",
            "--loglevel=error",
        ],
        cwd=str(ROOT),
        check=True,
    )
    return out_png


def clamp_frame(frame: int, dur: int) -> int:
    return max(0, min(max(0, dur - 1), int(round(frame))))


def pick_frames_for_clip(
    clip_id: str,
    clip: dict,
    start_frame: int,
    fracs: list[float],
    edge_pad: int,
) -> list[tuple[int, str]]:
    """Pick unique settled frames: cold start + beat-aware points near target fracs."""
    dur = max(1, int(clip["durationFrames"]))
    beats = clip.get("beats") or []
    picked: list[tuple[int, str]] = []
    used: set[int] = set()

    def beat_at(frame: int) -> dict | None:
        for b in beats:
            if int(b["startFrame"]) <= frame < int(b["endFrame"]):
                return b
        return None

    def label_for(slot: int, frame: int, suffix: str) -> str:
        b = beat_at(frame)
        role = sanitize_tag(str(b.get("role") or b.get("id") or suffix)) if b else suffix
        return f"{clip_id}_{slot:02d}_{role}"

    f0 = clamp_frame(start_frame, dur)
    picked.append((f0, label_for(1, f0, "start")))
    used.add(f0)

    for idx, frac in enumerate(fracs, start=2):
        target = clamp_frame(dur * frac, dur)
        b = beat_at(target)
        cand = target
        if b is not None:
            bs = int(b["startFrame"])
            be = int(b["endFrame"])
            bdur = max(1, int(b.get("durationFrames", be - bs)))
            lo = bs + min(edge_pad, bdur // 4)
            hi = max(lo, be - 1 - min(edge_pad, bdur // 4))
            mid = clamp_frame(bs + bdur * 0.48, dur)
            cand = max(lo, min(hi, target if lo <= target <= hi else mid))
            if cand in used:
                cand = max(lo, min(hi, mid))

        # Guarantee uniqueness even on very short clips.
        step = 1
        while cand in used and step < dur:
            for alt in (cand + step * 6, cand - step * 6, cand + step, cand - step):
                alt_c = clamp_frame(alt, dur)
                if alt_c not in used:
                    cand = alt_c
                    break
            step += 1

        used.add(cand)
        pct_tag = f"p{int(round(frac * 100))}"
        picked.append((cand, label_for(idx, cand, pct_tag)))

    return picked


def draw_dashed_rect(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    color: tuple[int, int, int, int],
    width: int = 3,
    dash: int = 12,
    gap: int = 8,
) -> None:
    x0, y0, x1, y1 = box
    x = x0
    while x < x1:
        draw.line([(x, y0), (min(x + dash, x1), y0)], fill=color, width=width)
        draw.line([(x, y1), (min(x + dash, x1), y1)], fill=color, width=width)
        x += dash + gap
    y = y0
    while y < y1:
        draw.line([(x0, y), (x0, min(y + dash, y1))], fill=color, width=width)
        draw.line([(x1, y), (x1, min(y + dash, y1))], fill=color, width=width)
        y += dash + gap


def apply_safe_overlay(img_rgba: Image.Image) -> Image.Image:
    """Shade combined Reels+Shorts+TikTok UI masks onto 9:16 QA tile."""
    w, h = img_rgba.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    top_y, bot_y = int(round(0.15 * h)), int(round(0.78 * h))
    left_x, right_x = int(round(0.06 * w)), int(round(0.83 * w))
    shade = (0, 180, 220, 68)
    d.rectangle([0, 0, w, top_y], fill=shade)
    d.rectangle([0, bot_y, w, h], fill=shade)
    d.rectangle([0, top_y, left_x, bot_y], fill=shade)
    d.rectangle([right_x, top_y, w, bot_y], fill=shade)
    d.rectangle([left_x, top_y, right_x, bot_y], outline=(255, 212, 59, 210), width=3)
    return Image.alpha_composite(img_rgba, overlay).convert("RGB")


def mean_luma(path: Path) -> float:
    arr = np.asarray(Image.open(path).convert("L"), dtype=np.float32)
    return round(float(arr.mean()), 2)


def build_contact_sheet(
    items: list[tuple[str, int, Path, float]],
    out_jpg: Path,
    tile_w: int,
    tile_h: int,
    cols: int,
    safe_9x16: bool = False,
) -> None:
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new("RGB", (tile_w * cols, tile_h * rows), (20, 20, 20))
    draw = ImageDraw.Draw(sheet)
    for idx, (label, frame, fp, luma) in enumerate(items):
        r, c = divmod(idx, cols)
        im = Image.open(fp).convert("RGBA").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        tile = apply_safe_overlay(im) if safe_9x16 else im.convert("RGB")
        sheet.paste(tile, (c * tile_w, r * tile_h))
        caption = f"{label} · f{frame} · L{int(round(luma))}"
        box_w = min(tile_w - 12, max(160, len(caption) * 7 + 16))
        draw.rectangle([c * tile_w + 6, r * tile_h + 6, c * tile_w + 6 + box_w, r * tile_h + 28], fill=(17, 17, 17))
        draw.text((c * tile_w + 12, r * tile_h + 11), caption, fill=(255, 255, 255))
    sheet.save(out_jpg, quality=88)
    print(f"[sheet] {out_jpg} ({sheet.size[0]}x{sheet.size[1]}, {len(items)} stills)", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Render EP04 stills & QA contact sheets in parallel.")
    parser.add_argument("--bundle", type=Path, default=DEFAULT_BUNDLE, help="Path to Remotion bundle dir")
    parser.add_argument("--workers", type=int, default=4, help="Parallel remotion still workers (default: 4)")
    parser.add_argument("--build", action="store_true", help="Force rebuilding out/ep04-bundle before rendering")
    args = parser.parse_args()

    t0 = time.monotonic()
    OUT.mkdir(parents=True, exist_ok=True)
    THUMB_DIR.mkdir(parents=True, exist_ok=True)

    tl = json.loads((ROOT / "src" / "data" / "ep04_timeline.json").read_text(encoding="utf-8"))
    vtl = json.loads((ROOT / "src" / "data" / "ep04_verticals_timeline.json").read_text(encoding="utf-8"))

    ensure_bundle(args.bundle, force_build=args.build)

    thumb_out = OUT / "Ep04_Thumb_A_v5.png"
    jobs: list[tuple[str, str, int, Path]] = [
        ("thumb", "Ep04ThumbA", 0, thumb_out),
    ]

    chapter_meta: list[tuple[str, int, Path]] = []
    for ch in tl["chapters"]:
        cid = ch["id"]
        comp = ch.get("compId") or CHAPTER_COMP_IDS[cid]
        for frame, tag in pick_frames_for_clip(cid, ch, start_frame=25, fracs=[0.30, 0.60, 0.88], edge_pad=12):
            out_png = OUT / f"{tag}.png"
            jobs.append(("16x9", comp, frame, out_png))
            chapter_meta.append((tag, frame, out_png))

    vertical_meta: list[tuple[str, int, Path]] = []
    for v in vtl["verticals"]:
        vid = v["id"]
        comp = v.get("compId") or VERTICAL_COMP_IDS[vid]
        for frame, tag in pick_frames_for_clip(vid, v, start_frame=20, fracs=[0.25, 0.45, 0.68, 0.88], edge_pad=10):
            out_png = OUT / f"{tag}.png"
            jobs.append(("9x16", comp, frame, out_png))
            vertical_meta.append((tag, frame, out_png))

    explicit_chapters = [
        ("Ep04Ch01ColdOpen", 1413, "ch01_05_diorama_3d"),
        ("Ep04Ch04SellerSqueeze", 1006, "ch04_05_diorama_3d"),
        ("Ep04Ch05CashFloat", 2310, "ch05_05_chart_settled"),
        ("Ep04Ch06AwsCapexBet", 1616, "ch06_05_diorama_3d"),
        ("Ep04Ch07Verdict", 161, "ch07_05_diorama_3d"),
    ]
    for comp, frame, tag in explicit_chapters:
        out_png = OUT / f"{tag}.png"
        jobs.append(("16x9", comp, frame, out_png))
        chapter_meta.append((tag, frame, out_png))

    explicit_verticals = [
        ("Ep04Teaser1Vertical", 377, "teaser1_06_diorama_3d"),
        ("Ep04Short2Vertical", 721, "short2_06_diorama_3d"),
    ]
    for comp, frame, tag in explicit_verticals:
        out_png = OUT / f"{tag}.png"
        jobs.append(("9x16", comp, frame, out_png))
        vertical_meta.append((tag, frame, out_png))

    print(f"[start] {len(jobs)} stills via {args.workers} workers from {args.bundle}", flush=True)
    failures: list[str] = []
    with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        future_map = {
            pool.submit(render_still, args.bundle, comp, frame, out_png): (kind, comp, frame, out_png)
            for kind, comp, frame, out_png in jobs
        }
        for fut in as_completed(future_map):
            kind, comp, frame, out_png = future_map[fut]
            try:
                fut.result()
            except Exception as exc:
                failures.append(f"{kind}:{comp}@f{frame} ({out_png.name}): {exc}")

    if failures:
        print("[error] Failed stills:\n" + "\n".join(failures), flush=True)
        raise SystemExit(1)

    # Copy thumbnail to Final/ for packaging continuity + generate mobile & safe-zone QA checks
    shutil.copy2(thumb_out, THUMB_DIR / "Ep04_Thumb_A_v5.png")
    shutil.copy2(thumb_out, ROOT / "Final" / "Ep04_Thumb_A.png")

    im_th = Image.open(thumb_out).convert("RGB")
    im_th.resize((320, 180), Image.Resampling.LANCZOS).save(OUT / "thumb_320x180.png")
    im_th.resize((160, 90), Image.Resampling.LANCZOS).save(OUT / "thumb_160x90.png")

    safe = im_th.convert("RGBA")
    ov = Image.new("RGBA", safe.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    # Soft outer safe-zone margin (240x110) + exact 140x44px dashed YouTube duration-pill box
    d.rectangle([1040, 610, 1280, 720], fill=(215, 38, 30, 52))
    draw_dashed_rect(d, (1040, 610, 1278, 718), (255, 255, 255, 190), width=2, dash=10, gap=8)
    d.rectangle([1140, 676, 1280, 720], fill=(215, 38, 30, 96))
    draw_dashed_rect(d, (1140, 676, 1278, 718), (255, 212, 59, 255), width=4, dash=10, gap=6)
    d.text((1144, 658), "140x44", fill=(255, 212, 59, 255))
    Image.alpha_composite(safe, ov).convert("RGB").save(OUT / "thumb_safe_check.png")

    # Compute luma + build the 2 compact contact sheets
    ch_items = [(tag, frame, fp, mean_luma(fp)) for tag, frame, fp in chapter_meta]
    vt_items = [(tag, frame, fp, mean_luma(fp)) for tag, frame, fp in vertical_meta]

    build_contact_sheet(
        ch_items,
        OUT / "ep04_16x9_stills_sheet.jpg",
        tile_w=480,
        tile_h=270,
        cols=4,
        safe_9x16=False,
    )
    build_contact_sheet(
        vt_items,
        OUT / "ep04_9x16_stills_sheet.jpg",
        tile_w=324,
        tile_h=576,
        cols=5,
        safe_9x16=True,
    )

    luma_by_still = {tag: luma for tag, _f, _p, luma in ch_items + vt_items}
    diorama_luma = {k: v for k, v in luma_by_still.items() if DIORAMA_TAG_RE.search(k)}
    elapsed = round(time.monotonic() - t0, 1)
    report = {
        "totalStills": len(jobs),
        "elapsedSec": elapsed,
        "thumb": str(thumb_out.relative_to(ROOT)),
        "sheets": [
            str((OUT / "ep04_16x9_stills_sheet.jpg").relative_to(ROOT)),
            str((OUT / "ep04_9x16_stills_sheet.jpg").relative_to(ROOT)),
        ],
        "dioramaLuma": diorama_luma,
        "allDioramaGe165": all(v >= 165.0 for v in diorama_luma.values()),
        "meanLumaByStill": luma_by_still,
    }
    (OUT / "luma_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in report.items() if k != "meanLumaByStill"}, indent=2), flush=True)

    if diorama_luma and not report["allDioramaGe165"]:
        raise SystemExit("FAIL: 3D diorama mean_luma < 165.0")


if __name__ == "__main__":
    main()
