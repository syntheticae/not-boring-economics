#!/usr/bin/env python3
"""Not Boring Economics — Deterministic Pre-Gate-A Thumbnail Normalizer & Quality Gate.

Normalizes generated 16:9 images to exact 1280x720 PNG, generates 320x180 & 160x90
mobile previews plus a 140x44 bottom-right YouTube timestamp safe-zone overlay,
runs deterministic Pre-Gate-A quality checks (pill safe-zone, last-3 Lab palette
non-repetition, silhouette edge crop, 160x90 mobile clarity, inline title.py pairing),
supports side-by-side `--compare-ab` stitching into ONE `gate_a_ab_board.png`, and
optionally installs winning thumbnails to `Final/Episode XX/EpXX_Thumb_A.png`.

Usage:
  python3 scripts/qa_thumbnail.py --episode ep26 --src path/to/gen.png --label OptA --out-dir out/thumb_qa_ep26
  python3 scripts/qa_thumbnail.py --episode ep26 --compare-ab optA.png optB.png --title "..." --thumb "FREE BANK" --out-dir out/thumb_qa_ep26
  python3 scripts/qa_thumbnail.py --episode ep26 --src path/to/winner.png --install
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import os
import re
import shutil
import sys
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT_DIR = Path(__file__).resolve().parent.parent
TARGET_W, TARGET_H = 1280, 720

BG_FAMILIES = (
    "WARM_CREAM",
    "OBSIDIAN",
    "SIGNAL_RED",
    "SKY_TEAL",
    "EMERALD",
    "BRUSHED_METAL",
)

STOP_FALLBACK = {
    "the", "a", "an", "of", "for", "to", "in", "on", "and", "or", "is", "are",
    "with", "your", "you", "my", "i", "this", "that", "it", "how", "what", "why",
}


def _load_title_module():
    linter_path = ROOT_DIR / ".agents" / "skills" / "nbe-yt-package" / "title.py"
    if not linter_path.exists():
        return None
    try:
        spec = importlib.util.spec_from_file_location("nbe_title_linter_qa", str(linter_path))
        if spec is None or spec.loader is None:
            return None
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        return mod
    except Exception:
        return None


def _load_font(size: int, bold: bool = True) -> ImageFont.ImageFont | ImageFont.FreeTypeFont:
    candidates = (
        [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
            "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
            "C:/Windows/Fonts/arialbd.ttf",
        ]
        if bold
        else [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
            "/usr/share/fonts/truetype/freefont/FreeSans.ttf",
            "C:/Windows/Fonts/arial.ttf",
        ]
    )
    for cand in candidates:
        if Path(cand).exists():
            try:
                return ImageFont.truetype(cand, size)
            except Exception:
                pass
    return ImageFont.load_default()


def draw_dashed_rect(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    color: tuple[int, int, int, int],
    width: int = 3,
    dash: int = 10,
    gap: int = 6,
) -> None:
    x0, y0, x1, y1 = box
    step = dash + gap
    for x in range(x0, x1, step):
        draw.line([(x, y0), (min(x + dash, x1), y0)], fill=color, width=width)
        draw.line([(x, y1), (min(x + dash, x1), y1)], fill=color, width=width)
    for y in range(y0, y1, step):
        draw.line([(x0, y), (x0, min(y + dash, y1))], fill=color, width=width)
        draw.line([(x1, y), (x1, min(y + dash, y1))], fill=color, width=width)


def normalize_16x9(src: Path) -> Image.Image:
    im = Image.open(src).convert("RGB")
    w, h = im.size
    target_ratio = TARGET_W / TARGET_H
    cur_ratio = w / h
    if abs(cur_ratio - target_ratio) > 0.01:
        if cur_ratio > target_ratio:
            new_w = round(h * target_ratio)
            left = (w - new_w) // 2
            im = im.crop((left, 0, left + new_w, h))
        else:
            new_h = round(w / target_ratio)
            top = (h - new_h) // 2
            im = im.crop((0, top, w, top + new_h))
    if im.size != (TARGET_W, TARGET_H):
        im = im.resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)
    return im


def render_safe_overlay(im: Image.Image) -> Image.Image:
    safe = im.convert("RGBA")
    ov = Image.new("RGBA", safe.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    d.rectangle([1040, 610, 1280, 720], fill=(215, 38, 30, 52))
    draw_dashed_rect(d, (1040, 610, 1278, 718), (255, 255, 255, 190), width=2, dash=10, gap=8)
    d.rectangle([1140, 676, 1280, 720], fill=(215, 38, 30, 96))
    draw_dashed_rect(d, (1140, 676, 1278, 718), (255, 212, 59, 255), width=4, dash=10, gap=6)
    d.text((1144, 654), "140x44", fill=(255, 212, 59, 255), font=_load_font(16, bold=True))
    return Image.alpha_composite(safe, ov).convert("RGB")


def srgb_to_lab(rgb: np.ndarray) -> np.ndarray:
    """Convert sRGB (0..255) to CIE Lab (D65) in pure numpy."""
    c = np.asarray(rgb, dtype=np.float64) / 255.0
    lin = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    x = lin[..., 0] * 0.4124564 + lin[..., 1] * 0.3575761 + lin[..., 2] * 0.1804375
    y = lin[..., 0] * 0.2126729 + lin[..., 1] * 0.7151522 + lin[..., 2] * 0.0721750
    z = lin[..., 0] * 0.0193339 + lin[..., 1] * 0.1191920 + lin[..., 2] * 0.9503041
    x /= 0.95047
    z /= 1.08883
    eps = 216.0 / 24389.0
    kap = 24389.0 / 27.0
    fx = np.where(x > eps, np.cbrt(x), (kap * x + 16.0) / 116.0)
    fy = np.where(y > eps, np.cbrt(y), (kap * y + 16.0) / 116.0)
    fz = np.where(z > eps, np.cbrt(z), (kap * z + 16.0) / 116.0)
    return np.stack([116.0 * fy - 16.0, 500.0 * (fx - fy), 200.0 * (fy - fz)], axis=-1)


def classify_bg_family(lab: np.ndarray) -> str:
    L, a, b = float(lab[0]), float(lab[1]), float(lab[2])
    if a >= 22.0 and a > b * 0.65:
        return "SIGNAL_RED"
    if a <= -9.0 and b >= -8.0:
        return "EMERALD"
    if b <= -12.0 or (a <= -8.0 and b < -8.0):
        return "SKY_TEAL"
    if L >= 74.0 and b >= -2.5 and -8.0 <= a <= 12.0:
        return "WARM_CREAM"
    if L < 28.0:
        return "OBSIDIAN"
    return "BRUSHED_METAL"


def extract_border_palette(img_or_path: Image.Image | Path, ring_px: int = 24) -> dict[str, Any]:
    """Compute border-ring median RGB, CIE Lab, coarse bg_family, and studio-ground uniformity."""
    im = normalize_16x9(img_or_path) if isinstance(img_or_path, Path) else img_or_path
    arr = np.asarray(im, dtype=np.float64)
    r = min(ring_px, arr.shape[0] // 8, arr.shape[1] // 8)
    border = np.concatenate(
        [
            arr[:r, :, :].reshape(-1, 3),
            arr[-r:, :, :].reshape(-1, 3),
            arr[r:-r, :r, :].reshape(-1, 3),
            arr[r:-r, -r:, :].reshape(-1, 3),
        ],
        axis=0,
    )
    med_rgb = np.median(border, axis=0)
    med_lab = srgb_to_lab(med_rgb)
    bg_family = classify_bg_family(med_lab)
    border_dist = np.linalg.norm(border - med_rgb, axis=-1)
    uniform_ratio = float((border_dist <= 48.0).mean())
    return {
        "medianRgb": [round(float(v), 1) for v in med_rgb],
        "medianLab": [round(float(v), 2) for v in med_lab],
        "bgFamily": bg_family,
        "borderUniformity": round(uniform_ratio, 3),
    }


def _sobel_edge_energy(gray: np.ndarray) -> float:
    g = gray.astype(np.float64)
    if g.shape[0] < 3 or g.shape[1] < 3:
        return 0.0
    gx = (
        -g[:-2, :-2] + g[:-2, 2:]
        - 2.0 * g[1:-1, :-2] + 2.0 * g[1:-1, 2:]
        - g[2:, :-2] + g[2:, 2:]
    ) / 8.0
    gy = (
        -g[:-2, :-2] - 2.0 * g[:-2, 1:-1] - g[:-2, 2:]
        + g[2:, :-2] + 2.0 * g[2:, 1:-1] + g[2:, 2:]
    ) / 8.0
    return float(np.hypot(gx, gy).mean())


def _parse_ep_num(text: str) -> int:
    m = re.search(r"(?:episode[\s_-]*|ep)(\d+)", text, flags=re.I)
    if m:
        return int(m.group(1))
    nums = re.findall(r"\d+", text)
    return int(nums[0]) if nums else 0


def find_recent_shipped_thumbs(
    current_ep_num: int,
    compare_dir: Path | None = None,
    limit: int = 3,
) -> list[dict[str, Any]]:
    """Locate last 3 shipped NBE thumbnails and compute their border-ring Lab profiles."""
    found: list[tuple[int, str, Path]] = []
    if compare_dir is not None and compare_dir.exists():
        imgs = [
            p
            for p in compare_dir.rglob("*")
            if p.is_file() and p.suffix.lower() in {".png", ".jpg", ".jpeg"}
        ]
        thumb_imgs = [p for p in imgs if "thumb" in p.name.lower()] or imgs
        for p in thumb_imgs:
            ep_n = _parse_ep_num(str(p.relative_to(compare_dir)))
            label = f"ep{ep_n:02d}" if ep_n > 0 else p.stem
            found.append((ep_n, label, p))
    else:
        final_dir = ROOT_DIR / "Final"
        if final_dir.exists():
            for ep_dir in final_dir.glob("Episode *"):
                if not ep_dir.is_dir():
                    continue
                ep_n = _parse_ep_num(ep_dir.name)
                if current_ep_num > 0 and ep_n >= current_ep_num:
                    continue
                exact = ep_dir / f"Ep{ep_n:02d}_Thumb_A.png"
                if exact.exists():
                    pick = exact
                else:
                    cands = sorted(ep_dir.glob("Ep*_Thumb_A*.png"))
                    if not cands:
                        continue
                    pick = cands[0]
                found.append((ep_n, f"ep{ep_n:02d}", pick))

    found.sort(key=lambda item: (item[0], item[2].name))
    recent = found[-limit:]
    refs: list[dict[str, Any]] = []
    for ep_n, ep_id, path in recent:
        try:
            pal = extract_border_palette(path)
            refs.append({
                "episode": ep_id,
                "epNum": ep_n,
                "path": str(path),
                **pal,
            })
        except Exception:
            continue
    return refs


def check_packaging(title: str | None, thumb: str | None) -> dict[str, Any]:
    """Inline `.agents/skills/nbe-yt-package/title.py` check with strict NBE rules."""
    hard_fails: list[str] = []
    warnings: list[str] = []
    if not title and not thumb:
        return {"skipped": True, "hardFails": hard_fails, "warnings": warnings}

    mod = _load_title_module()
    word_fn = getattr(mod, "words", None) or (lambda s: re.findall(r"[a-z0-9']+", s.lower()))
    stop_set = getattr(mod, "STOP", STOP_FALLBACK)
    check_fn = getattr(mod, "check", None)

    t_clean = (title or "").strip()
    h_clean = (thumb or "").strip()
    result: dict[str, Any] = {
        "skipped": False,
        "title": t_clean,
        "thumb": h_clean,
        "titleChars": len(t_clean),
        "thumbWords": len(word_fn(h_clean)) if h_clean else 0,
    }

    if t_clean and check_fn is not None:
        lint = check_fn(t_clean, h_clean or None)
        result["titleScore"] = lint["score"]
        result["titleIssues"] = [{"code": k, "message": m} for k, m in lint.get("issues", [])]
        result["titleGood"] = lint.get("good", [])
        for code, msg in lint.get("issues", []):
            if code in ("length", "shouting", "vague", "front-load"):
                warnings.append(f"packaging({code}): {msg}")

    if h_clean:
        h_words = word_fn(h_clean)
        if len(h_words) > 3:
            hard_fails.append(
                f"packaging_check: thumbnail text has {len(h_words)} words (strict max 3): '{h_clean}'"
            )

    if t_clean and h_clean:
        tw = set(word_fn(t_clean)) - set(stop_set)
        hw = set(word_fn(h_clean)) - set(stop_set)
        shared = sorted(tw & hw)
        result["sharedWords"] = shared
        if shared:
            hard_fails.append(
                f"packaging_check: thumbnail repeats title words ({', '.join(shared)}) — 0% overlap required"
            )

    if t_clean and len(t_clean) > 44:
        cut44 = t_clean[:44].rsplit(" ", 1)[0] if " " in t_clean[:44] else t_clean[:44]
        tail = t_clean[len(cut44):].strip()
        tail_nums = re.findall(r"\$?\d[\d,.]*%?[BMK]?", tail)
        result["mobile44Preview"] = f"{cut44}..."
        extra = f" (drops figure {', '.join(tail_nums)})" if tail_nums else ""
        warnings.append(
            f"packaging_check: title is {len(t_clean)}c (>44c mobile cut '{cut44}...'{extra} — check twist survives)"
        )

    result["hardFails"] = hard_fails
    result["warnings"] = warnings
    return result


def run_quality_checks(
    im: Image.Image,
    recent_refs: list[dict[str, Any]],
    title: str | None = None,
    thumb: str | None = None,
) -> dict[str, Any]:
    """Run all deterministic Pre-Gate-A checks on a normalized 1280x720 RGB image."""
    arr = np.asarray(im, dtype=np.float64)
    gray = 0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]

    hard_fails: list[str] = []
    warnings: list[str] = []

    # 1. bottom_right_pill_check: [1140:1280, 676:720] (140x44)
    pill = gray[676:720, 1140:1280]
    pill_edge = round(_sobel_edge_energy(pill), 2)
    pill_std = round(float(pill.std()), 2)
    pill_ok = not (pill_edge > 12.0 or pill_std > 18.0)
    if not pill_ok:
        hard_fails.append(
            f"bottom_right_pill_check: 140x44 timestamp corner busy (pill_edge={pill_edge} > 12.0 or pill_std={pill_std} > 18.0)"
        )
    pill_res = {
        "pass": pill_ok,
        "box": [1140, 676, 1280, 720],
        "pillEdge": pill_edge,
        "pillStd": pill_std,
        "thresholds": {"maxEdge": 12.0, "maxStd": 18.0},
    }

    # 2. palette_repeat_check: border-ring median Lab + coarse bg_family vs last 3 shipped
    pal = extract_border_palette(im)
    cand_lab = np.asarray(pal["medianLab"], dtype=np.float64)
    cand_fam = pal["bgFamily"]
    comparisons: list[dict[str, Any]] = []
    min_de: float | None = None
    closest_ep: str | None = None
    fam_repeats: list[str] = []
    for ref in recent_refs:
        ref_lab = np.asarray(ref["medianLab"], dtype=np.float64)
        de = round(float(np.linalg.norm(cand_lab - ref_lab)), 2)
        comparisons.append({
            "episode": ref["episode"],
            "bgFamily": ref["bgFamily"],
            "deltaE": de,
        })
        if min_de is None or de < min_de:
            min_de = de
            closest_ep = ref["episode"]
        if ref["bgFamily"] == cand_fam:
            fam_repeats.append(ref["episode"])

    pal_ok = True
    if min_de is not None and min_de < 18.0:
        pal_ok = False
        hard_fails.append(
            f"palette_repeat_check: border Lab deltaE={min_de} < 18.0 vs {closest_ep} (bg_family={cand_fam})"
        )
    if fam_repeats:
        pal_ok = False
        hard_fails.append(
            f"palette_repeat_check: bg_family '{cand_fam}' repeats last-3 episode(s): {', '.join(fam_repeats)}"
        )
    palette_res = {
        "pass": pal_ok,
        **pal,
        "minDeltaE": min_de,
        "closestEpisode": closest_ep,
        "repeatedFamilyIn": fam_repeats,
        "recentComparisons": comparisons,
    }

    # 3. silhouette_edge_crop_check: outer 6px left/right strips (y=160..680)
    med_rgb = np.asarray(pal["medianRgb"], dtype=np.float64)
    dist_bg = np.linalg.norm(arr - med_rgb, axis=-1)
    fg_mask = dist_bg > 48.0
    left_touch = round(float(fg_mask[160:680, :6].mean()), 3)
    right_touch = round(float(fg_mask[160:680, -6:].mean()), 3)
    is_studio_ground = pal["borderUniformity"] >= 0.55
    left_crop = is_studio_ground and (0.05 < left_touch < 0.45)
    right_crop = is_studio_ground and (0.05 < right_touch < 0.45)
    if left_crop or right_crop:
        sides = []
        if left_crop:
            sides.append(f"left={left_touch:.2f}")
        if right_crop:
            sides.append(f"right={right_touch:.2f}")
        warnings.append(
            f"silhouette_edge_crop_check: possible accidental edge crop on studio ground ({', '.join(sides)}; inspect outer 6px y=160..680)"
        )
    crop_res = {
        "pass": not (left_crop or right_crop),
        "studioGround": is_studio_ground,
        "leftTouch": left_touch,
        "rightTouch": right_touch,
        "flaggedSides": [s for s, f in (("left", left_crop), ("right", right_crop)) if f],
    }

    # 4. mobile_160x90_clarity_check: 160x90 edge energy (14-36 healthy band) + headline-band RMS
    im160 = im.resize((160, 90), Image.Resampling.LANCZOS)
    a160 = np.asarray(im160, dtype=np.float64)
    g160 = 0.299 * a160[..., 0] + 0.587 * a160[..., 1] + 0.114 * a160[..., 2]
    edge_160 = round(_sobel_edge_energy(g160), 2)
    top_rms = round(float(g160[:32, :].std()), 2)
    bot_rms = round(float(g160[58:, :132].std()), 2)
    headline_rms = max(top_rms, bot_rms)
    clarity_ok = True
    if edge_160 < 10.0 or edge_160 > 45.0:
        clarity_ok = False
        hard_fails.append(
            f"mobile_160x90_clarity_check: extreme 160x90 edge energy={edge_160} (healthy band 14-36)"
        )
    elif edge_160 < 14.0 or edge_160 > 36.0:
        warnings.append(
            f"mobile_160x90_clarity_check: 160x90 edge energy={edge_160} outside ideal 14-36 band"
        )
    if headline_rms < 18.0:
        clarity_ok = False
        hard_fails.append(
            f"mobile_160x90_clarity_check: headline-band RMS contrast={headline_rms} too flat (<18)"
        )
    elif headline_rms < 32.0:
        warnings.append(
            f"mobile_160x90_clarity_check: low headline-band RMS contrast={headline_rms} (<32)"
        )
    clarity_res = {
        "pass": clarity_ok and (14.0 <= edge_160 <= 36.0) and headline_rms >= 32.0,
        "edgeEnergy160": edge_160,
        "healthyEdgeBand": [14.0, 36.0],
        "headlineBandRms": headline_rms,
        "topBandRms": top_rms,
        "bottomBandRms": bot_rms,
    }

    # 5. Optional title.py inline check
    pkg_res = check_packaging(title, thumb)
    hard_fails.extend(pkg_res.get("hardFails", []))
    warnings.extend(pkg_res.get("warnings", []))

    return {
        "pass": len(hard_fails) == 0,
        "warnings": warnings,
        "hardFails": hard_fails,
        "bottom_right_pill_check": pill_res,
        "palette_repeat_check": palette_res,
        "silhouette_edge_crop_check": crop_res,
        "mobile_160x90_clarity_check": clarity_res,
        "packaging_check": pkg_res,
    }


def _save_candidate_outputs(
    im: Image.Image,
    out_dir: Path,
    ep_cap: str,
    label: str,
) -> tuple[dict[str, str], Image.Image]:
    label_part = f"_{label.strip()}" if label.strip() else ""
    full_path = out_dir / f"{ep_cap}_Thumb{label_part}_1280x720.png"
    p320 = out_dir / f"{ep_cap}_thumb{label_part}_320x180.png"
    p160 = out_dir / f"{ep_cap}_thumb{label_part}_160x90.png"
    psafe = out_dir / f"{ep_cap}_thumb{label_part}_safe_check.png"

    im.save(full_path, format="PNG")
    im.resize((320, 180), Image.Resampling.LANCZOS).save(p320, format="PNG")
    im.resize((160, 90), Image.Resampling.LANCZOS).save(p160, format="PNG")
    safe_im = render_safe_overlay(im)
    safe_im.save(psafe, format="PNG")
    return (
        {
            "full": str(full_path),
            "320x180": str(p320),
            "160x90": str(p160),
            "safeCheck": str(psafe),
        },
        safe_im,
    )


def build_gate_a_ab_board(
    ep_cap: str,
    im_a: Image.Image,
    safe_a: Image.Image,
    checks_a: dict[str, Any],
    im_b: Image.Image,
    safe_b: Image.Image,
    checks_b: dict[str, Any],
    recent_refs: list[dict[str, Any]],
    out_path: Path,
    title: str | None = None,
    thumb: str | None = None,
) -> Path:
    """Stitch OptA + OptB (1280x720 w/ safe box + true 160x90 mobile tile) + Last 3 Shipped into ONE board."""
    pad = 24
    col_w, col_h = 720, 405
    board_w = pad * 3 + col_w * 2  # 1512
    header_h = 74
    cand_label_h = 34
    mobile_row_h = 136
    recent_hdr_h = 38
    tile_w, tile_h = 472, 266  # 3*472 + 2*24 = 1464 == board_w - 48
    tile_cap_h = 34
    board_h = (
        header_h
        + cand_label_h
        + col_h
        + 14
        + mobile_row_h
        + 20
        + recent_hdr_h
        + tile_h
        + tile_cap_h
        + pad
    )

    canvas = Image.new("RGB", (board_w, board_h), (20, 20, 22))
    draw = ImageDraw.Draw(canvas)

    f_title = _load_font(22, bold=True)
    f_hdr = _load_font(17, bold=True)
    f_med = _load_font(14, bold=True)
    f_sm = _load_font(13, bold=False)

    # Top header bar
    draw.rectangle([0, 0, board_w, header_h], fill=(28, 28, 31))
    draw.rectangle([0, 0, 8, header_h], fill=(215, 38, 30))
    hdr_main = f"NBE GATE A — A/B COMPARISON BOARD ({ep_cap})"
    draw.text((22, 12), hdr_main, fill=(250, 250, 247), font=f_title)
    sub_parts = []
    if title:
        sub_parts.append(f'Title ({len(title)}c): "{title}"')
    if thumb:
        sub_parts.append(f'Thumb: "{thumb}"')
    if not sub_parts:
        sub_parts.append("Pre-Gate-A deterministic lint + true 160x90 mobile preview + last-3 anti-repeat strip")
    draw.text((22, 44), "  |  ".join(sub_parts)[:140], fill=(195, 195, 190), font=f_sm)

    # Candidate panels (OptA & OptB)
    y_top = header_h + 10
    for idx, (tag, raw_im, safe_im, chk) in enumerate(
        [("OPT A", im_a, safe_a, checks_a), ("OPT B", im_b, safe_b, checks_b)]
    ):
        x0 = pad + idx * (col_w + pad)
        passed = chk["pass"]
        badge_bg = (34, 139, 76) if passed else (200, 38, 30)
        badge_txt = "PRE-CHECK PASS" if passed else f"HARD FAIL ({len(chk['hardFails'])})"

        draw.text((x0, y_top + 4), tag, fill=(250, 250, 247), font=f_hdr)
        draw.rectangle([x0 + 78, y_top + 2, x0 + 245, y_top + 26], fill=badge_bg)
        draw.text((x0 + 86, y_top + 6), badge_txt, fill=(255, 255, 255), font=f_sm)

        pal = chk["palette_repeat_check"]
        pill = chk["bottom_right_pill_check"]
        clar = chk["mobile_160x90_clarity_check"]
        crop = chk["silhouette_edge_crop_check"]
        meta_line = f"{pal['bgFamily']} | minΔE={pal['minDeltaE']} | 160e={clar['edgeEnergy160']}"
        draw.text((x0 + 260, y_top + 6), meta_line, fill=(210, 210, 205), font=f_sm)

        y_img = y_top + cand_label_h
        resized_safe = safe_im.resize((col_w, col_h), Image.Resampling.LANCZOS)
        canvas.paste(resized_safe, (x0, y_img))
        draw.rectangle([x0, y_img, x0 + col_w - 1, y_img + col_h - 1], outline=(70, 70, 76), width=2)

        # Row below: true 160x90 mobile tile + deterministic readout box
        y_mob = y_img + col_h + 14
        draw.rectangle([x0, y_mob, x0 + col_w, y_mob + mobile_row_h], fill=(30, 30, 34))
        mob = raw_im.resize((160, 90), Image.Resampling.LANCZOS)
        canvas.paste(mob, (x0 + 12, y_mob + 24))
        draw.rectangle([x0 + 12, y_mob + 24, x0 + 172, y_mob + 114], outline=(110, 110, 118), width=1)
        draw.text((x0 + 12, y_mob + 6), "MOBILE 160x90 (1:1)", fill=(180, 180, 175), font=f_sm)

        tx = x0 + 188
        lines = [
            (
                f"Pill 140x44: edge={pill['pillEdge']} (<=12), std={pill['pillStd']} (<=18)",
                (140, 230, 165) if pill["pass"] else (255, 115, 110),
            ),
            (
                f"Palette: {pal['bgFamily']} | minΔE={pal['minDeltaE']} vs {pal['closestEpisode'] or 'n/a'}",
                (140, 230, 165) if pal["pass"] else (255, 115, 110),
            ),
            (
                f"Mobile 160x90: edge={clar['edgeEnergy160']} [14-36] | headRMS={clar['headlineBandRms']}",
                (140, 230, 165) if clar["pass"] else (245, 200, 95),
            ),
            (
                f"Edge Crop L/R: {crop['leftTouch']:.2f} / {crop['rightTouch']:.2f} (studio={crop['studioGround']})",
                (140, 230, 165) if crop["pass"] else (245, 200, 95),
            ),
        ]
        def _fit_line(s: str, max_px: int = col_w - 200) -> str:
            if draw.textlength(s, font=f_sm) <= max_px:
                return s
            while len(s) > 12 and draw.textlength(s + "...", font=f_sm) > max_px:
                s = s[:-1]
            return s.rstrip() + "..."

        if chk["hardFails"]:
            lines.append((_fit_line("FAIL: " + chk["hardFails"][0]), (255, 115, 110)))
        elif chk["warnings"]:
            lines.append((_fit_line("WARN: " + chk["warnings"][0]), (245, 200, 95)))
        else:
            lines.append(("CLEAN: 0 hardFails, 0 warnings", (140, 230, 165)))

        for li, (txt, col) in enumerate(lines):
            draw.text((tx, y_mob + 10 + li * 23), txt, fill=col, font=f_sm)

    # Bottom strip: Last 3 Shipped Thumbnails
    y_rec_hdr = y_top + cand_label_h + col_h + 14 + mobile_row_h + 18
    draw.rectangle([pad, y_rec_hdr, board_w - pad, y_rec_hdr + 2], fill=(64, 64, 70))
    draw.text(
        (pad, y_rec_hdr + 10),
        "LAST 3 SHIPPED THUMBNAILS (ANTI-REPEAT PALETTE & LAYOUT CHECK)",
        fill=(235, 235, 230),
        font=f_med,
    )

    y_tiles = y_rec_hdr + recent_hdr_h
    de_a_map = {c["episode"]: c["deltaE"] for c in checks_a["palette_repeat_check"]["recentComparisons"]}
    de_b_map = {c["episode"]: c["deltaE"] for c in checks_b["palette_repeat_check"]["recentComparisons"]}

    for idx in range(3):
        tx = pad + idx * (tile_w + pad)
        if idx < len(recent_refs):
            ref = recent_refs[idx]
            try:
                ref_im = normalize_16x9(Path(ref["path"]))
                fitted = ImageOps.fit(ref_im, (tile_w, tile_h), method=Image.Resampling.LANCZOS)
                canvas.paste(fitted, (tx, y_tiles))
            except Exception:
                draw.rectangle([tx, y_tiles, tx + tile_w, y_tiles + tile_h], fill=(40, 40, 44))
            draw.rectangle([tx, y_tiles + tile_h, tx + tile_w, y_tiles + tile_h + tile_cap_h], fill=(30, 30, 34))
            ep_lbl = str(ref["episode"]).upper()
            de_a = de_a_map.get(ref["episode"], "-")
            de_b = de_b_map.get(ref["episode"], "-")
            cap = f"{ep_lbl}  |  {ref['bgFamily']}  |  ΔE(A)={de_a}  ΔE(B)={de_b}"
            draw.text((tx + 10, y_tiles + tile_h + 8), cap, fill=(230, 230, 225), font=f_sm)
        else:
            draw.rectangle([tx, y_tiles, tx + tile_w, y_tiles + tile_h + tile_cap_h], fill=(28, 28, 32))
            draw.text((tx + 14, y_tiles + tile_h // 2), "(No prior shipped thumb)", fill=(120, 120, 125), font=f_sm)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp = out_path.with_name(out_path.stem + ".tmp.png")
    canvas.save(tmp, format="PNG")
    os.replace(tmp, out_path)
    return out_path


def main() -> None:
    ap = argparse.ArgumentParser(description="Normalize & Deterministic Pre-Gate-A QA for NBE 16:9 YouTube Thumbnails")
    ap.add_argument("--episode", required=True, help="Episode id, e.g. ep26")
    ap.add_argument("--src", type=Path, default=None, help="Source image path (single-candidate mode)")
    ap.add_argument(
        "--compare-ab",
        nargs=2,
        metavar=("SRC_A", "SRC_B"),
        type=Path,
        default=None,
        help="Compare two orthogonal R1 candidates and stitch gate_a_ab_board.png",
    )
    ap.add_argument("--label", default="", help="Optional label suffix, e.g. OptA")
    ap.add_argument("--out-dir", type=Path, default=None, help="Output directory for QA images")
    ap.add_argument("--compare-dir", type=Path, default=None, help="Optional dir of prior thumbnails to compare palette against")
    ap.add_argument("--title", default=None, help="Optional video title for inline title.py pairing lint")
    ap.add_argument("--thumb", default=None, help="Optional thumbnail text (0-3 words) for inline title.py pairing lint")
    ap.add_argument("--no-fail", action="store_true", help="Exit 0 even if deterministic hardFails are present")
    ap.add_argument("--install", action="store_true", help="Copy normalized PNG to Final/Episode XX/EpXX_Thumb_A.png")
    args = ap.parse_args()

    if args.src is None and args.compare_ab is None:
        ap.error("Provide either --src <path> or --compare-ab <srcA> <srcB>")

    ep = args.episode.strip().lower()
    ep_cap = ep[:1].upper() + ep[1:]
    ep_num = int("".join(ch for ch in ep if ch.isdigit()) or "0")
    out_dir = args.out_dir if args.out_dir else ROOT_DIR / "out" / f"thumb_qa_{ep}"
    out_dir.mkdir(parents=True, exist_ok=True)

    recent_refs = find_recent_shipped_thumbs(ep_num, args.compare_dir, limit=3)

    if args.compare_ab is not None:
        src_a, src_b = args.compare_ab
        im_a = normalize_16x9(src_a)
        im_b = normalize_16x9(src_b)
        files_a, safe_a = _save_candidate_outputs(im_a, out_dir, ep_cap, "OptA")
        files_b, safe_b = _save_candidate_outputs(im_b, out_dir, ep_cap, "OptB")
        checks_a = run_quality_checks(im_a, recent_refs, args.title, args.thumb)
        checks_b = run_quality_checks(im_b, recent_refs, args.title, args.thumb)
        board_path = build_gate_a_ab_board(
            ep_cap,
            im_a,
            safe_a,
            checks_a,
            im_b,
            safe_b,
            checks_b,
            recent_refs,
            out_dir / "gate_a_ab_board.png",
            title=args.title,
            thumb=args.thumb,
        )
        both_failed = (not checks_a["pass"]) and (not checks_b["pass"])
        combined_hard_fails = (
            [f"OptA: {x}" for x in checks_a["hardFails"]]
            + [f"OptB: {x}" for x in checks_b["hardFails"]]
        )
        combined_warnings = (
            [f"OptA: {x}" for x in checks_a["warnings"]]
            + [f"OptB: {x}" for x in checks_b["warnings"]]
        )
        payload = {
            "ok": not both_failed,
            "mode": "compare_ab",
            "episode": ep,
            "board": str(board_path),
            "checks": {
                "pass": not both_failed,
                "anyPass": checks_a["pass"] or checks_b["pass"],
                "warnings": combined_warnings,
                "hardFails": combined_hard_fails,
            },
            "optA": {"src": str(src_a), "files": files_a, "checks": checks_a},
            "optB": {"src": str(src_b), "files": files_b, "checks": checks_b},
            "recentShipped": [
                {"episode": r["episode"], "bgFamily": r["bgFamily"], "path": r["path"]}
                for r in recent_refs
            ],
        }
        print(json.dumps(payload, indent=2))
        if both_failed and not args.no_fail:
            sys.exit(1)
        return

    assert args.src is not None
    im = normalize_16x9(args.src)
    files, _ = _save_candidate_outputs(im, out_dir, ep_cap, args.label)
    checks = run_quality_checks(im, recent_refs, args.title, args.thumb)

    installed: list[str] = []
    if args.install:
        ep_dir = ROOT_DIR / "Final" / f"Episode {ep_num:02d}" if ep_num > 0 else ROOT_DIR / "Final"
        ep_dir.mkdir(parents=True, exist_ok=True)
        dst = ep_dir / f"{ep_cap}_Thumb_A.png"
        tmp = dst.with_suffix(dst.suffix + ".tmp")
        shutil.copy2(files["full"], tmp)
        tmp.replace(dst)
        installed.append(str(dst))

    payload = {
        "ok": checks["pass"],
        "size": [im.width, im.height],
        "files": files,
        "installed": installed,
        "checks": checks,
    }
    print(json.dumps(payload, indent=2))
    if not checks["pass"] and not args.no_fail:
        sys.exit(1)


if __name__ == "__main__":
    main()
