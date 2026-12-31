"""Automated pacing, brightness, B-roll coverage & dead-air auditor for Not Boring Economics."""

from __future__ import annotations

import argparse
import glob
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


def parse_iso_windows(raw: str) -> list[tuple[float, float]]:
    windows: list[tuple[float, float]] = []
    for part in raw.split(","):
        tok = part.strip()
        if not tok:
            continue
        if ":" in tok:
            s_str, d_str = tok.split(":", 1)
            windows.append((float(s_str), float(d_str)))
        else:
            windows.append((float(tok), 3.0))
    return windows or [(45.8, 3.0)]


def compute_broll_coverage_sec(source_glob: str, root: Path, timeline_path: Path | None = None) -> float:
    if timeline_path and timeline_path.exists():
        tl = json.loads(timeline_path.read_text(encoding="utf-8"))
        explicit = tl.get("brollDurationSec")
        if isinstance(explicit, (int, float)) and explicit > 0:
            return float(explicit)
        ch_sum = sum(float(c.get("brollDurationSec", 0.0)) for c in (tl.get("chapters") or []))
        if ch_sum > 0:
            return ch_sum

    pattern = str(root / source_glob) if not Path(source_glob).is_absolute() else source_glob
    matched = [Path(p) for p in sorted(glob.glob(pattern))]
    if not matched and Path(pattern).exists():
        matched = [Path(pattern)]

    broll_sec = 0.0
    pat_literal = re.compile(
        r"durationInFrames=\{(\d+)\}>\s*(?:<GraphPaperDesk[^>]*>\s*)?<SplitFootageDesk[\s\S]{0,360}?mode=\"(fullbleed|split)\""
    )
    pat_explicit = re.compile(
        r"brollDurationFrames\s*=\s*(\d+)"
    )
    for fp in matched:
        txt = fp.read_text(encoding="utf-8")
        # Support explicit exported summary constant when chapter uses dynamic beat durations
        m_exp = pat_explicit.search(txt)
        if m_exp:
            broll_sec += int(m_exp.group(1)) / 30.0
            continue
        for m in pat_literal.finditer(txt):
            broll_sec += int(m.group(1)) / 30.0
    return broll_sec


def main() -> None:
    ap = argparse.ArgumentParser(description="Automated pacing, brightness, B-roll coverage & dead-air auditor for NBE.")
    ap.add_argument("video", type=Path, help="Path to rendered MP4")
    ap.add_argument("--broll-manifest", type=Path, default=None)
    ap.add_argument("--source-glob", default="src/episodes/ep01/Ep01PreviewOpen.tsx")
    ap.add_argument("--iso-windows", default="45.8:3.0", help="Comma-separated startSec:durSec pairs for IsoDiorama luma checks")
    ap.add_argument("--timeline", type=Path, default=None, help="Optional timeline JSON carrying exact brollDurationSec")
    ap.add_argument("--max-hold", type=float, default=0.0, help="Optional max static hold ceiling in seconds (e.g. 4.0 for 9:16)")
    ap.add_argument("--skip-iso", action="store_true", help="Skip 3D IsoDiorama luma gate when composition has no 3D set-piece")
    ap.add_argument("--min-cuts-30s", type=int, default=7, help="Minimum detected visual cuts in first 30 seconds")
    args = ap.parse_args()

    video = args.video.resolve()
    root = Path(__file__).resolve().parent.parent
    manifest = args.broll_manifest or (root / "public" / "media" / "ep01" / "broll" / "broll_manifest.json")
    iso_windows = parse_iso_windows(args.iso_windows)

    dur = probe_duration(video)
    cuts = detect_scene_changes(video, threshold=0.20)
    cuts_30 = [c for c in cuts if c <= 30.0]

    bounds = [0.0] + cuts + [round(dur, 2)]
    gaps = [round(bounds[i + 1] - bounds[i], 2) for i in range(len(bounds) - 1)]
    max_hold = max(gaps) if gaps else dur

    iso_results = []
    if not args.skip_iso:
        for s_sec, d_sec in iso_windows:
            if s_sec < dur:
                eff_d = max(0.5, min(d_sec, dur - s_sec - 0.1))
                iso_results.append({"startSec": s_sec, "durSec": round(eff_d, 2), "meanLuma": measure_segment_luma(video, s_sec, eff_d)})
    iso_luma = min((r["meanLuma"] for r in iso_results), default=0.0)

    silences = detect_silence_gaps(video, db="-38dB", min_sec=1.1)

    broll_clips = 0
    if manifest.exists():
        data = json.loads(manifest.read_text(encoding="utf-8"))
        broll_clips = len(data.get("clips") or [])

    broll_sec = compute_broll_coverage_sec(args.source_glob, root, args.timeline)
    broll_pct = round((broll_sec / dur) * 100.0, 1) if dur > 0 else 0.0

    checks: dict[str, Any] = {
        "video": str(video),
        "durationSec": round(dur, 2),
        "detectedCuts": len(cuts),
        "cutsInFirst30s": len(cuts_30),
        "cutsInFirst30sList": cuts_30,
        "maxHoldBetweenCutsSec": max_hold,
        "isoDioramaWindows": iso_results,
        "isoDioramaMeanLuma": iso_luma,
        "longSilenceGapsOver1_1s": silences,
        "brollManifestClipCount": broll_clips,
        "brollSequenceCoverageSec": round(broll_sec, 2),
        "brollSequenceCoveragePct": broll_pct,
        "gates": {
            "cutsInFirst30s_geMin": len(cuts_30) >= args.min_cuts_30s,
            "isoDioramaLuma_ge165": True if args.skip_iso else iso_luma >= 165.0,
            "noDeadAirOver1_1s": len(silences) == 0,
            "brollClips_ge5": broll_clips >= 5,
            "brollCoverage_ge25pct": broll_pct >= 25.0,
            **({"maxHoldBetweenCuts_leLimit": max_hold <= args.max_hold} if args.max_hold > 0 else {}),
        },
    }
    checks["allPassed"] = all(checks["gates"].values())
    print(json.dumps(checks, indent=2))
    if not checks["allPassed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
