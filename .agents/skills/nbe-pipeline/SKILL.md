---
name: nbe-pipeline
description: Public CLI index, environment bootstrap, laptop sync (4-tab Google Sheet + VPS pull), and JIT skill map for Not Boring Economics (v5.4).
file_names:
  - references/voice.md
  - references/evolution-log.md
  - references/evolution-log-archive.md
---

# Not Boring Economics — Public CLI & Laptop Sync Index (v5.4)

> **Invariants:** `AGENTS.md`. **Remote Wave 0–4 DAG:** `studio-brain/runbook/cycle.md`. Load skills **JIT** per wave below.

## 1. JIT Skill Map
| Area | Path | Scope |
| :--- | :--- | :--- |
| Roles & Gates S/A/B | `.agents/skills/nbe-studio-roles/SKILL.md` | 3-role firewall, Hybrid 1C, 1-call A/B Gate A, pre-dispatch promote |
| Track 1 SEC Filings | `.agents/skills/sec-10k-forensics/SKILL.md` | `$0` `edgartools` via `scripts/sec_audit.py` |
| Packaging & Thumbs | `.agents/skills/nbe-thumbnail-art/SKILL.md`, `nbe-yt-package` | 3-Axis Tuple, `qa_thumbnail.py --compare-ab`, `title.py` |
| Script & Voice | `.agents/skills/nbe-scriptwriter/SKILL.md`, `references/voice.md` | Spoken craft, `pronunciationOverrides`, calibrated `hookscore.py` |
| Gate S Critic | `.agents/skills/nbe-script-reviewer/SKILL.md` | Subagent-only rubric (skip in main agent) |
| TSX, Charts & 3D | `.agents/skills/nbe-visual-craft/SKILL.md`, `promoted-components.md` | `NbeSurfaceContext`, `EpisodeEditorialKit`, `DioramaEditorialLayer` |
| Critique Log | `references/evolution-log.md`, `references/evolution-log-archive.md` | Rolling recent critiques (EP01–EP20 archived verbatim) |

## 2. Public Pipeline CLI (`python3` / `node` / `view_file`)
- **Bootstrap:** `bash scripts/bootstrap_remote_env.sh` (missing apt/Python/Node deps, `ffmpeg-skill` outside Git, verifies 3-track `public/audio/nbe_studio/` + `sfx/`).
- **Wave 0:** `python3 scripts/session_brief.py --episode auto` (`< 3 KB` snapshot) | `python3 scripts/nbe_topic_scout.py --curated-fast --rnd-board out/rnd_outlier_board.jpg` | `python3 scripts/episode_timer.py start|mark|pause|resume|finish --episode <epXX>`
- **Wave 1:** `python3 scripts/sec_audit.py --ticker <T> --peers <P1,P2>` | `python3 scripts/qa_thumbnail.py --compare-ab <A> <B> --out-dir out/thumb_qa_<ep>` | `python3 scripts/broll_fetcher.py --mode search|trim` (`broll_1080p_crops.jpg`, `<= 40 MB`) | `python3 scripts/key_magenta_cutout.py`
- **Wave 2:** `python3 scripts/audit_script_craft.py --episode <epXX> --strict` | `python3 scripts/generate_episode_vo.py --episode <epXX> --phase synth --target all --workers 4` (`tts_pronunciation.py`, compact QA MP3s, `qa_diff_report.json`, ASR cache) | `--phase align` (`< 3s`) | `python3 scripts/srt_exporter.py` (EN-only `.en.srt`)
- **Wave 3–4:** `python3 scripts/scaffold_episode_tsx.py` | `python3 scripts/timeline_summary.py --episode <epXX>` (`< 2 KB`) | `python3 scripts/pre_flight_lint.py --episode <epXX> --pre-tts|--pre-still` | `python3 scripts/render_episode_stills.py --episode <epXX> --build` | `python3 scripts/closeout_episode.py promote|stage-metadata|finalize` | `node scripts/preflight-public-repo.js` (`0 leaks`) | `python3 scripts/pull_cloud_artifacts.py --proof-only --keep-cloud`

## 3. Laptop Sync & 4-Tab Sheet Hub
- Pull VPS-parked MP4s & clear VPS: `node scripts/sync-to-laptop.js --clean-vps`
- Sync 4-tab Hub Sheet (`Posting` blank): `node scripts/sync-sheet-episode.js --episode <epXX>` (`--sync-pipeline` refreshes queue)
- Emit `<= 2.5 KB` Remote dispatch card: `node scripts/next-remote-prompt.js [--general] [--copy]`
