"""Automated pacing, brightness, B-roll coverage & dead-air auditor for Not Boring Economics."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path
from typing import Any


def probe_duration(path: Path) -> float:
    raw = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(path)],
        text=True,
    )
    return float(raw.strip())


def detect_scene_changes(video_path: Path, threshold: float = 0.24) -> list[float]:
    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-v", "info",
            "-i", str(video_path),
            "-vf", f"select='gt(scene,{threshold})',showinfo",
            "-f", "null", "-",
        ],
        capture_output=True, text=True, check=False,
    )
    pts = [float(m) for m in re.findall(r"pts_time:([0-9]+(?:\.[0-9]+)?)", proc.stderr or "")]
    # Deduplicate micro-spikes < 0.35s apart
    dedup: list[float] = []
    for t in pts:
        if not dedup or (t - dedup[-1]) >= 0.35:
            dedup.append(round(t, 2))
    return dedup


def detect_silence_gaps(video_path: Path, db: str = "-38dB", min_sec: float = 1.1) -> list[float]:
    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-v", "info",
            "-i", str(video_path),
            "-af", f"silencedetect=noise={db}:d={min_sec}",
            "-f", "null", "-",
        ],
        capture_output=True, text=True, check=False,
    )
    return [float(m) for m in re.findall(r"silence_duration:\s*([0-9]+(?:\.[0-9]+)?)", proc.stderr or "")]


def measure_segment_luma(video_path: Path, start_s: float, dur_s: float) -> float:
    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-v", "info",
            "-ss", f"{start_s:.2f}",
            "-t", f"{dur_s:.2f}",
            "-i", str(video_path),
            "-vf", "scale=160:-1,signalstats,metadata=mode=print:key=lavfi.signalstats.YAVG",
            "-f", "null", "-",
        ],
        capture_output=True, text=True, check=False,
    )
    vals = [float(m) for m in re.findall(r"lavfi\.signalstats\.YAVG=([0-9]+(?:\.[0-9]+)?)", proc.stderr or "")]
    return round(sum(vals) / len(vals), 2) if vals else 0.0


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: py scripts/audit_nbe_pacing.py <video.mp4> [--broll-manifest path]", file=sys.stderr)
        sys.exit(2)

    video = Path(sys.argv[1]).resolve()
    root = Path(__file__).resolve().parent.parent
    manifest = root / "public" / "media" / "ep01" / "broll" / "broll_manifest.json"
    tsx_src = root / "src" / "episodes" / "ep01" / "Ep01PreviewOpen.tsx"

    dur = probe_duration(video)
    cuts = detect_scene_changes(video, threshold=0.20)
    cuts_30 = [c for c in cuts if c <= 30.0]

    # Longest gap between detected cuts
    bounds = [0.0] + cuts + [round(dur, 2)]
    gaps = [round(bounds[i + 1] - bounds[i], 2) for i in range(len(bounds) - 1)]
    max_hold = max(gaps) if gaps else dur

    # Measure IsoDiorama beat (Beat 13: 45.3s–49.3s)
    iso_luma = measure_segment_luma(video, 45.8, 3.0)
    # Check dead-air silence gaps > 1.1s inside VO window (0..55.0s)
    silences = detect_silence_gaps(video, db="-38dB", min_sec=1.1)

    broll_clips = 0
    if manifest.exists():
        data = json.loads(manifest.read_text(encoding="utf-8"))
        broll_clips = len(data.get("clips") or [])

    # Also measure real B-roll sequence coverage from Ep01PreviewOpen.tsx (heuristic source check)
    broll_sec = 0.0
    if tsx_src.exists():
        txt = tsx_src.read_text(encoding="utf-8")
        # Match every Sequence containing SplitFootageDesk with durationInFrames
        for m in re.finditer(r"durationInFrames=\{(\d+)\}>\s*<SplitFootageDesk[\s\S]{0,180}mode=\"(fullbleed|split)\"", txt):
            broll_sec += int(m.group(1)) / 30.0
    broll_pct = round((broll_sec / dur) * 100.0, 1) if dur > 0 else 0.0

    checks: dict[str, Any] = {
        "video": str(video),
        "durationSec": round(dur, 2),
        "detectedCuts": cuts,
        "cutsInFirst30s": len(cuts_30),
        "maxHoldBetweenCutsSec": max_hold,
        "isoDioramaMeanLuma": iso_luma,
        "longSilenceGapsOver1_1s": silences,
        "brollManifestClipCount": broll_clips,
        "brollSequenceCoverageSec": round(broll_sec, 2),
        "brollSequenceCoveragePct": broll_pct,
        "gates": {
            "cutsInFirst30s_ge7": len(cuts_30) >= 7,
            "isoDioramaLuma_ge165": iso_luma >= 165.0,
            "noDeadAirOver1_1s": len(silences) == 0,
            "brollClips_ge5": broll_clips >= 5,
            "brollCoverage_ge25pct": broll_pct >= 25.0,
        },
    }
    checks["allPassed"] = all(checks["gates"].values())
    print(json.dumps(checks, indent=2))
    if not checks["allPassed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
