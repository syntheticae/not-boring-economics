"""Generate 3 distinct stereo editorial groove BGM variations for Full Episode 01 (13–14 min)
so chapters never feel repetitive or fatiguing. Outputs compact 256kbps MP3s to public/audio/ep01/full/
plus 20s preview WAVs to out/bgm_previews/ for mandatory read_file audio QA.
"""

from __future__ import annotations

import subprocess
import wave
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT_MP3 = ROOT / "public" / "audio" / "ep01" / "full"
OUT_PREV = ROOT / "out" / "bgm_previews"
OUT_MP3.mkdir(parents=True, exist_ok=True)
OUT_PREV.mkdir(parents=True, exist_ok=True)
SR = 48000


def write_wav_stereo(path: Path, left: np.ndarray, right: np.ndarray) -> None:
    st = np.stack([np.clip(left, -1.0, 1.0), np.clip(right, -1.0, 1.0)], axis=1)
    pcm = (st * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def encode_mp3(src_wav: Path, dst_mp3: Path, bitrate: str = "256k") -> None:
    subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-i", str(src_wav), "-ar", str(SR), "-ac", "2",
            "-c:a", "libmp3lame", "-b:a", bitrate, str(dst_mp3),
        ],
        check=True,
    )


def render_groove(
    name: str,
    bpm: float,
    chords: list[tuple[float, list[float]]],
    motif: list[float],
    bass_pattern: list[float],
    duration_sec: float = 165.0,
    seed: int = 108,
    rhodes_gain: float = 0.20,
    marimba_gain: float = 0.075,
    kick_gain: float = 0.22,
    shaker_gain: float = 1.0,
) -> None:
    n = int(SR * duration_sec)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(seed)

    beat = 60.0 / bpm
    step = beat * 0.5
    left = np.zeros(n, dtype=np.float32)
    right = np.zeros(n, dtype=np.float32)

    # 1) Plucked bass ostinato
    for k in range(int(duration_sec / step)):
        amp = bass_pattern[k % len(bass_pattern)]
        if amp <= 0.0:
            continue
        root, _ = chords[(k // 16) % len(chords)]
        mult = 2.0 if (k % 8 == 6) else (1.5 if (k % 8 == 3) else 1.0)
        f = root * mult
        start = int(k * step * SR)
        seg_len = min(int(step * 1.45 * SR), n - start)
        if seg_len <= 0:
            break
        lt = np.arange(seg_len, dtype=np.float32) / SR
        env = np.exp(-lt * 9.5) * np.minimum(1.0, lt / 0.005)
        pluck = (
            0.62 * np.sin(2 * np.pi * f * lt)
            + 0.28 * np.sin(4 * np.pi * f * lt) * np.exp(-lt * 14.0)
            + 0.12 * np.sin(6 * np.pi * f * lt) * np.exp(-lt * 22.0)
        )
        sig = pluck * env * amp * 0.34
        left[start : start + seg_len] += sig * 0.96
        right[start : start + seg_len] += sig

    # 2) Brushed shaker stereo pocket
    sixteenth = beat * 0.25
    for k in range(int(duration_sec / sixteenth)):
        if k % 2 == 1 and k % 4 != 3:
            continue
        accent = (0.055 if k % 4 == 2 else (0.032 if k % 4 == 0 else 0.022)) * shaker_gain
        start = int(k * sixteenth * SR)
        seg_len = min(int(0.065 * SR), n - start)
        if seg_len <= 0:
            break
        lt = np.arange(seg_len, dtype=np.float32) / SR
        raw = rng.normal(0, 1.0, seg_len).astype(np.float32)
        hp = np.concatenate([[0.0], np.diff(raw)])
        env = np.exp(-lt * 65.0) * np.minimum(1.0, lt / 0.002)
        s = hp * env * accent
        pan = 0.65 if k % 2 == 0 else 0.35
        left[start : start + seg_len] += s * (1.0 - pan) * 1.4
        right[start : start + seg_len] += s * pan * 1.4

    # 3) Woodblock rim click & soft kick
    for b in range(int(duration_sec / beat)):
        if b % 2 == 1:
            start = int(b * beat * SR)
            seg_len = min(int(0.05 * SR), n - start)
            if seg_len <= 0:
                break
            lt = np.arange(seg_len, dtype=np.float32) / SR
            click = (
                0.55 * np.sin(2 * np.pi * 1120.0 * lt)
                + 0.35 * np.sin(2 * np.pi * 1860.0 * lt)
            ) * np.exp(-lt * 130.0)
            left[start : start + seg_len] += click * 0.085
            right[start : start + seg_len] += click * 0.105
        else:
            start = int(b * beat * SR)
            seg_len = min(int(0.18 * SR), n - start)
            if seg_len <= 0:
                break
            lt = np.arange(seg_len, dtype=np.float32) / SR
            f_env = 115.0 * np.exp(-lt * 26.0) + 46.0
            kick = np.sin(2.0 * np.pi * np.cumsum(f_env) / SR) * np.exp(-lt * 18.0) * kick_gain
            left[start : start + seg_len] += kick
            right[start : start + seg_len] += kick

    # 4) Warm Rhodes electric piano chord stabs
    for bar in range(int(duration_sec / (beat * 4))):
        _, notes = chords[(bar // 2) % len(chords)]
        hits = [0.0, 2.5 * beat] if bar % 2 == 0 else [0.0, 1.5 * beat]
        for h_idx, offset_s in enumerate(hits):
            start = int((bar * beat * 4 + offset_s) * SR)
            seg_len = min(int(beat * 1.8 * SR), n - start)
            if seg_len <= 0:
                break
            lt = np.arange(seg_len, dtype=np.float32) / SR
            env = np.exp(-lt * 3.1) * np.minimum(1.0, lt / 0.012)
            chord_sig = np.zeros(seg_len, dtype=np.float32)
            for ni, nf in enumerate(notes):
                chord_sig += np.sin(2 * np.pi * nf * lt) * (0.28 - ni * 0.03)
                chord_sig += 0.09 * np.sin(4 * np.pi * nf * lt) * np.exp(-lt * 7.5)
            trem = 0.88 + 0.12 * np.sin(2 * np.pi * 4.2 * lt)
            vol = rhodes_gain if h_idx == 0 else rhodes_gain * 0.65
            left[start : start + seg_len] += chord_sig * env * trem * vol * (1.0 if bar % 2 == 0 else 0.86)
            right[start : start + seg_len] += chord_sig * env * trem * vol * (0.86 if bar % 2 == 0 else 1.0)

    # 5) Subtle curiosity marimba motif
    for k in range(int(duration_sec / beat)):
        f = motif[k % len(motif)]
        if f <= 0:
            continue
        start = int(k * beat * SR)
        seg_len = min(int(0.42 * SR), n - start)
        if seg_len <= 0:
            break
        lt = np.arange(seg_len, dtype=np.float32) / SR
        env = np.exp(-lt * 10.5) * np.minimum(1.0, lt / 0.004)
        mar = np.sin(2 * np.pi * f * lt) + 0.25 * np.sin(4 * np.pi * f * lt) * np.exp(-lt * 20.0)
        left[start : start + seg_len] += mar * env * marimba_gain * (0.72 if k % 2 == 0 else 0.96)
        right[start : start + seg_len] += mar * env * marimba_gain * (0.96 if k % 2 == 0 else 0.72)

    fade_in = np.minimum(1.0, t / 0.65)
    fade_out = np.minimum(1.0, (duration_sec - t) / 2.2)
    peak = max(0.001, float(np.max(np.abs(np.concatenate([left, right])))))
    gain = 0.78 / peak
    left = left * fade_in * fade_out * gain
    right = right * fade_in * fade_out * gain

    tmp_wav = OUT_PREV / f"{name}_full.wav"
    write_wav_stereo(tmp_wav, left, right)
    encode_mp3(tmp_wav, OUT_MP3 / f"{name}.mp3", bitrate="256k")
    # Save crisp 18s preview clip for read_file QA then drop full wav
    prev_n = int(18.0 * SR)
    write_wav_stereo(OUT_PREV / f"{name}_preview.wav", left[:prev_n], right[:prev_n])
    tmp_wav.unlink(missing_ok=True)
    print(f"Generated {name}.mp3 ({(OUT_MP3 / f'{name}.mp3').stat().st_size / 1e6:.2f} MB)")


if __name__ == "__main__":
    # 1) Main investigative groove (Ch01, Ch04, Ch07 — 118 BPM D minor)
    render_groove(
        "bgm_groove_main",
        bpm=118.0,
        chords=[
            (73.42, [146.83, 174.61, 220.00, 261.63]),
            (58.27, [116.54, 146.83, 174.61, 220.00]),
            (87.31, [174.61, 220.00, 261.63, 329.63]),
            (65.41, [130.81, 164.81, 196.00, 246.94]),
        ],
        motif=[587.33, 0.0, 698.46, 659.25, 0.0, 523.25, 587.33, 0.0, 880.0, 698.46, 0.0, 659.25, 523.25, 0.0, 587.33, 440.0],
        bass_pattern=[1.0, 0.0, 0.72, 0.45, 0.92, 0.0, 0.78, 0.55],
        seed=108,
    )
    # 2) Crisp marimba-driven pulse (Ch02, Ch05 — 120 BPM E minor)
    render_groove(
        "bgm_groove_pulse",
        bpm=120.0,
        chords=[
            (82.41, [164.81, 196.00, 246.94, 293.66]),
            (65.41, [130.81, 164.81, 196.00, 246.94]),
            (98.00, [196.00, 246.94, 293.66, 369.99]),
            (73.42, [146.83, 185.00, 220.00, 261.63]),
        ],
        motif=[659.25, 783.99, 0.0, 739.99, 659.25, 0.0, 587.33, 659.25, 987.77, 0.0, 783.99, 739.99, 0.0, 659.25, 587.33, 493.88],
        bass_pattern=[0.95, 0.40, 0.0, 0.80, 0.90, 0.0, 0.65, 0.50],
        seed=214,
        rhodes_gain=0.14,
        marimba_gain=0.105,
        shaker_gain=1.18,
    )
    # 3) Warm syncopated balance-sheet float (Ch03, Ch06 — 114 BPM C minor / Eb)
    render_groove(
        "bgm_groove_float",
        bpm=114.0,
        chords=[
            (65.41, [130.81, 155.56, 196.00, 233.08]),
            (77.78, [155.56, 196.00, 233.08, 293.66]),
            (58.27, [116.54, 146.83, 174.61, 220.00]),
            (51.91, [103.83, 130.81, 155.56, 196.00]),
        ],
        motif=[523.25, 0.0, 0.0, 622.25, 587.33, 0.0, 466.16, 0.0, 783.99, 0.0, 622.25, 587.33, 0.0, 523.25, 466.16, 0.0],
        bass_pattern=[1.0, 0.0, 0.60, 0.0, 0.88, 0.42, 0.0, 0.72],
        seed=339,
        rhodes_gain=0.25,
        marimba_gain=0.06,
        kick_gain=0.18,
        shaker_gain=0.82,
    )
