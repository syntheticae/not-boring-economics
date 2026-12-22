"""Render diagnostic beat stills for Ep01PreviewOpen and tile into a QA contact sheet."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out" / "preview_stills"
OUT.mkdir(parents=True, exist_ok=True)
NPX = "npx.cmd" if sys.platform == "win32" else "npx"

FRAMES = [90, 300, 520, 760, 1000, 1250, 1450, 1560, 1700, 1950, 2120]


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

    # 4x3 grid of 640x360 thumbnails -> 2560x1080
    tw, th = 640, 360
    sheet = Image.new("RGB", (tw * 4, th * 3), (20, 20, 20))
    for i, (f, p) in enumerate(paths):
        im = Image.open(p).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        draw = ImageDraw.Draw(im)
        draw.rectangle([8, 8, 124, 38], fill=(17, 17, 17))
        draw.text((16, 16), f"f{f} ({f/30:.1f}s)", fill=(250, 250, 247))
        sheet.paste(im, ((i % 4) * tw, (i // 4) * th))

    sheet_path = ROOT / "out" / "ep01_preview_contact_sheet.jpg"
    sheet.save(sheet_path, quality=90)
    print(f"Saved contact sheet: {sheet_path}")


if __name__ == "__main__":
    main()
