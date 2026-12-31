#!/usr/bin/env python3
"""Not Boring Economics v5.4 — Compact (<3 KB) Session State Snapshot CLI.

Replaces reading ~367 KB of raw registry/slate/vault/log/lock files in Wave 0
with one concise JSON brief for the next sequential (or requested) episode.

Usage:
  python3 scripts/session_brief.py --episode auto
  python3 scripts/session_brief.py --episode ep26 --out out/ep26_brief.json
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent

NBE_SINGLE_TRACK_ROTATION = [
    "bgm_nbe_market_a.mp3",
    "bgm_nbe_forensic_a.mp3",
    "bgm_nbe_market_b.mp3",
]
NBE_TRACK_TITLES = {
    "bgm_nbe_market_a.mp3": "Funkeriffic",
    "bgm_nbe_forensic_a.mp3": "Gotta Keep On Movin",
    "bgm_nbe_market_b.mp3": "Take the Ride",
}
DEFAULT_OPENING_ARCHETYPES = [
    "LiveWarehouseReceiptHook",
    "Form10KLineAuditSlam",
    "PriceTagParadoxSplit",
    "CounterintuitiveNumberReveal",
    "PhysicalObjectTearDown",
]
STOPWORDS = {
    "the", "and", "for", "with", "from", "that", "this", "your", "into",
    "why", "how", "what", "when", "does", "not", "you", "its", "are", "was",
    "track", "sec", "form", "latest", "via", "edgartools", "standard",
}


def _load_json(path: Path, default: Any) -> Any:
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def _ep_num(ep_id: str) -> int:
    m = re.search(r"(\d+)", str(ep_id or ""))
    return int(m.group(1)) if m else 0


def _tokenize(*parts: Any) -> set[str]:
    text = " ".join(str(p or "") for p in parts).lower()
    return {w for w in re.findall(r"[a-z0-9]{3,}", text) if w not in STOPWORDS}


def _rotate_bgm(last_ep: dict[str, Any]) -> list[str]:
    acts = last_ep.get("bgmActs")
    prev = Path(str(acts[0])).name.lower() if isinstance(acts, list) and acts else "bgm_nbe_market_a.mp3"
    idx = NBE_SINGLE_TRACK_ROTATION.index(prev) if prev in NBE_SINGLE_TRACK_ROTATION else 0
    return [NBE_SINGLE_TRACK_ROTATION[(idx + 1) % len(NBE_SINGLE_TRACK_ROTATION)]]


def _extract_last_next_upgrade(evo_path: Path, max_chars: int = 560) -> str:
    if not evo_path.exists():
        return ""
    rows = [ln.strip() for ln in evo_path.read_text(encoding="utf-8").splitlines() if ln.strip().startswith("| **")]
    if not rows:
        return ""
    cols = [c.strip() for c in rows[-1].strip("|").split("|")]
    cell = cols[4] if len(cols) >= 5 else cols[-1]
    clean = re.sub(r"\*+|`", "", cell)
    clean = re.sub(r"\s+", " ", clean).strip()
    if len(clean) > max_chars:
        clean = clean[: max_chars - 3].rstrip() + "..."
    return clean


def _is_stale_lock(active_session: Any, stale_hours: float = 3.0) -> bool:
    if not isinstance(active_session, dict):
        return False
    ts = active_session.get("startedUtc") or active_session.get("heartbeatUtc")
    if not ts:
        return False
    try:
        dt = datetime.fromisoformat(str(ts).strip().replace("Z", "+00:00"))
        age_hr = (datetime.now(timezone.utc) - dt).total_seconds() / 3600.0
        return age_hr > stale_hours
    except Exception:
        return False


def _match_vault(vault: dict[str, Any], keywords: set[str]) -> dict[str, list[str]]:
    boards: list[tuple[int, str]] = []
    for item in vault.get("components") or []:
        if not isinstance(item, dict):
            continue
        p = str(item.get("path") or "")
        name = Path(p).name
        if not name or "Diorama" in name:
            continue
        tags = _tokenize(name, " ".join(item.get("tags") or []), item.get("verdict"))
        score = len(keywords & tags)
        boards.append((score, name))
    boards.sort(key=lambda t: (-t[0], t[1]))
    top_boards = [name for score, name in boards if score > 0][:5]
    if len(top_boards) < 4:
        for _, name in reversed(boards):
            if name not in top_boards:
                top_boards.append(name)
            if len(top_boards) >= 5:
                break

    cutouts: list[tuple[int, str]] = []
    for item in vault.get("cutouts") or []:
        if not isinstance(item, dict):
            continue
        name = Path(str(item.get("path") or "")).name
        if not name:
            continue
        tags = _tokenize(name, " ".join(item.get("tags") or []))
        score = len(keywords & tags)
        cutouts.append((score, name))
    cutouts.sort(key=lambda t: (-t[0], t[1]))
    top_cutouts = [name for score, name in cutouts if score > 0][:8]
    if len(top_cutouts) < 5:
        for _, name in reversed(cutouts):
            if name not in top_cutouts:
                top_cutouts.append(name)
            if len(top_cutouts) >= 6:
                break

    return {"promotedBoards": top_boards, "cutouts": top_cutouts}


def build_session_brief(episode_arg: str = "auto", root_dir: Path = ROOT_DIR) -> dict[str, Any]:
    reg = _load_json(root_dir / "data" / "episode_registry.json", {"episodes": []})
    slate = _load_json(root_dir / "data" / "curated_slate.json", {"queue": []})
    vault = _load_json(root_dir / "data" / "asset_vault.json", {})
    lock = _load_json(
        root_dir / "studio-brain" / "state" / "lock.json",
        {"maxParkedEpisodes": 10, "parkedEpisodes": [], "activeSession": None},
    )

    completed = [e for e in (reg.get("episodes") or []) if e.get("status") == "completed"]
    last_ep = completed[-1] if completed else {}
    if episode_arg.strip().lower() == "auto":
        nxt_n = max((_ep_num(e.get("id", "")) for e in completed), default=0) + 1
        ep_id = f"ep{nxt_n:02d}"
    else:
        ep_id = f"ep{_ep_num(episode_arg):02d}" if _ep_num(episode_arg) > 0 else episode_arg.strip().lower()

    slate_match = next(
        (q for q in (slate.get("queue") or []) if str(q.get("episode") or "").lower() == ep_id),
        None,
    )
    curated_assignment = None
    if slate_match:
        curated_assignment = {
            k: slate_match.get(k)
            for k in (
                "episode", "mode", "pillar", "evidenceTrack", "ticker",
                "title", "thumbnailHook", "primarySourceHint",
                "visualArtifact", "yppGuardrail",
            )
            if slate_match.get(k) is not None
        }

    open_pool = reg.get("openingArchetypes") or DEFAULT_OPENING_ARCHETYPES
    prev_open = last_ep.get("openingArchetype")
    open_idx = (open_pool.index(prev_open) + 1) % len(open_pool) if prev_open in open_pool else 0
    next_opening = open_pool[open_idx]
    next_bgm = _rotate_bgm(last_ep)

    last3 = []
    for e in completed[-3:]:
        tb = e.get("thumbnailBrief") if isinstance(e.get("thumbnailBrief"), dict) else {}
        last3.append({
            "id": e.get("id"),
            "thumbnailFile": Path(str(e.get("thumbnailFile") or "")).name,
            "openingArchetype": e.get("openingArchetype"),
            "thumbnailArchetype": e.get("thumbnailArchetype"),
            "bgPalette": e.get("bgPalette") or tb.get("bgPalette"),
            "layoutGeometry": e.get("layoutGeometry") or tb.get("layoutGeometry"),
            "bgmActs": e.get("bgmActs") or [],
        })

    parked = lock.get("parkedEpisodes") or []
    max_parked = int(lock.get("maxParkedEpisodes") or 10)
    active = lock.get("activeSession")

    kw = _tokenize(
        (curated_assignment or {}).get("pillar"),
        (curated_assignment or {}).get("title"),
        (curated_assignment or {}).get("visualArtifact"),
        (curated_assignment or {}).get("primarySourceHint"),
    )

    evo_path = root_dir / ".agents" / "skills" / "nbe-pipeline" / "references" / "evolution-log.md"
    return {
        "episode": ep_id,
        "epCode": ep_id.upper(),
        "curatedAssignment": curated_assignment,
        "lock": {
            "activeSession": active,
            "staleActiveSession": _is_stale_lock(active),
            "parkedCount": len(parked),
            "maxParkedEpisodes": max_parked,
            "queueCapOk": len(parked) < max_parked,
            "parkedEpisodes": parked,
        },
        "last3Completed": last3,
        "nextBgmActs": next_bgm,
        "nextBgmTitle": NBE_TRACK_TITLES.get(next_bgm[0], next_bgm[0]),
        "nextOpeningArchetype": next_opening,
        "lastCritiqueNextUpgrade": _extract_last_next_upgrade(evo_path),
        "vaultMatches": _match_vault(vault, kw),
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="NBE v5.4 Compact (<3 KB) Session State Brief CLI")
    ap.add_argument("--episode", default="auto", help="Episode ID (e.g., ep26) or 'auto'")
    ap.add_argument("--out", type=Path, default=None, help="Optional JSON output path")
    args = ap.parse_args()

    brief = build_session_brief(args.episode, ROOT_DIR)
    payload = json.dumps(brief, ensure_ascii=False, separators=(",", ":")) + "\n"
    if len(payload.encode("utf-8")) > 3072:
        # Trim critique text further if an unusually long slate entry pushes near 3 KB
        brief["lastCritiqueNextUpgrade"] = brief["lastCritiqueNextUpgrade"][:240].rstrip() + "..."
        payload = json.dumps(brief, ensure_ascii=False, separators=(",", ":")) + "\n"
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(json.dumps(brief, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    sys.stdout.write(payload)


if __name__ == "__main__":
    main()
