#!/usr/bin/env python3
"""Not Boring Economics v3 — Market-First High-View Viral Topic Scout.

Scans 14 verified Tier-1 global economics/business-model YouTube Atom RSS feeds,
Google Trends US Rising RSS, and Reddit weekly top posts (`r/economics`, `r/business`,
`r/stocks`, `r/investing`, `r/finance`) to rank high-velocity, high-RPM, SEC-checkable
video topics BEFORE scripting any episode.

Integrates `.agents/skills/nbe-yt-package/title.py` curiosity-gap lint scoring and
enforces anti-duplication + non-repeating opening/thumbnail archetypes against
`data/episode_registry.json`.

Usage:
  py scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10
  py scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --mine-hooks
"""

from __future__ import annotations

import argparse
import importlib.util
import io
import json
import math
import os
import re
import statistics
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
USER_AGENT = "NotBoringEconomicsScout/3.0 (+https://youtube.com/@NotBoringEconomics)"

VERIFIED_YT_CHANNELS: list[dict[str, str]] = [
    {"name": "How Money Works", "channelId": "UCkCGANrihzExmu9QiqZpPlQ"},
    {"name": "ColdFusion", "channelId": "UC4QZ_LsYcvcq7qOsOhpAX4A"},
    {"name": "Wendover Productions", "channelId": "UC9RM-iSvTu1uPJb8X5yp3EQ"},
    {"name": "Patrick Boyle", "channelId": "UCASM0cgfkJxQ1ICmRilfHLw"},
    {"name": "PolyMatter", "channelId": "UCgNg3vwj3xt7QOrcIDaHdFg"},
    {"name": "The Plain Bagel", "channelId": "UCFCEuCsyWP0YkP3CZ3Mr01Q"},
    {"name": "Economics Explained", "channelId": "UCZ4AMrDcNrfy3X6nsU8-rPg"},
    {"name": "Logically Answered", "channelId": "UCZRoNJu1OszFqABP8AuJIuw"},
    {"name": "Modern MBA", "channelId": "UCbzVRTkX3bzNZuBd9In4XyA"},
    {"name": "Ben Felix", "channelId": "UCDXTQ8nWmx_EhZ2v-kp7QxA"},
    {"name": "Business Insider", "channelId": "UCcyq283he07B7_KUX07mmtA"},
    {"name": "CNBC", "channelId": "UCvJJ_dzjViJCoLf5uKUTwoA"},
    {"name": "Half as Interesting", "channelId": "UCuCkxoKLYO_EQ2GeFtbM_bw"},
    {"name": "Wall Street Millennial", "channelId": "UCUyH4QfXX-5NOT0bULqG6lQ"},
]

SUBREDDITS = ["economics", "business", "stocks", "investing", "finance"]

HIGH_RPM_KEYWORDS = {
    "airline", "airlines", "miles", "loyalty", "credit card", "bank", "banking",
    "private equity", "subscription", "pricing", "monopoly", "margin", "margins",
    "insurance", "pharma", "healthcare", "real estate", "mortgage", "luxury", "lvmh",
    "nvidia", "apple", "amazon", "walmart", "visa", "mastercard", "starbucks",
    "mcdonalds", "mcdonald's", "ikea", "ticketmaster", "uber", "airbnb", "tariff",
    "tariffs", "inflation", "debt", "float", "royalty", "franchise", "10-k", "profit",
    "profits", "fee", "fees", "tax", "taxes", "casino", "streaming", "cloud", "saas",
    "freight", "oil", "grocery", "groceries", "retail", "nike", "disney", "netflix",
    "spotify", "boeing", "stripe", "paypal", "dollar", "fed", "interest rate", "bond",
    "bonds", "etf", "index", "hedge fund", "billion", "trillion", "cost", "revenue",
}

SEC_TICKER_HINTS: dict[str, str] = {
    "delta": "DAL", "united airlines": "UAL", "american airlines": "AAL", "southwest": "LUV",
    "apple": "AAPL", "amazon": "AMZN", "nvidia": "NVDA", "microsoft": "MSFT", "meta": "META",
    "alphabet": "GOOGL", "google": "GOOGL", "walmart": "WMT", "target": "TGT", "kroger": "KR",
    "starbucks": "SBUX", "mcdonald": "MCD", "nike": "NKE", "disney": "DIS", "netflix": "NFLX",
    "spotify": "SPOT", "uber": "UBER", "airbnb": "ABNB", "visa": "V", "mastercard": "MA",
    "amex": "AXP", "american express": "AXP", "jpmorgan": "JPM", "bank of america": "BAC",
    "berkshire": "BRK.B", "ticketmaster": "LYV", "live nation": "LYV", "boeing": "BA",
    "paypal": "PYPL", "chipotle": "CMG", "domino": "DPZ", "yeti": "YETI", "crocs": "CROX",
    "ferrari": "RACE", "lvmh": "LVMUY", "tesla": "TSLA", "ford": "F", "adobe": "ADBE",
    "intuit": "INTU", "booking": "BKNG", "marriott": "MAR", "hilton": "HLT", "oracle": "ORCL",
    "blackstone": "BX", "blackrock": "BLK", "coca-cola": "KO", "pepsi": "PEP",
    "home depot": "HD", "autozone": "AZO", "planet fitness": "PLNT", "dut": "DUT",
}

VISUAL_FORENSIC_KEYWORDS = {
    "receipt", "price", "cost", "fee", "tag", "ticket", "miles", "card", "bill", "cash",
    "box", "store", "menu", "coffee", "burger", "plane", "flight", "ship", "port", "truck",
    "warehouse", "factory", "rent", "house", "hotel", "sneaker", "shoe", "bag", "watch",
    "chip", "gpu", "battery", "car", "gas", "grocery", "checkout", "subscription", "tip",
    "junk", "shrinkflation", "profit", "margin", "supply chain", "hidden", "actually",
}

STOPWORDS = {
    "the", "and", "for", "with", "that", "this", "from", "how", "why", "what", "into",
    "over", "under", "most", "world", "worlds", "only", "one", "made", "make", "makes",
    "money", "company", "companies", "actually", "really", "explained", "economics",
    "business", "model", "inside", "behind", "truth", "about", "your", "their", "just",
}


def _load_title_linter():
    linter_path = ROOT_DIR / ".agents" / "skills" / "nbe-yt-package" / "title.py"
    if not linter_path.exists():
        return None
    try:
        spec = importlib.util.spec_from_file_location("nbe_title_linter", str(linter_path))
        if spec is None or spec.loader is None:
            return None
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        return getattr(mod, "check", None)
    except Exception:
        return None


TITLE_CHECK_FN = _load_title_linter()


def _fetch_text(url: str, timeout: int = 12) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def _has_keyword(text_lower: str, keywords: set[str]) -> list[str]:
    return [kw for kw in keywords if re.search(rf"\b{re.escape(kw)}\b", text_lower)]


def _parse_iso_dt(raw: str) -> datetime:
    try:
        return datetime.fromisoformat(raw.replace("Z", "+00:00"))
    except Exception:
        return datetime.now(timezone.utc)


def _stem_token(tok: str) -> str:
    if len(tok) > 4 and tok.endswith("s") and not tok.endswith("ss"):
        return tok[:-1]
    return tok


def _tokenize_title(title: str) -> set[str]:
    words = re.findall(r"[a-z]+", title.lower())
    return {_stem_token(w) for w in words if len(w) >= 3 and w not in STOPWORDS}


def score_candidate(
    market_velocity: float,
    rpm_tier: float,
    sec_checkability: float,
    visual_forensic: float,
) -> float:
    """NBE v3 weighted composite score: 35% Velocity + 25% RPM + 20% SEC Filing + 20% Visual Forensic."""
    raw = (
        0.35 * float(market_velocity)
        + 0.25 * float(rpm_tier)
        + 0.20 * float(sec_checkability)
        + 0.20 * float(visual_forensic)
    )
    return round(max(0.0, min(100.0, raw)), 2)


def _estimate_nbe_dimensions(title: str) -> tuple[float, float, float, str | None]:
    low = title.lower()
    rpm_hits = _has_keyword(low, HIGH_RPM_KEYWORDS)
    vis_hits = _has_keyword(low, VISUAL_FORENSIC_KEYWORDS)

    rpm = min(98.0, 52.0 + len(rpm_hits) * 14.0)
    vis = min(98.0, 50.0 + len(vis_hits) * 14.0)

    ticker_hint: str | None = None
    sec_score = 48.0
    for name_key, ticker in SEC_TICKER_HINTS.items():
        if name_key == "amazon" and any(w in low for w in ("rainforest", "brazil", "river", "china")):
            continue
        if name_key in low:
            ticker_hint = ticker
            sec_score = 92.0
            break
    if sec_score < 90.0:
        if any(k in low for k in ("10-k", "earnings", "sec", "balance sheet", "revenue", "margin", "profit", "ipo", "bank", "airline", "retail", "franchise", "insurance")):
            sec_score = 78.0
        elif any(k in low for k in ("debt", "tariff", "inflation", "gdp", "fed", "interest", "tax", "housing", "mortgage")):
            sec_score = 72.0  # verifiable via FRED / Census / BEA

    return round(rpm, 2), round(sec_score, 2), round(vis, 2), ticker_hint


def _score_packaging(title: str, thumb_text: str) -> dict[str, Any]:
    if TITLE_CHECK_FN is not None:
        try:
            res = TITLE_CHECK_FN(title, thumb_text)
            return {
                "packagingScore": res["score"],
                "chars": res["chars"],
                "issues": [k for k, _ in res.get("issues", [])],
            }
        except Exception:
            pass
    length = len(title.strip())
    score = 78 if 38 <= length <= 62 else (64 if length <= 75 else 48)
    return {"packagingScore": score, "chars": length, "issues": []}


def _suggest_packaging(title: str, ticker_hint: str | None) -> tuple[list[str], str, str]:
    core = re.sub(r"[\|\[\(].*$", "", title.strip())
    core = re.sub(r"\s+", " ", core).strip()
    core_no_q = re.sub(r"^(why|how|what|the truth about)\s+", "", core, flags=re.I).rstrip(":,-? ")
    # Trim on a word boundary so titles never slice mid-word
    words = core_no_q.split()
    subject = ""
    for w in words:
        cand = f"{subject} {w}".strip()
        if len(cand) > 36 and subject:
            break
        subject = cand
    variants = [
        core if len(core) <= 64 else f"Why {subject} Works (On Paper)",
        f"How {subject} Actually Makes Money"[:62],
        f"The Hidden Math Behind {subject}"[:62],
    ]
    thumb_seed = "READ LINE 3." if ticker_hint else "HIDDEN FEE."
    if any(k in title.lower() for k in ("airline", "miles", "flight")):
        thumb_seed = "NOT PLANES."
        metaphor = "Full commercial jetliner fused with a metallic black-and-gold credit card core"
    elif any(k in title.lower() for k in ("bank", "credit", "interest", "fee")):
        thumb_seed = "FREE MONEY?"
        metaphor = "Crisp dollar bill stamped with red forensic interest circle"
    elif any(k in title.lower() for k in ("price", "cost", "expensive", "inflation", "grocery")):
        thumb_seed = "MARKUP TRAP."
        metaphor = "Single retail item with diegetic kraft price tag + red X"
    else:
        metaphor = "Single iconic product object with diegetic price tag on unified grainy paper"
    return variants, thumb_seed, metaphor


def _is_already_covered(title: str, completed_titles: list[str], completed_entities: set[str]) -> bool:
    cand_low = title.lower()
    for ent in completed_entities:
        if ent and re.search(rf"\b{re.escape(ent.lower())}\b", cand_low):
            return True
    cand_toks = _tokenize_title(title)
    if not cand_toks:
        return False
    for done in completed_titles:
        done_toks = _tokenize_title(done)
        if not done_toks:
            continue
        overlap = cand_toks & done_toks
        if len(overlap) >= 2 and (len(overlap) / min(len(cand_toks), len(done_toks))) >= 0.4:
            return True
    return False


def _extract_broll_queries(title: str) -> list[str]:
    toks = [w for w in re.findall(r"[A-Za-z]+", title) if w.lower() not in STOPWORDS and len(w) >= 4]
    if len(toks) >= 4:
        return [" ".join(toks[:2]).lower(), " ".join(toks[2:4]).lower()]
    if toks:
        return [" ".join(toks[:2]).lower(), "finance office daylight"]
    return ["retail store daylight", "office accounting desk"]


def fetch_youtube_outliers(
    channels: list[dict[str, str]] | None = None,
) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    targets = channels if channels is not None else VERIFIED_YT_CHANNELS
    now = datetime.now(timezone.utc)
    ns = {
        "atom": "http://www.w3.org/2005/Atom",
        "yt": "http://www.youtube.com/xml/schemas/2015",
        "media": "http://search.yahoo.com/mrss/",
    }
    candidates: list[dict[str, Any]] = []
    status: dict[str, Any] = {}

    for ch in targets:
        cname, cid = ch["name"], ch["channelId"]
        url = f"https://www.youtube.com/feeds/videos.xml?channel_id={cid}"
        try:
            xml_text = _fetch_text(url, timeout=12)
            root = ET.fromstring(xml_text)
        except Exception as exc:
            status[cname] = {"error": str(exc)[:120]}
            continue

        rows: list[dict[str, Any]] = []
        for entry in root.findall("atom:entry", ns)[:12]:
            title = (entry.findtext("atom:title", default="", namespaces=ns) or "").strip()
            link_el = entry.find("atom:link", ns)
            link = link_el.attrib.get("href", "") if link_el is not None else ""
            pub_raw = entry.findtext("atom:published", default="", namespaces=ns) or ""
            pub_dt = _parse_iso_dt(pub_raw)
            age_days = max(0.5, (now - pub_dt).total_seconds() / 86400.0)
            stat_el = entry.find(".//media:statistics", ns)
            views = int(stat_el.attrib.get("views", "0")) if stat_el is not None else 0
            thumb_el = entry.find(".//media:thumbnail", ns)
            thumb_url = (thumb_el.attrib.get("url", "") if thumb_el is not None else "").strip()
            if not title or "#shorts" in title.lower():
                continue
            rows.append({
                "title": title,
                "source": f"youtube:{cname}",
                "sourceUrl": link,
                "thumbnailUrl": thumb_url,
                "publishedUtc": pub_dt.isoformat(),
                "views": views,
                "viewsPerDay": round(views / age_days, 1),
            })

        if not rows:
            status[cname] = {"count": 0}
            continue

        median_vpd = max(1.0, statistics.median([r["viewsPerDay"] for r in rows]))
        for r in rows:
            outlier_ratio = r["viewsPerDay"] / median_vpd
            vel = min(
                100.0,
                32.0 + min(36.0, math.log10(max(10.0, r["viewsPerDay"])) * 7.2) + min(32.0, outlier_ratio * 15.0),
            )
            rpm, sec, vis, ticker = _estimate_nbe_dimensions(r["title"])
            candidates.append({
                **r,
                "outlierRatio": round(outlier_ratio, 2),
                "marketVelocity": round(vel, 2),
                "rpmTier": rpm,
                "secFilingCheckability": sec,
                "visualForensicPotential": vis,
                "tickerHint": ticker,
                "totalScore": score_candidate(vel, rpm, sec, vis),
            })
        status[cname] = {"count": len(rows), "medianViewsPerDay": round(median_vpd, 1)}

    return candidates, status


def fetch_google_trends_rising() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    url = "https://trends.google.com/trending/rss?geo=US"
    try:
        xml_text = _fetch_text(url, timeout=10)
        root = ET.fromstring(xml_text)
    except Exception as exc:
        return [], {"error": str(exc)[:120]}

    out: list[dict[str, Any]] = []
    for item in root.findall(".//item")[:25]:
        title = (item.findtext("title") or "").strip()
        if not title:
            continue
        low = title.lower()
        if not _has_keyword(low, HIGH_RPM_KEYWORDS | VISUAL_FORENSIC_KEYWORDS):
            continue
        rpm, sec, vis, ticker = _estimate_nbe_dimensions(title)
        vel = 82.0
        out.append({
            "title": title,
            "source": "google_trends:US",
            "sourceUrl": (item.findtext("link") or url).strip(),
            "views": 0,
            "viewsPerDay": 0.0,
            "outlierRatio": 1.5,
            "marketVelocity": vel,
            "rpmTier": rpm,
            "secFilingCheckability": sec,
            "visualForensicPotential": vis,
            "tickerHint": ticker,
            "totalScore": score_candidate(vel, rpm, sec, vis),
        })
    return out, {"matchedCount": len(out)}


def fetch_reddit_economics() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    out: list[dict[str, Any]] = []
    status: dict[str, Any] = {}
    for sub in SUBREDDITS:
        url = f"https://www.reddit.com/r/{sub}/top.json?t=week&limit=8"
        try:
            data = json.loads(_fetch_text(url, timeout=10))
            posts = ((data.get("data") or {}).get("children") or [])
        except Exception as exc:
            status[f"r/{sub}"] = {"error": str(exc)[:120]}
            continue
        matched = 0
        for p in posts:
            d = p.get("data") or {}
            title = (d.get("title") or "").strip()
            ups = int(d.get("ups") or 0)
            if not title or ups < 120:
                continue
            rpm, sec, vis, ticker = _estimate_nbe_dimensions(title)
            vel = min(92.0, 46.0 + math.log10(max(100, ups)) * 12.0)
            out.append({
                "title": title,
                "source": f"reddit:r/{sub}",
                "sourceUrl": f"https://www.reddit.com{d.get('permalink', '')}",
                "views": ups,
                "viewsPerDay": round(ups / 7.0, 1),
                "outlierRatio": round(ups / 1000.0, 2),
                "marketVelocity": round(vel, 2),
                "rpmTier": rpm,
                "secFilingCheckability": sec,
                "visualForensicPotential": vis,
                "tickerHint": ticker,
                "totalScore": score_candidate(vel, rpm, sec, vis),
            })
            matched += 1
        status[f"r/{sub}"] = {"count": matched}
    return out, status


def extract_hook_insights(video_url: str, hook_sec: float = 30.0) -> dict[str, Any] | None:
    m = re.search(r"(?:v=|youtu\.be/|shorts/)([A-Za-z0-9_-]{11})", video_url or "")
    if not m:
        return None
    vid = m.group(1)
    try:
        from youtube_transcript_api import YouTubeTranscriptApi  # type: ignore

        rows = YouTubeTranscriptApi.get_transcript(vid, languages=["en"])
        snippet = " ".join(str(r.get("text", "")).strip() for r in rows if float(r.get("start", 0)) <= hook_sec).strip()
        words = snippet.split()
        return {
            "videoId": vid,
            "hookSec": hook_sec,
            "wordCount": len(words),
            "wordsPerMin": round(len(words) * (60.0 / max(1.0, hook_sec)), 1),
            "snippet": snippet[:360],
        }
    except Exception:
        return None


def build_rnd_outlier_board(
    yt_rows: list[dict[str, Any]],
    out_img: Path,
    top_n: int = 6,
) -> str | None:
    """Fetch top distinct-channel YouTube outlier thumbnails into a 3x2 R&D board."""
    try:
        from PIL import Image, ImageDraw, ImageFont, ImageOps
    except ImportError:
        return None

    ranked = sorted(
        (r for r in yt_rows if r.get("thumbnailUrl")),
        key=lambda r: (float(r.get("outlierRatio") or 0.0), float(r.get("marketVelocity") or 0.0)),
        reverse=True,
    )
    picked: list[dict[str, Any]] = []
    seen_sources: set[str] = set()
    for r in ranked:
        src = str(r.get("source") or "")
        if src in seen_sources:
            continue
        seen_sources.add(src)
        picked.append(r)
        if len(picked) >= top_n:
            break

    tiles: list[tuple[dict[str, Any], Any]] = []
    for r in picked:
        url = str(r["thumbnailUrl"])
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=8) as resp:
                raw = resp.read()
            im = Image.open(io.BytesIO(raw)).convert("RGB")
            tiles.append((r, im))
        except Exception:
            continue

    if not tiles:
        return None

    cols, rows = 3, 2
    tile_w, tile_h = 460, 260
    bar_h = 42
    pad = 12
    board_w = cols * tile_w + (cols + 1) * pad
    board_h = rows * (tile_h + bar_h) + (rows + 1) * pad
    canvas = Image.new("RGB", (board_w, board_h), (17, 17, 17))
    draw = ImageDraw.Draw(canvas)

    font = None
    for cand in (
        "C:/Windows/Fonts/arialbd.ttf",
        "C:/Windows/Fonts/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ):
        if Path(cand).exists():
            try:
                font = ImageFont.truetype(cand, 15)
                break
            except Exception:
                pass
    if font is None:
        font = ImageFont.load_default()

    for idx, (row, im) in enumerate(tiles[: cols * rows]):
        cx = idx % cols
        cy = idx // cols
        x0 = pad + cx * (tile_w + pad)
        y0 = pad + cy * (tile_h + bar_h + pad)
        fitted = ImageOps.fit(im, (tile_w, tile_h), method=Image.Resampling.LANCZOS)
        canvas.paste(fitted, (x0, y0))
        draw.rectangle([x0, y0 + tile_h, x0 + tile_w, y0 + tile_h + bar_h], fill=(28, 28, 28))
        draw.rectangle([x0, y0 + tile_h, x0 + 5, y0 + tile_h + bar_h], fill=(215, 38, 30))
        ch_name = str(row.get("source") or "").replace("youtube:", "")
        ratio = float(row.get("outlierRatio") or 0.0)
        title_txt = str(row.get("title") or "").strip()
        if len(title_txt) > 52:
            title_txt = title_txt[:49] + "..."
        label = f"{ch_name} | {ratio:.1f}x\n{title_txt}"
        draw.multiline_text((x0 + 12, y0 + tile_h + 4), label, fill=(245, 243, 236), font=font, spacing=2)

    out_img.parent.mkdir(parents=True, exist_ok=True)
    tmp = out_img.with_name(out_img.stem + ".tmp.jpg")
    canvas.save(tmp, format="JPEG", quality=86, optimize=True)
    os.replace(tmp, out_img)
    return str(out_img)


def run_scout(
    registry_path: Path,
    out_path: Path,
    limit: int = 12,
    mine_hooks: bool = False,
    rnd_board_path: Path | None = None,
    slate_path: Path | None = None,
) -> dict[str, Any]:
    reg = json.loads(registry_path.read_text(encoding="utf-8")) if registry_path.exists() else {}
    open_archs: list[str] = reg.get("openingArchetypes") or [
        "LiveWarehouseReceiptHook",
        "Form10KLineAuditSlam",
        "PriceTagParadoxSplit",
        "CounterintuitiveNumberReveal",
        "PhysicalObjectTearDown",
    ]
    thumb_archs: list[str] = reg.get("thumbnailArchetypes") or [
        "EditorialFlatLayForensics",
        "SurrealMaterialTransform",
        "RippedPaperMacroReveal",
        "MixedMediaPhotoCollage",
        "TactilePhysicalMetaphor",
        "MonumentalScaleDepth",
    ]
    episodes: list[dict[str, Any]] = reg.get("episodes") or []
    completed = [ep for ep in episodes if ep.get("status") == "completed"]
    completed_ids = [ep["id"] for ep in completed]
    completed_titles = [ep.get("title", "") for ep in completed if ep.get("title")]
    completed_entities: set[str] = set()
    for ep in completed:
        for ent in ep.get("distinctiveEntities") or []:
            completed_entities.add(str(ent).lower())

    last_open = completed[-1].get("openingArchetype", "") if completed else ""
    last_thumb = completed[-1].get("thumbnailArchetype", "") if completed else ""
    elig_open = [a for a in open_archs if a != last_open] or open_archs
    elig_thumb = [a for a in thumb_archs if a != last_thumb] or thumb_archs

    # Resolve next episode ID & optional curated 4-pillar slate assignment
    nums = [int(re.sub(r"\D+", "", cid)) for cid in completed_ids if re.search(r"\d+", cid)]
    next_ep_id = f"ep{(max(nums) if nums else 0) + 1:02d}"
    curated_assignment: dict[str, Any] | None = None
    if slate_path is not None and slate_path.exists():
        try:
            slate = json.loads(slate_path.read_text(encoding="utf-8"))
            entry = next(
                (q for q in (slate.get("queue") or []) if str(q.get("episode", "")).lower() == next_ep_id),
                None,
            )
            if entry is not None:
                if entry.get("mode") == "curated":
                    pkg = _score_packaging(str(entry.get("title") or ""), "")
                    curated_assignment = {
                        **entry,
                        "nextEpisodeId": next_ep_id,
                        "suggestedOpeningArchetype": elig_open[0],
                        "suggestedThumbnailArchetype": elig_thumb[0],
                        "packagingScore": pkg["packagingScore"],
                    }
                else:
                    curated_assignment = {
                        **entry,
                        "nextEpisodeId": next_ep_id,
                        "suggestedOpeningArchetype": elig_open[0],
                        "suggestedThumbnailArchetype": elig_thumb[0],
                        "useLiveScoutTopCandidate": True,
                    }
        except Exception:
            curated_assignment = None

    yt_rows, yt_status = fetch_youtube_outliers()
    gt_rows, gt_status = fetch_google_trends_rising()
    rd_rows, rd_status = fetch_reddit_economics()

    raw_all = yt_rows + gt_rows + rd_rows
    filtered: list[dict[str, Any]] = []
    seen_norm: set[str] = set()

    for row in sorted(raw_all, key=lambda r: r["totalScore"], reverse=True):
        if _is_already_covered(row["title"], completed_titles, completed_entities):
            continue
        norm = re.sub(r"[^a-z0-9]+", "", row["title"].lower())[:44]
        if not norm or norm in seen_norm:
            continue
        seen_norm.add(norm)
        idx = len(filtered)
        variants, thumb_seed, metaphor = _suggest_packaging(row["title"], row.get("tickerHint"))
        pkg = _score_packaging(variants[0], thumb_seed)
        filtered.append({
            **row,
            "packagingScore": pkg["packagingScore"],
            "curiosityTitleIdeas": variants,
            "thumbnailTextSeed": thumb_seed,
            "visualMetaphorHint": metaphor,
            "suggestedOpeningArchetype": elig_open[idx % len(elig_open)],
            "suggestedThumbnailArchetype": elig_thumb[idx % len(elig_thumb)],
            "brollQueries": _extract_broll_queries(row["title"]),
        })
        if len(filtered) >= limit:
            break

    preserved_prior = False
    if not filtered and out_path.exists():
        try:
            prev = json.loads(out_path.read_text(encoding="utf-8"))
            if prev.get("rankedCandidates"):
                filtered = prev["rankedCandidates"][:limit]
                preserved_prior = True
        except Exception:
            pass

    if mine_hooks:
        for cand in filtered[:5]:
            if str(cand.get("source", "")).startswith("youtube:") and cand.get("sourceUrl"):
                hook = extract_hook_insights(str(cand["sourceUrl"]))
                if hook:
                    cand["hookInsights"] = hook

    rnd_board_saved: str | None = None
    if rnd_board_path is not None and yt_rows:
        rnd_board_saved = build_rnd_outlier_board(yt_rows, rnd_board_path, top_n=6)

    payload = {
        "schemaVersion": 1,
        "updatedUtc": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "nextEpisodeId": next_ep_id,
        "completedEpisodes": completed_ids,
        "lastOpeningArchetype": last_open,
        "lastThumbnailArchetype": last_thumb,
        "curatedAssignment": curated_assignment,
        "preservedPriorCandidates": preserved_prior,
        "rndOutlierBoard": rnd_board_saved,
        "rankedCount": len(filtered),
        "rankedCandidates": filtered,
        "liveFeeds": {
            "youtubeBenchmarks": yt_status,
            "googleTrends": gt_status,
            "reddit": rd_status,
        },
    }
    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp = out_path.with_suffix(".tmp")
    tmp.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    os.replace(tmp, out_path)
    return payload


def main() -> None:
    ap = argparse.ArgumentParser(description="Not Boring Economics v3 Market-First Topic Scout")
    ap.add_argument("--registry", type=Path, default=ROOT_DIR / "data" / "episode_registry.json")
    ap.add_argument("--slate", type=Path, default=ROOT_DIR / "data" / "curated_slate.json")
    ap.add_argument("--out", type=Path, default=ROOT_DIR / "out" / "topic_queue.json")
    ap.add_argument("--limit", type=int, default=10)
    ap.add_argument("--mine-hooks", action="store_true")
    ap.add_argument("--rnd-board", type=Path, default=None, help="Optional output path for 3x2 YouTube outlier thumbnail board")
    args = ap.parse_args()

    payload = run_scout(
        args.registry,
        args.out,
        limit=max(1, args.limit),
        mine_hooks=args.mine_hooks,
        rnd_board_path=args.rnd_board,
        slate_path=args.slate,
    )
    top5 = [
        {
            "score": c["totalScore"],
            "source": c["source"],
            "views": c["views"],
            "outlier": c["outlierRatio"],
            "ticker": c.get("tickerHint"),
            "openArch": c["suggestedOpeningArchetype"],
            "title": c["title"],
        }
        for c in payload["rankedCandidates"][:5]
    ]
    summary: dict[str, Any] = {
        "out": str(args.out),
        "nextEpisodeId": payload["nextEpisodeId"],
        "rankedCount": payload["rankedCount"],
        "top5": top5,
    }
    if payload.get("curatedAssignment"):
        summary["curatedAssignment"] = payload["curatedAssignment"]
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
