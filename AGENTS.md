---
description: Always-on invariants for Not Boring Economics v5.4 — autopilot trigger, workspace/secret/YPP firewall, 3-gate hybrid critics, 4-wide Puck VO, 1-track nbe_studio BGM, visual firewall vs Blueprint Earth, pre-dispatch promote, and <=75-85m ratchet.
---

# Not Boring Economics — Studio Invariants (v5.4)

> Always-on invariants ONLY. Load wave playbooks JIT: `studio-brain/runbook/cycle.md` + `.agents/skills/` (`nbe-studio-roles`, `nbe-thumbnail-art`, `nbe-yt-package`, `sec-10k-forensics`, `nbe-scriptwriter`, `nbe-script-reviewer`, `nbe-yt-hooks`, `nbe-visual-craft`, `nbe-pipeline`).

## 0. Remote Autopilot Trigger (v5.4)
On any **Remote Antigravity (Neon XHigh)** produce prompt (e.g. `"lanjut buat episode berikutnya"`), execute `studio-brain/runbook/cycle.md`:
1. Pull `origin/main` + `studio-brain/`, run `bash scripts/bootstrap_remote_env.sh` + **`python3 scripts/session_brief.py --episode auto`** (`< 3 KB` snapshot — never read 367 KB raw state upfront).
2. Check Smart Queue Cap (`parkedCount < maxParkedEpisodes`), heal stale locks (`> 3h`), claim `activeSession`, start `episode_timer.py`, load skills **JIT per wave**.
3. Keep **autonomous self-evolution**: reusable components are craft tools (never templates); self-initiate **1 scoped `innovationBet`** every episode.

## 1. Workspace, Secrets & YPP Firewall (2025–2027)
- Stay strictly inside `NotBoringEconomics`; never touch `BlueprintEarth/`, `HarusnyaHorror/`, `Paijo/`, or their Sheets/VPS dirs.
- Keep secrets (`GEMINI_API_KEYS`, `PIXABAY_API_KEY`, `NBE_SHEET_ID`, `ARTIFACT_PASSPHRASE`) in untracked `.env`/host env only; never echo/commit raw values. Pass **`node scripts/preflight-public-repo.js` (`0 leaks`)** before EVERY push.
- **YPP:** Cite Track 1 (`sec_audit.py`), Track 2 (official macro/central bank/academic), or Track 3 (formal model + empirical baseline) URLs. Zero financial advice, zero fake people/events, bright daylight props only on sensitive topics (no war, weapons, dark cells, medical gore, partisan framing). Manual upload (`Posting` blank); Day 1 `22:00 WIB` Master, Day 2 `18:00 & 22:00 WIB` Short1/Short2 (Hybrid 3:1).

## 2. Fail-Closed 3-Gate Critics, 4-Wide `Puck` VO, 1-Track BGM & EN SRT
- **Unified Hybrid 1C (`nbe-studio-roles`):** Fresh-context `research` critic across ALL 3 gates (`R1: inherit` → `R2/R3: flash` delta + **Autonomous R3 Tiebreaker** on `0` Hard Objective Blockers):
  - **Gate S (Pre-TTS):** `audit_script_craft.py --strict` + `pre_flight_lint.py --pre-tts` + blind `>= 88` (`0` auto-fails) BEFORE TTS.
  - **Gate A (Pre-TSX):** 2 orthogonal R1 thumbs (`bgPalette` + `layoutGeometry` distinct) → `qa_thumbnail.py --compare-ab` (`gate_a_ab_board.png`) → 1-call Gate A (`>= 86`, `0` hard blockers) BEFORE `--install`.
  - **Gate B (Pre-Dispatch, VISUAL-ONLY):** Ban reading `.tsx`/`.ts`; `pre_flight_lint.py --pre-still` (`0` errors) + `tsc` + stills `--build` → R1 `inherit` (`>= 90`) / R2 `flash` `--only` delta + `PROMOTE | EPISODE_ONLY | KILL`.
- **Strict `Puck` VO (`9` Calls/Ep, 4-Wide):** `Puck` on `gemini-3.8-flash-tts` ONLY (`--workers 4`, fail-closed, **0 fallback**; if 13 keys exhaust, STOP, keep WAVs, release lock, wait `15:00 WIB`). Separate display text (`.ai`) from spoken overrides via `tts_pronunciation.py` (ban `dot-AI` in captions/SRT). Lock 16:9 `~192 WPM` (`180–204`, spread `<= 12`, adj `<= 10`, `0.88–1.12×`) & 2 standalone Shorts (`125–155w`, `<= 6` nums, `1–2` pauses, true loop, 0 promo outros; `Teaser1` retired) `~180 WPM`. Audit `qa_diff_report.json` + 9 QA MP3s via `view_file` before `--phase align`.
- **1-Track BGM & Broadcast:** Lock **1 continuous BGM track** across all 7 chapters (`bgmMode="master"`, `bgmUnderVoVol=0.28`, `bgmActCount == 1`), rotating `public/audio/nbe_studio/` (`market_a → forensic_a → market_b`; ban `tension_a/b`, retired tracks, `nbe_grooves`). **EN-only `.en.srt`** (never `.id.srt`; 0 burned-in 16:9 subs). Dual-stage `alimiter` + `ebur128` (`-14 ± 1 LUFS`, `<= -1.0 dBTP`).

## 3. Visual Firewall, Pre-Dispatch Promote & Speed Ratchet (`<= 75–85m`)
- **Firewall vs Blueprint Earth:** NBE owns **Cream (`#FAFAF7`)**, **Ink (`#111111`)**, **Signal Red (`#D7261E` / `#FF625B` dark `accentText`)** + registration marks (`NbeSurfaceContext`). **NEVER cyanotype blue (`#1456A6`/`#0E2A4D`), CAD arrows, CSS `blur()`, or 2D gold** (gold strictly 3D coins in `IsoDiorama`).
- Daylight B-roll `>= 25%` (`<= 40 MB`, `broll_1080p_crops.jpg`), Bright Studio 3D (`luma >= 165`, `DioramaEditorialLayer`), DOM `<RedPenWrap>`, 3-Axis Thumb Tuple (avoid last 3 `bgPalette` + last 2 `layoutGeometry`).
- Run `closeout_episode.py promote` **BEFORE** push on `PROMOTE`. Dispatch 1 `render-episode.yml`, watch via 1 background `gh run watch --exit-status --interval 30` (stage metadata while rendering), pull `--proof-only --keep-cloud`, view 3 QA sheets, close via `closeout_episode.py finalize --archive-broll --push` (`main < 90 MB`, `<= 75–85m`).
