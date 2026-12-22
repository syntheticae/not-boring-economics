"""Render diagnostic beat stills for ALL 15 beats of Ep01PreviewOpen v2 and tile into a 4x4 QA contact sheet."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out" / "preview_stills_v2"
OUT.mkdir(parents=True, exist_ok=True)
NPX = "npx.cmd" if sys.platform == "win32" else "npx"

# One hero frame inside every one of the 15 beats (plus IsoDiorama mid-sweep!)
FRAMES = [35, 118, 232, 348, 455, 588, 715, 815, 995, 1085, 1170, 1290, 1418, 1520, 1650]


def main() -> None:
    paths: list[tuple[int, Path]] = []
    for f in FRAMES:
        p = OUT / f"f{f:04d}.png"
        cmd = [
            NPX, "remotion", "still", "out/shared_bundle", "Ep01PreviewOpen", str(p),
            f"--frame={f}", "--gl=angle", "--image-format=png",
        ]
        proc = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, check=False)
        if proc.returncode != 0:
            print(f"FAILED f{f}:", proc.stderr[-800:], file=sys.stderr)
            sys.exit(proc.returncode)
        paths.append((f, p))
        print(f"OK f{f:04d}")

    tw, th = 640, 360
    sheet = Image.new("RGB", (tw * 4, th * 4), (17, 19, 22))
    for i, (f, p) in enumerate(paths):
        im = Image.open(p).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        draw = ImageDraw.Draw(im)
        draw.rectangle([8, 8, 134, 38], fill=(17, 19, 22))
        draw.text((16, 16), f"f{f} ({f/30:.1f}s)", fill=(250, 250, 247))
        sheet.paste(im, ((i % 4) * tw, (i // 4) * th))

    sheet_path = ROOT / "out" / "ep01_preview_v2_contact_sheet.jpg"
    sheet.save(sheet_path, quality=90)
    print(f"Saved contact sheet: {sheet_path}")


if __name__ == "__main__":
    main()
