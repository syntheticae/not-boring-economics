"""Generate rich v2 investigative underscore BGM (118 BPM) + crisp realistic foley SFX
for Not Boring Economics Ep01 Preview v2.

Replaces the flat 2-sine pulse with a layered warm-percussive editorial track:
- Plucked muted upright/acoustic bass ostinato (D minor -> Bb -> F -> C)
- Brushed shaker & crisp rim-click editorial groove (never sleepy!)
- Warm electric-piano chord stabs on beat 1/3 (bandpassed, warm decay)
- Subtle pizzicato curiosity motif
- Clean retail/editorial foley bank (barcode beep, cha-ching, marker squeak,
  receipt print, card slap, tight whoosh, paper slide, low punch bass thump)
"""

from __future__ import annotations

import wave
from pathlib import Path
import numpy as np

OUT = Path(__file__).resolve().parent.parent / "public" / "audio" / "ep01"
OUT.mkdir(parents=True, exist_ok=True)
SR = 48000


def write_wav_stereo(path: Path, left: np.ndarray, right: np.ndarray | None = None) -> None:
    if right is None:
        right = left
    st = np.stack([np.clip(left, -1.0, 1.0), np.clip(right, -1.0, 1.0)], axis=1)
    pcm = (st * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def one_pole_lp(x: np.ndarray, cutoff_hz: float) -> np.ndarray:
    alpha = float(np.clip(2.0 * np.pi * cutoff_hz / SR, 0.001, 0.99))
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += alpha * (float(x[i]) - acc)
        y[i] = acc
    return y


def make_bgm_v2(duration_sec: float = 64.0) -> None:
    n = int(SR * duration_sec)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(108)

    bpm = 118.0
    beat = 60.0 / bpm
    step = beat * 0.5  # eighth notes

    left = np.zeros(n, dtype=np.float32)
    right = np.zeros(n, dtype=np.float32)

    # Chord progression (2 bars each, 8 beats = 16 eighth steps per bar pair)
    chords = [
        (73.42, [146.83, 174.61, 220.00, 261.63]),  # Dm7
        (58.27, [116.54, 146.83, 174.61, 220.00]),  # Bbmaj7
        (87.31, [174.61, 220.00, 261.63, 329.63]),  # Fmaj7
        (65.41, [130.81, 164.81, 196.00, 246.94]),  # Cmaj7
    ]

    # 1) Muted plucked bass groove (syncopated energetic drive)
    total_steps = int(duration_sec / step)
    pattern = [1.0, 0.0, 0.72, 0.45, 0.92, 0.0, 0.78, 0.55]
    for k in range(total_steps):
        amp = pattern[k % len(pattern)]
        if amp <= 0.0:
            continue
        root, _ = chords[(k // 16) % len(chords)]
        # Jump to fifth / octave occasionally for forward bounce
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
        right[start : start + seg_len] += sig * 1.0

    # 2) Crisp brushed shaker / hi-hat on 16th-ish editorial pocket (stereo spread)
    sixteenth = beat * 0.25
    shk_total = int(duration_sec / sixteenth)
    for k in range(shk_total):
        if k % 2 == 1 and k % 4 != 3:
            continue
        accent = 0.055 if k % 4 == 2 else (0.032 if k % 4 == 0 else 0.022)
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

    # 3) Soft woodblock / rim click on beats 2 & 4 (keeps documentary momentum!)
    total_beats = int(duration_sec / beat)
    for b in range(total_beats):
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
        # Soft thumpy low kick on beats 1 & 3 (subtle, clean)
        if b % 2 == 0:
            start = int(b * beat * SR)
            seg_len = min(int(0.18 * SR), n - start)
            if seg_len <= 0:
                break
            lt = np.arange(seg_len, dtype=np.float32) / SR
            f_env = 115.0 * np.exp(-lt * 26.0) + 46.0
            phase = 2.0 * np.pi * np.cumsum(f_env) / SR
            kick = np.sin(phase) * np.exp(-lt * 18.0) * 0.24
            left[start : start + seg_len] += kick
            right[start : start + seg_len] += kick

    # 4) Warm Rhodes electric-piano chord stabs on bar starts + upbeat push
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
            # Subtle warm tremolo
            trem = 0.88 + 0.12 * np.sin(2 * np.pi * 4.2 * lt)
            vol = 0.20 if h_idx == 0 else 0.13
            left[start : start + seg_len] += chord_sig * env * trem * vol * (1.0 if bar % 2 == 0 else 0.86)
            right[start : start + seg_len] += chord_sig * env * trem * vol * (0.86 if bar % 2 == 0 else 1.0)

    # 5) Playful curiosity marimba melody pluck (enters softly, never fights VO)
    motif = [587.33, 0.0, 698.46, 659.25, 0.0, 523.25, 587.33, 0.0, 880.0, 698.46, 0.0, 659.25, 523.25, 0.0, 587.33, 440.0]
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
        pan_l = 0.72 if k % 2 == 0 else 0.96
        pan_r = 0.96 if k % 2 == 0 else 0.72
        left[start : start + seg_len] += mar * env * 0.075 * pan_l
        right[start : start + seg_len] += mar * env * 0.075 * pan_r

    # Master gentle fade & warm headroom (leaving midrange clean for Puck VO)
    fade_in = np.minimum(1.0, t / 0.65)
    fade_out = np.minimum(1.0, (duration_sec - t) / 2.2)
    peak = max(0.001, float(np.max(np.abs(np.concatenate([left, right])))))
    gain = 0.78 / peak
    left = left * fade_in * fade_out * gain
    right = right * fade_in * fade_out * gain
    write_wav_stereo(OUT / "nbe_ep01_bgm_v2.wav", left, right)


def make_sfx_pack() -> None:
    rng = np.random.default_rng(77)

    # 1) Barcode scanner beep (crisp high checkout chirp)
    d = 0.16
    t = np.arange(int(SR * d), dtype=np.float32) / SR
    env = np.minimum(1.0, t / 0.004) * np.minimum(1.0, (d - t) / 0.015)
    beep = (0.72 * np.sin(2 * np.pi * 2460 * t) + 0.18 * np.sin(2 * np.pi * 4920 * t)) * env * 0.45
    write_wav_stereo(OUT / "sfx_barcode_beep.wav", beep)

    # 2) Cha-ching register bell + drawer thump
    d = 0.92
    n = int(SR * d)
    t = np.arange(n, dtype=np.float32) / SR
    s = np.zeros(n, dtype=np.float32)
    # Drawer click
    c_len = int(0.08 * SR)
    lt = np.arange(c_len, dtype=np.float32) / SR
    s[:c_len] += rng.normal(0, 0.25, c_len).astype(np.float32) * np.exp(-lt * 65.0)
    # Bell double-ring harmonics
    b0 = int(0.045 * SR)
    bt = np.arange(n - b0, dtype=np.float32) / SR
    bell = (
        0.52 * np.sin(2 * np.pi * 2093 * bt) * np.exp(-bt * 4.4)
        + 0.34 * np.sin(2 * np.pi * 3136 * bt) * np.exp(-bt * 5.8)
        + 0.22 * np.sin(2 * np.pi * 4186 * bt) * np.exp(-bt * 7.5)
        + 0.14 * np.sin(2 * np.pi * 5588 * bt) * np.exp(-bt * 10.0)
    )
    s[b0:] += bell * 0.55
    write_wav_stereo(OUT / "sfx_cha_ching.wav", s)

    # 3) Marker squeak (for RedPenWrap circle/underline)
    d = 0.42
    t = np.arange(int(SR * d), dtype=np.float32) / SR
    raw = rng.normal(0, 1.0, len(t)).astype(np.float32)
    hp = np.concatenate([[0.0], np.diff(raw)])
    squeak = 0.14 * np.sin(2 * np.pi * (1450 + 280 * np.sin(2 * np.pi * 9 * t)) * t)
    env = (np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.65)
    sig = (hp * 0.22 + squeak * 0.18) * env
    write_wav_stereo(OUT / "sfx_marker_squeak.wav", sig)

    # 4) Card slap onto desk (crisp transient thud + snap)
    d = 0.24
    t = np.arange(int(SR * d), dtype=np.float32) / SR
    thud = 0.6 * np.sin(2 * np.pi * (160 * np.exp(-t * 28) + 52) * t) * np.exp(-t * 26)
    snap = rng.normal(0, 0.38, len(t)).astype(np.float32) * np.exp(-t * 88)
    write_wav_stereo(OUT / "sfx_card_slap.wav", (thud + snap) * 0.72)

    # 5) Tight editorial whoosh (scene transition)
    d = 0.34
    t = np.arange(int(SR * d), dtype=np.float32) / SR
    noise = rng.normal(0, 1.0, len(t)).astype(np.float32)
    lp = one_pole_lp(noise, 1900.0)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.35
    pan_l = np.linspace(0.95, 0.25, len(t), dtype=np.float32)
    pan_r = np.linspace(0.25, 0.95, len(t), dtype=np.float32)
    write_wav_stereo(OUT / "sfx_whoosh_tight.wav", lp * env * 0.42 * pan_l, lp * env * 0.42 * pan_r)

    # 6) Paper slide / ledger whip
    d = 0.36
    t = np.arange(int(SR * d), dtype=np.float32) / SR
    noise = rng.normal(0, 1.0, len(t)).astype(np.float32)
    hp = np.concatenate([[0.0], np.diff(noise)])
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.9 * np.exp(-t * 2.2)
    write_wav_stereo(OUT / "sfx_paper_slide.wav", hp * env * 0.26)

    # 7) Sub punch hit (for big number reveal after silence dip!)
    d = 0.55
    t = np.arange(int(SR * d), dtype=np.float32) / SR
    f = 95.0 * np.exp(-t * 14.0) + 42.0
    phase = 2.0 * np.pi * np.cumsum(f) / SR
    hit = np.sin(phase) * np.exp(-t * 6.8) * 0.65
    click = rng.normal(0, 0.2, len(t)).astype(np.float32) * np.exp(-t * 110)
    write_wav_stereo(OUT / "sfx_punch_hit.wav", hit + click)


if __name__ == "__main__":
    make_bgm_v2(64.0)
    make_sfx_pack()
    print("Generated NBE v2 BGM (118 BPM stereo) + 7 crisp foley SFX in", OUT)
