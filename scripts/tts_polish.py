"""Polish Gemini TTS narration for energetic Not Boring Economics pacing.

Applies FFmpeg silence trimming (default max gap <= 250ms), mild tempo boost
(hard-capped at <= 1.18x to prevent chipmunk artifacts), gentle high-pass &
presence EQ, and resamples to 48kHz stereo PCM16 WAV.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import wave
from pathlib import Path

MAX_TEMPO = 1.18


def wav_duration(path: Path) -> float:
    with wave.open(str(path), "rb") as wf:
        frames = wf.getnframes()
        rate = wf.getframerate()
        return frames / float(rate) if rate > 0 else 0.0


def probe_duration(path: Path) -> float:
    proc = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode == 0 and proc.stdout.strip():
        try:
            return float(proc.stdout.strip())
        except ValueError:
            pass
    try:
        return wav_duration(path)
    except Exception:
        return 0.0


def polish_audio(
    in_wav: Path,
    out_wav: Path,
    tempo: float = 1.10,
    max_silence: float = 0.25,
    silence_db: float = -42.0,
    words: int | None = None,
) -> dict:
    if tempo < 0.85 or tempo > MAX_TEMPO:
        raise ValueError(f"tempo={tempo} out of safe bounds [0.85, {MAX_TEMPO}]")
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    in_dur = probe_duration(in_wav)

    # Trim dead gaps > max_silence (keeps natural micro-breaths and tail safety)
    af_parts = [
        "highpass=f=75",
        (
            f"silenceremove=start_periods=1:start_threshold={silence_db}dB:start_silence=0.04:"
            f"stop_periods=-1:stop_duration={max_silence:.2f}:stop_threshold={silence_db}dB"
        ),
        f"atempo={tempo:.4f}",
        "equalizer=f=3200:width_type=q:w=1.2:g=1.8",
        "equalizer=f=180:width_type=q:w=1.0:g=-1.2",
        "alimiter=limit=0.95",
        "apad=pad_dur=0.12",
    ]
    cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-i",
        str(in_wav),
        "-af",
        ",".join(af_parts),
        "-ar",
        "48000",
        "-ac",
        "2",
        "-c:a",
        "pcm_s16le",
        str(out_wav),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg tts_polish failed: {proc.stderr.strip()}")

    out_dur = probe_duration(out_wav)
    res: dict = {
        "ok": True,
        "input": str(in_wav),
        "output": str(out_wav),
        "inSec": round(in_dur, 3),
        "outSec": round(out_dur, 3),
        "tempo": tempo,
        "maxSilence": max_silence,
    }
    if words and out_dur > 0:
        res["words"] = words
        res["inWpm"] = round(words / (in_dur / 60.0), 1) if in_dur > 0 else None
        res["outWpm"] = round(words / (out_dur / 60.0), 1)
    return res


def main() -> None:
    parser = argparse.ArgumentParser(description="Polish TTS WAV for energetic NBE pacing.")
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--tempo", type=float, default=1.10)
    parser.add_argument("--max-silence", type=float, default=0.25)
    parser.add_argument("--silence-db", type=float, default=-42.0)
    parser.add_argument("--text", type=str, default=None, help="Optional transcript for WPM calc.")
    args = parser.parse_args()

    word_count = len(args.text.split()) if args.text else None
    res = polish_audio(
        args.input,
        args.output,
        tempo=args.tempo,
        max_silence=args.max_silence,
        silence_db=args.silence_db,
        words=word_count,
    )
    print(json.dumps(res, indent=2))


if __name__ == "__main__":
    main()
