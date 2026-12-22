"""Render representative beat stills across ALL 7 Ep01 chapters, pack 4x3 contact sheets,
and measure mean luma on both 3D IsoDiorama scenes (must be >= 165)."""

from __future__ import annotations

import json
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
BUNDLE = ROOT / "out" / "ep01_bundle"
OUT = ROOT / "out" / "ep01_stills"
OUT.mkdir(parents=True, exist_ok=True)

TL = json.loads((ROOT / "src" / "data" / "ep01_timeline.json").read_text(encoding="utf-8"))
CH = {c["id"]: c for c in TL["chapters"]}


def beat_mid(cid: str, role: str, offset_frac: float = 0.28) -> int:
    b = next(x for x in CH[cid]["beats"] if x["role"] == role)
    return int(b["startFrame"] + min(90, max(20, b["durationFrames"] * offset_frac)))


SHOTS = [
    ("Ep01Ch01", 35, "ch01_01_warehouse_us"),
    ("Ep01Ch01", 82, "ch01_02_receipt_early"),
    ("Ep01Ch01", 1225, "ch01_03_card_slam_early"),
    ("Ep01Ch01", 1418, "ch01_04_isodiorama"),
    ("Ep01Ch02", beat_mid("ch02", "supermarket_40k", 0.15), "ch02_01_40k_skus"),
    ("Ep01Ch02", beat_mid("ch02", "costco_4k", 0.12), "ch02_02_914_warehouses"),
    ("Ep01Ch02", beat_mid("ch02", "markup_cap", 0.22), "ch02_03_markup_14_15"),
    ("Ep01Ch02", beat_mid("ch02", "peer_chart", 0.16), "ch02_04_peer_chart"),
    ("Ep01Ch03", beat_mid("ch03", "hotdog_open", 0.12), "ch03_01_hotdog_grill"),
    ("Ep01Ch03", beat_mid("ch03", "inflation_receipt", 0.22), "ch03_02_inflation_receipt"),
    ("Ep01Ch03", beat_mid("ch03", "sinegal_quote", 0.72), "ch03_03_figure_it_out"),
    ("Ep01Ch03", beat_mid("ch03", "fremont_plant", 0.24), "ch03_04_fremont_450m"),
    ("Ep01Ch04", beat_mid("ch04", "top_line", 0.12), "ch04_01_topline_275b"),
    ("Ep01Ch04", beat_mid("ch04", "cogs_sga", 0.08), "ch04_02_pnl_10k"),
    ("Ep01Ch04", beat_mid("ch04", "share_reveal", 0.30), "ch04_03_share_chart"),
    ("Ep01Ch04", beat_mid("ch04", "renewal_grid", 0.12), "ch04_04_renewal_grid"),
    ("Ep01Ch05", beat_mid("ch05", "fee_hike_open", 0.38), "ch05_01_fee_hike_receipt"),
    ("Ep01Ch05", beat_mid("ch05", "exec_math", 0.16), "ch05_02_exec_card_math"),
    ("Ep01Ch05", beat_mid("ch05", "exec_metric", 0.50), "ch05_03_exec_73_6"),
    ("Ep01Ch05", beat_mid("ch05", "kirkland", 0.32), "ch05_04_kirkland_pallet"),
    ("Ep01Ch06", beat_mid("ch06", "dio_calc", 0.08), "ch06_01_inventory_pnl"),
    ("Ep01Ch06", beat_mid("ch06", "dpo_compare", 0.35), "ch06_02_cash_cycle_bar"),
    ("Ep01Ch06", beat_mid("ch06", "deferred_fees", 0.80), "ch06_03_float_chart"),
    ("Ep01Ch06", next(x for x in CH["ch06"]["beats"] if x["role"] == "diorama_float")["startFrame"] + 90, "ch06_04_cash_float_diorama"),
    ("Ep01Ch07", beat_mid("ch07", "risk_ecom", 0.28), "ch07_01_risk01_card"),
    ("Ep01Ch07", next(x for x in CH["ch07"]["beats"] if x["role"] == "verdict")["startFrame"] + 185, "ch07_02_forensic_stamp"),
    ("Ep01Ch07", next(x for x in CH["ch07"]["beats"] if x["role"] == "ep02_tease")["startFrame"] + 190, "ch07_03_ep02_airplane"),
    ("Ep01Ch07", next(x for x in CH["ch07"]["beats"] if x["role"] == "outro")["startFrame"] + 60, "ch07_04_outro_v5"),
]

rendered: list[tuple[str, Path]] = []
for comp, frame, name in SHOTS:
    out_png = OUT / f"{name}.png"
    print(f"[still] {name} ({comp} f{frame})", flush=True)
    subprocess.run(
        [
            "npx.cmd", "remotion", "still", str(BUNDLE), comp, str(out_png),
            f"--frame={frame}", "--gl=angle", "--loglevel=error",
        ],
        cwd=str(ROOT),
        check=True,
    )
    rendered.append((name, out_png))

# Measure 3D diorama mean luma
for tag in ("ch01_04_isodiorama", "ch06_04_cash_float_diorama"):
    p = OUT / f"{tag}.png"
    arr = np.asarray(Image.open(p).convert("L"), dtype=np.float32)
    print(f"[luma] {tag}: mean_luma={arr.mean():.2f} (gate >= 165.0)")

# Pack 4x3 contact sheets (3 sheets max)
TW, TH, COLS, ROWS = 480, 270, 4, 3
for si in range(0, len(rendered), COLS * ROWS):
    chunk = rendered[si : si + COLS * ROWS]
    sheet = Image.new("RGB", (TW * COLS, TH * ROWS), (22, 22, 22))
    draw = ImageDraw.Draw(sheet)
    for idx, (label, fp) in enumerate(chunk):
        r, c = divmod(idx, COLS)
        im = Image.open(fp).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS)
        sheet.paste(im, (c * TW, r * TH))
        draw.rectangle([c * TW + 6, r * TH + 6, c * TW + 280, r * TH + 30], fill=(17, 17, 17))
        draw.text((c * TW + 12, r * TH + 11), label, fill=(255, 255, 255))
    out_sheet = OUT / f"sheet_{si // (COLS * ROWS) + 1}.jpg"
    sheet.save(out_sheet, quality=90)
    print(f"[sheet] {out_sheet}")
