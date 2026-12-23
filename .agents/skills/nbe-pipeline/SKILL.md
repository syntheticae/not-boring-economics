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

### Step 1 — Primary Source Forensics (3 Tracks)
- Call `py scripts/episode_timer.py mark --episode epXX --phase sec_research`.
- Execute the episode's assigned evidence track and save exact figures, quotes, and URLs to `data/<ep>_sources.md`:
  - **Track 1 (`Company Forensics`):** Follow `.agents/skills/sec-10k-forensics/SKILL.md` (`edgartools`, `$0`) for Form 10-K / 10-Q / 20-F.
  - **Track 2 (`Everyday Paradox` / `Wild Money & History`):** Official macro/institutional records (BLS, FRED, Central Bank archives, IMF/World Bank, Congressional hearings, DOC commissary sheets, peer-reviewed papers).
  - **Track 3 (`Economic Thought Experiments`):** Formal economic model/mechanism paired with real empirical baseline data & historical precedent (zero partisan politics).
- Separate primary audited/official figures from press commentary, and enforce any `yppGuardrail` from `data/curated_slate.json`.

### Step 2 — Script, Pre-TTS Lint, Unified VO & Active SRT
- `py scripts/episode_timer.py mark --episode epXX --phase script_vo`.
- Draft **both** 16:9 chapters (`data/<ep>_chapters.json`, `1,900–2,800` words) and 9:16 vertical pack (`data/<ep>_verticals.json`, `1 Teaser + 2 Standalone Shorts`, `100–175` words each) in one pass using `.agents/skills/nbe-yt-hooks/hooks.json`.
- Run static gate: `py scripts/pre_flight_lint.py --episode epXX --pre-tts` (checks UTF-8 BOM, word counts, zero financial-advice phrases).
- Synthesize all VO via `scripts/gemini_tts_pool.py` (STRICT single locked voice `Puck`, `gemini-3.8-flash-tts`; zero fallback to `edge-tts` or `gemini-3.8-flash-lite-tts` — if all keys exhaust, STOP, keep cached WAVs, release lock, and wait for the `15:00 WIB / 00:00 PST` daily reset), polish via `scripts/tts_polish.py`, **LISTEN to every WAV/MP3 via `read_file`**, extract word timestamps (`startSec`/`endSec` via `scripts/word_timestamps.py`), and generate subtitles via `scripts/srt_exporter.py` (`gemini-3.8-flash` default chain).

### Step 3 — Asset Vault Reuse & Screened Daylight B-Roll (`<= 40 MB`)
- `py scripts/episode_timer.py mark --episode epXX --phase broll`.
- Reuse shared assets from `data/asset_vault.json` FIRST (`public/audio/nbe_grooves/`, `public/audio/sfx/`, `public/media/nbe/` cutouts, `IsoDiorama`, `CashFloatDiorama`, `VerticalEditorialKit`).
- Fetch only needed new 1080p daylight B-roll via `scripts/broll_fetcher.py`. Inspect candidate contact sheets via `read_file` for **non-English signage and clear macro subjects** (`broll_02_cart.mp4`, `broll_12_grill.mp4`, `broll_11_rotisserie.mp4` banned!). Trim active episode B-roll to **`<= 40 MB`**.
- Generate any new hero cutouts on `#FF00FF` magenta (for green subjects like `$100` bills) via `scripts/key_magenta_cutout.py` and verify 50/50 light/dark halo sheets via `read_file`.

### Step 4 — Visual Assembly, Pre-Still Lint & Stills/Thumbnail QA
- `py scripts/episode_timer.py mark --episode epXX --phase tsx`.
- Assemble 16:9 chapters + 9:16 verticals in `src/episodes/<ep>/`:
  - Cold open `0–5s`: real daylight footage + kinetic `Fraunces`/`Caveat` hook (zero blank-paper open).
  - DOM-anchored `<RedPenWrap>` ONLY (zero hardcoded screen coords).
  - Bright Studio 3D (`mean_luma >= 165`, `RoomEnvironment` + `<Edges />`), `ForensicStamp width <= 680` on 9:16.
  - Alternate high-contrast surfaces (B-roll / crimson / ink / paper) so every cut triggers `< 4.0s` on 9:16.
  - Follow `.agents/skills/nbe-visual-craft/SKILL.md` (v4): pick the right chart (`MarkerChart`, `MarkerLineChart`, `MarkerWaterfallChart`, `MarkerDonutChart`, `MarkerSplitBar`, `MarkerFlowDiagram`), add `>= 2` tactile `NBETransitions.tsx` wipes + `CutoutStage` + `EvidenceHighlightCard` + `DeskCameraCanvas`, max `1 hero + 1 annotation` per beat, zero plain-text slides.
  - Generate bespoke 16:9 episode thumbnail directly via Nano Banana (`image-generator`) following `.agents/skills/nbe-thumbnail-art/SKILL.md` (rotate across 6 visual families & 4 geometries, Pass-2 solidness, `0%` title overlap via `title.py`, never repeat color/motif within 3 episodes), verify `1280×720` + `160×90` + `140×44` safe zone via `scripts/qa_thumbnail.py` + `read_file`, then install with `--install`.
- `py scripts/episode_timer.py mark --episode epXX --phase stills_qa`.
- Run: `py scripts/pre_flight_lint.py --episode epXX --pre-still` → `npx tsc --noEmit` → render beat stills + thumbnails (`320x180` & `160x90` mobile scale) → inspect EVERY still via `read_file`.

### Step 5 — Single Unified Cloud Render Dispatch & Broadcast QA
- `node scripts/preflight-public-repo.js` (must be `0 leaks`) → commit & push episode source/assets.
- `py scripts/episode_timer.py mark --episode epXX --phase cloud_dispatch`.
- Trigger **ONE** combined `.github/workflows/render-episode.yml` run passing both `master_chapters` and `teasers` (`--x264-preset veryfast`, `alimiter=limit=0.62:attack=0.1:release=40`, post-mastered `ebur128` gate `output_tp <= -1.0 dBTP`).
- On completion: `py scripts/episode_timer.py mark --episode epXX --phase cloud_done` → pull encrypted artifacts via `scripts/pull_cloud_artifacts.py` → inspect proof sheets + run `scripts/tempo.py` & `scripts/audit_nbe_pacing.py` (target `tempo` median `>= 2.5%`, `5/5 PASS`).

### Step 6 — Telemetry Close, 4-Tab Sheet Sync, Media Vault Archive & Self-Critique
- Finalize timing: `py scripts/episode_timer.py finish --episode epXX --cloud-sec <sec> --tempo-median <pct> --lufs <lufs> --true-peak <tp> --top-bottleneck "..." --upgrade-note "..." --apply`.
- Sync 4-tab Sheet: `node scripts/sync-sheet-episode.js --episode epXX` (`Link Live / Posting` stays blank for manual upload!).
- Archive finalized raw B-roll out of `main`: `py scripts/archive_episode_media.py archive --episode epXX --prune`.
- Run mandatory 4-Pillar Self-Critique → append to `references/evolution-log.md` + Engram (`project: "facebook"`, `topic_key: "pipeline/nbe-evolution"`).
- Run `node scripts/preflight-public-repo.js` (`0 leaks`), commit & push cleanly.

## 3. Remote Environment Bootstrap
On any fresh Linux Remote Antigravity container, run:
```bash
bash scripts/bootstrap_remote_env.sh
```
This installs only missing `ffmpeg`/Chromium libs, `numpy`/`pillow`/`faster-whisper`/`edgartools`, `node_modules`, and lightweight `ffmpeg-skill` `scripts/` outside the repo (`0 KB` Git bloat).
