"""Reusable Unified Episode Voiceover Pipeline (Puck / gemini-3.8-flash-tts, strict single-voice, v5.4).

Parameterizes the NBE VO pipeline by `--episode` with zero Edge-TTS/lite-tts fallback,
4-wide parallel multi-key synthesis, automatic pronunciation layer (`tts_pronunciation.py`),
compact 64kbps mono MP3 QA outputs, and SHA-256 cached `faster-whisper` ASR diffing:
  Phase 1 (`--episode ep26 --phase synth --target all --workers 4`):
      synthesize in parallel across distinct rotated keys, two-sided adaptive WPM polish,
      emit 22kHz QA WAVs + compact 64kbps mono MP3 QA copies (`out/<ep>_vo/qa_mp3/<id>_qa.mp3`),
      cache `faster-whisper` ASR JSON by WAV SHA-256 (`out/<ep>_vo/asr_cache/<id>.json`),
      and write `out/<ep>_vo/qa_diff_report.json` with `[mm:ss]` pronunciation mismatches.
  Phase 2 (`--episode ep26 --phase align --target all`):
      reuse SHA-256 cached ASR (< 3s total!), remap spoken expansions back 1:1 onto clean
      display tokens (`.ai`, etc.), splice Short `[[PAUSE:...]]` breaths, write
      `src/data/<ep>_timeline.json` & `src/data/<ep>_verticals_timeline.json`,
      and encode 256kbps MP3s into `public/audio/<ep>/{full,vertical}/`.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import difflib
import hashlib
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
from tts_pronunciation import build_tts_text, remap_aligned_words  # noqa: E402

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
        "qa_mp3_dir": ch_wav_dir / "qa_mp3",
        "asr_cache_dir": ch_wav_dir / "asr_cache",
        "qa_diff_report": ch_wav_dir / "qa_diff_report.json",
        "ch_mp3_dir": ROOT / "public" / "audio" / ep / "full",
        "ch_timeline": ROOT / "src" / "data" / f"{ep}_timeline.json",
        "vt_wav_dir": vt_wav_dir,
        "vt_qa_dir": vt_wav_dir / "qa",
        "vt_mp3_dir": ROOT / "public" / "audio" / ep / "vertical",
        "vt_timeline": ROOT / "src" / "data" / f"{ep}_verticals_timeline.json",
    }


def _merged_overrides(spec: dict[str, Any], item: dict[str, Any]) -> dict[str, str]:
    merged: dict[str, str] = {}
    if isinstance(spec.get("pronunciationOverrides"), dict):
        merged.update({str(k): str(v) for k, v in spec["pronunciationOverrides"].items()})
    if isinstance(item.get("pronunciationOverrides"), dict):
        merged.update({str(k): str(v) for k, v in item["pronunciationOverrides"].items()})
    return merged


def _wav_sha256(wav_path: Path) -> str:
    h = hashlib.sha256()
    with open(wav_path, "rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def synth_strict_puck(text: str, raw_wav: Path, style: str) -> dict[str, Any]:
    """Synthesize using thread-safe multi-key rotation STRICTLY on locked Puck + gemini-3.8-flash-tts."""
    keys = pool._load_keys()
    if not keys:
        raise RuntimeError("No GEMINI_API_KEYS configured in environment or .env")

    errs: list[str] = []
    retry_backoffs = (0, 8, 18, 32)

    for attempt_idx, backoff_sec in enumerate(retry_backoffs):
        if backoff_sec > 0:
            print(
                f"[generate_episode_vo] Transient 5xx/RPM spike on {MODEL}; "
                f"retrying round {attempt_idx + 1}/{len(retry_backoffs)} in {backoff_sec}s...",
                flush=True,
            )
            time.sleep(backoff_sec)
        tried: set[int] = set()
        saw_retryable = False
        while True:
            reserved = pool.reserve_tts_key(keys, tried_indices=tried)
            if reserved is None:
                break
            idx, key_id, api_key = reserved
            tried.add(idx)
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
                pool.record_tts_key_success(key_id, vertex_mode=False)
                return {"ok": True, "account": key_id, "voice": VOICE, "model": MODEL, "rawSec": round(dur, 3)}
            except Exception as exc:
                full_msg = str(exc)
                errs.append(f"{key_id}: {full_msg[:180]}")
                err_kind = pool.classify_rate_limit_error(full_msg)
                if err_kind == "rpd":
                    pool.record_tts_key_exhausted(key_id)
                elif err_kind in ("rpm", "transient"):
                    saw_retryable = True
                else:
                    time.sleep(0.8)
            finally:
                pool.release_tts_key(idx)
        if not saw_retryable:
            break

    raise pool.DailyQuotaExhaustedError(
        f"STRICT PUCK SYNTHESIS EXHAUSTED ALL KEYS (no fallback used): {errs}"
    )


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


def make_qa_mp3(src_wav: Path, dst_mp3: Path, bitrate: str = "64k") -> None:
    """Emit compact 64kbps mono MP3 QA copy (~0.5 MB/chapter) for fast multimodal view_file QA."""
    dst_mp3.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-i", str(src_wav),
            "-ac", "1", "-ar", "22050", "-c:a", "libmp3lame", "-b:a", bitrate,
            str(dst_mp3),
        ],
        check=True,
    )


def _load_or_run_asr_cache(
    track_id: str,
    wav_path: Path,
    cache_dir: Path,
) -> tuple[list[tuple[str, float, float]] | None, bool]:
    """Load cached faster-whisper ASR words when WAV SHA-256 matches, else run & cache."""
    cache_dir.mkdir(parents=True, exist_ok=True)
    cache_path = cache_dir / f"{track_id}.json"
    wav_hash = _wav_sha256(wav_path)

    if cache_path.exists():
        try:
            doc = json.loads(cache_path.read_text(encoding="utf-8"))
            if doc.get("wavSha256") == wav_hash and isinstance(doc.get("asrWords"), list) and doc["asrWords"]:
                words = [
                    (str(w["word"]), float(w["start"]), float(w["end"]))
                    for w in doc["asrWords"]
                    if isinstance(w, dict) and w.get("word")
                ]
                if words:
                    return words, True
        except Exception:
            pass

    asr_words = pool.transcribe_wav_asr(wav_path)
    if asr_words:
        payload = {
            "id": track_id,
            "wavPath": str(wav_path),
            "wavSha256": wav_hash,
            "model": "base.en",
            "asrWords": [{"word": w, "start": s, "end": e} for w, s, e in asr_words],
        }
        cache_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    return asr_words, False


def _compute_qa_diff(
    track_id: str,
    clean_display: str,
    tts_text: str,
    wav_path: Path,
    qa_mp3: Path,
    asr_words: list[tuple[str, float, float]] | None,
    pron_spans_count: int,
) -> dict[str, Any]:
    """Compare expected spoken TTS text against faster-whisper ASR with [mm:ss] mismatch timestamps."""
    dur_sec = probe_duration(wav_path)
    display_wc = len(clean_display.split())
    out_wpm = round(display_wc / max(0.01, dur_sec / 60.0), 1)
    vad_info = pool.measure_audio_silence_gaps(wav_path)
    max_sil = float(vad_info.get("maxInternalSilenceSec", 0.0))

    entry: dict[str, Any] = {
        "id": track_id,
        "wav": str(wav_path),
        "qaMp3": str(qa_mp3),
        "qaMp3MB": round(qa_mp3.stat().st_size / 1e6, 2) if qa_mp3.exists() else 0.0,
        "durationSec": round(dur_sec, 3),
        "displayWords": display_wc,
        "outWpm": out_wpm,
        "maxSilence": max_sil,
        "pronunciationSpans": pron_spans_count,
        "matchRatio": None,
        "mismatchCount": 0,
        "mismatches": [],
    }
    if not asr_words:
        entry["asrStatus"] = "unavailable"
        return entry

    tts_tokens = [t for t in re.split(r"\s+", tts_text.strip()) if t]
    tts_norms = [pool._norm_token(t) for t in tts_tokens]
    asr_raw = [w[0] for w in asr_words]
    asr_norms = [pool._norm_token(w) for w in asr_raw]

    matcher = difflib.SequenceMatcher(None, tts_norms, asr_norms, autojunk=False)
    mismatches: list[dict[str, Any]] = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            continue
        joined_exp = "".join(tts_norms[i1:i2])
        joined_asr = "".join(asr_norms[j1:j2])
        if joined_exp == joined_asr:
            continue
        if j1 < len(asr_words):
            t_sec = float(asr_words[j1][1])
        elif j1 > 0 and (j1 - 1) < len(asr_words):
            t_sec = float(asr_words[j1 - 1][2])
        else:
            t_sec = 0.0
        mm = int(t_sec // 60)
        ss = int(t_sec % 60)
        ts = f"{mm:02d}:{ss:02d}"
        exp_str = " ".join(tts_tokens[i1:i2])
        heard_str = " ".join(asr_raw[j1:j2])
        ctx = " ".join(tts_tokens[max(0, i1 - 2) : min(len(tts_tokens), i2 + 2)])
        mismatches.append(
            {
                "time": ts,
                "sec": round(t_sec, 2),
                "op": tag,
                "expected": exp_str,
                "heard": heard_str,
                "context": ctx,
                "display": f'[{ts}] SCRIPT: "{exp_str}" | WHISPER: "{heard_str}"',
            }
        )

    entry["asrStatus"] = "ok"
    entry["matchRatio"] = round(matcher.ratio(), 4)
    entry["mismatchCount"] = len(mismatches)
    entry["mismatches"] = mismatches
    return entry


def _write_merged_synth_report(report_path: Path, updates: dict[str, Any], merge_existing: bool) -> None:
    merged: dict[str, Any] = {}
    if merge_existing and report_path.exists():
        try:
            old = json.loads(report_path.read_text(encoding="utf-8"))
            if isinstance(old, dict):
                merged.update(old)
        except Exception:
            pass
    merged.update(updates)
    report_path.write_text(json.dumps(merged, indent=2), encoding="utf-8")


def _update_qa_diff_report(ep: str, report_path: Path, track_updates: dict[str, dict[str, Any]]) -> dict[str, Any]:
    tracks: dict[str, dict[str, Any]] = {}
    if report_path.exists():
        try:
            old = json.loads(report_path.read_text(encoding="utf-8"))
            if isinstance(old, dict) and isinstance(old.get("tracks"), dict):
                tracks.update(old["tracks"])
        except Exception:
            pass
    tracks.update(track_updates)
    tracks_with_mm = [tid for tid, td in tracks.items() if int(td.get("mismatchCount") or 0) > 0]
    total_mm = sum(int(td.get("mismatchCount") or 0) for td in tracks.values())
    doc = {
        "episode": ep,
        "totalTracks": len(tracks),
        "tracksWithMismatches": len(tracks_with_mm),
        "totalMismatches": total_mm,
        "tracks": tracks,
    }
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(doc, indent=2), encoding="utf-8")
    return doc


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


def synth_chapters(
    ep: str,
    p: dict[str, Path],
    only_ids: set[str] | None = None,
    workers: int = 4,
) -> None:
    p["ch_wav_dir"].mkdir(parents=True, exist_ok=True)
    p["ch_qa_dir"].mkdir(parents=True, exist_ok=True)
    p["qa_mp3_dir"].mkdir(parents=True, exist_ok=True)
    p["asr_cache_dir"].mkdir(parents=True, exist_ok=True)

    spec = json.loads(p["chapters_json"].read_text(encoding="utf-8"))
    target_chapters = [ch for ch in spec["chapters"] if not only_ids or ch["id"] in only_ids]
    if not target_chapters:
        return

    # Flatten part jobs for N-wide parallel synthesis across distinct rotated API keys
    jobs: list[dict[str, Any]] = []
    for ch in target_chapters:
        cid = ch["id"]
        overrides = _merged_overrides(spec, ch)
        for p_idx, raw_part in enumerate(ch["parts"], start=1):
            clean_display, _ = pool.parse_beat_markers(raw_part)
            tts_text, pron_spans = build_tts_text(clean_display, overrides)
            jobs.append(
                {
                    "cid": cid,
                    "p_idx": p_idx,
                    "num_parts": len(ch["parts"]),
                    "clean_display": clean_display,
                    "tts_text": tts_text,
                    "pron_spans": pron_spans,
                    "words": len(clean_display.split()),
                    "p_raw": p["ch_wav_dir"] / f"{ep}_{cid}_p{p_idx}_raw.wav",
                    "p_pol": p["ch_wav_dir"] / f"{ep}_{cid}_p{p_idx}_pol.wav",
                }
            )

    def _run_part(job: dict[str, Any]) -> tuple[str, int, dict[str, Any]]:
        cid = job["cid"]
        p_idx = job["p_idx"]
        print(
            f"[ch:{cid} p{p_idx}] Synthesizing {job['words']}w via {VOICE}/{MODEL} "
            f"(pronSpans={len(job['pron_spans'])})...",
            flush=True,
        )
        s_res = synth_strict_puck(job["tts_text"], job["p_raw"], STYLE_16X9)
        pol_res = polish_adaptive_audio(
            job["p_raw"],
            job["p_pol"],
            words=job["words"],
            target_wpm=LONGFORM_TARGET_WPM,
            min_tempo=LONGFORM_MIN_TEMPO,
            max_tempo=LONGFORM_MAX_TEMPO,
            max_silence=LONGFORM_MAX_SILENCE,
        )
        print(
            f"[ch:{cid} p{p_idx}] OK ({s_res['account']}) {pol_res['outSec']:.2f}s @ "
            f"{pol_res.get('outWpm')} WPM (trim={pol_res.get('trimWpm')}, tempo={pol_res.get('tempo')}x)",
            flush=True,
        )
        return cid, p_idx, {"synth": s_res, "polish": pol_res, "pronunciationSpans": len(job["pron_spans"])}

    part_results: dict[tuple[str, int], dict[str, Any]] = {}
    max_w = max(1, min(int(workers), len(jobs)))
    if max_w == 1:
        for job in jobs:
            cid, p_idx, meta = _run_part(job)
            part_results[(cid, p_idx)] = meta
    else:
        with concurrent.futures.ThreadPoolExecutor(max_workers=max_w) as ex:
            futs = [ex.submit(_run_part, job) for job in jobs]
            for fut in concurrent.futures.as_completed(futs):
                cid, p_idx, meta = fut.result()
                part_results[(cid, p_idx)] = meta

    report: dict[str, Any] = {}
    qa_diff_updates: dict[str, dict[str, Any]] = {}

    for ch in target_chapters:
        cid = ch["id"]
        overrides = _merged_overrides(spec, ch)
        part_wavs: list[tuple[Path, float]] = []
        part_meta: list[dict[str, Any]] = []
        for p_idx in range(1, len(ch["parts"]) + 1):
            p_pol = p["ch_wav_dir"] / f"{ep}_{cid}_p{p_idx}_pol.wav"
            gap = 0.30 if p_idx < len(ch["parts"]) else 0.0
            part_wavs.append((p_pol, gap))
            part_meta.append(part_results[(cid, p_idx)])

        ch_wav = p["ch_wav_dir"] / f"{ep}_{cid}_vo.wav"
        total_dur, spans = pool.concat_wavs_with_gaps(part_wavs, ch_wav)
        qa_wav = p["ch_qa_dir"] / f"{ep}_{cid}_qa.wav"
        qa_mp3 = p["qa_mp3_dir"] / f"{cid}_qa.mp3"
        make_qa_wav(ch_wav, qa_wav)
        make_qa_mp3(ch_wav, qa_mp3, bitrate="64k")

        joined_raw = " ".join(ch["parts"])
        clean_display, _ = pool.parse_beat_markers(joined_raw)
        tts_text, pron_spans = build_tts_text(clean_display, overrides)
        asr_words, from_cache = _load_or_run_asr_cache(cid, ch_wav, p["asr_cache_dir"])
        diff_row = _compute_qa_diff(cid, clean_display, tts_text, ch_wav, qa_mp3, asr_words, len(pron_spans))
        qa_diff_updates[cid] = diff_row

        report[cid] = {
            "wav": str(ch_wav),
            "qaWav": str(qa_wav),
            "qaMp3": str(qa_mp3),
            "qaMB": round(qa_wav.stat().st_size / 1e6, 2),
            "qaMp3MB": diff_row["qaMp3MB"],
            "durationSec": round(total_dur, 3),
            "outWpm": diff_row["outWpm"],
            "maxSilence": diff_row["maxSilence"],
            "matchRatio": diff_row["matchRatio"],
            "mismatchCount": diff_row["mismatchCount"],
            "spans": spans,
            "parts": part_meta,
        }
        print(
            f"[ch:{cid}] Combined -> {ch_wav.name} ({total_dur:.2f}s @ {diff_row['outWpm']} WPM) | "
            f"QA_MP3={diff_row['qaMp3MB']:.2f} MB | ASR match={diff_row['matchRatio']} "
            f"mismatches={diff_row['mismatchCount']} ({'cache' if from_cache else 'fresh'})",
            flush=True,
        )

    _write_merged_synth_report(p["ch_wav_dir"] / "synth_report.json", report, merge_existing=bool(only_ids))
    _update_qa_diff_report(ep, p["qa_diff_report"], qa_diff_updates)


def synth_verticals(
    ep: str,
    p: dict[str, Path],
    only_ids: set[str] | None = None,
    workers: int = 4,
) -> None:
    p["vt_wav_dir"].mkdir(parents=True, exist_ok=True)
    p["vt_qa_dir"].mkdir(parents=True, exist_ok=True)
    p["qa_mp3_dir"].mkdir(parents=True, exist_ok=True)
    p["asr_cache_dir"].mkdir(parents=True, exist_ok=True)

    spec = json.loads(p["verticals_json"].read_text(encoding="utf-8"))
    target_items = [item for item in spec["verticals"] if not only_ids or item["id"] in only_ids]
    if not target_items:
        return

    jobs: list[dict[str, Any]] = []
    for item in target_items:
        vid = item["id"]
        overrides = _merged_overrides(spec, item)
        clean_display, _ = pool.parse_beat_markers(item["text"])
        tts_text, pron_spans = build_tts_text(clean_display, overrides)
        jobs.append(
            {
                "vid": vid,
                "clean_display": clean_display,
                "tts_text": tts_text,
                "pron_spans": pron_spans,
                "words": len(clean_display.split()),
                "raw_wav": p["vt_wav_dir"] / f"{ep}_{vid}_raw.wav",
                "pol_wav": p["vt_wav_dir"] / f"{ep}_{vid}_vo.wav",
                "qa_wav": p["vt_qa_dir"] / f"{ep}_{vid}_qa.wav",
                "qa_mp3": p["qa_mp3_dir"] / f"{vid}_qa.mp3",
            }
        )

    def _run_short(job: dict[str, Any]) -> tuple[str, dict[str, Any]]:
        vid = job["vid"]
        print(
            f"[vt:{vid}] Synthesizing {job['words']}w via {VOICE}/{MODEL} "
            f"(pronSpans={len(job['pron_spans'])})...",
            flush=True,
        )
        s_res = synth_strict_puck(job["tts_text"], job["raw_wav"], STYLE_9X16)
        pol_res = polish_adaptive_audio(
            job["raw_wav"],
            job["pol_wav"],
            words=job["words"],
            target_wpm=SHORTS_TARGET_WPM,
            min_tempo=SHORTS_MIN_TEMPO,
            max_tempo=SHORTS_MAX_TEMPO,
            max_silence=SHORTS_MAX_SILENCE,
        )
        make_qa_wav(job["pol_wav"], job["qa_wav"])
        make_qa_mp3(job["pol_wav"], job["qa_mp3"], bitrate="64k")
        print(
            f"[vt:{vid}] OK ({s_res['account']}) {pol_res['outSec']:.2f}s @ {pol_res.get('outWpm')} WPM | "
            f"QA_MP3={job['qa_mp3'].stat().st_size / 1e6:.2f} MB",
            flush=True,
        )
        return vid, {"synth": s_res, "polish": pol_res}

    short_results: dict[str, dict[str, Any]] = {}
    max_w = max(1, min(int(workers), len(jobs)))
    if max_w == 1:
        for job in jobs:
            vid, meta = _run_short(job)
            short_results[vid] = meta
    else:
        with concurrent.futures.ThreadPoolExecutor(max_workers=max_w) as ex:
            futs = [ex.submit(_run_short, job) for job in jobs]
            for fut in concurrent.futures.as_completed(futs):
                vid, meta = fut.result()
                short_results[vid] = meta

    report: dict[str, Any] = {}
    qa_diff_updates: dict[str, dict[str, Any]] = {}
    for job in jobs:
        vid = job["vid"]
        asr_words, from_cache = _load_or_run_asr_cache(vid, job["pol_wav"], p["asr_cache_dir"])
        diff_row = _compute_qa_diff(
            vid,
            job["clean_display"],
            job["tts_text"],
            job["pol_wav"],
            job["qa_mp3"],
            asr_words,
            len(job["pron_spans"]),
        )
        qa_diff_updates[vid] = diff_row
        report[vid] = {
            "synth": short_results[vid]["synth"],
            "polish": short_results[vid]["polish"],
            "wav": str(job["pol_wav"]),
            "qaWav": str(job["qa_wav"]),
            "qaMp3": str(job["qa_mp3"]),
            "qaMB": round(job["qa_wav"].stat().st_size / 1e6, 2),
            "qaMp3MB": diff_row["qaMp3MB"],
            "outWpm": diff_row["outWpm"],
            "maxSilence": diff_row["maxSilence"],
            "matchRatio": diff_row["matchRatio"],
            "mismatchCount": diff_row["mismatchCount"],
            "pronunciationSpans": len(job["pron_spans"]),
        }
        print(
            f"[vt:{vid}] ASR match={diff_row['matchRatio']} mismatches={diff_row['mismatchCount']} "
            f"({'cache' if from_cache else 'fresh'})",
            flush=True,
        )

    _write_merged_synth_report(p["vt_wav_dir"] / "synth_report.json", report, merge_existing=bool(only_ids))
    _update_qa_diff_report(ep, p["qa_diff_report"], qa_diff_updates)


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
        clean_display, beat_markers = pool.parse_beat_markers(joined_raw)
        overrides = _merged_overrides(spec, ch)
        tts_text, pron_spans = build_tts_text(clean_display, overrides)

        cached_asr, from_cache = _load_or_run_asr_cache(cid, ch_wav, p["asr_cache_dir"])
        raw_spoken_words, align_engine, max_sil = pool.align_words_acoustic(
            ch_wav,
            tts_text,
            vo_dur,
            cached_asr_words=cached_asr,
        )
        remapped = remap_aligned_words(raw_spoken_words, clean_display, pron_spans)
        words = normalize_words(remapped)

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
        print(
            f"[ch:{cid}] Aligned ({align_engine}, {'cache' if from_cache else 'fresh'}) "
            f"{len(words)} words (remapped {len(pron_spans)} spans), {len(beats)} beats, "
            f"{dur_sec:.2f}s ({dur_frames}f), MP3={mp3_dst.stat().st_size / 1e6:.2f} MB",
            flush=True,
        )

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

        clean_display, beat_markers = pool.parse_beat_markers(item["text"])
        pause_markers = parse_pause_markers(item["text"], SHORTS_PAUSE_MIN_SEC, SHORTS_PAUSE_MAX_SEC)
        overrides = _merged_overrides(spec, item)
        tts_text, pron_spans = build_tts_text(clean_display, overrides)

        cached_asr, from_cache = _load_or_run_asr_cache(vid, wav_path, p["asr_cache_dir"])
        raw_spoken_words, align_engine, max_sil = pool.align_words_acoustic(
            wav_path,
            tts_text,
            vo_dur,
            cached_asr_words=cached_asr,
        )
        remapped = remap_aligned_words(raw_spoken_words, clean_display, pron_spans)
        words = normalize_words(remapped)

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
        print(
            f"[vt:{vid}] Aligned ({align_engine}, {'cache' if from_cache else 'fresh'}) "
            f"{len(words)} words (remapped {len(pron_spans)} spans), {len(beats)} beats "
            f"(maxBeat={max_beat_sec:.2f}s), {dur_frames / FPS:.2f}s ({dur_frames}f), "
            f"MP3={mp3_dst.stat().st_size / 1e6:.2f} MB",
            flush=True,
        )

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
    ap.add_argument("--episode", required=True, help="Episode ID, e.g. ep26")
    ap.add_argument("--phase", choices=["synth", "align"], required=True)
    ap.add_argument("--target", choices=["chapters", "verticals", "all"], default="all")
    ap.add_argument("--ids", default="", help="Optional comma-separated ids (e.g. ch01,short1)")
    ap.add_argument("--workers", type=int, default=4, help="Parallel multi-key TTS workers (default: 4)")
    args = ap.parse_args()

    ep = args.episode.strip().lower()
    p = paths_for(ep)
    only = {x.strip() for x in args.ids.split(",") if x.strip()} or None
    workers = max(1, int(args.workers))

    if args.phase == "synth":
        if args.target in ("chapters", "all"):
            synth_chapters(ep, p, only, workers=workers)
        if args.target in ("verticals", "all"):
            synth_verticals(ep, p, only, workers=workers)
        print(
            f"SYNTH DONE. QA MP3s: {p['qa_mp3_dir']} | ASR diff: {p['qa_diff_report']}\n"
            "Mandatory step: review qa_diff_report.json & listen to EVERY QA MP3 via view_file before --phase align."
        )
    else:
        if args.target in ("chapters", "all"):
            align_chapters(ep, p)
        if args.target in ("verticals", "all"):
            align_verticals(ep, p)


if __name__ == "__main__":
    main()
