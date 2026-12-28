"""Reusable Unified Episode Voiceover Pipeline (Puck / gemini-3.8-flash-tts, strict single-voice).

Parameterizes the EP07 VO pipeline by `--episode` so EP08+ share one clean CLI with zero
Edge-TTS/lite-tts fallback and strict `out/` WAV isolation:
  Phase 1 (`--episode ep08 --phase synth --target all`): synthesize, polish, emit 22kHz mono QA WAVs.
  Phase 2 (`--episode ep08 --phase align --target all`): faster-whisper alignment, decimal normalize,
      write `src/data/<ep>_timeline.json` & `src/data/<ep>_verticals_timeline.json`,
      and encode 256kbps MP3s into `public/audio/<ep>/{full,vertical}/`.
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
from tts_polish import (  # noqa: E402
    LONGFORM_MAX_SILENCE,
    LONGFORM_MAX_TEMPO,
    LONGFORM_MIN_TEMPO,
    LONGFORM_TARGET_WPM,
    SHORTS_MAX_SILENCE,
    SHORTS_MAX_TEMPO,
    SHORTS_MIN_TEMPO,
    SHORTS_PAUSE_MAX_SEC,
    SHORTS_PAUSE_MIN_SEC,
    SHORTS_TARGET_WPM,
    compute_adaptive_tempo,
    parse_pause_markers,
    polish_adaptive_audio,
    polish_audio,
    probe_duration,
    splice_pauses_at_word_boundaries,
)

FPS = 30
VOICE = "Puck"
MODEL = "gemini-3.8-flash-tts"

STYLE_16X9 = (
    "Read as a sharp, energetic, curious investigative economics storyteller "
    "(like Vox meets Johnny Harris and Half as Interesting). "
    "Steady conversational pace right around 190 words per minute from first word to last, "
    "genuine enthusiasm and crisp emphasis on numbers — NEVER speed up, rush, slow down, or turn flat."
)

STYLE_9X16 = (
    "Read as a sharp, punchy, breathable investigative economics storyteller on YouTube Shorts and Reels "
    "(Vox meets Johnny Harris and Half as Interesting). "
    "Crisp conversational pace around 180 words per minute, bold emphasis on surprising numbers, "
    "immediate hook momentum on sentence one with brief natural micro-breaths at major twists — "
    "energetic and confident, NEVER breathless, rushed, sleepy, or monotone."
)


def paths_for(ep: str) -> dict[str, Path]:
    ch_wav_dir = ROOT / "out" / f"{ep}_vo"
    vt_wav_dir = ROOT / "out" / f"{ep}_vertical_vo"
    return {
        "chapters_json": ROOT / "data" / f"{ep}_chapters.json",
        "verticals_json": ROOT / "data" / f"{ep}_verticals.json",
        "ch_wav_dir": ch_wav_dir,
        "ch_qa_dir": ch_wav_dir / "qa",
        "ch_mp3_dir": ROOT / "public" / "audio" / ep / "full",
        "ch_timeline": ROOT / "src" / "data" / f"{ep}_timeline.json",
        "vt_wav_dir": vt_wav_dir,
        "vt_qa_dir": vt_wav_dir / "qa",
        "vt_mp3_dir": ROOT / "public" / "audio" / ep / "vertical",
        "vt_timeline": ROOT / "src" / "data" / f"{ep}_verticals_timeline.json",
    }


def synth_strict_puck(text: str, raw_wav: Path, style: str) -> dict[str, Any]:
    """Synthesize using 13-key rotation STRICTLY on locked Puck + gemini-3.8-flash-tts."""
    keys = pool._load_keys()
    if not keys:
        raise RuntimeError("No GEMINI_API_KEYS configured in environment or .env")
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
                style=style,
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
    out: list[dict[str, Any]] = []
    for item in raw_words:
        w = str(item.get("word", "")).strip()
        if not w:
            continue
        s = round(float(item.get("startSec", item.get("start", 0.0))), 3)
        e = round(float(item.get("endSec", item.get("end", 0.0))), 3)
        if out and re.fullmatch(r"\.\d+%?", w):
            out[-1]["word"] = f"{out[-1]['word']}{w}"
            out[-1]["endSec"] = max(out[-1]["endSec"], e)
        else:
            out.append({"word": w, "startSec": s, "endSec": e})
    return out


def synth_chapters(ep: str, p: dict[str, Path], only_ids: set[str] | None = None) -> None:
    p["ch_wav_dir"].mkdir(parents=True, exist_ok=True)
    p["ch_qa_dir"].mkdir(parents=True, exist_ok=True)
    spec = json.loads(p["chapters_json"].read_text(encoding="utf-8"))
    report: dict[str, Any] = {}

    for ch in spec["chapters"]:
        cid = ch["id"]
        if only_ids and cid not in only_ids:
            continue
        part_wavs: list[tuple[Path, float]] = []
        part_meta: list[dict[str, Any]] = []
        for p_idx, raw_part in enumerate(ch["parts"], start=1):
            clean_text, _ = pool.parse_beat_markers(raw_part)
            words = len(clean_text.split())
            p_raw = p["ch_wav_dir"] / f"{ep}_{cid}_p{p_idx}_raw.wav"
            p_pol = p["ch_wav_dir"] / f"{ep}_{cid}_p{p_idx}_pol.wav"

            print(f"[ch:{cid} p{p_idx}] Synthesizing {words} words via {VOICE}/{MODEL}...", flush=True)
            s_res = synth_strict_puck(clean_text, p_raw, STYLE_16X9)
            pol_res = polish_adaptive_audio(
                p_raw,
                p_pol,
                words=words,
                target_wpm=LONGFORM_TARGET_WPM,
                min_tempo=LONGFORM_MIN_TEMPO,
                max_tempo=LONGFORM_MAX_TEMPO,
                max_silence=LONGFORM_MAX_SILENCE,
            )
            gap = 0.30 if p_idx < len(ch["parts"]) else 0.0
            part_wavs.append((p_pol, gap))
            part_meta.append({"synth": s_res, "polish": pol_res})
            print(
                f"[ch:{cid} p{p_idx}] OK ({s_res['account']}) {pol_res['outSec']:.2f}s @ "
                f"{pol_res.get('outWpm')} WPM (trim={pol_res.get('trimWpm')}, tempo={pol_res.get('tempo')}x)",
                flush=True,
            )

        ch_wav = p["ch_wav_dir"] / f"{ep}_{cid}_vo.wav"
        total_dur, spans = pool.concat_wavs_with_gaps(part_wavs, ch_wav)
        qa_wav = p["ch_qa_dir"] / f"{ep}_{cid}_qa.wav"
        make_qa_wav(ch_wav, qa_wav)
        report[cid] = {
            "wav": str(ch_wav),
            "qaWav": str(qa_wav),
            "qaMB": round(qa_wav.stat().st_size / 1e6, 2),
            "durationSec": round(total_dur, 3),
            "spans": spans,
            "parts": part_meta,
        }
        print(f"[ch:{cid}] Combined -> {ch_wav.name} ({total_dur:.2f}s) | QA={qa_wav.stat().st_size / 1e6:.2f} MB", flush=True)

    (p["ch_wav_dir"] / "synth_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")


def synth_verticals(ep: str, p: dict[str, Path], only_ids: set[str] | None = None) -> None:
    p["vt_wav_dir"].mkdir(parents=True, exist_ok=True)
    p["vt_qa_dir"].mkdir(parents=True, exist_ok=True)
    spec = json.loads(p["verticals_json"].read_text(encoding="utf-8"))
    report: dict[str, Any] = {}

    for item in spec["verticals"]:
        vid = item["id"]
        if only_ids and vid not in only_ids:
            continue
        clean_text, _ = pool.parse_beat_markers(item["text"])
        words = len(clean_text.split())
        raw_wav = p["vt_wav_dir"] / f"{ep}_{vid}_raw.wav"
        pol_wav = p["vt_wav_dir"] / f"{ep}_{vid}_vo.wav"
        qa_wav = p["vt_qa_dir"] / f"{ep}_{vid}_qa.wav"

        print(f"[vt:{vid}] Synthesizing {words} words via {VOICE}/{MODEL}...", flush=True)
        s_res = synth_strict_puck(clean_text, raw_wav, STYLE_9X16)
        # v5.3: Two-sided post-trim adaptive WPM lock for breathable ~180 active WPM Shorts.
        pol_res = polish_adaptive_audio(
            raw_wav,
            pol_wav,
            words=words,
            target_wpm=SHORTS_TARGET_WPM,
            min_tempo=SHORTS_MIN_TEMPO,
            max_tempo=SHORTS_MAX_TEMPO,
            max_silence=SHORTS_MAX_SILENCE,
        )
        make_qa_wav(pol_wav, qa_wav)
        report[vid] = {
            "synth": s_res,
            "polish": pol_res,
            "wav": str(pol_wav),
            "qaWav": str(qa_wav),
            "qaMB": round(qa_wav.stat().st_size / 1e6, 2),
        }
        print(f"[vt:{vid}] OK ({s_res['account']}) {pol_res['outSec']:.2f}s @ {pol_res.get('outWpm')} WPM | QA={qa_wav.stat().st_size / 1e6:.2f} MB", flush=True)

    (p["vt_wav_dir"] / "synth_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")


def align_chapters(ep: str, p: dict[str, Path]) -> None:
    p["ch_mp3_dir"].mkdir(parents=True, exist_ok=True)
    spec = json.loads(p["chapters_json"].read_text(encoding="utf-8"))
    existing_broll: dict[str, float] = {}
    existing_dips: dict[str, list] = {}
    if p["ch_timeline"].exists():
        try:
            old = json.loads(p["ch_timeline"].read_text(encoding="utf-8"))
            for c in old.get("chapters") or []:
                if isinstance(c.get("brollDurationSec"), (int, float)):
                    existing_broll[c["id"]] = float(c["brollDurationSec"])
                if isinstance(c.get("silenceDipsSec"), list):
                    existing_dips[c["id"]] = c["silenceDipsSec"]
        except Exception:
            pass

    chapters_out: list[dict[str, Any]] = []
    total_frames = 0

    for ch in spec["chapters"]:
        cid = ch["id"]
        ch_wav = p["ch_wav_dir"] / f"{ep}_{cid}_vo.wav"
        if not ch_wav.exists():
            raise FileNotFoundError(f"Missing verified chapter WAV: {ch_wav}")

        vo_dur = probe_duration(ch_wav)
        mp3_dst = p["ch_mp3_dir"] / f"{ep}_{cid}_vo.mp3"
        pool.encode_wav_to_mp3(ch_wav, mp3_dst, bitrate="256k")

        joined_raw = " ".join(ch["parts"])
        clean_text, beat_markers = pool.parse_beat_markers(joined_raw)
        raw_words, align_engine, max_sil = pool.align_words_acoustic(ch_wav, clean_text, vo_dur)
        words = normalize_words(raw_words)
        tail_pad_sec = 3.2 if cid == "ch07" else 1.2
        dur_frames = int(math.ceil((vo_dur + tail_pad_sec) * FPS))
        beats = pool.build_beats_from_words(
            words=words,
            markers=beat_markers,
            total_frames=dur_frames,
            fps=FPS,
            min_beat_frames=60,
            target_sub_frames=105,
        )
        dur_sec = round(dur_frames / float(FPS), 3)
        ch_wpm = round(len(words) / max(0.01, vo_dur / 60.0), 1)
        entry: dict[str, Any] = {
            "id": cid,
            "compId": ch["compId"],
            "title": ch["title"],
            "voSrc": f"audio/{ep}/full/{ep}_{cid}_vo.mp3",
            "bgmSrc": ch["bgmFile"],
            "voDurationSec": round(vo_dur, 3),
            "wpm": ch_wpm,
            "durationFrames": dur_frames,
            "durationSec": dur_sec,
            "alignmentEngine": align_engine,
            "maxInternalSilenceSec": max_sil,
            "startSecInMaster": round(total_frames / float(FPS), 3),
            "silenceDipsSec": ch.get("silenceDipsSec") if isinstance(ch.get("silenceDipsSec"), list) else existing_dips.get(cid, []),
            "beats": beats,
            "words": words,
        }
        if cid in existing_broll:
            entry["brollDurationSec"] = existing_broll[cid]
        chapters_out.append(entry)
        total_frames += dur_frames
        print(f"[ch:{cid}] Aligned ({align_engine}) {len(words)} words, {len(beats)} beats, {dur_sec:.2f}s ({dur_frames}f), MP3={mp3_dst.stat().st_size / 1e6:.2f} MB", flush=True)

    ep_m = re.match(r"ep(\d+)$", ep)
    ep_num = int(ep_m.group(1)) if ep_m else 0
    timeline = {
        "episode": ep,
        "title": spec["title"],
        "thumbnail": spec.get("thumbnail", f"media/{ep}/{ep}_thumb_a.png"),
        "voice": VOICE,
        "model": MODEL,
        "fps": FPS,
        "bgmMode": "master" if ep_num >= 21 else "embedded",
        "totalFrames": total_frames,
        "totalDurationSec": round(total_frames / float(FPS), 3),
        "chapters": chapters_out,
    }
    p["ch_timeline"].parent.mkdir(parents=True, exist_ok=True)
    p["ch_timeline"].write_text(json.dumps(timeline, indent=2), encoding="utf-8")
    print(f"Wrote {p['ch_timeline']} — total {total_frames}f ({total_frames / FPS / 60:.2f} min)")


def align_verticals(ep: str, p: dict[str, Path]) -> None:
    p["vt_mp3_dir"].mkdir(parents=True, exist_ok=True)
    spec = json.loads(p["verticals_json"].read_text(encoding="utf-8"))
    existing_broll: dict[str, float] = {}
    if p["vt_timeline"].exists():
        try:
            old = json.loads(p["vt_timeline"].read_text(encoding="utf-8"))
            for v in old.get("verticals") or []:
                if isinstance(v.get("brollDurationSec"), (int, float)):
                    existing_broll[v["id"]] = float(v["brollDurationSec"])
        except Exception:
            pass

    items_out: list[dict[str, Any]] = []
    for item in spec["verticals"]:
        vid = item["id"]
        wav_path = p["vt_wav_dir"] / f"{ep}_{vid}_vo.wav"
        if not wav_path.exists():
            raise FileNotFoundError(f"Missing verified vertical WAV: {wav_path}")

        vo_dur = probe_duration(wav_path)
        mp3_dst = p["vt_mp3_dir"] / f"{ep}_{vid}_vo.mp3"

        clean_text, beat_markers = pool.parse_beat_markers(item["text"])
        pause_markers = parse_pause_markers(item["text"], SHORTS_PAUSE_MIN_SEC, SHORTS_PAUSE_MAX_SEC)
        raw_words, align_engine, max_sil = pool.align_words_acoustic(wav_path, clean_text, vo_dur)
        words = normalize_words(raw_words)

        pause_windows: list[list[float]] = []
        encode_wav = wav_path
        if pause_markers:
            spliced_wav = p["vt_wav_dir"] / f"{ep}_{vid}_vo_spliced.wav"
            words, pause_windows = splice_pauses_at_word_boundaries(wav_path, words, pause_markers, spliced_wav)
            encode_wav = spliced_wav
            vo_dur = probe_duration(encode_wav)

        pool.encode_wav_to_mp3(encode_wav, mp3_dst, bitrate="256k")
        tail_pad_sec = 0.75
        dur_frames = int(math.ceil((vo_dur + tail_pad_sec) * FPS))
        beats = pool.build_beats_from_words(
            words=words,
            markers=beat_markers,
            total_frames=dur_frames,
            fps=FPS,
            min_beat_frames=45,
            target_sub_frames=85,
        )
        max_beat_sec = max((b["durationFrames"] for b in beats), default=0) / FPS
        spliced_pause_sec = sum(max(0.0, float(w[1]) - float(w[0])) for w in pause_windows)
        active_speech_sec = max(0.1, vo_dur - spliced_pause_sec)
        vt_wpm = round(len(words) / (active_speech_sec / 60.0), 1)
        entry: dict[str, Any] = {
            "id": vid,
            "compId": item["compId"],
            "title": item["title"],
            "voSrc": f"audio/{ep}/vertical/{ep}_{vid}_vo.mp3",
            "bgmSrc": item["bgmFile"],
            "voDurationSec": round(vo_dur, 3),
            "wpm": vt_wpm,
            "durationFrames": dur_frames,
            "durationSec": round(dur_frames / float(FPS), 3),
            "alignmentEngine": align_engine,
            "maxInternalSilenceSec": max_sil,
            "maxBeatSec": round(max_beat_sec, 2),
            "pauseWindowsSec": pause_windows,
            "beats": beats,
            "words": words,
        }
        if vid in existing_broll:
            entry["brollDurationSec"] = existing_broll[vid]
        items_out.append(entry)
        print(f"[vt:{vid}] Aligned ({align_engine}) {len(words)} words, {len(beats)} beats (maxBeat={max_beat_sec:.2f}s), {dur_frames / FPS:.2f}s ({dur_frames}f), MP3={mp3_dst.stat().st_size / 1e6:.2f} MB", flush=True)

    out_doc = {
        "episode": ep,
        "voice": VOICE,
        "model": MODEL,
        "fps": FPS,
        "width": 1080,
        "height": 1920,
        "verticals": items_out,
    }
    p["vt_timeline"].parent.mkdir(parents=True, exist_ok=True)
    p["vt_timeline"].write_text(json.dumps(out_doc, indent=2), encoding="utf-8")
    print(f"Wrote {p['vt_timeline']}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--episode", required=True, help="Episode ID, e.g. ep08")
    ap.add_argument("--phase", choices=["synth", "align"], required=True)
    ap.add_argument("--target", choices=["chapters", "verticals", "all"], default="all")
    ap.add_argument("--ids", default="", help="Optional comma-separated ids (e.g. ch01,teaser1)")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    p = paths_for(ep)
    only = {x.strip() for x in args.ids.split(",") if x.strip()} or None

    if args.phase == "synth":
        if args.target in ("chapters", "all"):
            synth_chapters(ep, p, only)
        if args.target in ("verticals", "all"):
            synth_verticals(ep, p, only)
        print("SYNTH DONE. Mandatory step: listen to EVERY QA WAV via view_file before --phase align.")
    else:
        if args.target in ("chapters", "all"):
            align_chapters(ep, p)
        if args.target in ("verticals", "all"):
            align_verticals(ep, p)


if __name__ == "__main__":
    main()
