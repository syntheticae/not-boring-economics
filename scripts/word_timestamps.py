#!/usr/bin/env python3
"""Extract word-level timestamps from an audio file using faster-whisper (CPU int8).

Usage:
    py scripts/word_timestamps.py <audio_path> [out_json_path]

If out_json_path is omitted, the JSON payload is written to stdout.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


import subprocess
import tempfile
import numpy as np


def _load_audio_16k_mono(audio_path: Path) -> np.ndarray:
    """Decode any audio file to 16 kHz mono float32 via ffmpeg (bypasses PyAV version mismatch)."""
    with tempfile.NamedTemporaryFile(suffix=".f32", delete=False) as tf:
        tmp_path = Path(tf.name)
    try:
        proc = subprocess.run(
            [
                "ffmpeg", "-y", "-v", "error", "-i", str(audio_path),
                "-ac", "1", "-ar", "16000", "-f", "f32le", str(tmp_path),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        if proc.returncode != 0:
            raise RuntimeError(f"ffmpeg decode failed: {proc.stderr}")
        return np.fromfile(tmp_path, dtype=np.float32)
    finally:
        tmp_path.unlink(missing_ok=True)


def transcribe_words(audio_path: Path, model_name: str = "base.en") -> dict:
    from faster_whisper import WhisperModel

    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    audio = _load_audio_16k_mono(audio_path)
    segments, info = model.transcribe(
        audio,
        word_timestamps=True,
        vad_filter=True,
    )

    words: list[dict[str, object]] = []
    for segment in segments:
        if not segment.words:
            continue
        for w in segment.words:
            text = w.word.strip()
            if not text:
                continue
            words.append(
                {
                    "word": text,
                    "start": round(float(w.start), 3),
                    "end": round(float(w.end), 3),
                }
            )

    return {
        "model": model_name,
        "language": info.language,
        "duration": round(float(info.duration), 3),
        "words": words,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description=(
            'Extract word-level timestamps JSON using faster-whisper '
            '(WhisperModel("base.en", device="cpu", compute_type="int8"), '
            'word_timestamps=True, vad_filter=True).'
        )
    )
    parser.add_argument("audio_path", type=Path, help="Input audio file path")
    parser.add_argument(
        "out_json_path",
        type=Path,
        nargs="?",
        help="Optional output JSON file path (prints to stdout if omitted)",
    )
    args = parser.parse_args(argv)

    if not args.audio_path.is_file():
        print(f"Error: audio file not found: {args.audio_path}", file=sys.stderr)
        return 1

    payload = transcribe_words(args.audio_path, model_name="base.en")
    rendered = json.dumps(payload, indent=2, ensure_ascii=False)

    if args.out_json_path is not None:
        args.out_json_path.parent.mkdir(parents=True, exist_ok=True)
        args.out_json_path.write_text(rendered + "\n", encoding="utf-8")
        print(
            f"Wrote {len(payload['words'])} words ({payload['duration']}s) "
            f"to {args.out_json_path}"
        )
    else:
        print(rendered)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
