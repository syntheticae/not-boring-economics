"""Generate 4 voice audition clips (Charon, Orus, Iapetus, Fenrir) AND preview narration using gemini_tts_pool."""

from __future__ import annotations

import json
import os
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import gemini_tts_pool as pool  # noqa: E402

OUT_AUD = ROOT / "out" / "voice_audition"
OUT_AUD.mkdir(parents=True, exist_ok=True)
OUT_AUDIO = ROOT / "public" / "audio" / "ep01"
OUT_AUDIO.mkdir(parents=True, exist_ok=True)

AUDITION_TEXT = (
    "Here is a warehouse receipt that explains a two hundred and seventy five billion dollar empire. "
    "The hot dog is a dollar fifty and it has been since nineteen eighty five. "
    "Now circle the boring line at the bottom because that sixty five dollar membership fee "
    "is where almost all the profit actually lives."
)

PREVIEW_TEXT = (
    "Here is a warehouse receipt that explains a two hundred and seventy five billion dollar empire. "
    "First line. A hot dog and soda for a dollar fifty. Same price since nineteen eighty five. "
    "Second line. A whole rotisserie chicken for four ninety nine. Barely breaking even. "
    "And if you stop reading there you completely miss the trick. "
    "Look at the third line. Sixty five dollars a year just to walk through the front door. "
    "In fiscal twenty twenty five Costco sold two hundred and seventy billion dollars of actual merchandise. "
    "After buying the goods and paying the warehouse bills retail operations left just five point zero six billion in operating profit. "
    "Less than two cents on every dollar. "
    "Now add that boring little membership card. "
    "Five point three two billion dollars in fees with almost zero extra cost. "
    "More than half of Costco's entire operating profit came from a piece of plastic you paid for before putting a single item in your cart. "
    "This is Not Boring Economics. Let's audit the receipt."
)

STYLE = (
    "Read as a calm dry witty forensic accountant named The Auditor. "
    "Conversational measured documentary pacing around 155 words per minute with a subtle knowing smirk. "
    "Smooth natural flow with clean diction."
)

VOICES = ["Charon", "Orus", "Iapetus", "Fenrir"]


def synth(text: str, voice: str, out_wav: Path) -> dict:
    # Use the verified v1beta/interactions pool helper inside gemini_tts_pool
    keys = pool._load_keys()
    model = os.getenv("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts").strip() or "gemini-3.8-flash-tts"
    fallback = os.getenv("GEMINI_TTS_FALLBACK_MODEL", "gemini-3.8-flash-lite-tts").strip() or "gemini-3.8-flash-lite-tts"
    last_err = None
    for i in range(len(keys)):
        key = keys[i]
        for m in (model, fallback):
            try:
                raw, mime = pool._synthesize_gemini_tts_once(
                    api_key=key,
                    text=text,
                    voice=voice,
                    style=STYLE,
                    model=m,
                    vertex_mode=False,
                )
                tmp = out_wav.with_suffix(".raw.bin")
                tmp.write_bytes(raw)
                if raw[:4] == b"RIFF":
                    out_wav.write_bytes(raw)
                else:
                    # Convert PCM/mime audio via ffmpeg helper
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
                return {"ok": True, "voice": voice, "model": m, "path": str(out_wav), "bytes": out_wav.stat().st_size}
            except Exception as e:
                last_err = str(e)[:180]
                if "429" in last_err or "RESOURCE_EXHAUSTED" in last_err or "quota" in last_err.lower():
                    continue
                if "503" in last_err or "UNAVAILABLE" in last_err:
                    continue
                break
    return {"ok": False, "voice": voice, "error": last_err}


def main() -> None:
    results = {}
    for v in VOICES:
        out_wav = OUT_AUD / f"audition_{v.lower()}.wav"
        res = synth(AUDITION_TEXT, v, out_wav)
        results[v] = res
        print(json.dumps(res))
    (OUT_AUD / "audition_manifest.json").write_text(json.dumps(results, indent=2), encoding="utf-8")

    # Generate full preview narration with Charon (or first working voice)
    pick = next((v for v in VOICES if results.get(v, {}).get("ok")), None)
    if not pick:
        raise SystemExit("All Gemini TTS voices failed!")
    prev_wav = OUT_AUDIO / "ep01_preview_vo.wav"
    prev_res = synth(PREVIEW_TEXT, pick, prev_wav)
    print("PREVIEW_VO:", json.dumps(prev_res))
    (OUT_AUDIO / "ep01_preview_vo_meta.json").write_text(json.dumps(prev_res, indent=2), encoding="utf-8")
    if not prev_res.get("ok"):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
