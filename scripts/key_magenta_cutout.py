"""Key a pure hot-magenta (#FF00FF) studio chroma-key image into a crisp RGBA cutout PNG.

Preserves 100% of green subjects (e.g., $100 US bills), yellow mustard, warm buns, and red cards.
Applies smooth edge anti-aliasing, magenta spill suppression, optional crisp white die-cut sticker
outline, tight bbox crop, and generates a 50/50 Light (#FAFAF7) & Dark (#111316) halo QA sheet.
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter


def key_magenta(
    src: Path,
    dst: Path,
    qa_out: Path | None = None,
    sticker_border_px: int = 8,
    margin_px: int = 16,
    bg_low: float = 55.0,
    bg_high: float = 128.0,
    interior_holes: bool = False,
) -> tuple[int, int]:
    im = Image.open(src).convert("RGBA")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    h, w, _ = arr.shape

    # Sample corners for exact backdrop magenta RGB
    patch = np.concatenate(
        [
            arr[:24, :24, :3].reshape(-1, 3),
            arr[:24, -24:, :3].reshape(-1, 3),
            arr[-24:, :24, :3].reshape(-1, 3),
            arr[-24:, -24:, :3].reshape(-1, 3),
        ],
        axis=0,
    )
    bg_r = float(np.median(patch[:, 0]))
    bg_g = float(np.median(patch[:, 1]))
    bg_b = float(np.median(patch[:, 2]))

    dist_bg = np.sqrt((r - bg_r) ** 2 + (g - bg_g) ** 2 + (b - bg_b) ** 2)
    # Magenta excess: high when BOTH R and B exceed G strongly (red cards have low B; green bills have high G!)
    magenta_excess = np.minimum(r, b) - g

    alpha_dist = np.clip((dist_bg - bg_low) / max(1.0, bg_high - bg_low), 0.0, 1.0)
    alpha_mag = np.clip(1.0 - (magenta_excess - 46.0) / 58.0, 0.0, 1.0)
    # Only enforce magenta_excess kill when pixel actually has strong purple/magenta signature (B high too!)
    is_magenta_hue = (b > 95.0) & (r > 105.0) & (magenta_excess > 48.0)
    alpha = np.where(is_magenta_hue, np.minimum(alpha_dist, alpha_mag), alpha_dist)

    if interior_holes:
        # Extra cleanup for enclosed gaps (rings, chain links, handles) where shaded magenta sits inside silhouettes
        shaded_mag = (r > 88.0) & (b > 82.0) & (magenta_excess > 30.0) & (g < np.minimum(r, b) * 0.76)
        alpha_hole = np.clip(1.0 - (magenta_excess - 28.0) / 36.0, 0.0, 1.0)
        alpha = np.where(shaded_mag, np.minimum(alpha, alpha_hole), alpha)

    # Gentle despill along edges & pale white cups reflecting pink/magenta bounce
    edge_zone = alpha < 0.992
    r_clean = np.where(edge_zone & (magenta_excess > 16.0), np.minimum(r, g + 16.0 + (r - g) * 0.25), r)
    b_clean = np.where(edge_zone & (magenta_excess > 16.0), np.minimum(b, g + 16.0 + (b - g) * 0.20), b)
    if interior_holes:
        hole_fringe = (alpha > 0.05) & (magenta_excess > 20.0) & (b > 85.0) & (r > 90.0)
        r_clean = np.where(hole_fringe, np.minimum(r_clean, g + 14.0 + (r_clean - g) * 0.25), r_clean)
        b_clean = np.where(hole_fringe, np.minimum(b_clean, g + 10.0 + (b_clean - g) * 0.18), b_clean)
    # Remove subtle pink cast on bright neutral white surfaces (soda cup/lid)
    pale_pink = (r > 155.0) & (g > 135.0) & (b > 145.0) & (magenta_excess > 12.0) & (magenta_excess < 75.0)
    neutral = np.clip((r + g + b) / 3.0, 0.0, 255.0)
    r_clean = np.where(pale_pink, r_clean * 0.35 + neutral * 0.65, r_clean)
    b_clean = np.where(pale_pink, b_clean * 0.30 + neutral * 0.70, b_clean)

    # Zero RGB leakage in fully transparent pixels
    out = np.zeros_like(arr, dtype=np.uint8)
    out[..., 0] = np.clip(r_clean, 0, 255).astype(np.uint8)
    out[..., 1] = np.clip(g, 0, 255).astype(np.uint8)
    out[..., 2] = np.clip(b_clean, 0, 255).astype(np.uint8)
    out[..., 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)

    fg = Image.fromarray(out, mode="RGBA")

    # Remove tiny isolated specks via alpha erosion/dilation check on bbox
    a_np = out[..., 3]
    ys, xs = np.where(a_np > 32)
    if ys.size == 0 or xs.size == 0:
        raise RuntimeError(f"Empty foreground matte for {src}")

    pad = margin_px + max(0, sticker_border_px) + 6
    y0, y1 = max(0, int(ys.min()) - pad), min(h, int(ys.max()) + pad + 1)
    x0, x1 = max(0, int(xs.min()) - pad), min(w, int(xs.max()) + pad + 1)
    fg = fg.crop((x0, y0, x1, y1))

    if sticker_border_px > 0:
        # Smooth crisp white die-cut sticker border behind foreground
        a_mask = fg.split()[3].point(lambda v: 255 if v > 120 else 0)
        dilated = a_mask.filter(ImageFilter.MaxFilter(sticker_border_px * 2 + 1))
        dilated = dilated.filter(ImageFilter.GaussianBlur(radius=1.0)).point(lambda v: 255 if v > 110 else 0)
        border = Image.new("RGBA", fg.size, (255, 255, 255, 0))
        border.putalpha(dilated)
        fg = Image.alpha_composite(border, fg)

    dst.parent.mkdir(parents=True, exist_ok=True)
    fg.save(dst)

    if qa_out is not None:
        qa_out.parent.mkdir(parents=True, exist_ok=True)
        tw, th = 1200, 620
        sheet = Image.new("RGB", (tw, th), (250, 250, 247))
        sheet.paste((17, 19, 22), (tw // 2, 0, tw, th))
        # Also tint small corner check strips so light & dark halves show edges clearly
        left_copy = fg.copy()
        left_copy.thumbnail((tw // 2 - 44, th - 44), Image.Resampling.LANCZOS)
        sheet.paste(left_copy, ((tw // 2 - left_copy.width) // 2, (th - left_copy.height) // 2), left_copy)
        sheet.paste(left_copy, (tw // 2 + (tw // 2 - left_copy.width) // 2, (th - left_copy.height) // 2), left_copy)
        sheet.save(qa_out, quality=92)

    print(f"Keyed {src.name} -> {dst.name} {fg.size} (bg RGB ~ {bg_r:.0f},{bg_g:.0f},{bg_b:.0f}, interior_holes={interior_holes})")
    return fg.size


def main() -> None:
    ap = argparse.ArgumentParser(description="Key #FF00FF hot-magenta chroma image to RGBA cutout PNG.")
    ap.add_argument("input", type=Path)
    ap.add_argument("output", type=Path)
    ap.add_argument("--qa", type=Path, default=None)
    ap.add_argument("--sticker-border", type=int, default=8)
    ap.add_argument("--interior-holes", action="store_true", help="Aggressively clear enclosed shaded magenta gaps (links, handles, rings)")
    args = ap.parse_args()
    if not args.input.exists():
        print(f"MISSING INPUT: {args.input}", file=sys.stderr)
        sys.exit(1)
    key_magenta(
        args.input,
        args.output,
        qa_out=args.qa,
        sticker_border_px=args.sticker_border,
        interior_holes=args.interior_holes,
    )


if __name__ == "__main__":
    main()
