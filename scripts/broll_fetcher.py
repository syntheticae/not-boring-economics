"""Not Boring Economics v2 — 100% Free Commercial-Safe Daylight Moving B-Roll Fetcher.

Adapted from BlueprintEarth's broll_fetcher with NBE's crisp bright daylight grading
(NO dark/navy/desaturated moody LUTs!). Approved $0 video sources ONLY:
  Tier 1: Pixabay Videos API (`PIXABAY_API_KEY` in untracked .env), Pexels Videos API (optional)
  Tier 2: Wikimedia Commons (strict Public Domain / CC0), Internet Archive (Public Domain)
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
USER_AGENT = "NotBoringEconomicsBrollFetcher/2.0 (+https://youtube.com/@NotBoringEconomics)"
MAX_EPISODE_MB = 45.0
MIN_SOURCE_WIDTH_LANDSCAPE = 1280
MIN_SOURCE_HEIGHT_LANDSCAPE = 720
DEFAULT_MAX_RAW_DOWNLOAD_BYTES = 260 * 1024 * 1024

AI_SLOP_TAGS = (
    "ai generated",
    "ai-generated",
    "ai art",
    "midjourney",
    "stable diffusion",
    "sora",
    "synthetic",
    "generative ai",
    "ai video",
)

# Bright crisp daylight presets tailored for Not Boring Economics (NEVER moody dark navy!)
GRADE_PRESETS: dict[str, str] = {
    "nbe-daylight": "eq=contrast=1.05:saturation=1.08:brightness=0.02",
    "nbe-daylight-lift": "eq=contrast=1.08:saturation=1.10:brightness=0.14:gamma=1.18",
    "daylight": "eq=contrast=1.04:saturation=1.05:brightness=0.025",
    "balanced": "eq=contrast=1.06:saturation=1.02:brightness=0.01",
}
AUTO_LIFT_MIN_LUMA = 105.0


def load_banned_pixabay_ids() -> set[str]:
    """Load banned Pixabay IDs from data/asset_vault.json so banned clips never reappear in search."""
    vault_path = ROOT_DIR / "data" / "asset_vault.json"
    banned: set[str] = set()
    if not vault_path.exists():
        return banned
    try:
        vault = json.loads(vault_path.read_text(encoding="utf-8"))
        for entry in vault.get("bannedClips") or []:
            pid = str(entry.get("pixabayId") or "").strip().lower()
            if not pid:
                continue
            banned.add(pid)
            if pid.startswith("pixabay_"):
                banned.add(pid.removeprefix("pixabay_"))
            else:
                banned.add(f"pixabay_{pid}")
    except Exception:
        pass
    return banned


def load_env_file(env_path: Path | None = None) -> dict[str, str]:
    merged = dict(os.environ)
    path = env_path or (ROOT_DIR / ".env")
    if path.exists():
        for raw in path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k and k not in merged:
                merged[k] = v
    return merged


def _fetch_json(url: str, headers: dict[str, str] | None = None, timeout: int = 20) -> Any:
    hdrs = {"User-Agent": USER_AGENT}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _download_file(
    url: str,
    dst: Path,
    timeout: int = 90,
    max_bytes: int | None = DEFAULT_MAX_RAW_DOWNLOAD_BYTES,
) -> Path:
    dst.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    tmp = dst.with_suffix(dst.suffix + ".part")
    written = 0
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            cl = resp.headers.get("Content-Length") if resp.headers else None
            if max_bytes is not None and cl and str(cl).isdigit() and int(cl) > max_bytes:
                raise ValueError(f"Upstream Content-Length {cl} exceeds cap {max_bytes}")
            with open(tmp, "wb") as fh:
                while True:
                    chunk = resp.read(262144)
                    if not chunk:
                        break
                    written += len(chunk)
                    if max_bytes is not None and written > max_bytes:
                        raise ValueError(f"Upstream stream exceeded cap {max_bytes}")
                    fh.write(chunk)
        os.replace(tmp, dst)
    except Exception:
        tmp.unlink(missing_ok=True)
        raise
    return dst


def is_pixabay_ai_slop(tags: str, title: str = "") -> bool:
    blob = f"{tags or ''} {title or ''}".lower()
    return any(tok in blob for tok in AI_SLOP_TAGS)


def is_wikimedia_license_allowed(license_name: str) -> bool:
    low = (license_name or "").strip().lower()
    if not low or "not public domain" in low or "non-public" in low or "non public" in low:
        return False
    return ("public domain" in low) or ("cc0" in low) or (low == "pd")


def _search_pixabay(query: str, limit: int, api_key: str) -> list[dict[str, Any]]:
    banned_pids = load_banned_pixabay_ids()
    q = urllib.parse.quote_plus(query)
    url = (
        f"https://pixabay.com/api/videos/?key={api_key}&q={q}"
        f"&per_page={max(6, min(limit * 3, 25))}&safesearch=true&video_type=film"
    )
    data = _fetch_json(url)
    out: list[dict[str, Any]] = []
    for hit in (data.get("hits") or []):
        raw_id = str(hit.get("id") or "").strip()
        pid = f"pixabay_{raw_id}"
        if raw_id.lower() in banned_pids or pid.lower() in banned_pids:
            continue
        tags = str(hit.get("tags") or "")
        if is_pixabay_ai_slop(tags):
            continue
        vids = hit.get("videos") or {}
        chosen = vids.get("large") or vids.get("medium") or {}
        v_url = chosen.get("url")
        w = int(chosen.get("width") or 0)
        h = int(chosen.get("height") or 0)
        # Skip vertical-only clips for 16:9 documentary B-roll
        if not v_url or w < MIN_SOURCE_WIDTH_LANDSCAPE or h < MIN_SOURCE_HEIGHT_LANDSCAPE or w < h:
            continue
        out.append({
            "id": pid,
            "source": "pixabay",
            "license": "Pixabay Content License (Free Commercial / No Attribution Required)",
            "title": tags or query,
            "query": query,
            "durationSec": float(hit.get("duration") or 0),
            "width": w,
            "height": h,
            "videoUrl": v_url,
            "thumbUrl": chosen.get("thumbnail") or "",
            "sourceUrl": hit.get("pageURL") or "https://pixabay.com/videos/",
        })
    out.sort(key=lambda c: (c["height"] >= 1080, c["width"] * c["height"]), reverse=True)
    return out[:limit]


def _search_pexels(query: str, limit: int, api_key: str) -> list[dict[str, Any]]:
    q = urllib.parse.quote_plus(query)
    url = f"https://api.pexels.com/videos/search?query={q}&orientation=landscape&per_page={max(6, min(limit * 3, 20))}"
    data = _fetch_json(url, headers={"Authorization": api_key})
    out: list[dict[str, Any]] = []
    for vid in (data.get("videos") or []):
        files = [
            f for f in (vid.get("video_files") or [])
            if f.get("file_type") == "video/mp4"
            and f.get("link")
            and int(f.get("width") or 0) >= MIN_SOURCE_WIDTH_LANDSCAPE
            and int(f.get("height") or 0) >= MIN_SOURCE_HEIGHT_LANDSCAPE
            and int(f.get("width") or 0) >= int(f.get("height") or 0)
        ]
        if not files:
            continue
        files.sort(key=lambda f: (int(f.get("height") or 0) < 1080, abs(int(f.get("width") or 0) - 1920)))
        best = files[0]
        out.append({
            "id": f"pexels_{vid.get('id')}",
            "source": "pexels",
            "license": "Pexels License (Free Commercial / No Attribution Required)",
            "title": query,
            "query": query,
            "durationSec": float(vid.get("duration") or 0),
            "width": int(best.get("width") or 0),
            "height": int(best.get("height") or 0),
            "videoUrl": best["link"],
            "thumbUrl": vid.get("image") or "",
            "sourceUrl": vid.get("url") or "https://www.pexels.com/videos/",
        })
    out.sort(key=lambda c: (c["height"] >= 1080, c["width"] * c["height"]), reverse=True)
    return out[:limit]


def _search_wikimedia(query: str, limit: int) -> list[dict[str, Any]]:
    params = urllib.parse.urlencode({
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrsearch": f"{query} filetype:video",
        "gsrlimit": str(max(4, limit * 2)),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
    })
    data = _fetch_json(f"https://commons.wikimedia.org/w/api.php?{params}")
    pages = (data.get("query") or {}).get("pages") or {}
    out: list[dict[str, Any]] = []
    for pid, page in pages.items():
        if len(out) >= limit:
            break
        ii = (page.get("imageinfo") or [{}])[0]
        v_url = ii.get("url") or ""
        mime = (ii.get("mime") or "").lower()
        if not v_url or not (mime.startswith("video/") or v_url.lower().endswith((".webm", ".mp4", ".ogv"))):
            continue
        ext = ii.get("extmetadata") or {}
        lic = (ext.get("LicenseShortName") or {}).get("value") or (ext.get("UsageTerms") or {}).get("value") or ""
        if not is_wikimedia_license_allowed(lic):
            continue
        w = int(ii.get("width") or 0)
        h = int(ii.get("height") or 0)
        if (w and w < MIN_SOURCE_WIDTH_LANDSCAPE) or (h and h < MIN_SOURCE_HEIGHT_LANDSCAPE):
            continue
        out.append({
            "id": f"wikimedia_{pid}",
            "source": "wikimedia",
            "license": f"Wikimedia Commons ({lic})",
            "title": page.get("title") or query,
            "query": query,
            "durationSec": float(ii.get("duration") or 0),
            "width": w,
            "height": h,
            "videoUrl": v_url,
            "thumbUrl": ii.get("thumburl") or "",
            "sourceUrl": ii.get("descriptionurl") or v_url,
        })
    return out


def _search_internet_archive(query: str, limit: int) -> list[dict[str, Any]]:
    params = urllib.parse.urlencode({
        "q": f"({query}) AND mediatype:(movies) AND licenseurl:(*publicdomain* OR *zero*)",
        "fl[]": ["identifier", "title"],
        "rows": str(max(3, limit * 2)),
        "output": "json",
    }, doseq=True)
    data = _fetch_json(f"https://archive.org/advancedsearch.php?{params}")
    docs = (data.get("response") or {}).get("docs") or []
    out: list[dict[str, Any]] = []
    for doc in docs:
        if len(out) >= limit:
            break
        ident = doc.get("identifier")
        if not ident:
            continue
        try:
            meta = _fetch_json(f"https://archive.org/metadata/{ident}/files", timeout=15)
        except Exception:
            continue
        files = meta.get("result") if isinstance(meta, dict) else []
        mp4s = [
            f for f in (files or [])
            if str(f.get("name", "")).lower().endswith(".mp4")
            and (int(f.get("width") or 0) == 0 or int(f.get("width") or 0) >= MIN_SOURCE_WIDTH_LANDSCAPE)
            and (int(f.get("height") or 0) == 0 or int(f.get("height") or 0) >= MIN_SOURCE_HEIGHT_LANDSCAPE)
        ]
        mp4s.sort(key=lambda f: int(f.get("width") or 0) * int(f.get("height") or 0), reverse=True)
        if not mp4s:
            continue
        mp4 = mp4s[0]
        fname = urllib.parse.quote(mp4["name"])
        out.append({
            "id": f"ia_{re.sub(r'[^A-Za-z0-9_-]+', '_', ident)}",
            "source": "internet_archive",
            "license": "Public Domain (Internet Archive)",
            "title": doc.get("title") or ident,
            "query": query,
            "durationSec": float(mp4.get("length") or 0) if str(mp4.get("length") or "").replace(".", "", 1).isdigit() else 0.0,
            "width": int(mp4.get("width") or 1280),
            "height": int(mp4.get("height") or 720),
            "videoUrl": f"https://archive.org/download/{ident}/{fname}",
            "thumbUrl": f"https://archive.org/services/img/{ident}",
            "sourceUrl": f"https://archive.org/details/{ident}",
        })
    return out


def _redact_secrets(msg: str, cfg: dict[str, str]) -> str:
    clean = msg
    for k in ("PIXABAY_API_KEY", "PEXELS_API_KEY", "GEMINI_API_KEYS"):
        raw = cfg.get(k, "")
        for part in (p.strip() for p in raw.split(",") if len(p.strip()) >= 6):
            clean = clean.replace(part, "***REDACTED***")
    return re.sub(r"([?&]key=)[^&\s\"']+", r"\1***REDACTED***", clean)


def search_all_sources(query: str, limit: int = 4, env: dict[str, str] | None = None) -> list[dict[str, Any]]:
    cfg = env if env is not None else load_env_file()
    candidates: list[dict[str, Any]] = []
    errors: list[str] = []
    tiers: list[tuple[str, Any]] = []
    if cfg.get("PIXABAY_API_KEY"):
        tiers.append(("pixabay", lambda: _search_pixabay(query, limit, cfg["PIXABAY_API_KEY"])))
    if cfg.get("PEXELS_API_KEY"):
        tiers.append(("pexels", lambda: _search_pexels(query, limit, cfg["PEXELS_API_KEY"])))
    tiers.append(("wikimedia", lambda: _search_wikimedia(query, max(2, limit // 2))))
    tiers.append(("internet_archive", lambda: _search_internet_archive(query, max(2, limit // 2))))

    for name, fn in tiers:
        try:
            candidates.extend(fn())
        except Exception as exc:
            errors.append(f"{name}: {_redact_secrets(str(exc), cfg)}")
        if len(candidates) >= limit:
            break
    if errors:
        print(f"[broll_fetcher] warnings for '{query}': {errors}", file=sys.stderr)
    return candidates


def _probe_video_stream(src: Path) -> dict[str, Any]:
    try:
        raw = subprocess.check_output(
            [
                "ffprobe", "-v", "error", "-select_streams", "v:0",
                "-show_entries", "stream=width,height,r_frame_rate,bit_rate:format=duration",
                "-of", "json", str(src),
            ],
            text=True,
            stderr=subprocess.DEVNULL,
        )
        data = json.loads(raw)
        st = (data.get("streams") or [{}])[0]
        fmt = data.get("format") or {}
        return {
            "width": int(st.get("width") or 0),
            "height": int(st.get("height") or 0),
            "fps": str(st.get("r_frame_rate") or ""),
            "duration": float(fmt.get("duration") or 0.0),
            "bitrateKbps": int(round(int(st.get("bit_rate") or 0) / 1000)),
        }
    except Exception:
        return {"width": 0, "height": 0, "fps": "", "duration": 0.0, "bitrateKbps": 0}


def detect_letterbox_crop(src_path: Path, sample_sec: float = 1.0, duration_sec: float = 3.0) -> str | None:
    info = _probe_video_stream(src_path)
    src_w, src_h = info["width"], info["height"]
    if src_w < 160 or src_h < 120:
        return None
    try:
        proc = subprocess.run(
            [
                "ffmpeg", "-hide_banner", "-v", "info",
                "-ss", f"{max(0.0, sample_sec):.2f}",
                "-t", f"{max(0.5, min(6.0, duration_sec)):.2f}",
                "-i", str(src_path),
                "-vf", "fps=2,cropdetect=24:16:0",
                "-an", "-f", "null", "-",
            ],
            capture_output=True, text=True, check=False,
        )
        matches = re.findall(r"crop=(\d+):(\d+):(\d+):(\d+)", proc.stderr or "")
        if not matches:
            return None
        (cw_s, ch_s, cx_s, cy_s), _ = Counter(matches).most_common(1)[0]
        cw, ch, cx, cy = int(cw_s), int(ch_s), int(cx_s), int(cy_s)
        if cw < int(src_w * 0.72) or ch < int(src_h * 0.65):
            return None
        if (src_w - cw) >= 24 or (src_h - ch) >= 24:
            return f"crop={cw}:{ch}:{cx}:{cy}"
    except Exception:
        pass
    return None


def measure_mean_luma(video_path: Path) -> float:
    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-v", "info",
            "-i", str(video_path),
            "-vf", "scale=160:-1,signalstats,metadata=mode=print:key=lavfi.signalstats.YAVG",
            "-f", "null", "-",
        ],
        capture_output=True, text=True, check=False,
    )
    vals = [float(m) for m in re.findall(r"lavfi\.signalstats\.YAVG=([0-9]+(?:\.[0-9]+)?)", proc.stderr or "")]
    return round(sum(vals) / len(vals), 2) if vals else 0.0


def trim_and_grade_clip(
    src: Path,
    dst: Path,
    start_sec: float = 0.0,
    duration_sec: float = 6.0,
    crf: int = 20,
    grade: str = "nbe-daylight",
    auto_cropdetect: bool = True,
) -> dict[str, Any]:
    dst.parent.mkdir(parents=True, exist_ok=True)
    info = _probe_video_stream(src)
    src_dur = float(info["duration"] or 0.0)
    if info["width"] <= 0 or info["height"] <= 0 or src_dur < 1.2:
        raise ValueError(f"Unreadable video {src.name}: {info}")
    clamped_dur = max(3.0, min(10.0, float(duration_sec)))
    if src_dur < clamped_dur + 0.1:
        clamped_dur = max(1.5, src_dur - 0.1)
    safe_start = max(0.0, float(start_sec))
    if safe_start + clamped_dur + 0.05 > src_dur:
        safe_start = max(0.0, src_dur - clamped_dur - 0.1)

    eq_filter = GRADE_PRESETS.get(grade, GRADE_PRESETS["nbe-daylight"])
    auto_crop = detect_letterbox_crop(src, sample_sec=safe_start + 0.4, duration_sec=min(4.0, clamped_dur)) if auto_cropdetect else None
    pre_crop = f"{auto_crop}," if auto_crop else ""
    vf = (
        f"{pre_crop}scale=1920:1080:flags=lanczos:force_original_aspect_ratio=increase,"
        f"crop=1920:1080,unsharp=5:5:0.35:3:3:0.0,fps=30,{eq_filter},format=yuv420p,"
        "setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv"
    )
    cmd = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-ss", f"{safe_start:.2f}",
        "-i", str(src),
        "-t", f"{clamped_dur:.2f}",
        "-an",
        "-vf", vf,
        "-c:v", "libx264", "-preset", "faster", "-crf", str(crf),
        "-maxrate", "8M", "-bufsize", "16M",
        "-profile:v", "high", "-pix_fmt", "yuv420p",
        "-r", "30", "-fps_mode", "cfr",
        "-movflags", "+faststart",
        str(dst),
    ]
    subprocess.run(cmd, check=True)
    out_info = _probe_video_stream(dst)
    return {
        "file": str(dst.relative_to(ROOT_DIR)).replace("\\", "/") if dst.is_relative_to(ROOT_DIR) else str(dst),
        "width": out_info["width"],
        "height": out_info["height"],
        "fps": out_info["fps"],
        "durationSec": round(out_info["duration"], 2),
        "startSec": round(safe_start, 2),
        "grade": grade,
        "autoCrop": auto_crop,
        "meanLuma": measure_mean_luma(dst),
        "sizeBytes": dst.stat().st_size,
        "crf": crf,
    }


def _build_contact_sheet(candidates: list[dict[str, Any]], out_dir: Path) -> Path | None:
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return None
    thumbs_dir = out_dir / "thumbs"
    thumbs_dir.mkdir(parents=True, exist_ok=True)
    tile_w, tile_h, bar_h = 640, 360, 32
    tiles: list[tuple[str, Image.Image]] = []
    for idx, c in enumerate(candidates):
        t_url = c.get("thumbUrl")
        if not t_url:
            continue
        t_path = thumbs_dir / f"{idx:02d}_{c['id']}.jpg"
        try:
            if not t_path.exists():
                _download_file(t_url, t_path, timeout=20, max_bytes=10 * 1024 * 1024)
            im = Image.open(t_path).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
            tiles.append((f"[{idx}] {c['id']} ({c['width']}x{c['height']}, {c['durationSec']:.0f}s) | {c['title'][:42]}", im))
        except Exception:
            continue
    if not tiles:
        return None
    cols = 3
    rows = (len(tiles) + cols - 1) // cols
    row_h = tile_h + bar_h
    sheet = Image.new("RGB", (cols * tile_w, rows * row_h), (20, 22, 26))
    draw = ImageDraw.Draw(sheet)
    for idx, (label, im) in enumerate(tiles):
        r, col = divmod(idx, cols)
        x, y = col * tile_w, r * row_h
        sheet.paste(im, (x, y))
        draw.rectangle([x, y + tile_h, x + tile_w, y + row_h], fill=(17, 19, 22))
        draw.text((x + 10, y + tile_h + 9), label[:92], fill=(250, 250, 247))
    sheet_path = out_dir / "sheet.png"
    sheet.save(sheet_path)
    return sheet_path


def _build_broll_verify_sheet(
    episode: str,
    clip_rows: list[tuple[Path, dict[str, Any]]],
    out_path: Path | None = None,
    crops_out_path: Path | None = None,
) -> Path | None:
    """Emit out/<ep>_broll_verify.jpg (960x540 tiles @ 20%/50%/80%) AND out/<ep>_broll_1080p_crops.jpg
    (native 1080p 1:1 center + upper-third 960x540 crops of the 50% frame for every clip).
    """
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return None
    if not clip_rows:
        return None

    tile_w, tile_h, bar_h = 960, 540, 32
    row_h = tile_h + bar_h
    pcts = (0.20, 0.50, 0.80)
    target = out_path or (ROOT_DIR / "out" / f"{episode}_broll_verify.jpg")
    crops_target = crops_out_path or (
        target.with_name(f"{episode}_broll_1080p_crops.jpg")
        if out_path is not None
        else (ROOT_DIR / "out" / f"{episode}_broll_1080p_crops.jpg")
    )
    target.parent.mkdir(parents=True, exist_ok=True)
    crops_target.parent.mkdir(parents=True, exist_ok=True)

    sheet = Image.new("RGB", (tile_w * len(pcts), row_h * len(clip_rows)), (18, 20, 24))
    draw = ImageDraw.Draw(sheet)

    crops_sheet = Image.new("RGB", (tile_w * 2, row_h * len(clip_rows)), (18, 20, 24))
    crops_draw = ImageDraw.Draw(crops_sheet)

    with tempfile.TemporaryDirectory(prefix=f"nbe_verify_{episode}_") as tmp:
        tmp_dir = Path(tmp)
        for row_idx, (clip_path, meta) in enumerate(clip_rows):
            dur = max(0.5, float(meta.get("durationSec") or 0.0))
            luma = meta.get("meanLuma", 0.0)
            crf = meta.get("crf", "")
            lifted = " +LIFT" if meta.get("autoLifted") else ""
            for col_idx, frac in enumerate(pcts):
                ts = max(0.0, min(max(0.0, dur - 0.1), dur * frac))
                frame_jpg = tmp_dir / f"r{row_idx:02d}_c{col_idx}.jpg"
                is_mid = col_idx == 1
                cmd = [
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-ss", f"{ts:.2f}",
                    "-i", str(clip_path),
                    "-frames:v", "1",
                ]
                if not is_mid:
                    cmd.extend([
                        "-vf", f"scale={tile_w}:{tile_h}:force_original_aspect_ratio=decrease,pad={tile_w}:{tile_h}:(ow-iw)/2:(oh-ih)/2",
                        "-q:v", "3",
                    ])
                else:
                    # Extract 50% frame at native 1080p so we reuse it for 1:1 center & upper-third crops
                    cmd.extend(["-q:v", "2"])
                cmd.append(str(frame_jpg))
                subprocess.run(cmd, check=False)

                x, y = col_idx * tile_w, row_idx * row_h
                if frame_jpg.exists():
                    with Image.open(frame_jpg) as raw_im:
                        im_rgb = raw_im.convert("RGB")
                        if is_mid:
                            tile_im = im_rgb.resize((tile_w, tile_h), Image.Resampling.LANCZOS)
                            sheet.paste(tile_im, (x, y))

                            # Build 1:1 native pixel crops (center + upper-third) for instant text/dial/keycap audit
                            iw, ih = im_rgb.size
                            cw, ch = min(tile_w, iw), min(tile_h, ih)
                            cx0 = max(0, (iw - cw) // 2)
                            cy0 = max(0, (ih - ch) // 2)
                            ux0 = max(0, (iw - cw) // 2)
                            uy0 = 0
                            center_crop = im_rgb.crop((cx0, cy0, cx0 + cw, cy0 + ch))
                            upper_crop = im_rgb.crop((ux0, uy0, ux0 + cw, uy0 + ch))
                            if center_crop.size != (tile_w, tile_h):
                                center_crop = center_crop.resize((tile_w, tile_h), Image.Resampling.LANCZOS)
                            if upper_crop.size != (tile_w, tile_h):
                                upper_crop = upper_crop.resize((tile_w, tile_h), Image.Resampling.LANCZOS)

                            cy_row = row_idx * row_h
                            crops_sheet.paste(center_crop, (0, cy_row))
                            crops_sheet.paste(upper_crop, (tile_w, cy_row))
                            crops_draw.rectangle([0, cy_row + tile_h, tile_w, cy_row + row_h], fill=(17, 19, 22))
                            crops_draw.rectangle([tile_w, cy_row + tile_h, tile_w * 2, cy_row + row_h], fill=(17, 19, 22))
                            c_cap = f"{clip_path.name} @ 50% ({ts:.1f}s) | 1:1 NATIVE 1080p CENTER ({cx0}..{cx0 + cw}, {cy0}..{cy0 + ch})"
                            u_cap = f"{clip_path.name} @ 50% ({ts:.1f}s) | 1:1 NATIVE 1080p UPPER-THIRD ({ux0}..{ux0 + cw}, {uy0}..{uy0 + ch})"
                            crops_draw.text((12, cy_row + tile_h + 9), c_cap[:120], fill=(250, 250, 247))
                            crops_draw.text((tile_w + 12, cy_row + tile_h + 9), u_cap[:120], fill=(250, 250, 247))
                        else:
                            sheet.paste(im_rgb, (x, y))
                draw.rectangle([x, y + tile_h, x + tile_w, y + row_h], fill=(17, 19, 22))
                caption = f"{clip_path.name} @ {int(round(frac * 100))}% ({ts:.1f}s) | L{luma}{lifted} | CRF{crf}"
                draw.text((x + 12, y + tile_h + 9), caption[:118], fill=(250, 250, 247))

    sheet.save(target, format="JPEG", quality=90, optimize=True)
    crops_sheet.save(crops_target, format="JPEG", quality=92, optimize=True)
    return target


def run_search_mode(episode: str, queries: list[str], per_query: int) -> None:
    out_dir = ROOT_DIR / "out" / "broll_candidates" / episode
    out_dir.mkdir(parents=True, exist_ok=True)
    env = load_env_file()
    all_rows: list[dict[str, Any]] = []
    seen: set[str] = set()
    for q in queries:
        for row in search_all_sources(q, limit=per_query, env=env):
            if row["id"] not in seen:
                seen.add(row["id"])
                all_rows.append(row)
    cand_path = out_dir / "candidates.json"
    cand_path.write_text(json.dumps({"episode": episode, "queries": queries, "candidates": all_rows}, indent=2), encoding="utf-8")
    sheet = _build_contact_sheet(all_rows, out_dir)
    print(json.dumps({
        "candidatesFile": str(cand_path),
        "count": len(all_rows),
        "contactSheet": str(sheet) if sheet else None,
        "byQuery": {q: sum(1 for r in all_rows if r["query"] == q) for q in queries},
    }, indent=2))


def run_trim_mode(episode: str, selections_path: Path, out_subdir: str = "broll", max_mb: float = MAX_EPISODE_MB) -> None:
    raw_sel = json.loads(selections_path.read_text(encoding="utf-8"))
    selections = raw_sel.get("selections", raw_sel) if isinstance(raw_sel, dict) else raw_sel
    raw_dir = ROOT_DIR / "out" / "broll_raw" / episode
    media_dir = ROOT_DIR / "public" / "media" / episode / out_subdir
    media_dir.mkdir(parents=True, exist_ok=True)

    many_clips = len(selections) >= 15
    default_crf = 25 if many_clips else 23
    default_dur = 5.5 if many_clips else 6.0

    prepared: list[tuple[int, dict[str, Any], str, Path]] = []
    for idx, sel in enumerate(selections, start=1):
        out_name = sel.get("outName") or f"broll_{idx:02d}.mp4"
        if not out_name.endswith(".mp4"):
            out_name += ".mp4"
        url_hash = hashlib.sha256(sel["videoUrl"].encode("utf-8")).hexdigest()[:12]
        ext = Path(urllib.parse.urlparse(sel["videoUrl"]).path).suffix.lower()
        if ext not in {".mp4", ".webm", ".ogv", ".mov", ".mkv"}:
            ext = ".mp4"
        raw_path = raw_dir / f"raw_{idx:02d}_{Path(out_name).stem}_{url_hash}{ext}"
        if not raw_path.exists():
            _download_file(sel["videoUrl"], raw_path)
        prepared.append((idx, sel, out_name, raw_path))

    with tempfile.TemporaryDirectory(prefix=f"nbe_broll_{episode}_") as tmp:
        stage_dir = Path(tmp)

        def _work(item: tuple[int, dict[str, Any], str, Path]) -> dict[str, Any]:
            idx, sel, out_name, raw_path = item
            dst = stage_dir / out_name
            active_grade = str(sel.get("grade", "nbe-daylight"))
            active_crf = int(sel.get("crf", default_crf))
            target_dur = float(sel.get("durationSec", default_dur))
            auto_crop = bool(sel.get("autoCropdetect", True))
            meta = trim_and_grade_clip(
                src=raw_path,
                dst=dst,
                start_sec=float(sel.get("startSec", 0.0)),
                duration_sec=target_dur,
                crf=active_crf,
                grade=active_grade,
                auto_cropdetect=auto_crop,
            )
            auto_lifted = False
            # Auto-lift dark indoor clips so they pass bright daylight editorial standards without manual rescue
            if meta["meanLuma"] < AUTO_LIFT_MIN_LUMA and active_grade in ("nbe-daylight", "daylight"):
                active_grade = "nbe-daylight-lift"
                meta = trim_and_grade_clip(
                    src=raw_path,
                    dst=dst,
                    start_sec=float(sel.get("startSec", 0.0)),
                    duration_sec=target_dur,
                    crf=active_crf,
                    grade=active_grade,
                    auto_cropdetect=auto_crop,
                )
                auto_lifted = True
            # Keep single clips compact for fast Remotion seeks
            if meta["sizeBytes"] > 6.5 * 1024 * 1024 and active_crf < 24:
                active_crf = 24
                meta = trim_and_grade_clip(
                    src=raw_path,
                    dst=dst,
                    start_sec=float(sel.get("startSec", 0.0)),
                    duration_sec=target_dur,
                    crf=active_crf,
                    grade=active_grade,
                    auto_cropdetect=auto_crop,
                )
            row = {
                **meta,
                "autoLifted": auto_lifted,
                "file": f"public/media/{episode}/{out_subdir}/{out_name}",
                "staticPath": f"media/{episode}/{out_subdir}/{out_name}",
                "id": sel.get("id", f"clip_{idx:02d}"),
                "source": sel.get("source", "unknown"),
                "license": sel.get("license", "Free Commercial"),
                "sourceUrl": sel.get("sourceUrl", ""),
                "query": sel.get("query", ""),
            }
            return {
                "idx": idx,
                "sel": sel,
                "out_name": out_name,
                "raw_path": raw_path,
                "dst": dst,
                "grade": active_grade,
                "target_dur": target_dur,
                "row": row,
            }

        with ThreadPoolExecutor(max_workers=3) as pool:
            entries = list(pool.map(_work, prepared))

        def _total_mb() -> float:
            return sum(e["row"]["sizeBytes"] for e in entries) / (1024 * 1024)

        total_mb = _total_mb()
        # Auto-step CRF 23 -> 25 -> 27 -> 29 largest-first when episode B-roll exceeds cap; abort only if still > max_mb after CRF 29
        for step_crf in (23, 25, 27, 29):
            if total_mb <= max_mb:
                break
            candidates = sorted(
                [e for e in entries if int(e["row"].get("crf", 21)) < step_crf],
                key=lambda e: int(e["row"]["sizeBytes"]),
                reverse=True,
            )
            for entry in candidates:
                if total_mb <= max_mb:
                    break
                sel = entry["sel"]
                meta = trim_and_grade_clip(
                    src=entry["raw_path"],
                    dst=entry["dst"],
                    start_sec=float(sel.get("startSec", 0.0)),
                    duration_sec=float(entry.get("target_dur", sel.get("durationSec", default_dur))),
                    crf=step_crf,
                    grade=entry["grade"],
                    auto_cropdetect=bool(sel.get("autoCropdetect", True)),
                )
                entry["row"].update({k: v for k, v in meta.items() if k != "file"})
                total_mb = _total_mb()

        if total_mb > max_mb:
            raise ValueError(f"B-roll total {total_mb:.2f} MB still exceeds {max_mb:.1f} MB cap after CRF 29 auto-step!")

        manifest_clips = []
        moved_pairs: list[tuple[Path, dict[str, Any]]] = []
        for entry in entries:
            final_dst = media_dir / entry["dst"].name
            shutil.move(str(entry["dst"]), str(final_dst))
            manifest_clips.append(entry["row"])
            moved_pairs.append((final_dst, entry["row"]))

    crops_path = ROOT_DIR / "out" / f"{episode}_broll_1080p_crops.jpg"
    verify_sheet = _build_broll_verify_sheet(episode, moved_pairs, crops_out_path=crops_path)
    crops_sheet = crops_path if crops_path.exists() else None
    manifest_path = media_dir / "broll_manifest.json"
    manifest_path.write_text(
        json.dumps(
            {
                "episode": episode,
                "totalMB": round(total_mb, 2),
                "maxMB": max_mb,
                "verifySheet": str(verify_sheet.relative_to(ROOT_DIR)).replace("\\", "/") if verify_sheet and verify_sheet.is_relative_to(ROOT_DIR) else None,
                "cropsSheet": str(crops_sheet.relative_to(ROOT_DIR)).replace("\\", "/") if crops_sheet and crops_sheet.is_relative_to(ROOT_DIR) else None,
                "clips": manifest_clips,
            },
            indent=2,
        ),
        encoding="utf-8",
    )
    print(json.dumps({
        "manifest": str(manifest_path),
        "verifySheet": str(verify_sheet) if verify_sheet else None,
        "cropsSheet": str(crops_sheet) if crops_sheet else None,
        "clipCount": len(manifest_clips),
        "totalMB": round(total_mb, 2),
        "clips": manifest_clips,
    }, indent=2))


def main() -> None:
    ap = argparse.ArgumentParser(description="Not Boring Economics Daylight Full-HD B-Roll Fetcher")
    ap.add_argument("--mode", choices=["search", "trim"], required=True)
    ap.add_argument("--episode", required=True)
    ap.add_argument("--queries", nargs="+", default=[])
    ap.add_argument("--per-query", type=int, default=3)
    ap.add_argument("--selections", default="")
    ap.add_argument("--max-mb", type=float, default=MAX_EPISODE_MB)
    args = ap.parse_args()
    if args.mode == "search":
        if not args.queries:
            raise SystemExit("--queries required")
        run_search_mode(args.episode, args.queries, args.per_query)
    else:
        if not args.selections:
            raise SystemExit("--selections required")
        run_trim_mode(args.episode, Path(args.selections), max_mb=args.max_mb)


if __name__ == "__main__":
    main()
