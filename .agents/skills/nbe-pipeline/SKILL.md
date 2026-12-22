---
name: nbe-pipeline
description: Production playbook v2 for Not Boring Economics — energetic global English forensic business-model & everyday economics documentaries using Hybrid Forensic Receipt v2, daylight Full-HD B-roll, DOM-anchored roughjs red-pen marks, Nano Banana cutouts, Bright Studio 3D IsoDiorama (RoomEnvironment + ACESFilmic + Edges), energetic Gemini TTS + tts_polish + read_file audio QA, CC0 audio beds, faster-whisper word timestamps, automated pacing/luma audit, and YPP-safe governance.
---

# Not Boring Economics — Production Playbook (v2)

## 1. Identity & Workspace
- **Channel:** `Not Boring Economics` (`@NotBoringEconomics`)
- **Workspace:** `D:\Project\Facebook\NotBoringEconomics` (isolated from BlueprintEarth / HarusnyaHorror / Paijo)
- **Production Hub Sheet:** `NBE_SHEET_ID` in untracked `.env` (tabs: `Dashboard`, `Content Library`, `Topic Pipeline`)
- **Pillars:** (a) Business-model teardowns ("How X actually makes money"), (b) Everyday economics ("Why X costs so much")
- **Locked Fonts:** `Fraunces` (serif), `Oswald` (condensed display for Brand Kit & Thumbnails), `JetBrains Mono` (receipt/10-K), `Caveat` (hero red-pen marker), `Inter` (UI)

## 2. Production Workflow v2 (Per Episode)
1. **Research & Primary Sources (`data/<ep>_sources.md`):**
   - Verify every number against Form 10-K / 20-F / SEC / official IR / reputable press. Record URLs & exact quotes.
   - Ensure catchy titles match filings accurately.
2. **Script & Hook Packaging (`data/<ep>_script.md`):**
   - Pick a hook formula from `.agents/skills/nbe-yt-hooks/hooks.json`.
   - Write crisp, energetic, conversational sentences (NO choppy vocative commas). Pair title + thumbnail via `.agents/skills/nbe-yt-package/`.
3. **Real Daylight Full-HD B-Roll (`scripts/broll_fetcher.py`):**
   - Fetch `>= 6` commercial-safe 1080p clips (`$0`: Pixabay Video / Wikimedia / Internet Archive, auto `cropdetect`, anti-AI-slop filter) into `public/media/<ep>/broll/`.
   - Grade crisp bright daylight (`eq=contrast=1.05:saturation=1.08:brightness=0.02`) — NEVER dark navy filters.
   - Inspect candidate contact sheet via `read_file` before trimming.
4. **Cutouts, Bespoke Thumbnail Art & Real CC0 Audio (`scripts/prep_nbe_cutouts.py`, `scripts/key_magenta_cutout.py`, `scripts/audio_cc0_fetcher.py`):**
   - Text-free studio macro objects on `#00FF00` (or **pure `#FF00FF` hot-magenta** whenever the subject contains green such as `$100` bills!) via Nano Banana -> spill-suppressed RGBA PNG + 50/50 light/dark halo QA sheet inspected via `read_file`.
   - Generate **bespoke text-free Nano Banana thumbnail hero artwork** (0% AI text/letters/logos) matching the rotated `NBEThumbnailV2` archetype (`VisualMetaphorHero`, `ZineCollageDepth`, `BigNumberDepthSandwich`) + optional `#FF00FF` foreground cutout for Z-depth sandwiching.
   - Fetch CC0 ambience/foley (`nbe-retail` preset) into `public/audio/cc0_bank/` and build rich rhythmic underscore + foley (`scripts/build_nbe_audio_v2.py`). Verify manifest titles & listen via `read_file`.
5. **Energetic Voiceover + Polish + Mandatory `read_file` Audio QA:**
   - Synthesize with ONE locked Gemini TTS voice & model (`gemini-3.8-flash-tts`) via `scripts/gemini_tts_pool.py` (8-key rotation, energetic `~180 WPM` investigative storyteller prompt).
   - Run `py scripts/tts_polish.py <in.wav> <out.wav> --tempo 1.10 --max-silence 0.25` (hard cap `atempo <= 1.18`).
   - **LISTEN to the polished WAV directly via `read_file`** before rendering any video frame.
   - Extract word timestamps via `py scripts/word_timestamps.py <audio> <out.json>` (CPU `base.en` int8, ffmpeg-decoded).
6. **Visual Assembly (v2 Anti-Boring Engine):**
   - Cold open `0–5s`: `SplitFootageDesk` (`mode="fullbleed"`) + kinetic `Fraunces`/`Caveat` hook (zero blank-paper open).
   - Annotations: **ALWAYS `<RedPenWrap>`** DOM-anchored inside target rows/text (BAN hardcoded screen coords).
   - Data & Scale: `ThermalReceipt`, `PnLStatement` (`DynamicLedgerFocus` + `AnimatedNumberRoll`), `VisualScaleGrid`, `MarkerChart`, `SplitFootageDesk` (`fullbleed`/`split`/`polaroid`), `MultiAngleShotDirector` (`< 5.5s` ceiling).
   - 3D Set-Piece (`<= 2`/ep): `IsoDiorama` with `SceneRendererSetup3D` (`RoomEnvironment` + `ACESFilmic` + `PCFSoftShadowMap`), `<Edges />`, bright `#FAFAF7` palette (`mean_luma >= 165`), 2-stage camera sweep, and deterministic 3D-projected callouts.
   - Audio Mix: `CinemaAudioBedNBE` with ducking + `0.5–0.8s` pre-punchline silence dips.
7. **Pre-Render Gate, Bespoke Thumbnails, Render, Master & Audits:**
   - `npx tsc --noEmit` (0 errors) -> `npx remotion bundle src/index.ts --out-dir out/shared_bundle`.
   - Composite episode thumbnails via `src/components/nbe/NBEThumbnailV2.tsx` (0–4 words, bottom-right `140x44px` clear, zero flat CSS boxes) -> render `EpXX_Thumb_*.png` + `320px` mobile feed QA sheet + `Brand` QA (`140/64/40/28px` Light/Dark circle crops). Inspect ALL stills & thumbnails via `read_file`.
   - Local preview: `npx remotion render out/shared_bundle <CompId> out/<raw>.mp4 --gl=angle --concurrency=2`.
   - Full 12–16 min episodes (Milestone 2+): GitHub Actions parallel matrix (`.github/workflows/render-episode.yml`).
   - Master with `py scripts/master_v5_singlepass.py` (`-14 LUFS`, `<= -1.0 dBTP`, BT.709, YT `0 failed`).
   - Audit with `py scripts/tempo.py <final.mp4>` AND `py scripts/audit_nbe_pacing.py <final.mp4>` (must print `PASS`).
8. **Post-Publish Review & Evolution:**
   - Analyze Studio retention CSV using `.agents/skills/nbe-yt-retention/`.
   - Log mandatory **4-Pillar Self-Critique** below AND in Engram (`topic_key: "pipeline/nbe-evolution"`).

## 3. Continuous Evolution Log
| Build | Duration / Speed | What Looked Weak | Concrete Upgrade | Next Upgrade |
| :--- | :--- | :--- | :--- | :--- |
| **Ep01 Milestone 1 Preview (`72.0s`, 2160f)** | Local `--gl=angle --concurrency=2`: `352.2s` (`5m52s`), master `168.3s` (`55.25 MB`, `-14.5 LUFS`, `-2.7 dBTP`, YT `0 failed`) | (1) `Charon` `134 WPM` sleepy lecture VO; (2) Hardcoded `RedPenCircle` screen coords clipped `$65.00` & `$5,060`; (3) `IsoDiorama` murky/muddy gold (`metalness` with ZERO `RoomEnvironment`); (4) `0s` real footage + 60–75% blank white voids + `tempo.py` quiet holds at `29.1–45.2s`, `53.5–70.7s`; (5) Flat sine-wave BGM; (6) White-on-white 1:1 logos disappeared in Light Mode; (7) `"Read Line Three."` clipped top safe margin. | Hybrid Forensic Receipt look locked, `Fraunces`+`JetBrains Mono`+`Caveat`+`Inter` loved, `faster-whisper` ffmpeg decode working, spill-suppressed cutouts clean. | **Milestone 1.5 Overhaul (completed below).** |
| **Ep01 Milestone 1.5 Overhaul (`58.0s`, 1740f)** | Local `--gl=angle --concurrency=2`: `351s` (`5m51s`), master `101.1s` (`74.04 MB`, `-14.5 LUFS`, `-2.8 dBTP`, YT `0 failed`). `audit_nbe_pacing.py`: **ALL 5 GATES PASS** (`cutsInFirst30s=8`, `isoDioramaLuma=211.23`, `deadAir=[]`, `brollClips=7`, `brollCoverage=37.3%`). `tempo.py`: median changed area `4.5%`, `>=8%` in `30.2%`, cold open `65.2%`. | **4-Pillar Self-Critique:** (1) **Visual:** `broll_01_warehouse` has tiny `"IYI FIYAT"` shelf tag at left edge; Beat 2 receipt enters slightly late (brief blank right half at `2.43s`); Beat 12 `cardSlamFrame=16` leaves empty right card for ~`0.5s` (`40.57s`). (2) **Audio/Pacing:** `tempo.py` flags brief holds at `13.7–16.7s`, `18.8–22.0s`, `52.1–56.7s` (paper beats + outro); `master` warns `subtitles: none`. (3) **Narrative/Hook:** Energetic `Puck` `203 WPM` + 118 BPM stereo groove + 3 silence dips hit way harder than `Charon` `134 WPM`; full Ep01 should expand narrative arc past receipt hook into real warehouse unit economics + risks. (4) **Production Speed:** Local `5m51s`/min means full 12–16 min episodes MUST use GitHub Actions parallel matrix render. | Locked `Puck` (`gemini-3.8-flash-tts`, `tempo=0.99`, `max_silence=0.30`), 118 BPM layered BGM + 7 foley WAVs, 7 daylight 1080p B-roll clips (`35.01 MB`), DOM-anchored `<RedPenWrap>` (`132% x 144%` ellipse + `non-scaling-stroke`), Bright Studio 3D `IsoDiorama v2` (`RoomEnvironment` + `<Edges />` + 3D-projected leaders, `luma 211.23`), 3 solid-anchor logos (`Obsidian`, `SignalRed`, `MoneyForest`) QA'd down to `28px`, `Ep01_Thumb_A/B_v2`, `audit_nbe_pacing.py`. | **Full Episode 01 (`12–15 min`):** (a) Swap `broll_01_warehouse` for US-signage aisle clip; (b) pre-start Beat 2 receipt (`printStartFrame=-4`) & Beat 12 card slam (`cardSlamFrame=6`); (c) add animated word-synced caption/SRT track (`--srt`); (d) move full-episode renders to `.github/workflows/render-episode.yml` parallel matrix after user picks logo & thumbnail. |
