---
name: nbe-pipeline
description: Production playbook for Not Boring Economics — global English 12-18 min forensic business-model & everyday economics documentaries using Hybrid Forensic Receipt house look, word-synced roughjs red-pen marks, Nano Banana cutouts, Three.js isometric dioramas, Gemini TTS ('The Auditor'), faster-whisper timestamps, single-pass FFmpeg mastering, and YPP-safe governance.
---

# Not Boring Economics — Production Playbook

## 1. Identity & Workspace
- **Channel:** `Not Boring Economics` (`@NotBoringEconomics`)
- **Workspace:** `D:\Project\Facebook\NotBoringEconomics` (isolated from BlueprintEarth / HarusnyaHorror / Paijo)
- **Production Hub Sheet:** `NBE_SHEET_ID` in untracked `.env` (tabs: `Dashboard`, `Content Library`, `Topic Pipeline`)
- **Pillars:** (a) Business-model teardowns ("How X actually makes money"), (b) Everyday economics ("Why X costs so much")

## 2. Production Workflow (Per Episode)
1. **Research & Primary Sources (`data/<ep>_sources.md`):**
   - Verify every number against Form 10-K / 20-F / SEC / official IR / reputable press. Record URLs & exact quotes.
   - Check title accuracy — never let a catchy title contradict the filing!
   - Optional VPS trend scan: `<vps-worker-dir>/last30days` (free sources only).
2. **Script & Hook Packaging (`data/<ep>_script.md`):**
   - Pick a hook formula from `.agents/skills/nbe-yt-hooks/hooks.json`.
   - Write for natural spoken flow ("The Auditor" voice — calm, dry, witty; NO choppy vocative commas).
   - Pair title + thumbnail using `.agents/skills/nbe-yt-package/`.
3. **Cutouts & Visual Assets (`scripts/prep_nbe_cutouts.py`):**
   - Generate text-free studio macro objects on solid `#00FF00` via Nano Banana (`image-generator`).
   - Spill-suppress & matte to transparent RGBA PNG; inspect 50/50 light/dark halo QA sheet.
   - Use max 1–2 `IsoDiorama` set-pieces per full episode (`dpr={1}`, NO HDRI/ContactShadows/bloom).
4. **Voiceover + Word Timestamps:**
   - Generate VO via `scripts/gemini_tts_pool.py` (8-key rotation, ONE locked voice for The Auditor; Kokoro deferred/emergency EN only — never mix voices inside one video).
   - Extract word-level timestamps with `py scripts/word_timestamps.py <audio> <out.json>` (CPU `base.en` int8, ffmpeg-decoded to avoid PyAV mismatch).
   - Anchor every `RedPenCircle`, `RedPenStrike`, `RedPenArrow`, and `PhotoCutout` drop to exact spoken word frames.
5. **Pre-Render Still QA Gate:**
   - `npx tsc --noEmit` (0 errors) → `npx remotion bundle src/index.ts --out-dir out/shared_bundle`.
   - Render still per beat + `EpXX_Thumb_A/B.png` (check bottom-right 320px clear + 320px downscale legibility).
   - Inspect every still via `read_file` and fix layout/alignment before full video render.
6. **Render, Master & Pacing Audit:**
   - Local preview: `npx remotion render out/shared_bundle <CompId> out/<raw>.mp4 --gl=angle --concurrency=2`.
   - Milestone 2 full episodes: switch to GitHub Actions parallel matrix (`.github/workflows/render-episode.yml`).
   - Master with `py scripts/master_v5_singlepass.py` (`-14 LUFS`, `<= -1.0 dBTP`, BT.709).
   - Check pace with `py scripts/tempo.py <final.mp4>` and fix slow holds (`> 7.5s`).
7. **Post-Publish Review & Evolution:**
   - Analyze Studio retention CSV using `.agents/skills/nbe-yt-retention/`.
   - Log mandatory **4-Pillar Self-Critique** below AND in Engram (`topic_key: "pipeline/nbe-evolution"`).

## 3. Continuous Evolution Log
| Build | Duration / Speed | What Looked Weak | Concrete Upgrade | Next Upgrade |
| :--- | :--- | :--- | :--- | :--- |
| **Ep01 Milestone 1 Preview (`72.0s`, 2160f)** | Local `--gl=angle --concurrency=2`: `352.2s` (`5m52s`, incl. Three.js `IsoDiorama`), single-pass master `168.3s` (`55.25 MB`, `-14.5 LUFS`, `-2.7 dBTP`, YT `0 failed`) | (1) `tempo.py` flagged `quiet` holds at `29.1–45.2s` (Scene 3 P&L), `53.5–62.1s` (Scene 5 IsoDiorama subtle orbit), & `62.2–70.7s` (title hold); (2) `MEMBERSHIP $65.00` `RedPenCircle` in Thumb A & `f0760` grazes the `M` and trailing `0` edges; (3) `voice_audition` split across `gemini-3.8-flash-tts` & `lite-tts` due to per-key quota fallback. | Zero-slop Forensic Receipt look (0/31 peers), topic-agnostic banners, `faster-whisper` ffmpeg-decoded word timestamps (`150` words), spill-suppressed hotdog/cup/chicken/card/warehouse cutouts, Three.js `IsoDiorama` working locally under `--gl=angle`. | **Milestone 2:** Add slight `scale/pan` focus punches inside long P&L/Diorama stretches (`tempo.py` > 0.8% median), widen `RedPenCircle` padding `+20px` auto-sizing helper, lock single Gemini TTS model per episode, adapt `.github/workflows/render-episode.yml` for full 12–16 min parallel cloud render. |
