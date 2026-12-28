---
name: nbe-pipeline
description: Production playbook v3 for Not Boring Economics — Market-First high-view topic scouting, SEC Form 10-K forensics, reusable Asset Vault, pre-flight linting, energetic Puck VO + active gemini-3.8-flash SRT, Hybrid Forensic Receipt visual engine, unified single cloud matrix dispatch (16:9 + 9:16), post-mastered ebur128 QA, production telemetry, GitHub Release media vaulting, and 4-tab Google Sheet sync.
---

# Not Boring Economics — Production Playbook (v3)

## 1. Identity & Workspace
- **Channel:** `Not Boring Economics` (`@NotBoringEconomics`, global English YouTube & Facebook)
- **Workspace:** `D:\Project\Videos Production\NotBoringEconomics` (isolated from BlueprintEarth / HarusnyaHorror / Paijo)
- **Production Hub Sheet:** `NBE_SHEET_ID` in untracked `.env` (4 tabs: `Dashboard`, `Content Library`, `Topic Pipeline`, `Production Telemetry`)
- **Asset Vault & Registry:** `data/asset_vault.json`, `data/episode_registry.json`
- **Evolution Log:** [references/evolution-log.md](references/evolution-log.md)
- **Locked Fonts:** `Fraunces` (serif), `Oswald` (condensed display for Brand Kit & Thumbnails), `JetBrains Mono` (receipt/10-K), `Caveat` (hero red-pen marker), `Inter` (UI)

## 2. End-to-End Production Workflow v3 (Target `<= 85m` Combined Cycle)

### Step 0 — 4-Pillar Curated Slate & Market-First Visual R&D Scout (Mandatory)
1. Start telemetry timer: `py scripts/episode_timer.py start --episode epXX`.
2. Run live scout + outlier board: `py scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --mine-hooks --rnd-board out/rnd_outlier_board.jpg`.
   - Reads `data/curated_slate.json` (`2 Non-Company : 1 Company Forensics` across 4 pillars: `Company Forensics`, `Everyday Paradox`, `Wild Money & History`, `Economic Thought Experiments`). If `curatedAssignment` is present and `mode === "curated"`, honor that slot while still inspecting `out/rnd_outlier_board.jpg` for visual R&D.
   - On `auto_scout_company` slots, pulls 14 verified Tier-1 economics/business YouTube RSS feeds + Google Trends US + Reddit ranked by `35% Velocity + 25% RPM + 20% SEC Checkability + 20% Visual Forensic Potential` with `data/episode_registry.json` anti-duplication.
3. Validate chosen title + thumbnail text (`0–4` words, zero title duplication) via `.agents/skills/nbe-yt-package/title.py`.
4. Optional on Remote Linux: supplement social sentiment with `last30days-skill` installed outside the repo.

### Step 1 — Primary Source Forensics (3 Tracks) + Parallel Gate A R1 Thumbnails
- Call `py scripts/episode_timer.py mark --episode epXX --phase sec_research`.
- Execute the episode's assigned evidence track and save exact figures, quotes, and URLs to `data/<ep>_sources.md`:
  - **Track 1 (`Company Forensics`):** Follow `.agents/skills/sec-10k-forensics/SKILL.md` (`edgartools`, `$0`) for Form 10-K / 10-Q / 20-F.
  - **Track 2 (`Everyday Paradox` / `Wild Money & History`):** Official macro/institutional records (BLS, FRED, Central Bank archives, IMF/World Bank, Congressional hearings, DOC commissary sheets, peer-reviewed papers).
  - **Track 3 (`Economic Thought Experiments`):** Formal economic model/mechanism paired with real empirical baseline data & historical precedent (zero partisan politics).
- **Parallel Thumbnail Kickoff:** While primary research runs (once `out/<ep>_rnd_brief.json` is locked), generate **2 contrasting Nano Banana thumbnail candidates in parallel**, run `scripts/qa_thumbnail.py` on both, discard the weaker locally, and clear **Gate A Blind Critic** (`Model: "inherit"`, VISUAL-ONLY) BEFORE TSX assembly.
- Separate primary audited/official figures from press commentary, and enforce any `yppGuardrail` from `data/curated_slate.json`.

### Step 2 & 3 (Overlapped Parallel Pre-Prod Wave) — Script, Puck VO + Concurrent B-Roll & Cutouts (`<= 40 MB`)
- `py scripts/episode_timer.py mark --episode epXX --phase script_vo`.
- Draft **both** 16:9 chapters (`data/<ep>_chapters.json`, `1,900–2,800` words) and 9:16 vertical pack (`data/<ep>_verticals.json`, **`2` Standalone Shorts (`short1`, `short2`), `100–175` words each — `Teaser1` retired on `EP14+`**) in one pass using `.agents/skills/nbe-yt-hooks/hooks.json` and [references/voice.md](references/voice.md). **Ban `"— Launch Teaser"`** on Short titles — use standalone concrete-paradox hooks (`<= 65` chars).
- Score the Ch01 opening sentence via `py .agents/skills/nbe-yt-hooks/hookscore.py --hook "..."` (check `CURIOSITY`/`STAKES` before numbers), then run a **selective `humanizer` Pass-2** (§1,2,3,4,6,8,12,15 ONLY — keep contractions `>= 60%`, `12–18w` sentences, and `but/therefore` tension; never flatten into Wikipedia prose).
- Run static gate: `py scripts/pre_flight_lint.py --episode epXX --pre-tts` (checks UTF-8 BOM, word counts, zero financial-advice phrases, Spoken-Ear `avgW`/`emDash`/`contractions`/`numsFirst60w`, zero `"Launch Teaser"` suffix on EP12+).
- **Parallel Execution:** Launch `scripts/gemini_tts_pool.py` (STRICT locked voice `Puck`, `gemini-3.8-flash-tts`, zero fallback to `edge-tts`/`lite-tts` — if all keys exhaust, STOP, keep cached WAVs, release lock, wait for `15:00 WIB` reset) in the background while **simultaneously**:
  - Checking `data/asset_vault.json` FIRST (`public/audio/nbe_studio/` 3-track user-curated full-groove CC0 bank `v5.3`: `bgm_nbe_market_a.mp3` *Funkeriffic*, `bgm_nbe_forensic_a.mp3` *Gotta Keep On Movin*, `bgm_nbe_market_b.mp3` *Take the Ride* — **`EP23+`: strictly 1 continuous track across all 7 chapters**, rotated cross-episode via `bgmActs`, never banned `bgm_nbe_tension_a/b`, retired `forensic_b/payoff_a/payoff_b`, or legacy `nbe_grooves`; `public/audio/sfx/`, `public/media/nbe/` cutouts, reusable TSX/3D components).
  - Running `scripts/broll_fetcher.py --mode search` (auto-filters `asset_vault.json` banned Pixabay IDs & renders sharp `640×360` candidate contact sheets) and generating any new hero cutouts on `#FF00FF` magenta (`scripts/key_magenta_cutout.py`).
- Once TTS finishes (two-stage post-trim `polish_adaptive_audio` locking 16:9 to steady `~192 WPM` `0.88–1.12×` with `<= 12 WPM` chapter spread and Shorts to `~180 WPM` `0.88–1.08×`), **LISTEN to every WAV/MP3 via `read_file`**, extract word timestamps (`startSec`/`endSec` via `scripts/word_timestamps.py`), and generate subtitles via `scripts/srt_exporter.py` (`gemini-3.8-flash` default chain).
- `py scripts/episode_timer.py mark --episode epXX --phase broll` — run `scripts/broll_fetcher.py --mode trim` (auto-lifts indoor clips `< 105` luma, auto-steps CRF `21 -> 23 -> 25` to stay `<= 40 MB`, and auto-emits `out/<ep>_broll_verify.jpg` with 3 frames @ 20%/50%/80% at `640×360`). Visually inspect `out/<ep>_broll_verify.jpg` via `read_file` for zero non-English signage BEFORE writing TSX.

### Step 4 — Visual Assembly, Pre-Still Lint & Persistent-Browser Stills / Gate B QA
- `py scripts/episode_timer.py mark --episode epXX --phase tsx`.
- Assemble 16:9 chapters + 9:16 verticals in `src/episodes/<ep>/`:
  - Cold open `0–5s`: real daylight footage + kinetic `Fraunces`/`Caveat` hook (zero blank-paper open).
  - DOM-anchored `<RedPenWrap>` ONLY (zero hardcoded screen coords; never wrap `> 18` chars or `>= 3` words in `mode="circle"` — use `underline`/`highlighter`).
  - Bright Studio 3D (`mean_luma >= 165`, `RoomEnvironment` + `<Edges />` + `<shadowMaterial />`), mounting `DioramaEditorialLayer` (ledger grid + timed `Caveat` spidol notes/arrows + `roughjs` markers + 3D cutout sticker + floating mini-chart/stamp + mid-beat 3D action) on every `> 6s` diorama hold; pass `bgmMode="master"` on every 16:9 chapter `<CinemaAudioBedNBE>`; `ForensicStamp width <= 680` on 9:16.
  - Alternate high-contrast surfaces (B-roll / crimson / ink / paper) so every cut triggers `< 4.0s` on 9:16.
  - Follow `.agents/skills/nbe-visual-craft/SKILL.md` (v4): pick the right chart (`MarkerChart`, `MarkerLineChart`, `MarkerWaterfallChart`, `MarkerDonutChart`, `MarkerSplitBar`, `MarkerFlowDiagram`), add `>= 2` tactile `NBETransitions.tsx` wipes + `CutoutStage` + `EvidenceHighlightCard` + `DeskCameraCanvas`, max `1 hero + 1 annotation` per beat, zero plain-text slides.
- `py scripts/episode_timer.py mark --episode epXX --phase stills_qa`.
- Run: `py scripts/pre_flight_lint.py --episode epXX --pre-still` (exit `0`) → `npx tsc --noEmit` → `py scripts/render_episode_stills.py --episode epXX --build` (uses persistent-browser `scripts/render_stills_batch.mjs`; `--only` auto-refreshes matching `--extra` stills) → pass **Gate B Blind Critic** (R1 `Model: "inherit"` VISUAL-ONLY; R2/R3 delta re-check ONLY uses `Model: "flash"`).

### Step 5 — Single Unified Cloud Render Dispatch & Broadcast QA
- `node scripts/preflight-public-repo.js` (must be `0 leaks`) → commit & push episode source/assets.
- `py scripts/episode_timer.py mark --episode epXX --phase cloud_dispatch`.
- Trigger **ONE** combined `.github/workflows/render-episode.yml` run passing both `master_chapters` and `teasers=EpXXShort1Vertical,EpXXShort2Vertical` (`Teaser1` retired on `EP14+`; `--concurrency=3` on `render-matrix`, automatic `asset-vault-<ep>` B-roll restore on archived re-renders, `master_v5_singlepass.py --bgm-timeline` seamless 1-track continuous master BGM on `EP23+`, `--x264-preset superfast` on `master-16x9` & `master-teasers`, dual-stage lookahead `alimiter` `192 kHz 0.58 + 48 kHz 0.70, latency=1`, post-mastered `ebur128` gate `output_tp <= -1.0 dBTP`).
- On completion: `py scripts/episode_timer.py mark --episode epXX --phase cloud_done` → pull lightweight `3` proof sheets (Master + Short1 + Short2; `--proof-only --keep-cloud` in Remote) or encrypted artifacts locally via `scripts/pull_cloud_artifacts.py` → inspect proof sheets & manifests.

### Step 6 — Telemetry Close, 4-Tab Sheet Sync, Media Vault Archive & Self-Critique
- Use `py scripts/episode_timer.py pause --episode epXX` / `resume --episode epXX` whenever pausing for user wait or idle gaps; finalize timing: `py scripts/episode_timer.py finish --episode epXX --cloud-sec <sec> --tempo-median <pct> --lufs <lufs> --true-peak <tp> --top-bottleneck "..." --upgrade-note "..." --apply` (records `activeCycleMinutes`, `pausedMinutes`, and backward-compatible `totalCycleMinutes`).
- Sync 4-tab Sheet (laptop): `node scripts/sync-sheet-episode.js --episode epXX` (`Link Live / Posting` stays blank for manual upload!).
- Archive finalized raw B-roll out of `main`: `gh workflow run archive-broll-vault.yml -R syntheticae/not-boring-economics -f episode=epXX` (or local fallback `py scripts/archive_episode_media.py archive --episode epXX --prune`).
- Run mandatory 4-Pillar Self-Critique → append to `references/evolution-log.md` + Engram (`project: "facebook"`, `topic_key: "pipeline/nbe-evolution"`).
- Run `node scripts/preflight-public-repo.js` (`0 leaks`), commit & push cleanly.

## 3. Remote Environment Bootstrap
On any fresh Linux Remote Antigravity container, run:
```bash
bash scripts/bootstrap_remote_env.sh
```
This installs only missing `ffmpeg`/Chromium libs, `numpy`/`pillow`/`faster-whisper`/`edgartools`, `node_modules`, and lightweight `ffmpeg-skill` `scripts/` outside the repo (`0 KB` Git bloat).
