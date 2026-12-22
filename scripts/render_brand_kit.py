"""Render Not Boring Economics Brand Identity Kit v2
(3 solid-anchor 1:1 logos + YouTube 2560x1440 Banner + Facebook 1640x624 Cover) + Dark/Light QA sheet.
Tests circular crop legibility at 140px, 64px, 40px, and 28px.
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
BRAND_DIR = ROOT / "Final" / "Brand"
OUT = ROOT / "out"
NPX = "npx.cmd" if sys.platform == "win32" else "npx"


def render_still(comp_id: str, out_png: Path) -> None:
    out_png.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        NPX, "remotion", "still", "out/shared_bundle", comp_id, str(out_png),
        "--frame=0", "--gl=angle", "--image-format=png",
    ]
    proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"FAILED {comp_id}:", proc.stderr, file=sys.stderr)
        sys.exit(proc.returncode)


def _circle_crop(img: Image.Image, size: int) -> Image.Image:
    im = img.resize((size, size), Image.Resampling.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size - 1, size - 1], fill=255)
    im.putalpha(mask)
    return im


def make_safe_zone_qa(logos: list[tuple[str, Path]], yt_p: Path, fb_p: Path, qa_out: Path) -> None:
    yt = Image.open(yt_p).convert("RGB")
    draw_yt = ImageDraw.Draw(yt)
    draw_yt.rectangle([507, 508, 2053, 931], outline=(215, 38, 30), width=6)
    yt_small = yt.resize((1280, 720), Image.Resampling.LANCZOS)

    fb = Image.open(fb_p).convert("RGB")
    draw_fb = ImageDraw.Draw(fb)
    draw_fb.ellipse([48, 360, 290, 602], outline=(215, 38, 30), width=6)
    fb_small = fb.resize((1280, 487), Image.Resampling.LANCZOS)

    row_h = 224
    total_h = 720 + 16 + 487 + 16 + len(logos) * row_h + 24
    canvas = Image.new("RGB", (1280, total_h), (15, 15, 15))
    canvas.paste(yt_small, (0, 0))
    canvas.paste(fb_small, (0, 736))

    y_start = 736 + 487 + 16
    ImageDraw.Draw(canvas).rectangle([640, y_start, 1280, total_h], fill=(255, 255, 255))

    for r_idx, (label, path) in enumerate(logos):
        im = Image.open(path).convert("RGB")
        ry = y_start + 12 + r_idx * row_h
        for base_x, txt_color in ((32, (240, 240, 240)), (672, (20, 20, 20))):
            draw = ImageDraw.Draw(canvas)
            draw.text((base_x, ry), label, fill=txt_color)
            canvas.paste(im.resize((176, 176), Image.Resampling.LANCZOS), (base_x, ry + 20))
            x_cur = base_x + 204
            for sz in (140, 64, 40, 28):
                c = _circle_crop(im, sz)
                cy = ry + 20 + (176 - sz) // 2
                canvas.paste(c, (x_cur, cy), c)
                draw.text((x_cur, cy + sz + 4), f"{sz}px", fill=txt_color)
                x_cur += sz + 22

    qa_out.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(qa_out, quality=92)


def main() -> None:
    l1 = BRAND_DIR / "NBE_Logo_v2_Obsidian.png"
    l2 = BRAND_DIR / "NBE_Logo_v2_SignalRed.png"
    l3 = BRAND_DIR / "NBE_Logo_v2_MoneyForest.png"
    yt = BRAND_DIR / "NBE_Banner_YouTube_2560x1440.png"
    fb = BRAND_DIR / "NBE_Banner_Facebook_1640x624.png"

    render_still("NBELogoV2Obsidian", l1)
    render_still("NBELogoV2SignalRed", l2)
    render_still("NBELogoV2MoneyForest", l3)
    render_still("NBEBannerYouTube", yt)
    render_still("NBEBannerFacebook", fb)

    qa = OUT / "brand_qa_v2.jpg"
    make_safe_zone_qa(
        [("Obsidian Ink (#111316)", l1), ("Signal Red (#D7261E)", l2), ("Money Forest (#0D3B2E)", l3)],
        yt,
        fb,
        qa,
    )
    print(json.dumps({
        "logoObsidian": str(l1),
        "logoSignalRed": str(l2),
        "logoMoneyForest": str(l3),
        "youtubeBanner": str(yt),
        "facebookBanner": str(fb),
        "qaPreview": str(qa),
    }, indent=2))


if __name__ == "__main__":
    main()
