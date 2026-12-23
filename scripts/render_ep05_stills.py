"""Fast parallel EP05 stills QA renderer (v4.1 Gate B ready).

Bundles `src/episodes/ep05/entry.ts` once into `out/ep05-bundle`, renders:
  - 28 chapter stills (4 per chapter across all 7 chapters) + 2 explicit `_diorama_3d` frames + 1 `innovation_bet_isolated.png`
  - 15 vertical stills (5 per vertical across all 3 verticals) + 2 explicit `_diorama_3d` frames
  - Contact sheets: `out/ep05_stills/chapters_grid.png`, `out/ep05_stills/teasers_grid.png`
  - Luma report: `out/ep05_stills/luma_report.json` (hard fail if any 3D diorama mean_luma < 165.0)

CRITICAL: Does NOT overwrite `Final/Thumbnails/Ep05_Thumb_A_v5.png` or `Final/Ep05_Thumb_A.png`
(already Gate-A approved & installed via `scripts/qa_thumbnail.py --install`).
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
ENTRY = ROOT / "src" / "episodes" / "ep05" / "entry.ts"
DEFAULT_BUNDLE = ROOT / "out" / "ep05-bundle"
OUT = ROOT / "out" / "ep05_stills"

CHAPTER_COMP_IDS = {
    "ch01": "Ep05Ch01ColdOpen",
    "ch02": "Ep05Ch02ConcertTrap",
    "ch03": "Ep05Ch03FeeSplit",
    "ch04": "Ep05Ch04SponsorshipGold",
    "ch05": "Ep05Ch05FloatBank",
    "ch06": "Ep05Ch06Antitrust2026",
    "ch07": "Ep05Ch07Verdict",
}

VERTICAL_COMP_IDS = {
    "teaser1": "Ep05Teaser1Vertical",
    "short1": "Ep05Short1Vertical",
    "short2": "Ep05Short2Vertical",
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


def apply_safe_overlay(img_rgba: Image.Image) -> Image.Image:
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
    d.rectangle([left_x, top_y, right_x, bot_y], outline=(215, 38, 30, 220), width=3)
    return Image.alpha_composite(img_rgba, overlay).convert("RGB")


def mean_luma(path: Path) -> float:
    arr = np.asarray(Image.open(path).convert("L"), dtype=np.float32)
    return round(float(arr.mean()), 2)


def build_contact_sheet(
    items: list[tuple[str, int, Path, float]],
    out_png: Path,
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
        bx = c * tile_w + tile_w - box_w - 6
        by = r * tile_h + tile_h - 26
        draw.rectangle([bx, by, bx + box_w, by + 22], fill=(17, 17, 17))
        draw.text((bx + 8, by + 5), caption, fill=(255, 255, 255))
    sheet.save(out_png, optimize=True)
    print(f"[sheet] {out_png} ({sheet.size[0]}x{sheet.size[1]}, {len(items)} stills)", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Render EP05 stills & Gate B QA contact sheets in parallel.")
    parser.add_argument("--bundle", type=Path, default=DEFAULT_BUNDLE)
    parser.add_argument("--workers", type=int, default=4)
    parser.add_argument("--build", action="store_true")
    args = parser.parse_args()

    t0 = time.monotonic()
    OUT.mkdir(parents=True, exist_ok=True)

    tl = json.loads((ROOT / "src" / "data" / "ep05_timeline.json").read_text(encoding="utf-8"))
    vtl = json.loads((ROOT / "src" / "data" / "ep05_verticals_timeline.json").read_text(encoding="utf-8"))

    ensure_bundle(args.bundle, force_build=args.build)

    jobs: list[tuple[str, str, int, Path]] = []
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

    # Explicit settled hero frames: 3D Diorama luma, Innovation Bet, and all 4 MarkerCharts.tsx types
    explicit_chapters = [
        ("Ep05Ch01ColdOpen", 355, "ch01_05_stub_bet"),
        ("Ep05Ch02ConcertTrap", 1048, "ch02_05_diorama_3d"),
        ("Ep05Ch02ConcertTrap", 1791, "ch02_06_line_chart"),
        ("Ep05Ch03FeeSplit", 958, "ch03_06_waterfall"),
        ("Ep05Ch04SponsorshipGold", 1185, "ch04_05_donut_chart"),
        ("Ep05Ch05FloatBank", 1289, "ch05_05_diorama_3d"),
        ("Ep05Ch04SponsorshipGold", 1920, "ch04_06_desk_camera"),
        ("Ep05Ch06Antitrust2026", 344, "ch06_06_flow_diagram"),
        ("Ep05Ch06Antitrust2026", 1360, "ch06_05_docket"),
    ]
    for comp, frame, tag in explicit_chapters:
        out_png = OUT / f"{tag}.png"
        jobs.append(("16x9", comp, frame, out_png))
        chapter_meta.append((tag, frame, out_png))

    explicit_verticals = [
        ("Ep05Teaser1Vertical", 539, "teaser1_06_diorama_3d"),
        ("Ep05Short2Vertical", 565, "short2_06_diorama_3d"),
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

    # Copy isolated innovationBet still to canonical Gate B path
    shutil.copy2(OUT / "ch01_05_stub_bet.png", OUT / "innovation_bet_isolated.png")

    ch_items = [(tag, frame, fp, mean_luma(fp)) for tag, frame, fp in chapter_meta]
    vt_items = [(tag, frame, fp, mean_luma(fp)) for tag, frame, fp in vertical_meta]

    build_contact_sheet(
        ch_items,
        OUT / "chapters_grid.png",
        tile_w=480,
        tile_h=270,
        cols=4,
        safe_9x16=False,
    )
    build_contact_sheet(
        vt_items,
        OUT / "teasers_grid.png",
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
        "sheets": [
            str((OUT / "chapters_grid.png").relative_to(ROOT)),
            str((OUT / "teasers_grid.png").relative_to(ROOT)),
            str((OUT / "innovation_bet_isolated.png").relative_to(ROOT)),
        ],
        "dioramaLuma": diorama_luma,
        "allDioramaGe165": bool(diorama_luma) and all(v >= 165.0 for v in diorama_luma.values()),
        "meanLumaByStill": luma_by_still,
    }
    (OUT / "luma_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in report.items() if k != "meanLumaByStill"}, indent=2), flush=True)

    if not report["allDioramaGe165"]:
        raise SystemExit("FAIL: 3D diorama mean_luma < 165.0 or missing diorama stills")


if __name__ == "__main__":
    main()
