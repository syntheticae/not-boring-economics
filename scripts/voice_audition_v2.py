"""Energetic Voice Audition v2 (Puck, Fenrir, Kore, Aoede, Zephyr) + Ep01 Preview v2 VO generator.

Modes:
  audition  — synthesize all 5 energetic voices, polish via tts_polish.py, print WPM metrics.
  preview   — synthesize full PREVIEW_TEXT_V2 with a single locked voice + single locked model.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import gemini_tts_pool as pool  # noqa: E402
from tts_polish import polish_audio, probe_duration  # noqa: E402

OUT_AUD = ROOT / "out" / "voice_audition_v2"
OUT_AUD.mkdir(parents=True, exist_ok=True)
OUT_AUDIO = ROOT / "public" / "audio" / "ep01"
OUT_AUDIO.mkdir(parents=True, exist_ok=True)

AUDITION_TEXT = (
    "Stop everything and look at this receipt! "
    "This warehouse sells a hot dog and soda for a dollar fifty since nineteen eighty five. "
    "Crazy, right? Except that is not where they make their money. "
    "Circle line three! That sixty five dollar membership card quietly generated over five billion dollars "
    "in pure operating profit before you even grabbed a shopping cart!"
)

# Punchy ~162 words (~53-57s at 175-185 WPM) — zero choppy vocative commas!
PREVIEW_TEXT_V2 = (
    "This single warehouse receipt explains a two hundred and seventy five billion dollar empire. "
    "Line one is a hot dog and soda for a dollar fifty. Same price since nineteen eighty five. "
    "Line two is a whole rotisserie chicken for four ninety nine. Barely breaking even. "
    "And if you stop reading there you completely fall for the illusion. "
    "Because line three is the real money machine. "
    "Sixty five dollars a year just to walk through the front door. "
    "Here is the wild math straight from Costco's twenty twenty five Form 10-K. "
    "They sold two hundred and seventy billion dollars of bulk merchandise. "
    "After buying the goods and paying every warehouse worker retail operations kept just five point zero six billion dollars. "
    "That is less than two cents on every dollar sold. "
    "Now look at that tiny plastic membership card. "
    "It pulled in five point three two billion dollars in fees with almost zero extra cost. "
    "Wait a second! Over half of Costco's entire operating profit came from a card you bought before putting one item in your cart. "
    "This is Not Boring Economics. Let's audit the receipt."
)

STYLE = (
    "Read as a sharp, energetic, curious investigative economics storyteller "
    "(like Vox meets Johnny Harris and Half as Interesting). "
    "Lively conversational pace around 180 words per minute, genuine enthusiasm and rising energy on plot twists, "
    "crisp punchy emphasis on numbers, warm engaging momentum — NEVER sleepy, flat, slow, or monotone."
)

VOICES = ["Puck", "Fenrir", "Kore", "Aoede", "Zephyr"]


def synth(text: str, voice: str, out_wav: Path, locked_model: str | None = None) -> dict:
    keys = pool._load_keys()
    primary = locked_model or os.getenv("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts").strip() or "gemini-3.8-flash-tts"
    models = [primary] if locked_model else [
        primary,
        os.getenv("GEMINI_TTS_FALLBACK_MODEL", "gemini-3.8-flash-lite-tts").strip() or "gemini-3.8-flash-lite-tts",
    ]
    last_err = None
    for m in models:
        for key in keys:
            try:
                raw, mime = pool._synthesize_gemini_tts_once(
                    api_key=key,
                    text=text,
                    voice=voice,
                    style=STYLE,
                    model=m,
                    vertex_mode=False,
                )
                out_wav.parent.mkdir(parents=True, exist_ok=True)
                tmp = out_wav.with_suffix(".raw.bin")
                tmp.write_bytes(raw)
                if raw[:4] == b"RIFF":
                    out_wav.write_bytes(raw)
                else:
                    sr = 24000
                    if "rate=" in mime:
                        sr = int(mime.split("rate=")[1].split(";")[0].strip())
                    if "pcm" in mime or "l16" in mime.lower():
                        with wave.open(str(out_wav), "wb") as wf:
                            wf.setnchannels(1)
                            wf.setsampwidth(2)
                            wf.setframerate(sr)
                            wf.writeframes(raw)
                    else:
                        pool._ffmpeg_to_wav(tmp, out_wav)
                tmp.unlink(missing_ok=True)
                dur = probe_duration(out_wav)
                wpm = round(len(text.split()) / (dur / 60.0), 1) if dur > 0 else 0.0
                return {
                    "ok": True,
                    "voice": voice,
                    "model": m,
                    "path": str(out_wav),
                    "rawSec": round(dur, 3),
                    "rawWpm": wpm,
                    "bytes": out_wav.stat().st_size,
                }
            except Exception as e:
                last_err = str(e)[:180]
                low = last_err.lower()
                if "429" in last_err or "resource_exhausted" in low or "quota" in low or "503" in last_err or "unavailable" in low:
                    continue
                if "404" in last_err or "not found" in low:
                    break
                continue
    return {"ok": False, "voice": voice, "error": last_err}


def run_audition() -> None:
    words = len(AUDITION_TEXT.split())
    results: dict = {}
    for v in VOICES:
        raw_wav = OUT_AUD / f"audition_{v.lower()}_raw.wav"
        pol_wav = OUT_AUD / f"audition_{v.lower()}.wav"
        res = synth(AUDITION_TEXT, v, raw_wav)
        if res.get("ok"):
            tempo = 1.09 if res["rawWpm"] < 172 else 1.04
            pol = polish_audio(raw_wav, pol_wav, tempo=tempo, max_silence=0.24, words=words)
            res["polished"] = pol
        results[v] = res
        print(json.dumps(res), flush=True)
    (OUT_AUD / "audition_v2_manifest.json").write_text(json.dumps(results, indent=2), encoding="utf-8")


def run_preview(voice: str, model: str | None, tempo: float | None) -> None:
    words = len(PREVIEW_TEXT_V2.split())
    raw_wav = OUT_AUD / f"ep01_preview_v2_{voice.lower()}_raw.wav"
    out_wav = OUT_AUDIO / "ep01_preview_v2_vo.wav"
    res = synth(PREVIEW_TEXT_V2, voice, raw_wav, locked_model=model)
    if not res.get("ok"):
        print(json.dumps(res, indent=2), file=sys.stderr)
        sys.exit(1)
    chosen_tempo = tempo
    if chosen_tempo is None:
        raw_wpm = res["rawWpm"]
        if raw_wpm < 160:
            chosen_tempo = 1.14
        elif raw_wpm < 172:
            chosen_tempo = 1.09
        else:
            chosen_tempo = 1.04
    chosen_tempo = min(1.18, max(1.0, chosen_tempo))
    pol = polish_audio(raw_wav, out_wav, tempo=chosen_tempo, max_silence=0.24, words=words)
    meta = {"synth": res, "polish": pol, "text": PREVIEW_TEXT_V2, "wordCount": words}
    (OUT_AUDIO / "ep01_preview_v2_vo_meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    print(json.dumps(meta, indent=2))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["audition", "preview"])
    parser.add_argument("--voice", default="Puck")
    parser.add_argument("--model", default=None)
    parser.add_argument("--tempo", type=float, default=None)
    args = parser.parse_args()
    if args.mode == "audition":
        run_audition()
    else:
        run_preview(args.voice, args.model, args.tempo)


if __name__ == "__main__":
    main()
