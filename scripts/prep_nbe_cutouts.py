import os
import sys
from pathlib import Path
import numpy as np
from PIL import Image

OUT_DIR = Path(r"D:\Project\Facebook\NotBoringEconomics\public\media\nbe")
QA_DIR = Path(r"D:\Project\Facebook\NotBoringEconomics\out")
OUT_DIR.mkdir(parents=True, exist_ok=True)
QA_DIR.mkdir(parents=True, exist_ok=True)

SOURCES = {
    "hotdog_cutout.png": Path(r"C:\Users\afa\.gemini\antigravity\brain\c9108eea-a045-4abe-b25b-398a3f42a589\hotdog_soda_chroma_cutout_v2_1797920595429.jpg"),
    "chicken_cutout.png": Path(r"C:\Users\afa\.gemini\antigravity\brain\c9108eea-a045-4abe-b25b-398a3f42a589\rotisserie_chicken_chroma_cutout_1797920572607.jpg"),
    "card_cutout.png": Path(r"C:\Users\afa\.gemini\antigravity\brain\c9108eea-a045-4abe-b25b-398a3f42a589\warehouse_club_membership_card_chroma_1797920575085.jpg"),
    "warehouse_cutout.png": Path(r"C:\Users\afa\.gemini\antigravity\brain\c9108eea-a045-4abe-b25b-398a3f42a589\warehouse_store_chroma_cutout_1797920576324.jpg"),
}


def key_green_spill_suppressed(src: Path, dst: Path) -> Image.Image:
    im = Image.open(src).convert("RGBA")
    arr = np.asarray(im, dtype=np.float32)
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]

    # Sample corners to estimate chroma green backdrop color
    h, w, _ = arr.shape
    corners = np.concatenate([
        arr[:20, :20, :3].reshape(-1, 3),
        arr[:20, -20:, :3].reshape(-1, 3),
        arr[-20:, :20, :3].reshape(-1, 3),
        arr[-20:, -20:, :3].reshape(-1, 3),
    ], axis=0)
    bg_g = float(np.median(corners[:, 1]))
    bg_r = float(np.median(corners[:, 0]))
    bg_b = float(np.median(corners[:, 2]))

    # Green dominance metric (works cleanly for mustard/yellow too since yellow has high R!)
    max_rb = np.maximum(r, b)
    green_excess = g - max_rb
    dist_bg = np.sqrt((r - bg_r) ** 2 + (g - bg_g) ** 2 + (b - bg_b) ** 2)

    # Soft alpha matte: pure bg -> 0, edge transition -> smooth, foreground -> 255
    alpha = np.clip((dist_bg - 52.0) / 72.0, 0.0, 1.0)
    # Also suppress any strongly green-dominant pixels (like shadowed chroma bg)
    g_mask = np.clip(1.0 - (green_excess - 38.0) / 55.0, 0.0, 1.0)
    alpha = np.minimum(alpha, np.where(green_excess > 45.0, g_mask, 1.0))

    # Aggressive chroma despill for matte white surfaces reflecting green screen (e.g. soda cup, bun underside)
    g_cap = np.minimum(g, (r + b) * 0.5 + 3.0)
    green_bounce = np.clip((g - max_rb) / 28.0, 0.0, 1.0)
    if "hotdog" in dst.name:
        g_despilled = np.where(g > max_rb, np.minimum(g, max_rb * 0.99), g)
        # Also pull green bounce on pale cup body back toward neutral warm white
        pale = (r > 150) & (b > 130) & (g > r + 4)
        g_despilled = np.where(pale, g_cap, g_despilled)
    else:
        g_despilled = np.where((g > max_rb) & (alpha < 0.995), max_rb, g)
        g_despilled = np.where(g - max_rb > 14.0, max_rb + 14.0 + (g - max_rb - 14.0) * 0.12, g_despilled)
    _ = green_bounce

    out = np.empty_like(arr, dtype=np.uint8)
    out[..., 0] = np.clip(r, 0, 255).astype(np.uint8)
    out[..., 1] = np.clip(g_despilled, 0, 255).astype(np.uint8)
    out[..., 2] = np.clip(b, 0, 255).astype(np.uint8)
    out[..., 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)

    # Tight bbox crop with 12px margin
    ys, xs = np.where(out[..., 3] > 24)
    if ys.size == 0 or xs.size == 0:
        raise RuntimeError(f"Empty matte for {src}")
    y0, y1 = max(0, int(ys.min()) - 12), min(h, int(ys.max()) + 13)
    x0, x1 = max(0, int(xs.min()) - 12), min(w, int(xs.max()) + 13)
    cropped = Image.fromarray(out[y0:y1, x0:x1], mode="RGBA")
    cropped.save(dst)
    print(f"Keyed {dst.name}: {cropped.size}")
    return cropped


def main() -> None:
    tiles = []
    for name, src in SOURCES.items():
        if not src.exists():
            print(f"MISSING: {src}", file=sys.stderr)
            sys.exit(1)
        dst = OUT_DIR / name
        im = key_green_spill_suppressed(src, dst)
        # 50/50 light/dark halo QA tile
        tw, th = 600, 380
        tile = Image.new("RGB", (tw, th), (250, 250, 247))
        tile.paste((17, 17, 17), (tw // 2, 0, tw, th))
        im_copy = im.copy()
        im_copy.thumbnail((tw - 40, th - 40), Image.Resampling.LANCZOS)
        ox = (tw - im_copy.width) // 2
        oy = (th - im_copy.height) // 2
        tile.paste(im_copy, (ox, oy), im_copy)
        tiles.append(tile)

    sheet = Image.new("RGB", (1200, 760), (128, 128, 128))
    for idx, t in enumerate(tiles):
        sheet.paste(t, ((idx % 2) * 600, (idx // 2) * 380))
    qa_path = QA_DIR / "cutouts_halo_qa.jpg"
    sheet.save(qa_path, quality=92)
    print(f"QA sheet saved: {qa_path}")


if __name__ == "__main__":
    main()
