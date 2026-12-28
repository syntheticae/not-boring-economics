"""Reusable delta-capable Gate B stills QA renderer for Not Boring Economics (EP07+).

Bundles `src/episodes/<ep>/entry.ts` once into `out/<ep>-bundle`, renders beat stills for
16:9 chapters & 9:16 verticals (skipping untouched clips when `--only` is passed and PNGs
already exist), emits `chapters_grid.png`, `teasers_grid.png` (9:16 safe-zone overlay),
and `luma_report.json` (hard fail if any diorama/3D still `mean_luma < 165.0`).

Usage:
  py scripts/render_episode_stills.py --episode ep07 --build
  py scripts/render_episode_stills.py --episode ep07 --only ch03,short1 --build
  py scripts/render_episode_stills.py --episode ep07 --extra Ep07Ch02:900:ch02_05_diorama_3d --bet-tag ch01_05_bet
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
DIORAMA_TAG_RE = re.compile(r"(diorama|_3d)", re.IGNORECASE)


def sanitize_tag(text: str, max_len: int = 22) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9_]+", "_", text).strip("_") or "beat"
    if len(cleaned) <= max_len:
        return cleaned
    if DIORAMA_TAG_RE.search(cleaned):
        base = re.sub(r"_?(?:diorama)?_?3d$|_?diorama$", "", cleaned, flags=re.IGNORECASE).strip("_")
        keep = max(4, max_len - len("_diorama_3d"))
        return f"{base[:keep].rstrip('_')}_diorama_3d"
    return cleaned[:max_len]


def ensure_bundle(entry: Path, bundle_dir: Path, force_build: bool = False) -> None:
    if not force_build and (bundle_dir / "index.html").exists():
        print(f"[bundle] reusing {bundle_dir}", flush=True)
        return
    print(f"[bundle] building {entry.relative_to(ROOT)} -> {bundle_dir}", flush=True)
    npx_bin = shutil.which("npx") or "npx"
    subprocess.run(
        [npx_bin, "remotion", "bundle", str(entry), "--out-dir", str(bundle_dir), "--loglevel=error"],
        cwd=str(ROOT),
        check=True,
    )


def render_still(bundle_dir: Path, comp: str, frame: int, out_png: Path) -> Path:
    print(f"[still] {out_png.name} ({comp} f{frame})", flush=True)
    npx_bin = shutil.which("npx") or "npx"
    subprocess.run(
        [
            npx_bin, "remotion", "still", str(bundle_dir), comp, str(out_png),
            f"--frame={frame}", "--gl=swangle", "--loglevel=error",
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
            bs, be = int(b["startFrame"]), int(b["endFrame"])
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
        picked.append((cand, label_for(idx, cand, f"p{int(round(frac * 100))}")))

    # Auto-sample any _diorama_3d beat not already covered by fractional picks (EP22 Lesson #2)
    covered_beats = {
        id(beat_at(f)) for f, _ in picked if beat_at(f) is not None
    }
    next_slot = len(picked) + 1
    for b in beats:
        raw_tag = str(b.get("role") or b.get("id") or "")
        if not DIORAMA_TAG_RE.search(raw_tag):
            continue
        if id(b) in covered_beats:
            continue
        bs, be = int(b["startFrame"]), int(b["endFrame"])
        bdur = max(1, int(b.get("durationFrames", be - bs)))
        cand = clamp_frame(bs + bdur * 0.55, dur)
        while cand in used and cand + 1 < dur:
            cand += 1
        used.add(cand)
        covered_beats.add(id(b))
        picked.append((cand, f"{clip_id}_{next_slot:02d}_{sanitize_tag(raw_tag)}"))
        next_slot += 1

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
    return round(float(np.asarray(Image.open(path).convert("L"), dtype=np.float32).mean()), 2)


def build_contact_sheet(
    items: list[tuple[str, int, Path, float]],
    out_png: Path,
    tile_w: int,
    tile_h: int,
    cols: int,
    safe_9x16: bool = False,
) -> None:
    if not items:
        return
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
        bx, by = c * tile_w + tile_w - box_w - 6, r * tile_h + tile_h - 26
        draw.rectangle([bx, by, bx + box_w, by + 22], fill=(17, 17, 17))
        draw.text((bx + 8, by + 5), caption, fill=(255, 255, 255))
    sheet.save(out_png, optimize=True)
    print(f"[sheet] {out_png} ({sheet.size[0]}x{sheet.size[1]}, {len(items)} stills)", flush=True)


def parse_extra(spec: str) -> tuple[str, int, str]:
    parts = spec.split(":", 2)
    if len(parts) != 3:
        raise ValueError(f"Invalid --extra '{spec}' (expected COMP:FRAME:TAG)")
    return parts[0].strip(), int(parts[1]), parts[2].strip()


def should_render(clip_id: str, comp: str, tag: str, out_png: Path, only_set: set[str] | None) -> bool:
    if only_set is None:
        return True
    if not out_png.exists():
        return True
    cid_l = clip_id.lower()
    comp_l = comp.lower()
    tag_l = tag.lower()
    for tok in only_set:
        if tok in (cid_l, comp_l, tag_l):
            return True
        if tag_l.startswith(f"{tok}_") or re.search(rf"(?:^|[^a-z0-9]){re.escape(tok)}(?:$|[^a-z0-9])", tag_l):
            return True
        if re.search(rf"(?:^|ep\d{{2}}){re.escape(tok)}(?:$|[^0-9])", comp_l):
            return True
    return False


def render_stills_batch(
    bundle_dir: Path,
    jobs: list[tuple[str, str, int, Path]],
    out_dir: Path,
    concurrency: int,
) -> None:
    batch_script = ROOT / "scripts" / "render_stills_batch.mjs"
    jobs_json = out_dir / "_stills_jobs.json"
    payload = [{"kind": k, "comp": c, "frame": f, "output": str(p)} for k, c, f, p in jobs]
    jobs_json.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    try:
        subprocess.run(
            [
                "node",
                str(batch_script),
                "--bundle",
                str(bundle_dir),
                "--jobs",
                str(jobs_json),
                "--concurrency",
                str(max(1, concurrency)),
            ],
            cwd=str(ROOT),
            check=True,
        )
    finally:
        jobs_json.unlink(missing_ok=True)


def main() -> None:
    ap = argparse.ArgumentParser(description="Delta-capable NBE Gate B stills & QA sheet renderer.")
    ap.add_argument("--episode", required=True, help="Episode ID, e.g. ep07")
    ap.add_argument("--only", default="", help="Comma-separated clipIds/compIds/tags to re-render (delta mode)")
    ap.add_argument("--bundle", type=Path, default=None)
    ap.add_argument("--workers", type=int, default=2, help="Concurrent pages inside persistent Chromium (default: 2)")
    ap.add_argument("--build", action="store_true", help="Rebuild Remotion bundle before rendering stills")
    ap.add_argument("--extra", action="append", default=[], help="Extra frame COMP:FRAME:TAG (repeatable)")
    ap.add_argument("--bet-tag", default="", help="Tag PNG to copy to innovation_bet_isolated.png")
    ap.add_argument("--legacy-cli", action="store_true", help="Fallback to spawning individual 'npx remotion still' processes")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    entry = ROOT / "src" / "episodes" / ep / "entry.ts"
    bundle_dir = args.bundle or (ROOT / "out" / f"{ep}-bundle")
    out_dir = ROOT / "out" / f"{ep}_stills"
    only_set = {s.strip().lower() for s in args.only.split(",") if s.strip()} if args.only.strip() else None

    if not entry.exists():
        raise SystemExit(f"Missing entry file: {entry}")
    tl_path = ROOT / "src" / "data" / f"{ep}_timeline.json"
    vtl_path = ROOT / "src" / "data" / f"{ep}_verticals_timeline.json"
    if not tl_path.exists():
        raise SystemExit(f"Missing timeline: {tl_path}")

    t0 = time.monotonic()
    out_dir.mkdir(parents=True, exist_ok=True)
    ensure_bundle(entry, bundle_dir, force_build=args.build)

    tl = json.loads(tl_path.read_text(encoding="utf-8"))
    vtl = json.loads(vtl_path.read_text(encoding="utf-8")) if vtl_path.exists() else {"verticals": []}

    jobs: list[tuple[str, str, int, Path]] = []
    chapter_meta: list[tuple[str, int, Path]] = []
    vertical_meta: list[tuple[str, int, Path]] = []
    skipped = 0

    for ch in tl.get("chapters") or []:
        cid = str(ch["id"])
        comp = str(ch.get("compId") or "")
        if not comp:
            raise SystemExit(f"Missing compId on chapter '{cid}' in {tl_path.name}")
        for frame, tag in pick_frames_for_clip(cid, ch, start_frame=25, fracs=[0.30, 0.60, 0.88], edge_pad=12):
            fp = out_dir / f"{tag}.png"
            chapter_meta.append((tag, frame, fp))
            if should_render(cid, comp, tag, fp, only_set):
                jobs.append(("16x9", comp, frame, fp))
            else:
                skipped += 1

    for v in vtl.get("verticals") or []:
        vid = str(v["id"])
        comp = str(v.get("compId") or "")
        if not comp:
            raise SystemExit(f"Missing compId on vertical '{vid}' in {vtl_path.name}")
        for frame, tag in pick_frames_for_clip(vid, v, start_frame=20, fracs=[0.25, 0.45, 0.68, 0.88], edge_pad=10):
            fp = out_dir / f"{tag}.png"
            vertical_meta.append((tag, frame, fp))
            if should_render(vid, comp, tag, fp, only_set):
                jobs.append(("9x16", comp, frame, fp))
            else:
                skipped += 1

    for spec in args.extra:
        comp, frame, tag = parse_extra(spec)
        fp = out_dir / f"{tag}.png"
        is_vert = "vertical" in comp.lower() or "short" in comp.lower() or "teaser" in comp.lower()
        target_list = vertical_meta if is_vert else chapter_meta
        replaced_idx = next(
            (i for i, (_t, f_existing, p_existing) in enumerate(target_list) if f_existing == frame and p_existing.stem.startswith(tag.split("_")[0])),
            None,
        )
        if replaced_idx is not None:
            old_tag, _old_f, old_fp = target_list[replaced_idx]
            target_list[replaced_idx] = (tag, frame, fp)
            jobs = [j for j in jobs if j[3] != old_fp]
        else:
            target_list.append((tag, frame, fp))
        if should_render(tag, comp, tag, fp, only_set):
            jobs.append(("9x16" if is_vert else "16x9", comp, frame, fp))
        else:
            skipped += 1

    use_batch = (not args.legacy_cli) and (ROOT / "scripts" / "render_stills_batch.mjs").exists()
    mode_label = f"delta(only={sorted(only_set)})" if only_set else "full"
    engine_label = "batch-browser" if use_batch else "legacy-cli"
    print(f"[start] ep={ep} mode={mode_label} engine={engine_label} render={len(jobs)} skipped={skipped} workers={args.workers}", flush=True)
    failures: list[str] = []
    if jobs:
        if use_batch:
            render_stills_batch(bundle_dir, jobs, out_dir, concurrency=args.workers)
        else:
            with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
                fmap = {pool.submit(render_still, bundle_dir, c, f, p): (k, c, f, p) for k, c, f, p in jobs}
                for fut in as_completed(fmap):
                    k, c, f, p = fmap[fut]
                    try:
                        fut.result()
                    except Exception as exc:
                        failures.append(f"{k}:{c}@f{f} ({p.name}): {exc}")
    if failures:
        print("[error] Failed stills:\n" + "\n".join(failures), flush=True)
        raise SystemExit(1)

    sheets = [str((out_dir / "chapters_grid.png").relative_to(ROOT))]
    ch_items = [(tag, frame, fp, mean_luma(fp)) for tag, frame, fp in chapter_meta]
    vt_items = [(tag, frame, fp, mean_luma(fp)) for tag, frame, fp in vertical_meta]
    build_contact_sheet(ch_items, out_dir / "chapters_grid.png", tile_w=480, tile_h=270, cols=4, safe_9x16=False)
    if vt_items:
        build_contact_sheet(vt_items, out_dir / "teasers_grid.png", tile_w=324, tile_h=576, cols=5, safe_9x16=True)
        sheets.append(str((out_dir / "teasers_grid.png").relative_to(ROOT)))

    if args.bet_tag:
        bet_src = out_dir / f"{args.bet_tag}.png"
        if not bet_src.exists():
            raise SystemExit(f"Missing --bet-tag PNG: {bet_src}")
        bet_dst = out_dir / "innovation_bet_isolated.png"
        shutil.copy2(bet_src, bet_dst)
        sheets.append(str(bet_dst.relative_to(ROOT)))

    luma_by_still = {tag: luma for tag, _f, _p, luma in ch_items + vt_items}
    diorama_luma = {k: v for k, v in luma_by_still.items() if DIORAMA_TAG_RE.search(k)}
    all_ok = all(v >= 165.0 for v in diorama_luma.values()) if diorama_luma else True
    report = {
        "episode": ep,
        "mode": mode_label,
        "renderedStills": len(jobs),
        "skippedStills": skipped,
        "totalStills": len(ch_items) + len(vt_items),
        "elapsedSec": round(time.monotonic() - t0, 1),
        "sheets": sheets,
        "dioramaLuma": diorama_luma,
        "allDioramaGe165": all_ok,
        "meanLumaByStill": luma_by_still,
    }
    (out_dir / "luma_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in report.items() if k != "meanLumaByStill"}, indent=2), flush=True)
    if diorama_luma and not all_ok:
        raise SystemExit("FAIL: 3D diorama mean_luma < 165.0")


if __name__ == "__main__":
    main()
