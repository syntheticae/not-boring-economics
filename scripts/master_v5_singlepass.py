"""Not Boring Economics — Single-Pass FFmpeg Concat + BT.709 Legalize + 2-Pass EBU R128 Loudnorm + Broadcast QA.

Eliminates:
1. Double x264 re-encode (cuts mastering time ~50%).
2. Stream-copy AAC seam padding mismatches at chapter joins (0 frame timing gaps, 0 dropouts).

Works cross-platform on Windows laptop, GitHub Actions Ubuntu runners, and Linux VPS workers.

Usage:
  py scripts/master_v5_singlepass.py --inputs out/ep01_ch01_raw.mp4 ... --output Final/Ep01_Master_16x9.mp4 --preset youtube
  py scripts/master_v5_singlepass.py --inputs out/ep01_teaser2_raw.mp4 --output Final/Ep01_Teaser2_9x16.mp4 --preset reels
"""

from __future__ import annotations

import argparse
import json
import math
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
FFMPEG_SKILL_WIN = Path(r"C:\Users\afa\.gemini\config\plugins\ffmpeg-skill\scripts")
FFMPEG_SKILL_LINUX = Path.home() / ".local" / "share" / "nbe-ffmpeg-skill" / "scripts"
BANNED_BGM_FILES = {"bgm_nbe_tension_a.mp3", "bgm_nbe_tension_b.mp3"}
RETIRED_BGM_FILES = {"bgm_nbe_forensic_b.mp3", "bgm_nbe_payoff_a.mp3", "bgm_nbe_payoff_b.mp3"}
MAX_EPISODE_BGM_TRACKS = 3


def resolve_ffmpeg_skill_dir() -> Path | None:
    for cand in (FFMPEG_SKILL_WIN, FFMPEG_SKILL_LINUX):
        if (cand / "check.py").exists():
            return cand
    return None


def verify_output_ebur128(output: Path) -> dict:
    """Measure the FINAL encoded output via ffmpeg ebur128 (catches post-AAC inter-sample peaks!)."""
    null_sink = "NUL" if sys.platform == "win32" else "/dev/null"
    proc = run_capture([
        "ffmpeg", "-hide_banner", "-nostats", "-i", str(output),
        "-af", "ebur128=peak=true", "-vn", "-f", "null", null_sink,
    ])
    tail = proc.stderr.split("Summary:")[-1] if "Summary:" in proc.stderr else proc.stderr[-1500:]
    m_i = re.search(r"I:\s*(-?\d+(?:\.\d+)?)\s*LUFS", tail)
    m_lra = re.search(r"LRA:\s*(-?\d+(?:\.\d+)?)\s*LU", tail)
    m_tp = re.search(r"Peak:\s*(-?\d+(?:\.\d+)?)\s*dBFS", tail)
    return {
        "output_i": float(m_i.group(1)) if m_i else None,
        "output_lra": float(m_lra.group(1)) if m_lra else None,
        "output_tp": float(m_tp.group(1)) if m_tp else None,
    }


def run_capture(cmd: list[str]) -> subprocess.CompletedProcess:
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        print(f"COMMAND FAILED ({proc.returncode}): {' '.join(cmd)}", file=sys.stderr)
        print(proc.stderr[-3000:], file=sys.stderr)
        sys.exit(proc.returncode)
    return proc


def probe_media_duration(path: Path) -> float:
    proc = run_capture([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=nw=1:nk=1", str(path),
    ])
    return max(0.1, float(proc.stdout.strip()))


def _match_chapter_for_input(inp: Path, idx: int, chapters: list[dict]) -> dict:
    stem = inp.stem
    comp_guess = re.sub(r"_raw$", "", stem, flags=re.I)
    for ch in chapters:
        if str(ch.get("compId") or "").lower() == comp_guess.lower():
            return ch
    for ch in chapters:
        cid = str(ch.get("id") or "").lower()
        if cid and re.search(rf"(?:^|[_\-]){re.escape(cid)}(?:$|[_\-])", comp_guess.lower()):
            return ch
    if idx < len(chapters):
        return chapters[idx]
    raise ValueError(f"Could not match input '{inp.name}' to any chapter in timeline")


def build_bgm_acts(
    inputs: list[Path],
    timeline_path: Path,
    bgm_root: Path,
    *,
    probed_durations: list[float] | None = None,
) -> tuple[list[dict], list[tuple[float, float]], list[tuple[float, float]]]:
    """Match input chapter chunks to timeline, enforce v5.2 BGM ban & <=3 cap, and coalesce acts."""
    tl = json.loads(timeline_path.read_text(encoding="utf-8"))
    chapters = tl.get("chapters") or []
    fps = float(tl.get("fps") or 30.0)
    ep_m = re.search(r"ep(\d+)", str(tl.get("episode") or timeline_path.stem), re.I)
    ep_num = int(ep_m.group(1)) if ep_m else 0
    if not chapters:
        raise ValueError(f"Timeline {timeline_path} contains no chapters")

    durs = probed_durations if probed_durations is not None else [probe_media_duration(p) for p in inputs]
    if len(durs) != len(inputs):
        raise ValueError("probed_durations length must match inputs length")

    matched_rows: list[tuple[dict, float]] = []
    distinct_tracks: set[str] = set()
    for idx, (inp, dur) in enumerate(zip(inputs, durs)):
        ch = _match_chapter_for_input(inp, idx, chapters)
        bgm_src = str(ch.get("bgmSrc") or ch.get("bgmFile") or "").strip()
        if not bgm_src:
            raise ValueError(f"Chapter '{ch.get('id')}' missing bgmSrc in {timeline_path}")
        bgm_name = Path(bgm_src).name.lower()
        if bgm_name in BANNED_BGM_FILES:
            raise ValueError(f"Banned dramatic BGM track '{bgm_name}' referenced by chapter '{ch.get('id')}'")
        if ep_num >= 22 and bgm_name in RETIRED_BGM_FILES:
            raise ValueError(f"Retired v5.2.1 BGM track '{bgm_name}' referenced by chapter '{ch.get('id')}' on ep{ep_num:02d}")
        bgm_path = bgm_root / bgm_src
        if not bgm_path.exists():
            raise FileNotFoundError(f"Missing studio BGM file: {bgm_path}")
        distinct_tracks.add(bgm_src)
        matched_rows.append((ch, float(dur)))

    max_tracks = 1 if ep_num >= 23 else MAX_EPISODE_BGM_TRACKS
    if len(distinct_tracks) > max_tracks:
        raise ValueError(
            f"Episode uses {len(distinct_tracks)} distinct BGM tracks (> {max_tracks} max for ep{ep_num:02d}): "
            f"{sorted(distinct_tracks)}"
        )

    acts: list[dict] = []
    blooms: list[tuple[float, float]] = []
    dips: list[tuple[float, float]] = []
    cursor = 0.0
    for ch, dur in matched_rows:
        bgm_src = str(ch.get("bgmSrc") or ch.get("bgmFile")).strip()
        bgm_path = bgm_root / bgm_src
        if acts and acts[-1]["bgmSrc"] == bgm_src:
            acts[-1]["durationSec"] = round(acts[-1]["durationSec"] + dur, 4)
            acts[-1]["chapters"].append(ch.get("id"))
        else:
            acts.append({
                "bgmSrc": bgm_src,
                "path": bgm_path,
                "durationSec": round(dur, 4),
                "chapters": [ch.get("id")],
            })

        # Map beat boundaries (natural +2 dB pause blooms) & chapter-local silence dips onto global seconds
        beats = ch.get("beats") or []
        for b in beats[1:]:
            b_sec = float(b.get("startFrame", 0)) / fps
            if 0.4 < b_sec < dur - 0.6:
                blooms.append((round(cursor + max(0.0, b_sec - 0.18), 3), round(cursor + min(dur, b_sec + 0.52), 3)))
        for dip in ch.get("silenceDipsSec") or []:
            if isinstance(dip, (list, tuple)) and len(dip) >= 2:
                ds, de = float(dip[0]), float(dip[1])
            elif isinstance(dip, dict):
                ds, de = float(dip.get("startSec", 0.0)), float(dip.get("endSec", 0.0))
            else:
                continue
            ds_c = max(0.0, min(dur, ds))
            de_c = max(0.0, min(dur, de))
            if de_c > ds_c:
                dips.append((round(cursor + ds_c, 3), round(cursor + de_c, 3)))
        cursor += dur

    return acts, blooms, dips


def _build_volume_envelope_expr(
    total_dur: float,
    bgm_vol: float,
    blooms: list[tuple[float, float]],
    dips: list[tuple[float, float]],
) -> str:
    """Build deterministic FFmpeg volume expression: intro swell, beat blooms (+2dB), punchline dips (0.0), outro fade."""
    intro_vol = round(min(0.40, bgm_vol * 1.22), 4)
    outro_st = max(0.5, total_dur - 2.2)
    base_expr = (
        f"if(lt(t,3.0),{intro_vol:.4f}+({bgm_vol:.4f}-{intro_vol:.4f})*(t/3.0),"
        f"if(gt(t,{outro_st:.3f}),{bgm_vol:.4f}*max(0,({total_dur:.3f}-t)/2.2),{bgm_vol:.4f}))"
    )
    parts = [f"({base_expr})"]
    if blooms:
        ramp = 0.15
        bloom_terms: list[str] = []
        for s, e in blooms[:40]:
            b0 = max(0.0, s - ramp)
            b1 = min(total_dur, e + ramp)
            bloom_terms.append(
                f"if(between(t,{s:.3f},{e:.3f}),1,"
                f"if(between(t,{b0:.3f},{s:.3f}),(t-{b0:.3f})/{ramp:.3f},"
                f"if(between(t,{e:.3f},{b1:.3f}),({b1:.3f}-t)/{ramp:.3f},0)))"
            )
        conds = "+".join(bloom_terms)
        parts.append(f"(1+0.24*min(1,{conds}))")
    for ds, de in dips[:24]:
        ramp = 0.14
        r0 = max(0.0, ds - ramp)
        r1 = min(total_dur, de + ramp)
        dip_expr = (
            f"if(between(t,{ds:.3f},{de:.3f}),0,"
            f"if(between(t,{r0:.3f},{ds:.3f}),({ds:.3f}-t)/{ramp:.3f},"
            f"if(between(t,{de:.3f},{r1:.3f}),(t-{de:.3f})/{ramp:.3f},1)))"
        )
        parts.append(f"({dip_expr})")
    return "*".join(parts)


def synthesize_continuous_bgm_wav(
    acts: list[dict],
    total_dur: float,
    out_wav: Path,
    *,
    bgm_vol: float = 0.28,
    blooms: list[tuple[float, float]] | None = None,
    dips: list[tuple[float, float]] | None = None,
    crossfade_sec: float = 3.0,
) -> dict:
    """Build ONE seamless 48kHz stereo WAV bed across 1-3 acts with zero loop fade-holes and equal-power crossfades."""
    if not acts:
        raise ValueError("acts cannot be empty")
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    k = len(acts)
    min_act_dur = min(float(a["durationSec"]) for a in acts)
    xf = min(crossfade_sec, max(0.25, min_act_dur * 0.25)) if k > 1 else 0.0

    manifest_loop_starts: dict[str, float] = {}
    manifest_has_no_fade: set[str] = set()
    try:
        first_parent = Path(acts[0]["path"]).parent
        man_path = first_parent / "manifest.json"
        if man_path.exists():
            man_doc = json.loads(man_path.read_text(encoding="utf-8"))
            for tr in man_doc.get("tracks") or []:
                fname = str(tr.get("file") or "").lower()
                if fname and tr.get("loopStartSec") is not None:
                    manifest_loop_starts[fname] = float(tr["loopStartSec"])
                    manifest_has_no_fade.add(fname)
    except Exception:
        pass

    with tempfile.TemporaryDirectory() as td:
        tmp_dir = Path(td)
        act_wavs: list[Path] = []
        for idx, act in enumerate(acts):
            src_mp3 = Path(act["path"])
            src_dur = probe_media_duration(src_mp3)
            fname_low = src_mp3.name.lower()
            # Full-groove v5.2.1 tracks have zero baked fade-outs and declare exact loopStartSec in manifest.json;
            # legacy baked-fade tracks trim 1.0s head and 2.6s tail to prevent fade-holes.
            if fname_low in manifest_has_no_fade:
                trim_start = 0.0
                loop_start = min(max(1.0, manifest_loop_starts.get(fname_low, 14.0)), max(1.0, src_dur - 4.0))
                trim_end = max(loop_start + 3.0, src_dur - 0.25) if src_dur > 10.0 else src_dur
            else:
                trim_start = 1.0 if src_dur > 10.0 else 0.0
                loop_start = 14.0 if src_dur > 30.0 else trim_start
                trim_end = max(loop_start + 3.0, src_dur - 2.6) if src_dur > 10.0 else src_dur
            first_len = trim_end - trim_start
            loop_len = trim_end - loop_start
            loop_xf = min(2.0, max(0.2, loop_len * 0.18))

            raw_act_dur = float(act["durationSec"])
            if k == 1:
                req_dur = raw_act_dur
            elif idx == 0 or idx == k - 1:
                req_dur = raw_act_dur + xf * 0.5
            else:
                req_dur = raw_act_dur + xf

            step_len = max(0.5, loop_len - loop_xf)
            padded_req = req_dur + 0.5
            copies = 1 if padded_req <= first_len else 1 + int(math.ceil((padded_req - first_len) / step_len))
            copies = max(1, copies)

            act_out = tmp_dir / f"act_{idx:02d}.wav"
            fc_parts: list[str] = []
            if copies == 1:
                fc_parts.append(
                    f"[0:a]aresample=48000,aformat=channel_layouts=stereo,"
                    f"atrim=start={trim_start:.3f}:end={trim_end:.3f},asetpts=PTS-STARTPTS[merged]"
                )
            else:
                fc_parts.append(
                    f"[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit={copies}"
                    + "".join(f"[s{i}]" for i in range(copies))
                )
                fc_parts.append(f"[s0]atrim=start={trim_start:.3f}:end={trim_end:.3f},asetpts=PTS-STARTPTS[c0]")
                for i in range(1, copies):
                    fc_parts.append(f"[s{i}]atrim=start={loop_start:.3f}:end={trim_end:.3f},asetpts=PTS-STARTPTS[c{i}]")
                prev = "[c0]"
                for i in range(1, copies):
                    nxt = f"[m{i}]" if i < copies - 1 else "[merged]"
                    fc_parts.append(f"{prev}[c{i}]acrossfade=d={loop_xf:.3f}:c1=qsin:c2=qsin{nxt}")
                    prev = nxt
            fc_parts.append(f"[merged]atrim=start=0:duration={req_dur:.4f},asetpts=PTS-STARTPTS[actout]")

            run_capture([
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-i", str(src_mp3),
                "-filter_complex", ";".join(fc_parts),
                "-map", "[actout]",
                "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
                str(act_out),
            ])
            act_wavs.append(act_out)

        vol_expr = _build_volume_envelope_expr(total_dur, bgm_vol, blooms or [], dips or [])
        cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
        for aw in act_wavs:
            cmd.extend(["-i", str(aw)])

        join_parts: list[str] = []
        if k == 1:
            src_lbl = "[0:a]"
        else:
            prev = "[0:a]"
            for i in range(1, k):
                nxt = f"[j{i}]" if i < k - 1 else "[joined]"
                join_parts.append(f"{prev}[{i}:a]acrossfade=d={xf:.3f}:c1=qsin:c2=qsin{nxt}")
                prev = nxt
            src_lbl = "[joined]"
        join_parts.append(
            f"{src_lbl}atrim=start=0:duration={total_dur:.4f},asetpts=PTS-STARTPTS,"
            f"afade=t=in:st=0:d=0.35,"
            f"volume='{vol_expr}':eval=frame,"
            "aformat=sample_fmts=s16:sample_rates=48000:channel_layouts=stereo[bgmout]"
        )
        cmd.extend([
            "-filter_complex", ";".join(join_parts),
            "-map", "[bgmout]",
            "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
            str(out_wav),
        ])
        run_capture(cmd)

    return {
        "actCount": k,
        "crossfadeSec": round(xf, 3),
        "totalDurSec": round(total_dur, 3),
        "acts": [{"bgmSrc": a["bgmSrc"], "durationSec": a["durationSec"]} for a in acts],
    }


def measure_loudnorm(
    inputs: list[Path],
    target_i: float = -14.0,
    target_tp: float = -1.8,
    target_lra: float = 11.0,
    bgm_wav: Path | None = None,
) -> dict:
    cmd = ["ffmpeg", "-hide_banner", "-nostats"]
    for p in inputs:
        cmd.extend(["-i", str(p)])
    if bgm_wav is not None:
        cmd.extend(["-i", str(bgm_wav)])
    n = len(inputs)
    parts: list[str] = []
    if n > 1:
        streams = "".join(f"[{i}:a]" for i in range(n))
        parts.append(f"{streams}concat=n={n}:v=0:a=1[acat]")
        a_src = "[acat]"
    else:
        a_src = "[0:a]"
    if bgm_wav is not None:
        parts.append(f"{a_src}aresample=48000,asetpts=PTS-STARTPTS[avo]")
        parts.append(f"[{n}:a]aresample=48000,asetpts=PTS-STARTPTS[abgm]")
        parts.append("[avo][abgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[amix]")
        a_src = "[amix]"
    parts.append(f"{a_src}loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:print_format=json")
    cmd.extend(["-filter_complex", ";".join(parts), "-vn", "-f", "null", "NUL" if sys.platform == "win32" else "/dev/null"])
    proc = run_capture(cmd)
    matches = re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", proc.stderr, re.S)
    if not matches:
        raise RuntimeError(f"Could not parse loudnorm JSON from ffmpeg stderr:\n{proc.stderr[-1000:]}")
    return json.loads(matches[-1])


def single_pass_encode(
    inputs: list[Path],
    output: Path,
    measured: dict,
    preset: str = "youtube",
    target_i: float = -14.0,
    target_tp: float = -1.8,
    target_lra: float = 11.0,
    x264_preset: str = "medium",
    bgm_wav: Path | None = None,
) -> float:
    output.parent.mkdir(parents=True, exist_ok=True)
    n = len(inputs)
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
    for p in inputs:
        cmd.extend(["-i", str(p)])
    if bgm_wav is not None:
        cmd.extend(["-i", str(bgm_wav)])

    # Seamless concat filter with exact 30fps CFR + BT.709 legalization + optional continuous BGM mix + exact linear EBU R128 loudnorm in ONE x264 pass!
    parts: list[str] = []
    if n > 1:
        for i in range(n):
            parts.append(f"[{i}:v]fps=30,setpts=PTS-STARTPTS,format=yuv420p[v{i}]")
            parts.append(f"[{i}:a]aresample=48000,asetpts=PTS-STARTPTS[a{i}]")
        cat_in = "".join(f"[v{i}][a{i}]" for i in range(n))
        parts.append(f"{cat_in}concat=n={n}:v=1:a=1[vcat][acat]")
        v_src, a_src = "[vcat]", "[acat]"
    else:
        parts.append("[0:v]fps=30,setpts=PTS-STARTPTS,format=yuv420p[vcat]")
        parts.append("[0:a]aresample=48000,asetpts=PTS-STARTPTS[acat]")
        v_src, a_src = "[vcat]", "[acat]"

    if bgm_wav is not None:
        parts.append(f"[{n}:a]aresample=48000,asetpts=PTS-STARTPTS[abgm]")
        parts.append(f"{a_src}[abgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[amix]")
        a_src = "[amix]"

    parts.append(
        f"{v_src}scale=in_range=pc:out_range=tv:out_color_matrix=bt709,setsar=1,format=yuv420p,"
        "setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv[vout]"
    )
    ln = (
        f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}"
        f":measured_I={measured['input_i']}"
        f":measured_TP={measured['input_tp']}"
        f":measured_LRA={measured['input_lra']}"
        f":measured_thresh={measured['input_thresh']}"
        f":offset={measured['target_offset']}"
        f":linear=true:print_format=summary"
    )
    # Transparent 4x-oversampled true-peak ceiling (-1.94 dBFS -> -1.4 dBFS post-48kHz) without crushing dialogue dynamics
    parts.append(
        f"{a_src}{ln},aresample=192000,"
        "alimiter=limit=0.80:attack=5:release=60:level=disabled:latency=1,"
        "aresample=48000,"
        "alimiter=limit=0.85:attack=2:release=40:level=disabled:latency=1[aout]"
    )

    crf = "18" if preset == "youtube" else "19"
    maxrate = "18M" if preset == "youtube" else "12M"
    bufsize = "36M" if preset == "youtube" else "24M"

    cmd.extend([
        "-filter_complex", ";".join(parts),
        "-map", "[vout]",
        "-map", "[aout]",
        "-c:v", "libx264",
        "-preset", x264_preset,
        "-crf", crf,
        "-maxrate", maxrate,
        "-bufsize", bufsize,
        "-profile:v", "high",
        "-pix_fmt", "yuv420p",
        "-color_primaries", "bt709",
        "-color_trc", "bt709",
        "-colorspace", "bt709",
        "-color_range", "tv",
        "-r", "30",
        "-fps_mode", "cfr",
        "-c:a", "aac",
        "-b:a", "192k",
        "-ar", "48000",
        "-ac", "2",
        "-movflags", "+faststart",
        str(output),
    ])

    t0 = time.perf_counter()
    run_capture(cmd)
    return round(time.perf_counter() - t0, 2)


def rescue_audio_true_peak(output: Path, measured_tp: float) -> dict:
    """Fast -c:v copy audio-only trim + dual-stage lookahead limiter retry."""
    trim_db = min(-1.2, round(-2.0 - measured_tp, 2))
    tmp_out = output.with_suffix(".tpfix.mp4")
    af = (
        f"volume={trim_db}dB,aresample=192000,"
        "alimiter=limit=0.76:attack=5:release=60:level=disabled:latency=1,"
        "aresample=48000,"
        "alimiter=limit=0.82:attack=2:release=40:level=disabled:latency=1"
    )
    print(
        f"[master_v5_singlepass] WARN: Post-mastered true peak {measured_tp} dBFS > -1.0 dBTP; "
        f"running -c:v copy audio rescue ({trim_db} dB trim + dual-stage limiter)...",
        file=sys.stderr,
    )
    run_capture([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(output),
        "-c:v", "copy",
        "-af", af,
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        "-movflags", "+faststart",
        str(tmp_out),
    ])
    tmp_out.replace(output)
    return verify_output_ebur128(output)


def run_qa_if_available(output: Path, preset: str, qa_sheet: Path | None) -> dict:
    skill_dir = resolve_ffmpeg_skill_dir()
    if skill_dir is None:
        # Minimal cross-platform ffprobe check on Linux/CI where ffmpeg-skill isn't installed
        probe = run_capture([
            "ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(output),
        ])
        info = json.loads(probe.stdout)
        v_st = next((s for s in info["streams"] if s["codec_type"] == "video"), {})
        return {
            "ffprobeOk": True,
            "durationSec": round(float(info["format"]["duration"]), 2),
            "resolution": f"{v_st.get('width')}x{v_st.get('height')}",
            "sizeBytes": output.stat().st_size,
        }

    st = output.stat()
    identity = f"{st.st_size}:{st.st_mtime_ns}"
    platforms = ["youtube"] if preset == "youtube" else ["reels", "shorts"]
    checks = {}
    measured: dict[str, object] = {}
    for plat in platforms:
        args = [sys.executable, str(skill_dir / "check.py"), str(output), "--platform", plat, "--expect-identity", identity, "--json"]
        if plat in ("youtube", "reels"):
            args.append("--content")
        res = json.loads(run_capture(args).stdout)
        rows = res.get("checks") or []
        warn_rows = [r for r in rows if r.get("status") == "WARN"]
        checks[plat] = {
            "failed": res.get("failed"),
            "warnings": res.get("warnings"),
            "ok": res.get("ok"),
            "warnDetails": [{"check": r.get("check"), "value": r.get("value")} for r in warn_rows],
        }
        if not measured:
            by_name = {r.get("check"): r.get("value") for r in rows}
            measured = {
                "duration": by_name.get("duration"),
                "resolution": by_name.get("frame size") or by_name.get("resolution"),
                "lufs": by_name.get("loudness"),
                "truePeak": by_name.get("true peak"),
            }

    if qa_sheet:
        safe_flag = "reels" if preset == "reels" else "youtube"
        run_capture([
            sys.executable, str(skill_dir / "look.py"),
            str(output), "--tiles", "4x3", "--safe", safe_flag, "-o", str(qa_sheet), "--overwrite", "--json",
        ])

    return {"measured": measured, "checks": checks, "qaSheet": str(qa_sheet) if qa_sheet else None}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--inputs", nargs="+", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--preset", choices=["youtube", "reels"], default="youtube")
    parser.add_argument(
        "--x264-preset",
        choices=["ultrafast", "superfast", "veryfast", "faster", "fast", "medium", "slow"],
        default="medium",
    )
    parser.add_argument("--target-i", type=float, default=-14.0)
    parser.add_argument("--qa-sheet", default="")
    parser.add_argument("--bgm-timeline", default="", help="Optional epXX_timeline.json for v5.2 seamless continuous master BGM")
    parser.add_argument("--bgm-root", default=str(ROOT_DIR / "public"), help="Root directory containing public audio/nbe_studio/")
    parser.add_argument("--bgm-vol", type=float, default=0.28, help="Master continuous BGM gain under VO (default 0.28)")
    args = parser.parse_args()

    inputs = [Path(p) for p in args.inputs]
    output = Path(args.output)
    qa_sheet = Path(args.qa_sheet) if args.qa_sheet else None
    bgm_timeline = Path(args.bgm_timeline) if args.bgm_timeline else None
    bgm_root = Path(args.bgm_root)

    t_start = time.perf_counter()
    bgm_meta: dict | None = None
    with tempfile.TemporaryDirectory() as bgm_td:
        bgm_wav: Path | None = None
        if bgm_timeline is not None:
            if not bgm_timeline.exists():
                raise FileNotFoundError(f"Missing --bgm-timeline file: {bgm_timeline}")
            acts, blooms, dips = build_bgm_acts(inputs, bgm_timeline, bgm_root)
            total_dur = sum(float(a["durationSec"]) for a in acts)
            bgm_wav = Path(bgm_td) / "master_bgm_bed.wav"
            bgm_meta = synthesize_continuous_bgm_wav(
                acts, total_dur, bgm_wav, bgm_vol=args.bgm_vol, blooms=blooms, dips=dips
            )

        measured_ln = measure_loudnorm(inputs, target_i=args.target_i, bgm_wav=bgm_wav)
        encode_sec = single_pass_encode(
            inputs,
            output,
            measured_ln,
            preset=args.preset,
            target_i=args.target_i,
            x264_preset=args.x264_preset,
            bgm_wav=bgm_wav,
        )
    output_ebur = verify_output_ebur128(output)
    attempts = 0
    while output_ebur["output_tp"] is not None and output_ebur["output_tp"] > -1.0 and attempts < 2:
        attempts += 1
        output_ebur = rescue_audio_true_peak(output, output_ebur["output_tp"])

    qa = run_qa_if_available(output, args.preset, qa_sheet)
    total_sec = round(time.perf_counter() - t_start, 2)

    summary = {
        "output": str(output),
        "sizeBytes": output.stat().st_size,
        "encodeSec": encode_sec,
        "totalSec": total_sec,
        "audioRescueAttempts": attempts,
        "bgmMasterApplied": bgm_meta is not None,
        "bgmActCount": bgm_meta["actCount"] if bgm_meta else 0,
        "bgmMeta": bgm_meta,
        "loudnormMeasured": {
            "input_i": measured_ln["input_i"],
            "input_tp": measured_ln["input_tp"],
            "input_lra": measured_ln.get("input_lra"),
        },
        "loudnormOutput": output_ebur,
        "qa": qa,
    }
    if output_ebur["output_tp"] is not None and output_ebur["output_tp"] > -1.0:
        print(json.dumps({
            "loudnormMeasured": summary["loudnormMeasured"],
            "loudnormOutput": summary["loudnormOutput"],
            "audioRescueAttempts": attempts,
        }, indent=2), file=sys.stderr)
        print(
            f"[master_v5_singlepass] FAIL: Post-mastered true peak {output_ebur['output_tp']} dBFS exceeds -1.0 dBTP ceiling!",
            file=sys.stderr,
        )
        sys.exit(2)

    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
