"""Full Episode 01 Voiceover Pipeline (Puck / gemini-3.8-flash-tts, strict single-voice).

Two-phase gate matching AGENTS.md mandatory audio QA:
  Phase 1 (`--phase synth`): synthesize & polish Ch02–Ch07 WAVs into out/ep01_vo/ (0 Edge-TTS fallback!).
  Phase 2 (`--phase align`): run faster-whisper alignment on verified WAVs (incl. Ch01 M1.5),
                             emit src/data/ep01_timeline.json, and encode compact 256kbps MP3s
                             into public/audio/ep01/full/ for fast cloud git pushes.
"""

from __future__ import annotations

import argparse
import json
import math
import shutil
import sys
import time
import wave
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import gemini_tts_pool as pool  # noqa: E402
from tts_polish import polish_audio, probe_duration  # noqa: E402

CHAPTERS_JSON = ROOT / "data" / "ep01_chapters.json"
OUT_WAV_DIR = ROOT / "out" / "ep01_vo"
OUT_MP3_DIR = ROOT / "public" / "audio" / "ep01" / "full"
TIMELINE_PATH = ROOT / "src" / "data" / "ep01_timeline.json"
FPS = 30
VOICE = "Puck"
MODEL = "gemini-3.8-flash-tts"

STYLE = (
    "Read as a sharp, energetic, curious investigative economics storyteller "
    "(like Vox meets Johnny Harris and Half as Interesting). "
    "Lively conversational pace around 185 words per minute, genuine enthusiasm and rising energy on plot twists, "
    "crisp punchy emphasis on numbers, warm engaging momentum — NEVER sleepy, flat, slow, or monotone."
)


def synth_strict_puck(text: str, raw_wav: Path) -> dict[str, Any]:
    """Synthesize using 8-key rotation STRICTLY on locked Puck + gemini-3.8-flash-tts (no Edge-TTS mix)."""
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

    raise RuntimeError(f"STRICT PUCK SYNTHESIS EXHAUSTED ALL 8 KEYS (no fallback used): {errs}")


def run_synth(only_chapters: set[str] | None = None) -> None:
    OUT_WAV_DIR.mkdir(parents=True, exist_ok=True)
    spec = json.loads(CHAPTERS_JSON.read_text(encoding="utf-8"))
    report: dict[str, Any] = {}

    for ch in spec["chapters"]:
        cid = ch["id"]
        if only_chapters and cid not in only_chapters:
            continue
        if ch.get("reuseExistingWav"):
            src = ROOT / ch["reuseExistingWav"]
            dst = OUT_WAV_DIR / f"ep01_{cid}_vo.wav"
            shutil.copy2(src, dst)
            dur = probe_duration(dst)
            report[cid] = {"reused": True, "wav": str(dst), "durationSec": round(dur, 3)}
            print(f"[{cid}] Reused M1.5 WAV ({dur:.2f}s)", flush=True)
            continue

        part_wavs: list[tuple[Path, float]] = []
        part_meta: list[dict[str, Any]] = []
        for p_idx, raw_part in enumerate(ch["parts"], start=1):
            clean_text, _ = pool.parse_beat_markers(raw_part)
            words = len(clean_text.split())
            p_raw = OUT_WAV_DIR / f"ep01_{cid}_p{p_idx}_raw.wav"
            p_pol = OUT_WAV_DIR / f"ep01_{cid}_p{p_idx}_pol.wav"

            print(f"[{cid} p{p_idx}] Synthesizing {words} words via {VOICE}/{MODEL}...", flush=True)
            s_res = synth_strict_puck(clean_text, p_raw)
            raw_wpm = words / (s_res["rawSec"] / 60.0) if s_res["rawSec"] > 0 else 185.0
            tempo = 1.00 if raw_wpm >= 190 else (1.02 if raw_wpm >= 178 else 1.05)
            pol_res = polish_audio(p_raw, p_pol, tempo=tempo, max_silence=0.25, words=words)
            gap = 0.35 if p_idx < len(ch["parts"]) else 0.0
            part_wavs.append((p_pol, gap))
            part_meta.append({"synth": s_res, "polish": pol_res})
            print(f"[{cid} p{p_idx}] OK ({s_res['account']}) {pol_res['outSec']:.2f}s @ {pol_res.get('outWpm')} WPM", flush=True)

        ch_wav = OUT_WAV_DIR / f"ep01_{cid}_vo.wav"
        total_dur, spans = pool.concat_wavs_with_gaps(part_wavs, ch_wav)
        report[cid] = {"reused": False, "wav": str(ch_wav), "durationSec": round(total_dur, 3), "spans": spans, "parts": part_meta}
        print(f"[{cid}] Combined -> {ch_wav.name} ({total_dur:.2f}s)", flush=True)

    (OUT_WAV_DIR / "synth_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print("SYNTH DONE. Mandatory step: listen to EVERY ch02–ch07 WAV via read_file before --phase align.")


def run_align() -> None:
    OUT_MP3_DIR.mkdir(parents=True, exist_ok=True)
    spec = json.loads(CHAPTERS_JSON.read_text(encoding="utf-8"))
    ch01_words_path = ROOT / "src" / "data" / "ep01_preview_v2_words.json"

    chapters_out: list[dict[str, Any]] = []
    total_frames = 0

    for ch in spec["chapters"]:
        cid = ch["id"]
        ch_wav = OUT_WAV_DIR / f"ep01_{cid}_vo.wav"
        if not ch_wav.exists():
            if ch.get("reuseExistingWav"):
                shutil.copy2(ROOT / ch["reuseExistingWav"], ch_wav)
            else:
                raise FileNotFoundError(f"Missing verified chapter WAV: {ch_wav}")

        vo_dur = probe_duration(ch_wav)
        mp3_dst = OUT_MP3_DIR / f"ep01_{cid}_vo.mp3"
        pool.encode_wav_to_mp3(ch_wav, mp3_dst, bitrate="256k")

        if cid == "ch01":
            # Keep exact M1.5 1740 frames (58.0s) and verified faster-whisper words
            raw_w = json.loads(ch01_words_path.read_text(encoding="utf-8"))
            raw_list = raw_w if isinstance(raw_w, list) else raw_w.get("words", [])
            words = [
                {
                    "word": str(item.get("word", "")).strip(),
                    "startSec": round(float(item.get("startSec", item.get("start", 0.0))), 3),
                    "endSec": round(float(item.get("endSec", item.get("end", 0.0))), 3),
                }
                for item in raw_list
                if str(item.get("word", "")).strip()
            ]
            dur_frames = 1740
            beats = [
                {"id": "b01_cold_open", "role": "cold_open", "startFrame": 0, "endFrame": 1740, "durationFrames": 1740}
            ]
            align_engine = "faster-whisper-m1.5"
            max_sil = 0.24
        else:
            joined_raw = " ".join(ch["parts"])
            clean_text, beat_markers = pool.parse_beat_markers(joined_raw)
            words, align_engine, max_sil = pool.align_words_acoustic(ch_wav, clean_text, vo_dur)
            tail_pad_sec = 3.4 if cid == "ch07" else 1.4
            dur_frames = int(math.ceil((vo_dur + tail_pad_sec) * FPS))
            beats = pool.build_beats_from_words(
                words=words,
                markers=beat_markers,
                total_frames=dur_frames,
                fps=FPS,
                min_beat_frames=60,
                target_sub_frames=120,
            )

        dur_sec = round(dur_frames / float(FPS), 3)
        chapters_out.append({
            "id": cid,
            "compId": ch["compId"],
            "title": ch["title"],
            "voSrc": f"audio/ep01/full/ep01_{cid}_vo.mp3",
            "bgmSrc": ch["bgmFile"],
            "voDurationSec": round(vo_dur, 3),
            "durationFrames": dur_frames,
            "durationSec": dur_sec,
            "alignmentEngine": align_engine,
            "maxInternalSilenceSec": max_sil,
            "startSecInMaster": round(total_frames / float(FPS), 3),
            "beats": beats,
            "words": words,
        })
        total_frames += dur_frames
        print(f"[{cid}] Aligned ({align_engine}) {len(words)} words, {len(beats)} beats, {dur_sec:.2f}s ({dur_frames}f), MP3={mp3_dst.stat().st_size / 1e6:.2f} MB", flush=True)

    timeline = {
        "episode": "ep01",
        "title": spec["title"],
        "thumbnail": spec["thumbnail"],
        "voice": VOICE,
        "model": MODEL,
        "fps": FPS,
        "totalFrames": total_frames,
        "totalDurationSec": round(total_frames / float(FPS), 3),
        "chapters": chapters_out,
    }
    TIMELINE_PATH.parent.mkdir(parents=True, exist_ok=True)
    TIMELINE_PATH.write_text(json.dumps(timeline, indent=2), encoding="utf-8")
    print(f"Wrote {TIMELINE_PATH} — total {total_frames}f ({total_frames / FPS / 60:.2f} min)")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--phase", choices=["synth", "align"], required=True)
    ap.add_argument("--chapters", default="", help="Optional comma-separated chapter ids e.g. ch02,ch03")
    args = ap.parse_args()
    only = {c.strip() for c in args.chapters.split(",") if c.strip()} or None
    if args.phase == "synth":
        run_synth(only)
    else:
        run_align()


if __name__ == "__main__":
    main()
