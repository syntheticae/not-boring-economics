"""Polish Gemini TTS narration for energetic Not Boring Economics pacing.

Applies FFmpeg silence trimming (default max gap <= 250ms), mild tempo boost
(hard-capped at <= 1.18x to prevent chipmunk artifacts), gentle high-pass &
presence EQ, and resamples to 48kHz stereo PCM16 WAV.
"""

from __future__ import annotations

import argparse
import array
import json
import math
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path
from typing import Any

MAX_TEMPO = 1.18
MIN_TEMPO = 0.85

# v5.3 Two-sided post-trim VO tempo lock constants (prevents mid-episode speed jumps)
LONGFORM_TARGET_WPM = 192.0
LONGFORM_MIN_TEMPO = 0.88
LONGFORM_MAX_TEMPO = 1.12
LONGFORM_MAX_SILENCE = 0.24

# Standalone Shorts breathability constants (two-sided post-trim clamp)
SHORTS_TARGET_WPM = 180.0
SHORTS_MIN_TEMPO = 0.88
SHORTS_MAX_TEMPO = 1.08
SHORTS_MAX_SILENCE = 0.28
SHORTS_PAUSE_MIN_SEC = 0.45
SHORTS_PAUSE_MAX_SEC = 0.65

_BEAT_RE = re.compile(r"\[\[BEAT:[^\]]+\]\]", re.I)
_PAUSE_RE = re.compile(r"\[\[PAUSE:([0-9]+(?:\.[0-9]+)?)\]\]", re.I)


def compute_adaptive_tempo(
    words: int,
    raw_sec: float,
    target_wpm: float = SHORTS_TARGET_WPM,
    min_tempo: float = SHORTS_MIN_TEMPO,
    max_tempo: float = SHORTS_MAX_TEMPO,
) -> float:
    """Compute bounded two-sided FFmpeg atempo multiplier to hit target_wpm cleanly."""
    if words <= 0 or raw_sec <= 0.2:
        return 1.0
    raw_wpm = words / (raw_sec / 60.0)
    raw_ratio = target_wpm / max(90.0, raw_wpm)
    clamped = max(min_tempo, min(max_tempo, raw_ratio))
    return round(clamped, 3)


def parse_pause_markers(
    raw_text: str,
    min_sec: float = SHORTS_PAUSE_MIN_SEC,
    max_sec: float = SHORTS_PAUSE_MAX_SEC,
) -> list[dict[str, Any]]:
    """Extract [[PAUSE:sec]] wordIndex anchors after stripping [[BEAT:...]] tags."""
    no_beats = _BEAT_RE.sub(" ", raw_text or "")
    pauses: list[dict[str, Any]] = []
    word_count = 0
    pos = 0
    for m in _PAUSE_RE.finditer(no_beats):
        before = no_beats[pos : m.start()].strip()
        if before:
            word_count += len([t for t in re.split(r"\s+", before) if t])
        dur = max(min_sec, min(max_sec, float(m.group(1))))
        if word_count > 0:
            pauses.append({"wordIndex": word_count, "durationSec": round(dur, 3)})
        pos = m.end()
    return pauses


def splice_pauses_at_word_boundaries(
    wav_path: Path,
    words: list[dict[str, Any]],
    pause_markers: list[dict[str, Any]],
    out_wav: Path,
    fade_ms: float = 10.0,
) -> tuple[list[dict[str, Any]], list[list[float]]]:
    """Insert click-free silence gaps into a PCM16 WAV at Whisper word boundaries (0 extra TTS calls)."""
    if not pause_markers or not words:
        if wav_path.resolve() != out_wav.resolve():
            out_wav.parent.mkdir(parents=True, exist_ok=True)
            out_wav.write_bytes(wav_path.read_bytes())
        return [dict(w) for w in words], []

    with wave.open(str(wav_path), "rb") as wf:
        nch = wf.getnchannels()
        sw = wf.getsampwidth()
        sr = wf.getframerate()
        nframes = wf.getnframes()
        raw_bytes = wf.readframes(nframes)
    if sw != 2:
        raise ValueError(f"Expected 16-bit PCM WAV, got sampwidth={sw}")

    samples = array.array("h")
    samples.frombytes(raw_bytes)

    # Sort unique valid markers by wordIndex ascending
    valid: list[tuple[int, float]] = []
    seen_idx: set[int] = set()
    for pm in sorted(pause_markers, key=lambda x: int(x["wordIndex"])):
        w_idx = int(pm["wordIndex"])
        dur = float(pm["durationSec"])
        if 0 < w_idx < len(words) and w_idx not in seen_idx and dur > 0.05:
            valid.append((w_idx, dur))
            seen_idx.add(w_idx)

    if not valid:
        if wav_path.resolve() != out_wav.resolve():
            out_wav.parent.mkdir(parents=True, exist_ok=True)
            out_wav.write_bytes(wav_path.read_bytes())
        return [dict(w) for w in words], []

    fade_frames = max(1, int(round(sr * (fade_ms / 1000.0))))
    out_samples = array.array("h")
    updated_words = [dict(w) for w in words]
    pause_windows: list[list[float]] = []

    cursor_frame = 0
    cumulative_shift = 0.0

    for w_idx, dur in valid:
        prev_end = float(words[w_idx - 1].get("endSec", 0.0))
        next_start = float(words[w_idx].get("startSec", prev_end))
        cut_sec = 0.5 * (prev_end + next_start) if next_start >= prev_end else prev_end
        cut_frame = max(cursor_frame, min(nframes, int(round(cut_sec * sr))))

        seg = samples[cursor_frame * nch : cut_frame * nch]
        seg_frames = len(seg) // nch
        # Smooth tail fade-out right before silence to guarantee zero click
        eff_fade = min(fade_frames, seg_frames)
        for fi in range(eff_fade):
            gain = 0.5 * (1.0 + math.cos(math.pi * (fi + 1) / float(eff_fade)))
            base = (seg_frames - eff_fade + fi) * nch
            for ch in range(nch):
                seg[base + ch] = int(round(seg[base + ch] * gain))
        out_samples.extend(seg)

        # Insert clean silence frames
        gap_frames = int(round(dur * sr))
        win_start = round((len(out_samples) // nch) / float(sr), 3)
        out_samples.extend([0] * (gap_frames * nch))
        win_end = round((len(out_samples) // nch) / float(sr), 3)
        pause_windows.append([win_start, win_end])

        # Shift all following word timestamps cleanly
        for j in range(w_idx, len(updated_words)):
            updated_words[j]["startSec"] = round(float(updated_words[j]["startSec"]) + dur, 3)
            updated_words[j]["endSec"] = round(float(updated_words[j]["endSec"]) + dur, 3)

        cumulative_shift += dur
        cursor_frame = cut_frame

        # Apply tiny fade-in at the beginning of the next speech segment
        next_fade = min(fade_frames, nframes - cursor_frame)
        if next_fade > 0:
            for fi in range(next_fade):
                gain = 0.5 * (1.0 - math.cos(math.pi * fi / float(next_fade)))
                base = (cursor_frame + fi) * nch
                for ch in range(nch):
                    samples[base + ch] = int(round(samples[base + ch] * gain))

    if cursor_frame < nframes:
        out_samples.extend(samples[cursor_frame * nch :])

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_wav), "wb") as wf_out:
        wf_out.setnchannels(nch)
        wf_out.setsampwidth(sw)
        wf_out.setframerate(sr)
        wf_out.writeframes(out_samples.tobytes())

    return updated_words, pause_windows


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
        "alimiter=limit=0.92:attack=5:release=50:level=disabled:latency=1",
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


def polish_adaptive_audio(
    in_wav: Path,
    out_wav: Path,
    words: int,
    target_wpm: float = LONGFORM_TARGET_WPM,
    min_tempo: float = LONGFORM_MIN_TEMPO,
    max_tempo: float = LONGFORM_MAX_TEMPO,
    max_silence: float = LONGFORM_MAX_SILENCE,
    silence_db: float = -42.0,
) -> dict:
    """Two-stage post-trim adaptive polish: trim dead air first, measure active trim_wpm, then apply two-sided atempo."""
    if words <= 0:
        raise ValueError(f"words must be > 0 (got {words})")
    if not (MIN_TEMPO <= min_tempo <= max_tempo <= MAX_TEMPO):
        raise ValueError(f"tempo bounds [{min_tempo}, {max_tempo}] out of safe range [{MIN_TEMPO}, {MAX_TEMPO}]")
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    in_dur = probe_duration(in_wav)

    with tempfile.TemporaryDirectory() as td:
        trim_wav = Path(td) / "trimmed.wav"
        stage_a = (
            "highpass=f=75,"
            f"silenceremove=start_periods=1:start_threshold={silence_db}dB:start_silence=0.04:"
            f"stop_periods=-1:stop_duration={max_silence:.2f}:stop_threshold={silence_db}dB"
        )
        proc_a = subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(in_wav), "-af", stage_a, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(trim_wav)],
            capture_output=True,
            text=True,
            check=False,
        )
        if proc_a.returncode != 0:
            raise RuntimeError(f"ffmpeg tts_polish stage A failed: {proc_a.stderr.strip()}")

        trim_dur = probe_duration(trim_wav)
        if trim_dur <= 0.05:
            raise ValueError(f"Trimmed WAV too short ({trim_dur:.3f}s) after silenceremove")
        trim_wpm = words / (trim_dur / 60.0)
        tempo = compute_adaptive_tempo(
            words=words,
            raw_sec=trim_dur,
            target_wpm=target_wpm,
            min_tempo=min_tempo,
            max_tempo=max_tempo,
        )
        stage_b = ",".join([
            f"atempo={tempo:.4f}",
            "equalizer=f=3200:width_type=q:w=1.2:g=1.8",
            "equalizer=f=180:width_type=q:w=1.0:g=-1.2",
            "alimiter=limit=0.92:attack=5:release=50:level=disabled:latency=1",
            "apad=pad_dur=0.12",
        ])
        proc_b = subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(trim_wav), "-af", stage_b, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(out_wav)],
            capture_output=True,
            text=True,
            check=False,
        )
        if proc_b.returncode != 0:
            raise RuntimeError(f"ffmpeg tts_polish stage B failed: {proc_b.stderr.strip()}")

    out_dur = probe_duration(out_wav)
    return {
        "ok": True,
        "input": str(in_wav),
        "output": str(out_wav),
        "inSec": round(in_dur, 3),
        "trimSec": round(trim_dur, 3),
        "outSec": round(out_dur, 3),
        "tempo": tempo,
        "maxSilence": max_silence,
        "words": words,
        "inWpm": round(words / (in_dur / 60.0), 1) if in_dur > 0 else None,
        "trimWpm": round(trim_wpm, 1),
        "outWpm": round(words / (out_dur / 60.0), 1) if out_dur > 0 else None,
    }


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
