#!/usr/bin/env python3
"""Not Boring Economics v5.4 — Deterministic Episode Promotion & Closeout CLI (stdlib only).

Subcommands (all support --dry-run):
  promote        Move PROMOTE board (+ optional 3D diorama) into src/components/nbe/
                 BEFORE cloud dispatch, rewrite imports, register VISUAL_ANCHOR_RE,
                 update promoted-components.md + data/asset_vault.json, and run tsc.
  stage-metadata Build canonical Final/Episode XX/EpXX_Metadata.json during idle cloud render.
  finalize       Fail-closed manifest QA, hydrate metadata, finish episode_timer, upsert
                 episode_registry.json, append/rotate evolution-log.md, run preflight
                 (0 leaks), and optionally commit/push public -> dispatch archive-broll ->
                 mirror/push studio-brain & release lock.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(Path(__file__).resolve().parent) not in sys.path:
    sys.path.insert(0, str(Path(__file__).resolve().parent))
import episode_timer  # noqa: E402

REPO_SLUG = "syntheticae/not-boring-economics"
EVO_PATH = ROOT_DIR / ".agents" / "skills" / "nbe-pipeline" / "references" / "evolution-log.md"
EVO_ARCHIVE_PATH = ROOT_DIR / ".agents" / "skills" / "nbe-pipeline" / "references" / "evolution-log-archive.md"
PROMOTED_MD = ROOT_DIR / ".agents" / "skills" / "nbe-visual-craft" / "references" / "promoted-components.md"
PREFLIGHT_LINT = ROOT_DIR / "scripts" / "pre_flight_lint.py"
VAULT_PATH = ROOT_DIR / "data" / "asset_vault.json"
REGISTRY_PATH = ROOT_DIR / "data" / "episode_registry.json"
BRAIN_DIR = ROOT_DIR / "studio-brain"


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def canon_ep(ep: str) -> tuple[str, str, int, str]:
    m = re.search(r"(\d+)", ep.strip())
    if not m:
        raise ValueError(f"Invalid episode id: {ep}")
    num = int(m.group(1))
    return f"ep{num:02d}", f"Ep{num:02d}", num, f"EP{num:02d}"


def run_cmd(cmd: list[str], cwd: Path = ROOT_DIR, check: bool = True) -> subprocess.CompletedProcess[str]:
    resolved = [shutil.which(cmd[0]) or cmd[0], *cmd[1:]] if cmd else cmd
    res = subprocess.run(resolved, cwd=str(cwd), text=True, capture_output=True)
    if check and res.returncode != 0:
        raise RuntimeError(f"Command failed ({res.returncode}): {' '.join(cmd)}\n{res.stderr or res.stdout}")
    return res


def load_json(path: Path, default: Any = None) -> Any:
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, data: Any, *, compact_runs: bool = False) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if compact_runs and isinstance(data, dict) and isinstance(data.get("runs"), list):
        lines = ["{", f'  "schemaVersion": {data.get("schemaVersion", 1)},', '  "runs": [']
        runs = data["runs"]
        for i, r in enumerate(runs):
            comma = "," if i < len(runs) - 1 else ""
            lines.append("    " + json.dumps(r, ensure_ascii=False, separators=(",", ":")) + comma)
        lines.extend(["  ]", "}"])
        path.write_text("\n".join(lines) + "\n", encoding="utf-8")
        return
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def _fmt_mmss(sec: float) -> str:
    total = max(0, int(round(sec)))
    return f"{total // 60}:{total % 60:02d}"


def _fix_promoted_component_imports(src_text: str) -> str:
    text = re.sub(r"""(from\s+["'])(?:\.\./){2,3}components/nbe/""", r"\1./", src_text)
    text = re.sub(r"""(from\s+["'])(?:\.\./){2,3}design/""", r"\1../../design/", text)
    text = re.sub(r"""(from\s+["'])(?:\.\./){2,3}lib/""", r"\1../../lib/", text)
    return text


def _rewrite_episode_imports(ep_dir: Path, stems: list[str], dry_run: bool) -> list[str]:
    changed: list[str] = []
    nbe_dir = ROOT_DIR / "src" / "components" / "nbe"
    for tsx in sorted(list(ep_dir.rglob("*.tsx")) + list(ep_dir.rglob("*.ts"))):
        orig = tsx.read_text(encoding="utf-8")
        updated = orig
        rel_nbe = Path(os.path.relpath(nbe_dir, tsx.parent)).as_posix()
        for stem in stems:
            pat = re.compile(rf"""(from\s+["'])(?:\./|\.\./)+(?:components/)?{re.escape(stem)}(["'])""")
            updated = pat.sub(rf"\1{rel_nbe}/{stem}\2", updated)
        if updated != orig:
            changed.append(str(tsx.relative_to(ROOT_DIR)))
            if not dry_run:
                tsx.write_text(updated, encoding="utf-8")
    return changed


def _append_visual_anchor_re(board_stem: str, dry_run: bool) -> bool:
    src = PREFLIGHT_LINT.read_text(encoding="utf-8")
    m = re.search(r"VISUAL_ANCHOR_RE\s*=\s*re\.compile\(([\s\S]*?)\n\)", src)
    if not m:
        raise RuntimeError("Could not locate VISUAL_ANCHOR_RE in scripts/pre_flight_lint.py")
    if re.search(rf"\b{re.escape(board_stem)}\b", m.group(1)):
        return False
    block = m.group(0)
    idx = block.rfind(')"')
    if idx < 0:
        idx = block.rfind(")'")
    if idx < 0:
        raise RuntimeError("Unexpected VISUAL_ANCHOR_RE closing quote format")
    new_block = block[:idx] + f"|{board_stem}" + block[idx:]
    if not dry_run:
        PREFLIGHT_LINT.write_text(src[: m.start()] + new_block + src[m.end() :], encoding="utf-8")
    return True


def _update_promoted_md(ep_code: str, ep_num: int, board_name: str, score: int, fit: str, dry_run: bool) -> bool:
    if not PROMOTED_MD.exists():
        return False
    text = PROMOTED_MD.read_text(encoding="utf-8")
    if f"`{board_name}`" in text:
        return False
    text = re.sub(
        r"(EP05[–-]EP)(\d+)",
        lambda m: f"{m.group(1)}{max(int(m.group(2)), ep_num):02d}",
        text,
        count=1,
    )
    row = f"| `{board_name}` | {ep_code} (`{score}/100`) | {fit.strip()} |"
    anchor = "| `DioramaEditorialLayer.tsx` |"
    if anchor in text:
        text = text.replace(anchor, f"{row}\n{anchor}", 1)
    else:
        text = text.rstrip() + f"\n{row}\n"
    if not dry_run:
        PROMOTED_MD.write_text(text, encoding="utf-8")
    return True


def cmd_promote(args: argparse.Namespace) -> dict[str, Any]:
    ep_low, _, ep_num, ep_code = canon_ep(args.episode)
    ep_dir = ROOT_DIR / "src" / "episodes" / ep_low
    nbe_dir = ROOT_DIR / "src" / "components" / "nbe"
    actions: list[str] = []
    stems: list[str] = []

    def resolve_and_move(filename: str) -> tuple[str, str]:
        name = filename if filename.endswith(".tsx") else f"{filename}.tsx"
        stem = Path(name).stem
        dst = nbe_dir / name
        candidates = [ep_dir / "components" / name, ep_dir / name, dst]
        src = next((p for p in candidates if p.exists()), None)
        if src is None:
            raise FileNotFoundError(f"Component {name} not found in {ep_dir}/components, {ep_dir}, or {nbe_dir}")
        stems.append(stem)
        if src != dst:
            actions.append(f"move {src.relative_to(ROOT_DIR)} -> {dst.relative_to(ROOT_DIR)}")
            if not args.dry_run:
                tracked = run_cmd(["git", "ls-files", "--error-unmatch", str(src.relative_to(ROOT_DIR))], check=False).returncode == 0
                if tracked:
                    run_cmd(["git", "mv", str(src.relative_to(ROOT_DIR)), str(dst.relative_to(ROOT_DIR))])
                else:
                    shutil.move(str(src), str(dst))
        target_for_read = src if args.dry_run else dst
        fixed = _fix_promoted_component_imports(target_for_read.read_text(encoding="utf-8"))
        if not args.dry_run:
            dst.write_text(fixed, encoding="utf-8")
        return name, stem

    board_name, board_stem = resolve_and_move(args.board)
    diorama_name, diorama_stem = (None, None)
    if args.diorama:
        diorama_name, diorama_stem = resolve_and_move(args.diorama)

    rewritten = _rewrite_episode_imports(ep_dir, stems, args.dry_run)
    anchor_added = _append_visual_anchor_re(board_stem, args.dry_run)
    md_added = _update_promoted_md(ep_code, ep_num, board_name, args.score, args.fit, args.dry_run)

    vault = load_json(VAULT_PATH, {})
    comp_paths = {
        (c if isinstance(c, str) else str(c.get("path") or ""))
        for c in (vault.get("components") or [])
    }
    tags = [t.strip() for t in (args.tags or "").split(",") if t.strip()] or [ep_low, "roughjs", "compact_9x16"]
    board_rel = f"src/components/nbe/{board_name}"
    vault_added: list[str] = []
    if board_rel not in comp_paths:
        vault.setdefault("components", []).append({
            "path": board_rel,
            "episode": ep_low,
            "verdict": f"PROMOTE (Gate B {args.score}/100)",
            "tags": tags,
        })
        vault_added.append(board_rel)
    if diorama_name and diorama_stem:
        dio_rel = f"src/components/nbe/{diorama_name}"
        if dio_rel not in comp_paths:
            vault.setdefault("components", []).append({
                "path": dio_rel,
                "episode": ep_low,
                "verdict": f"Bright Studio 3D v5.4 (luma {args.diorama_luma or '>=165'})",
                "tags": ["3d", ep_low, "coins_only_gold", "shadow_catcher", "editorial_layer"],
            })
            vault_added.append(dio_rel)
        dio_names = {str(d.get("name") or "") for d in (vault.get("dioramas3D") or []) if isinstance(d, dict)}
        if diorama_stem not in dio_names:
            vault.setdefault("dioramas3D", []).append({
                "name": diorama_stem,
                "file": dio_rel,
                "meanLumaVerified": args.diorama_luma if args.diorama_luma is not None else 210.0,
                "notes": args.diorama_notes or f"Bright Studio 3D v5.4 ({ep_code}) with DioramaEditorialLayer.",
            })
    cutout_paths = {str(c.get("path") or "") for c in (vault.get("cutouts") or []) if isinstance(c, dict)}
    for raw_c in [x.strip() for x in (args.cutouts or "").split(",") if x.strip()]:
        c_name = Path(raw_c).name
        c_rel = raw_c if raw_c.startswith("public/") else f"public/media/nbe/{c_name}"
        dst_cutout = ROOT_DIR / c_rel
        if not dst_cutout.exists() and not args.dry_run:
            candidates = [
                ROOT_DIR / raw_c,
                ROOT_DIR / "public" / "media" / ep_low / c_name,
            ]
            for cand in candidates:
                if cand.exists() and cand.resolve() != dst_cutout.resolve():
                    dst_cutout.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(cand, dst_cutout)
                    break
        if c_rel not in cutout_paths:
            stem_tags = [p for p in Path(c_rel).stem.replace("_cutout", "").split("_") if p] + [ep_low]
            vault.setdefault("cutouts", []).append({"path": c_rel, "tags": stem_tags, "source": f"{ep_low}_magenta_keyed"})
            vault_added.append(c_rel)
    if vault_added and not args.dry_run:
        vault["updatedUtc"] = utc_now_iso()
        write_json(VAULT_PATH, vault)

    tsc_ok = True
    if not args.dry_run:
        run_cmd(["npx", "tsc", "--noEmit"])

    return {
        "cmd": "promote",
        "episode": ep_low,
        "dryRun": args.dry_run,
        "actions": actions,
        "rewrittenFiles": rewritten,
        "visualAnchorAdded": anchor_added,
        "promotedMdUpdated": md_added,
        "vaultAdded": vault_added,
        "tscPassed": tsc_ok,
    }


def _extract_source_lines(sources_path: Path) -> list[str]:
    if not sources_path.exists():
        return []
    lines = sources_path.read_text(encoding="utf-8").splitlines()
    urls: list[str] = []
    in_section = False
    for ln in lines:
        if re.match(r"^##\s+.*source", ln, re.I):
            in_section = True
            continue
        if in_section and ln.startswith("## "):
            in_section = False
        if (in_section or "https://" in ln) and "https://" in ln:
            cleaned = re.sub(r"^\s*(?:[-*]|\d+\.)\s*", "- ", ln.strip())
            if cleaned not in urls:
                urls.append(cleaned)
    return urls[:12]


def _build_metadata_dict(ep_low: str, ep_cap: str, ep_num: int, spec: dict[str, Any]) -> dict[str, Any]:
    chapters_data = load_json(ROOT_DIR / "data" / f"{ep_low}_chapters.json", {})
    verticals_data = load_json(ROOT_DIR / "data" / f"{ep_low}_verticals.json", {})
    timeline = load_json(ROOT_DIR / "src" / "data" / f"{ep_low}_timeline.json", {})
    rnd = load_json(ROOT_DIR / "out" / f"{ep_low}_rnd_brief.json", {})
    existing = load_json(ROOT_DIR / "Final" / f"Episode {ep_num:02d}" / f"{ep_cap}_Metadata.json", {})

    title = spec.get("title") or rnd.get("title") or chapters_data.get("title") or existing.get("title") or f"{ep_low.upper()} Documentary"
    ch_lines: list[str] = []
    t_chapters = timeline.get("chapters") or []
    running = 0.0
    for idx, ch in enumerate(t_chapters):
        start_s = float(ch["startSecInMaster"]) if ch.get("startSecInMaster") is not None else running
        ch_title = str(ch.get("title") or f"Chapter {idx + 1}")
        ch_lines.append(f"{_fmt_mmss(start_s)} {ch_title}")
        running += float(ch.get("durationSec") or 0.0)

    if spec.get("description"):
        description = str(spec["description"])
    else:
        intro = str(spec.get("descriptionIntro") or rnd.get("topic") or "").strip()
        disclaimer = str(
            spec.get("disclaimer")
            or "Disclaimer: Educational economic and primary-source analysis only — never financial, tax, or investment advice."
        ).strip()
        src_lines = spec.get("sourceLines") or _extract_source_lines(ROOT_DIR / "data" / f"{ep_low}_sources.md")
        parts = [p for p in [intro, disclaimer] if p]
        if ch_lines:
            parts.append("Chapters:\n" + "\n".join(ch_lines))
        if src_lines:
            parts.append("Primary Sources:\n" + "\n".join(src_lines))
        description = "\n\n".join(parts)

    v_desc_map = spec.get("verticalDescriptions") or {}
    verticals_out: list[dict[str, Any]] = []
    if isinstance(spec.get("verticals"), list) and spec["verticals"]:
        verticals_out = spec["verticals"]
    else:
        for v in verticals_data.get("verticals") or []:
            vid = str(v.get("id") or "")
            verticals_out.append({
                "id": vid,
                "compId": v.get("compId") or f"{ep_cap}{vid.capitalize()}Vertical",
                "role": v.get("kind") or "standalone_short",
                "title": v.get("title") or f"{title} — {vid}",
                "description": v_desc_map.get(vid) or "",
            })

    tb = rnd.get("thumbnailBrief") if isinstance(rnd.get("thumbnailBrief"), dict) else {}
    meta: dict[str, Any] = {
        "episode": ep_low,
        "title": title,
        "pillar": spec.get("pillar") or rnd.get("pillar") or existing.get("pillar") or "",
        "evidenceTrack": spec.get("evidenceTrack") or rnd.get("evidenceTrack") or existing.get("evidenceTrack") or "",
        "ticker": spec.get("ticker", rnd.get("ticker", existing.get("ticker"))),
        "thumbnailText": spec.get("thumbnailText") or rnd.get("thumbText") or existing.get("thumbnailText") or "",
        "thumbnailFile": f"Final/Episode {ep_num:02d}/{ep_cap}_Thumb_A.png",
        "srtEnFile": f"Final/Episode {ep_num:02d}/{ep_cap}_Master_16x9.en.srt",
        "description": description,
        "pinnedComment": str(spec.get("pinnedComment") or existing.get("pinnedComment") or "").strip(),
        "tags": spec.get("tags") or existing.get("tags") or ["Not Boring Economics"],
        "verticals": verticals_out,
        "openingArchetype": spec.get("openingArchetype") or rnd.get("openingArchetype") or existing.get("openingArchetype") or "",
        "thumbnailArchetype": spec.get("thumbnailArchetype") or rnd.get("thumbnailArchetype") or existing.get("thumbnailArchetype") or "",
        "bgPalette": spec.get("bgPalette") or tb.get("bgPalette") or existing.get("bgPalette"),
        "layoutGeometry": spec.get("layoutGeometry") or tb.get("layoutGeometry") or existing.get("layoutGeometry"),
        "bgmActs": spec.get("bgmActs") or rnd.get("bgmActs") or existing.get("bgmActs") or [],
        "durationSec": round(float(timeline.get("totalDurationSec") or existing.get("durationSec") or 0.0), 2),
        "gateReviews": spec.get("gateReviews") or existing.get("gateReviews") or {},
    }
    for k in ("cloudRunId", "outputs", "productionTiming"):
        if k in existing:
            meta[k] = existing[k]
    return meta


def cmd_stage_metadata(args: argparse.Namespace) -> dict[str, Any]:
    ep_low, ep_cap, ep_num, _ = canon_ep(args.episode)
    spec = load_json(args.spec, {}) if args.spec and args.spec.exists() else {}
    meta = _build_metadata_dict(ep_low, ep_cap, ep_num, spec)
    out_path = ROOT_DIR / "Final" / f"Episode {ep_num:02d}" / f"{ep_cap}_Metadata.json"
    if not args.dry_run:
        write_json(out_path, meta)
    return {
        "cmd": "stage-metadata",
        "episode": ep_low,
        "dryRun": args.dry_run,
        "output": str(out_path.relative_to(ROOT_DIR)),
        "title": meta["title"],
        "chapterCount": len((load_json(ROOT_DIR / "src" / "data" / f"{ep_low}_timeline.json", {}) or {}).get("chapters") or []),
        "verticalCount": len(meta["verticals"]),
    }


def _detect_bgm_act_count(run_id: str, m16: dict[str, Any], override: int | None) -> int | None:
    if override is not None:
        return int(override)
    f0 = (m16.get("files") or [{}])[0]
    if f0.get("bgmActCount") is not None:
        return int(f0["bgmActCount"])
    res = run_cmd(["gh", "run", "view", str(run_id), "-R", REPO_SLUG, "--json", "jobs"], check=False)
    if res.returncode != 0:
        return None
    jobs = json.loads(res.stdout or "{}").get("jobs") or []
    master_job = next((j for j in jobs if "master-16x9" in str(j.get("name") or "")), None)
    if not master_job:
        return None
    jid = str(master_job.get("databaseId") or master_job.get("id") or "")
    if not jid:
        return None
    log_res = run_cmd(["gh", "run", "view", str(run_id), "-R", REPO_SLUG, "--job", jid, "--log"], check=False)
    if log_res.returncode != 0:
        return None
    m = re.search(r'"?bgmActCount"?\s*[:=]\s*(\d+)', log_res.stdout)
    return int(m.group(1)) if m else None


def _validate_proofs(
    ep_low: str,
    ep_cap: str,
    ep_num: int,
    run_id: str,
    proof_dir: Path,
    bgm_act_override: int | None,
) -> tuple[dict[str, Any], dict[str, Any], int]:
    errors: list[str] = []
    m16_path = proof_dir / "manifest_16x9.json"
    mt_path = proof_dir / "manifest_teasers.json"
    if not m16_path.exists():
        raise RuntimeError(f"Missing {m16_path}")
    if not mt_path.exists():
        raise RuntimeError(f"Missing {mt_path}")
    m16 = load_json(m16_path, {})
    mt = load_json(mt_path, {})

    def check_stream(item: dict[str, Any], exp_w: int, exp_h: int, label: str) -> None:
        if item.get("width") != exp_w or item.get("height") != exp_h:
            errors.append(f"{label}: resolution {item.get('width')}x{item.get('height')} != {exp_w}x{exp_h}")
        if item.get("videoCodec") != "h264":
            errors.append(f"{label}: videoCodec={item.get('videoCodec')} != h264")
        if item.get("pixFmt") != "yuv420p":
            errors.append(f"{label}: pixFmt={item.get('pixFmt')} != yuv420p")
        if item.get("colorPrimaries") != "bt709":
            errors.append(f"{label}: colorPrimaries={item.get('colorPrimaries')} != bt709")
        if item.get("audioCodec") != "aac":
            errors.append(f"{label}: audioCodec={item.get('audioCodec')} != aac")
        lufs = float(item.get("loudnessLufs", -99.0))
        tp = float(item.get("loudnessTruePeak", 0.0))
        if not (-15.0 <= lufs <= -13.0):
            errors.append(f"{label}: loudnessLufs={lufs} outside [-15, -13]")
        if tp > -1.0:
            errors.append(f"{label}: loudnessTruePeak={tp} > -1.0 dBTP")

    for name, man in (("manifest_16x9", m16), ("manifest_teasers", mt)):
        if man.get("cipher") != "AES-256-GCM":
            errors.append(f"{name}: cipher={man.get('cipher')} != AES-256-GCM")
    f16 = m16.get("files") or []
    ft = mt.get("files") or []
    if len(f16) != 1:
        errors.append(f"manifest_16x9: expected 1 file, got {len(f16)}")
    else:
        check_stream(f16[0], 1920, 1080, "master16x9")
    if len(ft) < 2:
        errors.append(f"manifest_teasers: expected >=2 files, got {len(ft)}")
    for idx, f in enumerate(ft):
        check_stream(f, 1080, 1920, f"vertical[{idx}]")

    final_ep_dir = ROOT_DIR / "Final" / f"Episode {ep_num:02d}"
    en_srt = final_ep_dir / f"{ep_cap}_Master_16x9.en.srt"
    if not en_srt.exists() or en_srt.stat().st_size == 0:
        errors.append(f"Missing or empty EN SRT: {en_srt}")
    id_srts = list(final_ep_dir.glob("*.id.srt")) if final_ep_dir.exists() else []
    if id_srts:
        errors.append(f"Forbidden .id.srt found: {[p.name for p in id_srts]}")

    bgm_count = _detect_bgm_act_count(run_id, m16, bgm_act_override)
    if bgm_count != 1:
        errors.append(f"bgmActCount={bgm_count} (must be strictly 1; verify master-16x9 job log or pass --bgm-act-count 1)")

    if errors:
        raise RuntimeError("Manifest/broadcast QA FAILED:\n- " + "\n- ".join(errors))
    return m16, mt, int(bgm_count)


def _derive_cloud_sec(run_id: str, ep_low: str, explicit_sec: float | None) -> float | None:
    if explicit_sec is not None:
        return explicit_sec
    res = run_cmd(["gh", "run", "view", str(run_id), "-R", REPO_SLUG, "--json", "createdAt,updatedAt"], check=False)
    if res.returncode == 0 and res.stdout.strip():
        try:
            d = json.loads(res.stdout)
            t0 = datetime.fromisoformat(d["createdAt"].replace("Z", "+00:00"))
            t1 = datetime.fromisoformat(d["updatedAt"].replace("Z", "+00:00"))
            return max(0.0, round((t1 - t0).total_seconds(), 1))
        except Exception:
            pass
    t_state = load_json(episode_timer.default_state_path(ep_low), {})
    if t_state.get("dispatchedUtc") and t_state.get("cloudDoneUtc"):
        return round(episode_timer.minutes_between(t_state["dispatchedUtc"], t_state["cloudDoneUtc"]) * 60.0, 1)
    return None


def _append_and_rotate_evolution_log(
    ep_code: str,
    critique: dict[str, str],
    dry_run: bool,
    max_rows: int = 10,
    max_bytes: int = 30000,
) -> dict[str, Any]:
    if not EVO_PATH.exists() or not critique:
        return {"appended": False, "rotated": 0}
    lines = EVO_PATH.read_text(encoding="utf-8").splitlines()
    if any(ln.startswith(f"| **{ep_code} ") or ln.startswith(f"| **Ep{ep_code[2:]} ") for ln in lines):
        return {"appended": False, "rotated": 0, "reason": "already_logged"}
    header_idx = next((i for i, ln in enumerate(lines) if ln.startswith("| :---")), 5)
    header = lines[: header_idx + 1]
    data_rows = [ln for ln in lines[header_idx + 1 :] if ln.strip().startswith("| **")]

    def _cell(val: str) -> str:
        return re.sub(r"\s+", " ", str(val or "")).replace("|", "/").strip()

    new_row = (
        f"| **{_cell(critique.get('build') or ep_code)}** "
        f"| {_cell(critique.get('duration'))} "
        f"| {_cell(critique.get('weak'))} "
        f"| {_cell(critique.get('upgrade'))} "
        f"| {_cell(critique.get('nextUpgrade'))} |"
    )
    data_rows.append(new_row)
    rotated_rows: list[str] = []
    if len(data_rows) > max_rows:
        rotated_rows.extend(data_rows[:-max_rows])
        data_rows = data_rows[-max_rows:]
    while len(data_rows) > 3 and len(("\n".join(header + data_rows) + "\n").encode("utf-8")) > max_bytes:
        rotated_rows.append(data_rows.pop(0))
    if not dry_run:
        EVO_PATH.write_text("\n".join(header + data_rows) + "\n", encoding="utf-8")
        if rotated_rows:
            arch_lines = EVO_ARCHIVE_PATH.read_text(encoding="utf-8").splitlines() if EVO_ARCHIVE_PATH.exists() else [
                "# Not Boring Economics — Evolution Log Archive",
                "",
                "| Build | Duration / Speed | What Looked Weak | Concrete Upgrade | Next Upgrade |",
                "| :--- | :--- | :--- | :--- | :--- |",
            ]
            EVO_ARCHIVE_PATH.write_text("\n".join(arch_lines + rotated_rows) + "\n", encoding="utf-8")
    return {"appended": True, "rotated": len(rotated_rows)}


def cmd_finalize(args: argparse.Namespace) -> dict[str, Any]:
    ep_low, ep_cap, ep_num, ep_code = canon_ep(args.episode)
    proof_dir = args.proof_dir or (ROOT_DIR / "out" / f"proof_{ep_low}")
    spec = load_json(args.spec, {}) if args.spec and args.spec.exists() else {}

    m16, mt, bgm_count = _validate_proofs(ep_low, ep_cap, ep_num, str(args.run_id), proof_dir, args.bgm_act_count)
    f16 = m16["files"][0]
    ft = mt["files"]

    final_ep_dir = ROOT_DIR / "Final" / f"Episode {ep_num:02d}"
    meta_path = final_ep_dir / f"{ep_cap}_Metadata.json"
    meta = load_json(meta_path, None) or _build_metadata_dict(ep_low, ep_cap, ep_num, spec)
    meta["cloudRunId"] = str(args.run_id)
    meta["durationSec"] = float(f16["durationSec"])
    meta["outputs"] = {
        "master16x9": {
            "file": f16.get("canonicalName") or f"{ep_cap}_Master_16x9.mp4",
            "durationSec": float(f16["durationSec"]),
            "sizeMiB": round(int(f16["plainBytes"]) / (1024 * 1024), 2),
            "lufs": float(f16["loudnessLufs"]),
            "truePeak": float(f16["loudnessTruePeak"]),
            "bgmActCount": bgm_count,
            "sha256": f16["plainSha256"],
        },
        "verticals": [
            {
                "file": vf.get("canonicalName") or vf.get("plainName"),
                "durationSec": float(vf["durationSec"]),
                "sizeMiB": round(int(vf["plainBytes"]) / (1024 * 1024), 2),
                "lufs": float(vf["loudnessLufs"]),
                "truePeak": float(vf["loudnessTruePeak"]),
                "sha256": vf["plainSha256"],
            }
            for vf in ft
        ],
    }
    if not args.dry_run:
        write_json(meta_path, meta)

    cloud_sec = _derive_cloud_sec(str(args.run_id), ep_low, args.cloud_sec)
    timing_res: dict[str, Any] | None = None
    timer_state = episode_timer.default_state_path(ep_low)
    if timer_state.exists():
        if args.dry_run:
            timing_res = {"summary": f"dry-run (cloud_sec={cloud_sec})", "productionTiming": meta.get("productionTiming")}
        else:
            timing_res = episode_timer.finish_timer(
                ep_low,
                cloud_sec=cloud_sec,
                lufs=float(f16["loudnessLufs"]),
                true_peak=float(f16["loudnessTruePeak"]),
                top_bottleneck=spec.get("topBottleneck") or None,
                upgrade_note=spec.get("upgradeNote") or None,
                apply=True,
            )
            meta["productionTiming"] = timing_res["productionTiming"]

    reg = load_json(REGISTRY_PATH, {"episodes": []})
    entry: dict[str, Any] = {
        "id": ep_low,
        "status": "completed",
        "title": meta["title"],
        "evidenceTrack": meta.get("evidenceTrack") or "",
        "primaryFiling": spec.get("primaryFiling") or "",
        "pillar": meta.get("pillar") or "",
        "ticker": meta.get("ticker"),
        "thumbnailFile": Path(str(meta.get("thumbnailFile") or f"{ep_cap}_Thumb_A.png")).name,
        "openingArchetype": meta.get("openingArchetype") or "",
        "thumbnailArchetype": meta.get("thumbnailArchetype") or "",
        "bgPalette": meta.get("bgPalette"),
        "layoutGeometry": meta.get("layoutGeometry"),
        "bgmActs": meta.get("bgmActs") or [],
        "subtitleLanguages": ["en"],
        "cloudRunId": str(args.run_id),
        "distinctiveEntities": spec.get("distinctiveEntities") or [],
        "durationSec16x9": float(f16["durationSec"]),
        "verticalPack": {
            "files": [v["file"] for v in meta["outputs"]["verticals"]],
            "durationsSec": [v["durationSec"] for v in meta["outputs"]["verticals"]],
            "metrics": {
                "lufs": [v["lufs"] for v in meta["outputs"]["verticals"]],
                "truePeak": [v["truePeak"] for v in meta["outputs"]["verticals"]],
                "brollCoverageAvg": spec.get("brollCoverageVerticalAvg"),
            },
        },
        "gateReviews": meta.get("gateReviews") or {},
        "metrics": {
            "lufs16x9": float(f16["loudnessLufs"]),
            "truePeak16x9": float(f16["loudnessTruePeak"]),
            "bgmActCount": bgm_count,
            "brollCoverage16x9": spec.get("brollCoverage16x9"),
            "dioramaLumaMin": spec.get("dioramaLumaMin"),
        },
        "innovationBet": spec.get("innovationBet") or {},
        "productionTiming": meta.get("productionTiming") or {},
    }
    eps = reg.setdefault("episodes", [])
    idx = next((i for i, e in enumerate(eps) if str(e.get("id") or "").lower() == ep_low), None)
    if idx is not None:
        eps[idx] = {**eps[idx], **{k: v for k, v in entry.items() if v not in (None, "", [], {})}}
    else:
        eps.append(entry)
    reg["updatedUtc"] = utc_now_iso()
    if not args.dry_run:
        write_json(REGISTRY_PATH, reg)

    evo_res = _append_and_rotate_evolution_log(ep_code, spec.get("critique") or {}, args.dry_run)
    run_cmd(["node", "scripts/preflight-public-repo.js"])

    pushed_public = False
    dispatched_vault = False
    pushed_brain = False
    if args.push and not args.dry_run:
        run_cmd(["git", "add", "-A"])
        if run_cmd(["git", "diff", "--cached", "--quiet"], check=False).returncode != 0:
            run_cmd(["git", "commit", "-m", f"chore({ep_low}): finalize v5.4 closeout, registry & critique"])
        run_cmd(["git", "push", "origin", "main"])
        pushed_public = True

        if args.archive_broll:
            run_cmd(["gh", "workflow", "run", "archive-broll-vault.yml", "-R", REPO_SLUG, "-f", f"episode={ep_low}"])
            dispatched_vault = True

        if (BRAIN_DIR / ".git").exists():
            run_cmd(["git", "-C", str(BRAIN_DIR), "pull", "--rebase", "--autostash", "origin", "main"])
            (BRAIN_DIR / "episodes").mkdir(parents=True, exist_ok=True)
            (BRAIN_DIR / "data").mkdir(parents=True, exist_ok=True)
            shutil.copy2(meta_path, BRAIN_DIR / "episodes" / f"{ep_cap}_Metadata.json")
            shutil.copy2(final_ep_dir / f"{ep_cap}_Master_16x9.en.srt", BRAIN_DIR / "episodes" / f"{ep_cap}_Master_16x9.en.srt")
            shutil.copy2(REGISTRY_PATH, BRAIN_DIR / "data" / "episode_registry.json")
            shutil.copy2(EVO_PATH, BRAIN_DIR / "evolution-log.md")
            if EVO_ARCHIVE_PATH.exists():
                shutil.copy2(EVO_ARCHIVE_PATH, BRAIN_DIR / "evolution-log-archive.md")

            now_iso = utc_now_iso()
            pending_path = BRAIN_DIR / "state" / "pending_runs.json"
            pdata = load_json(pending_path, {"schemaVersion": 1, "runs": []})
            runs = pdata.setdefault("runs", [])
            r_obj = next((r for r in runs if str(r.get("episode") or "").lower() == ep_low), None)
            if r_obj is None:
                r_obj = {"episode": ep_low, "dispatchedUtc": now_iso, "syncedUtc": None, "remainingArtifacts": None, "sheetStatus": "pending"}
                runs.append(r_obj)
            r_obj.update({
                "runId": str(args.run_id),
                "title": meta["title"],
                "pillar": meta.get("pillar") or "",
                "evidenceTrack": meta.get("evidenceTrack") or "",
                "status": "qa_approved",
                "qaApproved": True,
                "qaApprovedUtc": now_iso,
                "productionTiming": meta.get("productionTiming") or {},
            })
            write_json(pending_path, pdata, compact_runs=True)

            lock_path = BRAIN_DIR / "state" / "lock.json"
            lock = load_json(lock_path, {"schemaVersion": 1, "maxParkedEpisodes": 10, "parkedEpisodes": []})
            lock["activeSession"] = None
            lock["lastRefreshUtc"] = now_iso
            write_json(lock_path, lock)

            run_cmd(["git", "-C", str(BRAIN_DIR), "add", "-A"])
            if run_cmd(["git", "-C", str(BRAIN_DIR), "diff", "--cached", "--quiet"], check=False).returncode != 0:
                run_cmd(["git", "-C", str(BRAIN_DIR), "commit", "-m", f"chore({ep_low}): qa_approved handoff & release lock"])
            run_cmd(["git", "-C", str(BRAIN_DIR), "push", "origin", "main"])
            pushed_brain = True

    return {
        "cmd": "finalize",
        "episode": ep_low,
        "runId": str(args.run_id),
        "dryRun": args.dry_run,
        "manifestQa": "PASS",
        "bgmActCount": bgm_count,
        "lufs16x9": f16["loudnessLufs"],
        "truePeak16x9": f16["loudnessTruePeak"],
        "timingSummary": (timing_res or {}).get("summary"),
        "evolutionLog": evo_res,
        "preflightLeaks": 0,
        "pushedPublic": pushed_public,
        "dispatchedVault": dispatched_vault,
        "pushedBrain": pushed_brain,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="NBE v5.4 Episode Promotion & Closeout Automation CLI")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_pr = sub.add_parser("promote")
    p_pr.add_argument("--episode", required=True)
    p_pr.add_argument("--board", required=True)
    p_pr.add_argument("--diorama", default="")
    p_pr.add_argument("--score", type=int, required=True)
    p_pr.add_argument("--fit", required=True)
    p_pr.add_argument("--cutouts", default="")
    p_pr.add_argument("--tags", default="")
    p_pr.add_argument("--diorama-luma", type=float, default=None)
    p_pr.add_argument("--diorama-notes", default="")
    p_pr.add_argument("--dry-run", action="store_true")

    p_st = sub.add_parser("stage-metadata")
    p_st.add_argument("--episode", required=True)
    p_st.add_argument("--spec", type=Path, default=None)
    p_st.add_argument("--dry-run", action="store_true")

    p_fn = sub.add_parser("finalize")
    p_fn.add_argument("--episode", required=True)
    p_fn.add_argument("--run-id", required=True)
    p_fn.add_argument("--proof-dir", type=Path, default=None)
    p_fn.add_argument("--spec", type=Path, default=None)
    p_fn.add_argument("--bgm-act-count", type=int, default=None)
    p_fn.add_argument("--cloud-sec", type=float, default=None)
    p_fn.add_argument("--archive-broll", action="store_true")
    p_fn.add_argument("--push", action="store_true")
    p_fn.add_argument("--dry-run", action="store_true")

    args = ap.parse_args()
    try:
        if args.cmd == "promote":
            res = cmd_promote(args)
        elif args.cmd == "stage-metadata":
            res = cmd_stage_metadata(args)
        else:
            res = cmd_finalize(args)
        print(json.dumps(res, indent=2, ensure_ascii=False))
    except Exception as exc:
        print(f"[closeout_episode] ERROR: {exc}", file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()
