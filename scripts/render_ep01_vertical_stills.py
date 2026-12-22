"""Render 5 representative beat stills per Ep01 9:16 vertical composition (15 total),
measure Bright Studio 3D mean luma (>= 165.0), and pack 3 safe-zone QA contact sheets
with worst-case Reels/Shorts/TikTok UI masks (top 15%, bottom 22%, left 6%, right 17%)."""

from __future__ import annotations

import json
import subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
BUNDLE = ROOT / "out" / "ep01_vertical_bundle"
OUT = ROOT / "out" / "ep01_vertical_stills"
OUT.mkdir(parents=True, exist_ok=True)

TL = json.loads((ROOT / "src" / "data" / "ep01_verticals_timeline.json").read_text(encoding="utf-8"))
BY = {v["id"]: v for v in TL["verticals"]}


def beat_at(vid: str, role: str, frac: float = 0.25) -> int:
    b = next(x for x in BY[vid]["beats"] if x["role"] == role)
    return int(b["startFrame"] + max(10, min(b["durationFrames"] - 10, b["durationFrames"] * frac)))


def dio_teaser_mid() -> int:
    b = next(x for x in BY["teaser1"]["beats"] if x["role"] == "diorama_vault")
    intro = min(30, int(b["durationFrames"] * 0.24))
    return int(b["startFrame"] + intro + (b["durationFrames"] - intro) * 0.5)


SHOTS = {
    "teaser1": ("Ep01Teaser1Vertical", [
        (25, "t1_01_cold_open"),
        (beat_at("teaser1", "hotdog_150", 0.22), "t1_02_split_receipt"),
        (beat_at("teaser1", "margin_2cents", 0.22), "t1_03_pnl_1_87pct"),
        (dio_teaser_mid(), "t1_04_isodiorama_3d"),
        (beat_at("teaser1", "cta_audit", 0.78), "t1_05_cta_related"),
    ]),
    "short1": ("Ep01Short1Vertical", [
        (30, "s1_01_hotdog_open"),
        (beat_at("short1", "inflation_450", 0.25), "s1_02_inflation_receipt"),
        (beat_at("short1", "sinegal_quote", 0.72), "s1_03_figure_it_out"),
        (beat_at("short1", "birds_150m", 0.28), "s1_04_rotisserie_chart"),
        (beat_at("short1", "verdict_stamp", 0.78), "s1_05_verdict_stamp"),
    ]),
    "short2": ("Ep01Short2Vertical", [
        (28, "s2_01_ledger_open"),
        (beat_at("short2", "inventory_18b", 0.40), "s2_02_inventory_pnl"),
        (beat_at("short2", "supplier_float_167b", 0.28), "s2_03_dio_dpo_race"),
        (beat_at("short2", "diorama_float", 0.48), "s2_04_cashfloat_3d"),
        (beat_at("short2", "verdict_zero_interest", 0.78), "s2_05_verdict_stamp"),
    ]),
}


def apply_safe_overlay(img_rgba: Image.Image) -> Image.Image:
    """Shade combined Reels+Shorts+TikTok UI masks semi-transparently onto QA thumbnail."""
    w, h = img_rgba.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    top_y = int(round(0.15 * h))
    bot_y = int(round(0.78 * h))
    left_x = int(round(0.06 * w))
    right_x = int(round(0.83 * w))
    shade = (0, 180, 220, 68)
    d.rectangle([0, 0, w, top_y], fill=shade)
    d.rectangle([0, bot_y, w, h], fill=shade)
    d.rectangle([0, top_y, left_x, bot_y], fill=shade)
    d.rectangle([right_x, top_y, w, bot_y], fill=shade)
    d.rectangle([left_x, top_y, right_x, bot_y], outline=(255, 212, 59, 210), width=3)
    return Image.alpha_composite(img_rgba, overlay).convert("RGB")


for vid, (comp, items) in SHOTS.items():
    stills = []
    for frame, tag in items:
        out_png = OUT / f"{tag}.png"
        print(f"[still] {tag} ({comp} f{frame})", flush=True)
        subprocess.run(
            [
                "npx.cmd", "remotion", "still", str(BUNDLE), comp, str(out_png),
                f"--frame={frame}", "--gl=angle", "--loglevel=error",
            ],
            cwd=str(ROOT),
            check=True,
        )
        stills.append((tag, out_png))

    # Measure 3D diorama mean luma
    for tag, fp in stills:
        if "3d" in tag:
            arr = np.asarray(Image.open(fp).convert("L"), dtype=np.float32)
            print(f"[luma] {tag}: mean_luma={arr.mean():.2f} (gate >= 165.0)", flush=True)

    # Pack 5-across contact sheet (324x576 per tile -> 1620x576 crisp readable QA sheet)
    TW, TH = 324, 576
    sheet = Image.new("RGB", (TW * len(stills), TH), (20, 20, 20))
    draw = ImageDraw.Draw(sheet)
    for i, (tag, fp) in enumerate(stills):
        raw = Image.open(fp).convert("RGBA").resize((TW, TH), Image.Resampling.LANCZOS)
        masked = apply_safe_overlay(raw)
        sheet.paste(masked, (i * TW, 0))
        draw.rectangle([i * TW + 4, 4, i * TW + 210, 26], fill=(17, 17, 17))
        draw.text((i * TW + 10, 9), tag, fill=(255, 255, 255))
    out_sheet = OUT / f"sheet_{vid}.jpg"
    sheet.save(out_sheet, quality=92)
    print(f"[sheet] {out_sheet}", flush=True)
