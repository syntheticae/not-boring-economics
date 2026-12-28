#!/usr/bin/env python3
"""Not Boring Economics v5.2.1 — $0 Real Instrumental Studio Music Bank Builder.

Builds the 3-track user-curated full-groove CC0 1.0 studio instrumental bank in
`public/audio/nbe_studio/` with vocal-pocket mastering EQ (-3 dB @ 1.6 kHz, -16 LUFS,
48 kHz stereo 128 kbps MP3, <= 12 MB total, zero baked outro fade-outs, per-track
`loopStartSec`, stripped tags) and SHA-256 `manifest.json` (`version: "v5.2.1"`).

Permanently bans dramatic/thriller/sad orchestral tracks (`Final Step` / `Asking Questions`)
at ep >= 21 and retires unapproved legacy tracks (`Beat One`, `3 am West End`, `Groovin`,
`Funky Energy Loop`) at ep >= 22. All 3 tracks have 0% overlap with Blueprint Earth's
v12 `bpe_workshop` bank so the two channels maintain unmistakable sonic identities.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
BANK_DIR = ROOT_DIR / "public" / "audio" / "nbe_studio"
MANIFEST_PATH = BANK_DIR / "manifest.json"
USER_AGENT = "NotBoringEconomicsMusicBank/5.0 (+https://youtube.com/@NotBoringEconomics)"
CC0_LICENSE = "CC0 1.0 Universal (Public Domain Dedication — https://creativecommons.org/publicdomain/zero/1.0/)"
MAX_BANK_BYTES = 12 * 1024 * 1024  # 12 MB public-repo budget

BANNED_NBE_BGM_FILES: tuple[str, ...] = (
    "bgm_nbe_tension_a.mp3",
    "bgm_nbe_tension_b.mp3",
)
BANNED_NBE_BGM_TITLES: tuple[str, ...] = (
    "Final Step",
    "Asking Questions",
)
RETIRED_NBE_BGM_FILES: tuple[str, ...] = (
    "bgm_nbe_forensic_b.mp3",
    "bgm_nbe_payoff_a.mp3",
    "bgm_nbe_payoff_b.mp3",
)
RETIRED_NBE_BGM_TITLES: tuple[str, ...] = (
    "Beat One",
    "3 am West End",
    "Groovin",
    "Funky Energy Loop",
)
# v5.3 (EP23+): Strictly 1 continuous BGM track per episode, rotating across the 3-track bank.
NBE_SINGLE_TRACK_CYCLE: tuple[str, ...] = (
    "bgm_nbe_market_a.mp3",
    "bgm_nbe_forensic_a.mp3",
    "bgm_nbe_market_b.mp3",
)
# Legacy v5.2.1 (EP21-EP22) 2-act rotation pairs retained for historical compatibility.
NBE_ROTATION_CYCLES: tuple[tuple[str, str], ...] = (
    ("bgm_nbe_forensic_a.mp3", "bgm_nbe_market_a.mp3"),
    ("bgm_nbe_market_a.mp3", "bgm_nbe_market_b.mp3"),
    ("bgm_nbe_market_b.mp3", "bgm_nbe_forensic_a.mp3"),
)
BANNED_TRACKS_MANIFEST: list[dict[str, str]] = [
    {
        "file": "bgm_nbe_tension_a.mp3",
        "title": "Final Step",
        "artist": "Rafael Krux (FreePD CC0)",
        "reason": "Permanently banned (v5.2 / EP21 00:59-01:58): bombastic war-movie trailer percussion clashes with NBE bright editorial tone.",
    },
    {
        "file": "bgm_nbe_tension_b.mp3",
        "title": "Asking Questions",
        "artist": "Rafael Krux (FreePD CC0)",
        "reason": "Permanently banned (v5.2 / EP21 06:49-08:15): dark melancholic true-crime piano/strings clash with NBE bright editorial tone.",
    },
]
RETIRED_TRACKS_MANIFEST: list[dict[str, str]] = [
    {
        "file": "bgm_nbe_forensic_b.mp3",
        "title": "Beat One",
        "artist": "Kevin MacLeod (FreePD CC0)",
        "reason": "Retired in v5.2.1 user curation (banned on ep >= 22); replaced by curated 3-track bank.",
    },
    {
        "file": "bgm_nbe_payoff_a.mp3",
        "title": "3 am West End",
        "artist": "Kevin MacLeod (FreePD CC0)",
        "reason": "Retired in v5.2.1 user curation (banned on ep >= 22); replaced by curated 3-track bank.",
    },
    {
        "file": "bgm_nbe_payoff_b.mp3",
        "title": "Groovin",
        "artist": "Brian Boyko (FreePD CC0)",
        "reason": "Retired in v5.2.1 user curation (banned on ep >= 22); replaced by curated 3-track bank.",
    },
]

CURATED_NBE_CC0_SLOTS: list[dict[str, Any]] = [
    {
        "id": "nbe_market_a",
        "file": "bgm_nbe_market_a.mp3",
        "mood": "market_pulse",
        "variant": "a",
        "tier": 1,
        "sourceName": "Funkeriffic.mp3",
        "title": "Funkeriffic",
        "artist": "Kevin MacLeod (FreePD CC0)",
        "bpm": 114,
        "startSec": 0.5,
        "durationSec": 204.5,
        "loopStartSec": 4.0,
    },
    {
        "id": "nbe_forensic_a",
        "file": "bgm_nbe_forensic_a.mp3",
        "mood": "forensic_groove",
        "variant": "a",
        "tier": 2,
        "sourceName": "Gotta Keep On Movin.mp3",
        "title": "Gotta Keep On Movin",
        "artist": "Bryan Teoh (FreePD CC0)",
        "bpm": 112,
        "startSec": 4.0,
        "durationSec": 135.5,
        "loopStartSec": 14.0,
    },
    {
        "id": "nbe_market_b",
        "file": "bgm_nbe_market_b.mp3",
        "mood": "market_pulse",
        "variant": "b",
        "tier": 3,
        "sourceName": "Take the Ride.mp3",
        "title": "Take the Ride",
        "artist": "Bryan Teoh (FreePD CC0)",
        "bpm": 115,
        "startSec": 0.5,
        "durationSec": 252.5,
        "loopStartSec": 14.0,
    },
]

CC0_MIRROR_BASES = (
    "https://raw.githubusercontent.com/SoundSafari/CC0-1.0-Music/main/freepd.com/",
    "https://archive.org/download/abook-music-freepd-cc0/",
)


def _download_cc0_source(source_name: str, dst_path: Path, cache_dir: Path | None = None) -> tuple[Path, str]:
    primary_url = CC0_MIRROR_BASES[0] + urllib.parse.quote(source_name)
    if cache_dir is not None:
        cached = cache_dir / source_name
        if cached.exists() and cached.stat().st_size > 10_000:
            dst_path.write_bytes(cached.read_bytes())
            return dst_path, primary_url

    last_err: Exception | None = None
    for base in CC0_MIRROR_BASES:
        url = base + urllib.parse.quote(source_name)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=45) as resp:
                data = resp.read()
            if len(data) < 10_000:
                raise RuntimeError(f"Downloaded payload too small ({len(data)} bytes)")
            dst_path.write_bytes(data)
            return dst_path, url
        except Exception as exc:
            last_err = exc
    raise RuntimeError(f"Failed downloading CC0 source '{source_name}': {last_err}")


def _probe_duration_and_lra(audio_path: Path) -> tuple[float, float | None, float | None]:
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-print_format", "json", "-show_format", str(audio_path)],
        capture_output=True,
        text=True,
        check=True,
    )
    dur = float(json.loads(p.stdout)["format"]["duration"])
    e = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(audio_path), "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=False,
    )
    mi = re.findall(r"I:\s*(-?[0-9.]+)\s*LUFS", e.stderr or "")
    ml = re.findall(r"LRA:\s*([0-9.]+)\s*LU", e.stderr or "")
    return round(dur, 2), (float(mi[-1]) if mi else None), (float(ml[-1]) if ml else None)


def master_track_for_bank(
    src_audio: Path,
    dst_mp3: Path,
    *,
    duration_sec: float | None = None,
    start_sec: float = 0.0,
    bitrate: str = "128k",
    bake_edge_fades: bool = False,
) -> dict[str, Any]:
    """Trim to full natural groove length, carve vocal pocket (-3 dB @ 1.6 kHz), normalize to -16 LUFS."""
    dst_mp3.parent.mkdir(parents=True, exist_ok=True)
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-print_format", "json", "-show_format", str(src_audio)],
        capture_output=True,
        text=True,
        check=True,
    )
    src_dur = float(json.loads(p.stdout)["format"]["duration"])
    target_dur = float(duration_sec) if duration_sec is not None else max(30.0, src_dur - start_sec - 2.0)
    eff_start = start_sec if (src_dur - start_sec) >= min(target_dur, 30.0) else 0.0
    eff_dur = min(target_dur, max(30.0, src_dur - eff_start - 0.5))
    fade_out_st = max(1.0, eff_dur - 2.2)

    fade_chain = f",afade=t=in:st=0:d=0.6,afade=t=out:st={fade_out_st:.2f}:d=2.2" if bake_edge_fades else ""
    pre_af = (
        f"atrim=start={eff_start:.2f}:duration={eff_dur:.2f},asetpts=PTS-STARTPTS,"
        "highpass=f=38,"
        "equalizer=f=110:width_type=q:w=0.8:g=1.0,"
        "equalizer=f=1600:width_type=q:w=0.9:g=-3.0,"
        "equalizer=f=3000:width_type=q:w=1.0:g=-1.2"
        f"{fade_chain}"
    )
    # Pass 1: measure true loudnorm stats so percussive bass grooves never overshoot -16.0 LUFS
    p1 = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-nostats", "-i", str(src_audio),
            "-vn", "-af", f"{pre_af},loudnorm=I=-16:TP=-2.0:LRA=8:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    m_json = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr or "", re.S)
    if m_json:
        st = json.loads(m_json[-1])
        ln_filter = (
            f"loudnorm=I=-16:TP=-2.0:LRA=8:linear=true"
            f":measured_I={st['input_i']}:measured_TP={st['input_tp']}"
            f":measured_LRA={st['input_lra']}:measured_thresh={st['input_thresh']}"
            f":offset={st['target_offset']}"
        )
    else:
        ln_filter = "loudnorm=I=-16:TP=-2.0:LRA=8"

    af = f"{pre_af},{ln_filter},aformat=sample_fmts=s16:sample_rates=48000:channel_layouts=stereo"
    cmd = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(src_audio),
        "-vn", "-map_metadata", "-1",
        "-af", af,
        "-ar", "48000", "-ac", "2",
        "-c:a", "libmp3lame", "-b:a", bitrate,
        str(dst_mp3),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg NBE bank master failed for {src_audio.name}: {res.stderr[-500:]}")

    out_dur, out_lufs, out_lra = _probe_duration_and_lra(dst_mp3)
    raw = dst_mp3.read_bytes()
    return {
        "durationSec": out_dur,
        "integratedLufs": out_lufs,
        "lraLu": out_lra,
        "bytes": len(raw),
        "sha256": hashlib.sha256(raw).hexdigest(),
    }


def build_nbe_cc0_bank(
    bank_dir: Path = BANK_DIR,
    cache_dir: Path | None = None,
    duration_sec: float | None = None,
    bitrate: str = "128k",
) -> dict[str, Any]:
    bank_dir.mkdir(parents=True, exist_ok=True)
    for stale in (*BANNED_NBE_BGM_FILES, *RETIRED_NBE_BGM_FILES):
        p_stale = bank_dir / stale
        if p_stale.exists():
            p_stale.unlink()
    tracks: list[dict[str, Any]] = []
    with tempfile.TemporaryDirectory() as td:
        for slot in CURATED_NBE_CC0_SLOTS:
            raw_dl = Path(td) / slot["sourceName"]
            _, source_url = _download_cc0_source(slot["sourceName"], raw_dl, cache_dir=cache_dir)
            out_mp3 = bank_dir / slot["file"]
            slot_dur = float(duration_sec) if duration_sec is not None else float(slot["durationSec"])
            meta = master_track_for_bank(
                raw_dl,
                out_mp3,
                duration_sec=slot_dur,
                start_sec=float(slot.get("startSec", 0.0)),
                bitrate=bitrate,
                bake_edge_fades=False,
            )
            tracks.append({
                "id": slot["id"],
                "file": slot["file"],
                "mood": slot["mood"],
                "variant": slot["variant"],
                "tier": slot["tier"],
                "title": slot["title"],
                "artist": slot["artist"],
                "bpm": slot["bpm"],
                "loopStartSec": float(slot["loopStartSec"]),
                "durationSec": meta["durationSec"],
                "integratedLufs": meta["integratedLufs"],
                "lraLu": meta["lraLu"],
                "bytes": meta["bytes"],
                "license": CC0_LICENSE,
                "sourceUrlOrGenerator": source_url,
                "sha256": meta["sha256"],
            })

    total_bytes = sum(int(t["bytes"]) for t in tracks)
    if total_bytes > MAX_BANK_BYTES:
        raise RuntimeError(f"NBE studio bank exceeded {MAX_BANK_BYTES} bytes cap ({total_bytes} bytes)")

    manifest = {
        "version": "v5.2.1",
        "sourceMode": "cc0-curated",
        "totalBytes": total_bytes,
        "maxBytes": MAX_BANK_BYTES,
        "rotationCycles": [list(pair) for pair in NBE_ROTATION_CYCLES],
        "bannedTracks": BANNED_TRACKS_MANIFEST,
        "retiredTracks": RETIRED_TRACKS_MANIFEST,
        "tracks": tracks,
    }
    (bank_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    return manifest


def main() -> None:
    ap = argparse.ArgumentParser(description="Not Boring Economics v5.2.1 $0 Studio CC0 Music Bank Builder")
    ap.add_argument("--cache-dir", type=Path, default=None, help="Optional local cache dir containing FreePD MP3s")
    ap.add_argument("--bank-dir", type=Path, default=BANK_DIR)
    ap.add_argument("--duration-sec", type=float, default=None, help="Optional override duration (defaults to full natural groove trim per slot)")
    ap.add_argument("--bitrate", default="128k")
    args = ap.parse_args()

    manifest = build_nbe_cc0_bank(
        bank_dir=args.bank_dir,
        cache_dir=args.cache_dir,
        duration_sec=args.duration_sec,
        bitrate=args.bitrate,
    )
    print(json.dumps({
        "version": manifest["version"],
        "trackCount": len(manifest["tracks"]),
        "totalMB": round(manifest["totalBytes"] / (1024 * 1024), 2),
        "tracks": [
            {"id": t["id"], "file": t["file"], "title": t["title"], "lufs": t["integratedLufs"], "lra": t["lraLu"], "mb": round(t["bytes"] / (1024 * 1024), 2)}
            for t in manifest["tracks"]
        ],
    }, indent=2))


if __name__ == "__main__":
    main()
