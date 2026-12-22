"""Render EP02 thumbnail + mobile downscales + 28 chapter stills + 15 vertical stills,
pack 4x3 / 5-across contact sheets, and verify Bright Studio 3D mean luma (>= 165.0).
Linux Cloud/Remote safe: uses `npx` and `--gl=swangle`."""

from __future__ import annotations

import json
import shutil
import subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
BUNDLE = ROOT / "out" / "ep02_bundle"
OUT = ROOT / "out" / "ep02_stills"
OUT.mkdir(parents=True, exist_ok=True)
THUMB_DIR = ROOT / "Final" / "Thumbnails"
THUMB_DIR.mkdir(parents=True, exist_ok=True)

TL = json.loads((ROOT / "src" / "data" / "ep02_timeline.json").read_text(encoding="utf-8"))
CH = {c["id"]: c for c in TL["chapters"]}
VTL = json.loads((ROOT / "src" / "data" / "ep02_verticals_timeline.json").read_text(encoding="utf-8"))
VT = {v["id"]: v for v in VTL["verticals"]}


def render_still(comp: str, frame: int, out_png: Path) -> None:
    print(f"[still] {out_png.name} ({comp} f{frame})", flush=True)
    subprocess.run(
        [
            "npx", "remotion", "still", str(BUNDLE), comp, str(out_png),
            f"--frame={frame}", "--gl=swangle", "--loglevel=error",
        ],
        cwd=str(ROOT),
        check=True,
    )


def ch_at(cid: str, role: str, frac: float = 0.30) -> int:
    b = next(x for x in CH[cid]["beats"] if x["role"] == role)
    return int(b["startFrame"] + max(12, min(b["durationFrames"] - 12, b["durationFrames"] * frac)))


def vt_at(vid: str, role: str, frac: float = 0.35) -> int:
    b = next(x for x in VT[vid]["beats"] if x["role"] == role)
    return int(b["startFrame"] + max(10, min(b["durationFrames"] - 10, b["durationFrames"] * frac)))


def apply_safe_overlay(img_rgba: Image.Image) -> Image.Image:
    """Shade combined Reels+Shorts+TikTok UI masks semi-transparently onto QA thumbnail."""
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


def main() -> None:
    # 1. Thumbnail A v5 + mobile downscales + bottom-right 140x44px safe check
    thumb_v5 = THUMB_DIR / "Ep02_Thumb_A_v5.png"
    render_still("Ep02ThumbA", 0, thumb_v5)
    shutil.copy2(thumb_v5, ROOT / "Final" / "Ep02_Thumb_A.png")

    im_th = Image.open(thumb_v5).convert("RGB")
    im_th.resize((320, 180), Image.Resampling.LANCZOS).save(OUT / "thumb_320x180.png")
    im_th.resize((160, 90), Image.Resampling.LANCZOS).save(OUT / "thumb_160x90.png")
    safe = im_th.convert("RGBA")
    ov = Image.new("RGBA", safe.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    d.rectangle([1040, 610, 1280, 720], fill=(215, 38, 30, 80), outline=(255, 212, 59, 255), width=4)
    Image.alpha_composite(safe, ov).convert("RGB").save(OUT / "thumb_safe_check.png")

    # 2. 28 16:9 chapter stills (4 per chapter)
    shots_16x9 = [
        ("Ep02Ch01", 25, "ch01_01_cold_open"),
        ("Ep02Ch01", ch_at("ch01", "slam_10k", 0.30), "ch01_02_10k_slam"),
        ("Ep02Ch01", ch_at("ch01", "beat_google", 0.45), "ch01_03_beat_google"),
        ("Ep02Ch01", ch_at("ch01", "page70_hook", 0.55), "ch01_04_page70_hook"),
        ("Ep02Ch02", ch_at("ch02", "gaming_origin", 0.25), "ch02_01_gaming"),
        ("Ep02Ch02", ch_at("ch02", "datacenter_194b", 0.30), "ch02_02_datacenter_194b"),
        ("Ep02Ch02", ch_at("ch02", "cuda_tollbooth", 0.35), "ch02_03_cuda_moat"),
        ("Ep02Ch02", ch_at("ch02", "per_employee_286m", 0.50), "ch02_04_per_emp"),
        ("Ep02Ch03", ch_at("ch03", "fabless_open", 0.25), "ch03_01_intel_fabs"),
        ("Ep02Ch03", ch_at("ch03", "capex_6b_vs_intel", 0.35), "ch03_02_capex_vs_intel"),
        ("Ep02Ch03", ch_at("ch03", "peer_margins_chart", 0.40), "ch03_03_peer_margins"),
        ("Ep02Ch03", ch_at("ch03", "tsmc_moat", 0.45), "ch03_04_tsmc_moat"),
        ("Ep02Ch04", ch_at("ch04", "open_10k_pnl", 0.25), "ch04_01_open_10k"),
        ("Ep02Ch04", ch_at("ch04", "top_line_216b", 0.35), "ch04_02_pnl_216b"),
        ("Ep02Ch04", ch_at("ch04", "op_margin_60pct", 0.45), "ch04_03_op_margin_60"),
        ("Ep02Ch04", ch_at("ch04", "cash_buybacks", 0.45), "ch04_04_cash_62b"),
        ("Ep02Ch05", ch_at("ch05", "page70_open", 0.25), "ch05_01_page70_open"),
        ("Ep02Ch05", ch_at("ch05", "equity_22b_surge", 0.40), "ch05_02_equity_22b"),
        ("Ep02Ch05", ch_at("ch05", "cloud_rentback_27b", 0.40), "ch05_03_cloud_27b"),
        ("Ep02Ch05", ch_at("ch05", "diorama_circular_loop", 0.50), "ch05_04_diorama_loop_3d"),
        ("Ep02Ch06", ch_at("ch06", "concentration_36pct", 0.30), "ch06_01_conc_36pct"),
        ("Ep02Ch06", ch_at("ch06", "ar_56pct_three", 0.40), "ch06_02_ar_56pct"),
        ("Ep02Ch06", ch_at("ch06", "supply_cam_95b", 0.40), "ch06_03_supply_95b"),
        ("Ep02Ch06", ch_at("ch06", "diorama_supply_bet", 0.50), "ch06_04_diorama_supply_3d"),
        ("Ep02Ch07", ch_at("ch07", "risk_custom_asics", 0.35), "ch07_01_risk_asics"),
        ("Ep02Ch07", ch_at("ch07", "risk_export_supply", 0.40), "ch07_02_risk_export"),
        ("Ep02Ch07", ch_at("ch07", "verdict_stamp", 0.55), "ch07_03_verdict_stamp"),
        ("Ep02Ch07", ch_at("ch07", "ep03_airline_tease", 0.50), "ch07_04_ep03_tease"),
    ]
    rendered_16x9: list[tuple[str, Path]] = []
    for comp, frame, name in shots_16x9:
        out_png = OUT / f"{name}.png"
        render_still(comp, frame, out_png)
        rendered_16x9.append((name, out_png))

    TW, TH, COLS, ROWS = 480, 270, 4, 3
    for si in range(0, len(rendered_16x9), COLS * ROWS):
        chunk = rendered_16x9[si : si + COLS * ROWS]
        sheet = Image.new("RGB", (TW * COLS, TH * ROWS), (22, 22, 22))
        draw = ImageDraw.Draw(sheet)
        for idx, (label, fp) in enumerate(chunk):
            r, c = divmod(idx, COLS)
            im = Image.open(fp).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS)
            sheet.paste(im, (c * TW, r * TH))
            draw.rectangle([c * TW + 6, r * TH + 6, c * TW + 280, r * TH + 30], fill=(17, 17, 17))
            draw.text((c * TW + 12, r * TH + 11), label, fill=(255, 255, 255))
        out_sheet = OUT / f"sheet_16x9_{si // (COLS * ROWS) + 1}.jpg"
        sheet.save(out_sheet, quality=90)
        print(f"[sheet] {out_sheet}", flush=True)

    # 3. 15 9:16 vertical stills (5 per vertical) with UI safe-zone mask
    shots_9x16 = {
        "teaser1": ("Ep02Teaser1Vertical", [
            (20, "t1_01_cold_open"),
            (vt_at("teaser1", "beat_google", 0.35), "t1_02_beat_google"),
            (vt_at("teaser1", "equity_22b", 0.40), "t1_03_equity_22b"),
            (vt_at("teaser1", "loop_64b", 0.50), "t1_04_diorama_loop_3d"),
            (vt_at("teaser1", "cta_audit", 0.55), "t1_05_cta_audit"),
        ]),
        "short1": ("Ep02Short1Vertical", [
            (20, "s1_01_cold_open"),
            (vt_at("short1", "nvda_num", 0.40), "s1_02_nvda_vs_googl"),
            (vt_at("short1", "intel_pain", 0.40), "s1_03_intel_capex"),
            (vt_at("short1", "margins_71", 0.45), "s1_04_margins_71"),
            (vt_at("short1", "verdict_ip", 0.55), "s1_05_verdict_stamp"),
        ]),
        "short2": ("Ep02Short2Vertical", [
            (20, "s2_01_cold_open"),
            (vt_at("short2", "stake_jump", 0.40), "s2_02_stake_jump"),
            (vt_at("short2", "cloud_27b", 0.45), "s2_03_cloud_27b"),
            (vt_at("short2", "sum_64b", 0.50), "s2_04_diorama_loop_3d"),
            (vt_at("short2", "verdict_loop", 0.55), "s2_05_verdict_stamp"),
        ]),
    }

    luma_report: dict[str, float] = {}
    for name, fp in rendered_16x9:
        if "_3d" in name:
            arr = np.asarray(Image.open(fp).convert("L"), dtype=np.float32)
            luma_report[name] = round(float(arr.mean()), 2)

    for vid, (comp, items) in shots_9x16.items():
        stills = []
        for frame, tag in items:
            out_png = OUT / f"{tag}.png"
            render_still(comp, frame, out_png)
            stills.append((tag, out_png))
            if "_3d" in tag:
                arr = np.asarray(Image.open(out_png).convert("L"), dtype=np.float32)
                luma_report[tag] = round(float(arr.mean()), 2)

        VT_W, VT_H = 324, 576
        sheet = Image.new("RGB", (VT_W * len(stills), VT_H), (20, 20, 20))
        draw = ImageDraw.Draw(sheet)
        for i, (tag, fp) in enumerate(stills):
            raw = Image.open(fp).convert("RGBA").resize((VT_W, VT_H), Image.Resampling.LANCZOS)
            sheet.paste(apply_safe_overlay(raw), (i * VT_W, 0))
            draw.rectangle([i * VT_W + 4, 4, i * VT_W + 215, 26], fill=(17, 17, 17))
            draw.text((i * VT_W + 10, 9), tag, fill=(255, 255, 255))
        out_sheet = OUT / f"sheet_{vid}.jpg"
        sheet.save(out_sheet, quality=92)
        print(f"[sheet] {out_sheet}", flush=True)

    print(json.dumps({"dioramaLuma": luma_report, "allGe165": all(v >= 165.0 for v in luma_report.values())}, indent=2))
    if not all(v >= 165.0 for v in luma_report.values()):
        raise SystemExit("FAIL: 3D diorama mean_luma < 165.0")


if __name__ == "__main__":
    main()
