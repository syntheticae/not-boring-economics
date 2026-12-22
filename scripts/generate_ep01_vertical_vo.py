"""Episode 01 Vertical Pack Voiceover Pipeline (Puck / gemini-3.8-flash-tts, strict single-voice).

Two-phase gate matching AGENTS.md mandatory audio QA:
  Phase 1 (`--phase synth`): synthesize & polish 3 vertical WAVs into out/ep01_vertical_vo/,
                             plus lightweight 22050 Hz mono QA WAVs in out/ep01_vertical_vo/qa/.
  Phase 2 (`--phase align`): run faster-whisper alignment on verified WAVs, emit
                             src/data/ep01_verticals_timeline.json, and encode compact 256kbps
                             MP3s into public/audio/ep01/vertical/ for fast cloud pushes.
"""

from __future__ import annotations

import argparse
import json
import math
import re
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import gemini_tts_pool as pool  # noqa: E402
from tts_polish import polish_audio, probe_duration  # noqa: E402

VERTICALS_JSON = ROOT / "data" / "ep01_verticals.json"
OUT_WAV_DIR = ROOT / "out" / "ep01_vertical_vo"
OUT_QA_DIR = OUT_WAV_DIR / "qa"
OUT_MP3_DIR = ROOT / "public" / "audio" / "ep01" / "vertical"
TIMELINE_PATH = ROOT / "src" / "data" / "ep01_verticals_timeline.json"
FPS = 30
VOICE = "Puck"
MODEL = "gemini-3.8-flash-tts"

STYLE = (
    "Read as a sharp, punchy, energetic investigative economics storyteller on YouTube Shorts and Reels "
    "(Vox meets Johnny Harris and Half as Interesting). "
    "Crisp fast conversational pace around 190 words per minute, bold emphasis on surprising dollar numbers, "
    "immediate hook momentum on sentence one, zero robotic pauses — NEVER sleepy, flat, or monotone."
)


def synth_strict_puck(text: str, raw_wav: Path) -> dict[str, Any]:
    """Synthesize using 8-key rotation STRICTLY on locked Puck + gemini-3.8-flash-tts (no Edge-TTS fallback)."""
    keys = pool._load_keys()
    if not keys:
        raise RuntimeError("No GEMINI_API_KEYS configured in .env")
    state = pool._load_quota_state()
    start_idx = int(state.get("rr_index", 0)) % len(keys)
    ordered = [(start_idx + off) % len(keys) for off in range(len(keys))]
    errs: list[str] = []

    for idx in ordered:
        key_id = f"acct_{idx + 1}"
        if state.get("exhausted", {}).get(key_id):
            continue
        api_key = keys[idx]
        try:
            raw_bytes, mime = pool._synthesize_gemini_tts_once(
                api_key=api_key,
                text=text,
                voice=VOICE,
                style=STYLE,
                model=MODEL,
                vertex_mode=False,
            )
            tmp_raw = raw_wav.with_suffix(".gemini.tmp")
            pool._write_raw_audio_to_temp_wav(raw_bytes, mime, tmp_raw)
            pool._ffmpeg_convert_wav(tmp_raw, raw_wav, archival_filter=False)
            tmp_raw.unlink(missing_ok=True)
            dur = probe_duration(raw_wav)

            def _rec(st: dict[str, Any]) -> None:
                st["vertex_mode"] = False
                st["rr_index"] = (idx + 1) % len(keys)
                st.setdefault("calls", {})[key_id] = int(st.get("calls", {}).get(key_id, 0)) + 1

            state = pool._update_quota_state(_rec)
            return {"ok": True, "account": key_id, "voice": VOICE, "model": MODEL, "rawSec": round(dur, 3)}
        except Exception as exc:
            msg = str(exc)[:180]
            errs.append(f"{key_id}: {msg}")
            low = msg.lower()
            if "429" in msg or "resource_exhausted" in low or "quota" in low:
                def _exh(st: dict[str, Any]) -> None:
                    st.setdefault("exhausted", {})[key_id] = True

                state = pool._update_quota_state(_exh)
                continue
            time.sleep(0.8)
            continue

    raise RuntimeError(f"STRICT PUCK SYNTHESIS EXHAUSTED ALL KEYS (no fallback used): {errs}")


def make_qa_wav(src_wav: Path, dst_wav: Path) -> None:
    dst_wav.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-i", str(src_wav),
            "-ac", "1", "-ar", "22050", "-c:a", "pcm_s16le",
            str(dst_wav),
        ],
        check=True,
    )


def normalize_words(raw_words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Normalize start/end schema and merge stray decimal fragments like '.50' / '.99'."""
    out: list[dict[str, Any]] = []
    for item in raw_words:
        w = str(item.get("word", "")).strip()
        if not w:
            continue
        s = round(float(item.get("startSec", item.get("start", 0.0))), 3)
        e = round(float(item.get("endSec", item.get("end", 0.0))), 3)
        if out and re.fullmatch(r"\.\d+", w):
            out[-1]["word"] = f"{out[-1]['word']}{w}"
            out[-1]["endSec"] = max(out[-1]["endSec"], e)
        else:
            out.append({"word": w, "startSec": s, "endSec": e})
    return out


def run_synth(only_ids: set[str] | None = None) -> None:
    OUT_WAV_DIR.mkdir(parents=True, exist_ok=True)
    OUT_QA_DIR.mkdir(parents=True, exist_ok=True)
    spec = json.loads(VERTICALS_JSON.read_text(encoding="utf-8"))
    report: dict[str, Any] = {}

    for item in spec["verticals"]:
        vid = item["id"]
        if only_ids and vid not in only_ids:
            continue
        clean_text, _ = pool.parse_beat_markers(item["text"])
        words = len(clean_text.split())
        raw_wav = OUT_WAV_DIR / f"ep01_{vid}_raw.wav"
        pol_wav = OUT_WAV_DIR / f"ep01_{vid}_vo.wav"
        qa_wav = OUT_QA_DIR / f"ep01_{vid}_qa.wav"

        print(f"[{vid}] Synthesizing {words} words via {VOICE}/{MODEL}...", flush=True)
        s_res = synth_strict_puck(clean_text, raw_wav)
        raw_wpm = words / (s_res["rawSec"] / 60.0) if s_res["rawSec"] > 0 else 190.0
        tempo = 1.00 if raw_wpm >= 195 else (1.03 if raw_wpm >= 182 else 1.08)
        pol_res = polish_audio(raw_wav, pol_wav, tempo=tempo, max_silence=0.22, words=words)
        make_qa_wav(pol_wav, qa_wav)
        report[vid] = {
            "synth": s_res,
            "polish": pol_res,
            "wav": str(pol_wav),
            "qaWav": str(qa_wav),
            "qaMB": round(qa_wav.stat().st_size / 1e6, 2),
        }
        print(
            f"[{vid}] OK ({s_res['account']}) {pol_res['outSec']:.2f}s @ {pol_res.get('outWpm')} WPM | QA={qa_wav.stat().st_size / 1e6:.2f} MB",
            flush=True,
        )

    (OUT_WAV_DIR / "synth_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print("SYNTH DONE. Mandatory step: listen to ALL 3 QA WAVs via read_file before --phase align.")


def run_align() -> None:
    OUT_MP3_DIR.mkdir(parents=True, exist_ok=True)
    spec = json.loads(VERTICALS_JSON.read_text(encoding="utf-8"))
    existing_broll: dict[str, float] = {}
    if TIMELINE_PATH.exists():
        try:
            old = json.loads(TIMELINE_PATH.read_text(encoding="utf-8"))
            for v in old.get("verticals") or []:
                if isinstance(v.get("brollDurationSec"), (int, float)):
                    existing_broll[v["id"]] = float(v["brollDurationSec"])
        except Exception:
            pass

    items_out: list[dict[str, Any]] = []
    for item in spec["verticals"]:
        vid = item["id"]
        wav_path = OUT_WAV_DIR / f"ep01_{vid}_vo.wav"
        if not wav_path.exists():
            raise FileNotFoundError(f"Missing verified vertical WAV: {wav_path}")

        vo_dur = probe_duration(wav_path)
        mp3_dst = OUT_MP3_DIR / f"ep01_{vid}_vo.mp3"
        pool.encode_wav_to_mp3(wav_path, mp3_dst, bitrate="256k")

        clean_text, beat_markers = pool.parse_beat_markers(item["text"])
        raw_words, align_engine, max_sil = pool.align_words_acoustic(wav_path, clean_text, vo_dur)
        words = normalize_words(raw_words)
        tail_pad_sec = 1.2
        dur_frames = int(math.ceil((vo_dur + tail_pad_sec) * FPS))
        beats = pool.build_beats_from_words(
            words=words,
            markers=beat_markers,
            total_frames=dur_frames,
            fps=FPS,
            min_beat_frames=48,
            target_sub_frames=85,
        )
        max_beat_sec = max((b["durationFrames"] for b in beats), default=0) / FPS
        entry: dict[str, Any] = {
            "id": vid,
            "compId": item["compId"],
            "title": item["title"],
            "voSrc": f"audio/ep01/vertical/ep01_{vid}_vo.mp3",
            "bgmSrc": item["bgmFile"],
            "voDurationSec": round(vo_dur, 3),
            "durationFrames": dur_frames,
            "durationSec": round(dur_frames / float(FPS), 3),
            "alignmentEngine": align_engine,
            "maxInternalSilenceSec": max_sil,
            "maxBeatSec": round(max_beat_sec, 2),
            "beats": beats,
            "words": words,
        }
        if vid in existing_broll:
            entry["brollDurationSec"] = existing_broll[vid]
        items_out.append(entry)
        print(
            f"[{vid}] Aligned ({align_engine}) {len(words)} words, {len(beats)} beats "
            f"(maxBeat={max_beat_sec:.2f}s, maxSil={max_sil:.2f}s), "
            f"{dur_frames / FPS:.2f}s ({dur_frames}f), MP3={mp3_dst.stat().st_size / 1e6:.2f} MB",
            flush=True,
        )

    out_doc = {
        "episode": "ep01",
        "voice": VOICE,
        "model": MODEL,
        "fps": FPS,
        "width": 1080,
        "height": 1920,
        "verticals": items_out,
    }
    TIMELINE_PATH.parent.mkdir(parents=True, exist_ok=True)
    TIMELINE_PATH.write_text(json.dumps(out_doc, indent=2), encoding="utf-8")
    print(f"Wrote {TIMELINE_PATH}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--phase", choices=["synth", "align"], required=True)
    ap.add_argument("--ids", default="", help="Optional comma-separated ids e.g. teaser1,short1")
    args = ap.parse_args()
    only = {x.strip() for x in args.ids.split(",") if x.strip()} or None
    if args.phase == "synth":
        run_synth(only)
    else:
        run_align()


if __name__ == "__main__":
    main()
