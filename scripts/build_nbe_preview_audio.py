"""Generate subtle warm-minimalist underscore BGM + crisp receipt/pen SFX cues for Not Boring Economics Ep01 preview."""

from __future__ import annotations

import wave
from pathlib import Path
import numpy as np

OUT = Path(__file__).resolve().parent.parent / "public" / "audio" / "ep01"
OUT.mkdir(parents=True, exist_ok=True)
SR = 48000


def write_wav(path: Path, samples: np.ndarray) -> None:
    s = np.clip(samples, -1.0, 1.0)
    pcm = (s * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def make_bgm(duration_sec: float = 72.0) -> None:
    """Copyright-safe dry investigative marimba/bass pulse bed (clean, restrained under VO)."""
    n = int(SR * duration_sec)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(42)

    # Subtle pulsing D-minor / Bb / F / C investigative bass ostinato (108 BPM eighth pulse)
    bpm = 108.0
    beat = 60.0 / bpm
    step = beat * 0.5
    prog = [73.42, 73.42, 58.27, 58.27, 87.31, 87.31, 65.41, 65.41]  # D2, Bb1, F2, C2
    bed = np.zeros(n, dtype=np.float32)

    total_steps = int(duration_sec / step)
    for k in range(total_steps):
        freq = prog[(k // 8) % len(prog)]
        # Light octave tick on offbeats
        f = freq * (2.0 if k % 4 == 2 else 1.0)
        start = int(k * step * SR)
        seg_len = min(int(step * 1.4 * SR), n - start)
        if seg_len <= 0:
            break
        lt = np.arange(seg_len, dtype=np.float32) / SR
        env = np.exp(-lt * 6.5) * np.minimum(1.0, lt / 0.008)
        tone = 0.55 * np.sin(2 * np.pi * f * lt) + 0.22 * np.sin(4 * np.pi * f * lt)
        bed[start : start + seg_len] += tone * env * (0.28 if k % 2 == 0 else 0.14)

    # Soft sparse upper pizzicato motif every 2 beats
    motif = [293.66, 349.23, 329.63, 261.63, 293.66, 440.0, 349.23, 329.63]
    for m_idx in range(int(duration_sec / (beat * 2))):
        if m_idx % 4 == 3:
            continue
        f = motif[m_idx % len(motif)]
        start = int(m_idx * beat * 2 * SR)
        seg_len = min(int(0.65 * SR), n - start)
        if seg_len <= 0:
            break
        lt = np.arange(seg_len, dtype=np.float32) / SR
        env = np.exp(-lt * 8.0) * np.minimum(1.0, lt / 0.004)
        bed[start : start + seg_len] += 0.12 * np.sin(2 * np.pi * f * lt) * env

    # Very subtle warm vinyl/room floor for natural cohesion
    noise = rng.normal(0, 0.0025, n).astype(np.float32)
    out = bed * 0.48 + noise
    # Smooth fade-in and fade-out
    fade_in = np.minimum(1.0, t / 1.5)
    fade_out = np.minimum(1.0, (duration_sec - t) / 2.5)
    out = out * fade_in * fade_out
    write_wav(OUT / "nbe_ep01_bgm.wav", out)


def make_printer_sfx() -> None:
    """Short 1.4s thermal receipt printer feed ticks."""
    dur = 1.4
    n = int(SR * dur)
    rng = np.random.default_rng(7)
    s = np.zeros(n, dtype=np.float32)
    for k in range(18):
        pos = int((k * 0.07 + 0.01) * SR)
        seg = min(int(0.032 * SR), n - pos)
        if seg <= 0:
            break
        lt = np.arange(seg, dtype=np.float32) / SR
        burst = rng.normal(0, 0.35, seg).astype(np.float32) * np.exp(-lt * 95.0)
        whir = 0.08 * np.sin(2 * np.pi * (420 + (k % 3) * 35) * lt) * np.exp(-lt * 40.0)
        s[pos : pos + seg] += burst + whir
    write_wav(OUT / "sfx_receipt_print.wav", s * 0.65)


def make_pen_sfx() -> None:
    """Short 0.48s crisp red ballpoint scratch."""
    dur = 0.48
    n = int(SR * dur)
    rng = np.random.default_rng(19)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.normal(0, 1.0, n).astype(np.float32)
    # High-pass-ish difference filter for crisp pen friction
    hp = np.concatenate([[0.0], np.diff(noise)])
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.7
    s = hp * env * 0.22
    write_wav(OUT / "sfx_pen_scratch.wav", s)


if __name__ == "__main__":
    make_bgm(74.0)
    make_printer_sfx()
    make_pen_sfx()
    print("Generated BGM + printer/pen SFX in", OUT)
