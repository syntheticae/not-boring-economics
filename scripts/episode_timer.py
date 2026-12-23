#!/usr/bin/env python3
"""Not Boring Economics v3 — Episode Production-Duration Telemetry CLI.

Tracks wall-clock start, phase transitions, cloud render duration, pull/QA time,
tempo/loudness quality gates, and cycle-over-cycle delta vs the previous episode,
persisting `productionTiming` into:
  - data/episode_registry.json
  - Final/<EpCap>_Metadata.json

Usage:
  py scripts/episode_timer.py start --episode ep02
  py scripts/episode_timer.py mark --episode ep02 --phase topic_scout
  py scripts/episode_timer.py finish --episode ep02 --cloud-sec 900 --tempo-median 2.9 --lufs -14.4 --true-peak -2.1 --apply
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent

VALID_PHASES = (
    "bootstrap",
    "topic_scout",
    "sec_research",
    "script_vo",
    "broll",
    "tsx",
    "stills_qa",
    "cloud_dispatch",
    "cloud_done",
    "qa_handoff",
)


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def parse_utc(ts: str) -> datetime:
    return datetime.fromisoformat(ts.strip().replace("Z", "+00:00"))


def minutes_between(start_iso: str, end_iso: str) -> float:
    return round(max(0.0, (parse_utc(end_iso) - parse_utc(start_iso)).total_seconds()) / 60.0, 1)


def canonical_episode(ep: str) -> tuple[str, str]:
    ep_low = ep.strip().lower()
    ep_cap = ep_low[:1].upper() + ep_low[1:]
    return ep_low, ep_cap


def default_state_path(ep: str) -> Path:
    ep_low, _ = canonical_episode(ep)
    return ROOT_DIR / "out" / f"timing_{ep_low}.json"


def _close_active_phase(state: dict[str, Any], at_utc: str) -> None:
    cur = state.get("currentPhase")
    cur_start = state.get("currentPhaseStartedUtc")
    if cur and cur_start:
        elapsed = minutes_between(cur_start, at_utc)
        phases = state.setdefault("phases", {})
        phases[cur] = round(float(phases.get(cur, 0.0)) + elapsed, 1)


def start_timer(episode: str, started_utc: str | None = None, state_path: Path | None = None, force: bool = False) -> dict[str, Any]:
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    if path.exists() and not force:
        return json.loads(path.read_text(encoding="utf-8"))
    now = started_utc or utc_now_iso()
    state: dict[str, Any] = {
        "schemaVersion": 1,
        "episode": ep_low,
        "startedUtc": now,
        "dispatchedUtc": None,
        "cloudDoneUtc": None,
        "completedUtc": None,
        "currentPhase": "bootstrap",
        "currentPhaseStartedUtc": now,
        "phases": {},
    }
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return state


def mark_phase(episode: str, phase: str, at_utc: str | None = None, state_path: Path | None = None) -> dict[str, Any]:
    ep_low, _ = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    now = at_utc or utc_now_iso()
    state = json.loads(path.read_text(encoding="utf-8")) if path.exists() else start_timer(ep_low, started_utc=now, state_path=path)
    _close_active_phase(state, now)
    if phase == "cloud_dispatch":
        state["dispatchedUtc"] = now
        state["currentPhase"] = "cloud_render"
    elif phase == "cloud_done":
        state["cloudDoneUtc"] = now
        state["currentPhase"] = "qa_handoff"
    else:
        state["currentPhase"] = phase
    state["currentPhaseStartedUtc"] = now
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
    return state


def find_prev_cycle_minutes(registry: dict[str, Any], current_ep: str) -> tuple[str | None, float | None]:
    ep_low, _ = canonical_episode(current_ep)
    prev_id: str | None = None
    prev_min: float | None = None
    for ep in registry.get("episodes") or []:
        if ep.get("id") == ep_low:
            break
        pt = ep.get("productionTiming") or {}
        tot = pt.get("combinedCycleMinutes") or pt.get("totalCycleMinutes")
        if isinstance(tot, (int, float)) and tot > 0:
            prev_id = str(ep.get("id"))
            prev_min = float(tot)
    return prev_id, prev_min


def finish_timer(
    episode: str,
    *,
    state_path: Path | None = None,
    completed_utc: str | None = None,
    cloud_sec: float | None = None,
    tempo_median: float | None = None,
    lufs: float | None = None,
    true_peak: float | None = None,
    top_bottleneck: str | None = None,
    upgrade_note: str | None = None,
    track: str = "16:9+9:16 Unified",
    apply: bool = False,
) -> dict[str, Any]:
    ep_low, ep_cap = canonical_episode(episode)
    path = state_path or default_state_path(ep_low)
    if not path.exists():
        raise FileNotFoundError(f"Timing state file not found: {path}. Run 'start' first.")
    state = json.loads(path.read_text(encoding="utf-8"))
    now = completed_utc or utc_now_iso()
    _close_active_phase(state, now)
    state["completedUtc"] = now
    state["currentPhase"] = None
    state["currentPhaseStartedUtc"] = None

    started = state["startedUtc"]
    dispatched = state.get("dispatchedUtc")
    cloud_done = state.get("cloudDoneUtc")
    total_min = minutes_between(started, now)
    phases = dict(state.get("phases") or {})

    if cloud_sec is not None and cloud_sec >= 0:
        cloud_min = round(float(cloud_sec) / 60.0, 1)
    elif dispatched and cloud_done:
        cloud_min = minutes_between(dispatched, cloud_done)
    else:
        cloud_min = round(float(phases.get("cloud_render", 0.0)), 1)

    pre_prod_min = minutes_between(started, dispatched) if dispatched else round(max(0.0, total_min - cloud_min), 1)
    if cloud_done:
        proof_qa_min = minutes_between(cloud_done, now)
    elif dispatched:
        proof_qa_min = round(max(0.0, total_min - pre_prod_min - cloud_min), 1)
    else:
        proof_qa_min = round(float(phases.get("qa_handoff", 0.0)), 1)

    if cloud_min > 0:
        phases["cloudRender"] = cloud_min
        phases.pop("cloud_render", None)

    reg_path = ROOT_DIR / "data" / "episode_registry.json"
    prev_ep: str | None = None
    prev_min: float | None = None
    if reg_path.exists():
        prev_ep, prev_min = find_prev_cycle_minutes(json.loads(reg_path.read_text(encoding="utf-8")), ep_low)

    delta_vs_prev = round(total_min - prev_min, 1) if prev_min is not None else None
    if not top_bottleneck and phases:
        non_cloud = [(k, v) for k, v in phases.items() if k not in ("cloudRender", "cloud_render")]
        if non_cloud:
            top_k, top_v = max(non_cloud, key=lambda kv: kv[1])
            top_bottleneck = f"{top_k} ({top_v:.1f}m)"

    timing: dict[str, Any] = {
        "track": track,
        "pipelineVersion": "v3.0",
        "startedUtc": started,
        "dispatchedUtc": dispatched,
        "completedUtc": now,
        "totalCycleMinutes": total_min,
        "preProdMinutes": pre_prod_min,
        "cloudRenderMinutes": cloud_min,
        "proofQaMinutes": proof_qa_min,
        "deltaVsPrevMinutes": delta_vs_prev,
        "tempoMedianPct": tempo_median,
        "lufs": lufs,
        "truePeak": true_peak,
        "phaseBreakdownMinutes": phases,
        "topBottleneck": top_bottleneck or "",
        "upgradeApplied": upgrade_note or "",
    }
    state["finalTiming"] = timing
    path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")

    updated: list[str] = []
    skipped: list[str] = []
    if apply:
        if reg_path.exists():
            reg = json.loads(reg_path.read_text(encoding="utf-8"))
            matched = False
            for ep in reg.get("episodes") or []:
                if ep.get("id") == ep_low:
                    ep["productionTiming"] = timing
                    matched = True
                    break
            if matched:
                reg_path.write_text(json.dumps(reg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
                updated.append(str(reg_path.relative_to(ROOT_DIR)))
            else:
                skipped.append(f"data/episode_registry.json ({ep_low} not yet registered)")
        ep_num = int("".join(ch for ch in ep_low if ch.isdigit()) or "0")
        sub_meta = ROOT_DIR / "Final" / f"Episode {ep_num:02d}" / f"{ep_cap}_Metadata.json"
        flat_meta = ROOT_DIR / "Final" / f"{ep_cap}_Metadata.json"
        meta_path = sub_meta if (ep_num > 0 and sub_meta.exists()) else flat_meta
        if meta_path.exists():
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            meta["productionTiming"] = timing
            meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            updated.append(str(meta_path.relative_to(ROOT_DIR)))
        else:
            skipped.append(f"Final/Episode {ep_num:02d}/{ep_cap}_Metadata.json (missing)")
        brain_meta_path = ROOT_DIR / "studio-brain" / "episodes" / f"{ep_cap}_Metadata.json"
        if brain_meta_path.exists():
            bmeta = json.loads(brain_meta_path.read_text(encoding="utf-8"))
            bmeta["productionTiming"] = timing
            brain_meta_path.write_text(json.dumps(bmeta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            updated.append(str(brain_meta_path.relative_to(ROOT_DIR)))
        pending_path = ROOT_DIR / "studio-brain" / "state" / "pending_runs.json"
        if pending_path.exists():
            pdata = json.loads(pending_path.read_text(encoding="utf-8"))
            p_changed = False
            for r in pdata.get("runs") or []:
                if str(r.get("episode", "")).lower() == ep_low:
                    r["productionTiming"] = timing
                    p_changed = True
            if p_changed:
                pending_path.write_text(json.dumps(pdata, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
                updated.append(str(pending_path.relative_to(ROOT_DIR)))

    ref = f" vs {prev_ep.upper()}" if prev_ep else ""
    d_str = f" | Delta: {delta_vs_prev:+.1f}m{ref}" if delta_vs_prev is not None else ""
    return {
        "episode": ep_low,
        "summary": f"Total: {total_min}m (Pre {pre_prod_min}m | Cloud {cloud_min}m | QA {proof_qa_min}m){d_str}",
        "productionTiming": timing,
        "applied": {"updated": updated, "skipped": skipped},
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="NBE v3 Episode Production-Duration Telemetry CLI")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_s = sub.add_parser("start")
    p_s.add_argument("--episode", required=True)
    p_s.add_argument("--started-utc", default="")
    p_s.add_argument("--force", action="store_true")

    p_m = sub.add_parser("mark")
    p_m.add_argument("--episode", required=True)
    p_m.add_argument("--phase", required=True, help=f"Standard phases: {', '.join(VALID_PHASES)}")
    p_m.add_argument("--at-utc", default="")

    p_f = sub.add_parser("finish")
    p_f.add_argument("--episode", required=True)
    p_f.add_argument("--completed-utc", default="")
    p_f.add_argument("--cloud-sec", type=float, default=None)
    p_f.add_argument("--tempo-median", type=float, default=None)
    p_f.add_argument("--lufs", type=float, default=None)
    p_f.add_argument("--true-peak", type=float, default=None)
    p_f.add_argument("--top-bottleneck", default="")
    p_f.add_argument("--upgrade-note", default="")
    p_f.add_argument("--track", default="16:9+9:16 Unified")
    p_f.add_argument("--apply", action="store_true")

    args = ap.parse_args()
    try:
        if args.cmd == "start":
            print(json.dumps(start_timer(args.episode, started_utc=args.started_utc or None, force=args.force), indent=2))
        elif args.cmd == "mark":
            print(json.dumps(mark_phase(args.episode, args.phase, at_utc=args.at_utc or None), indent=2))
        else:
            res = finish_timer(
                args.episode,
                completed_utc=args.completed_utc or None,
                cloud_sec=args.cloud_sec,
                tempo_median=args.tempo_median,
                lufs=args.lufs,
                true_peak=args.true_peak,
                top_bottleneck=args.top_bottleneck or None,
                upgrade_note=args.upgrade_note or None,
                track=args.track,
                apply=args.apply,
            )
            print(json.dumps(res, indent=2))
    except Exception as exc:
        print(f"[episode_timer] ERROR: {exc}", file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()
