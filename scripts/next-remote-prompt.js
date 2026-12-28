#!/usr/bin/env node
"use strict";

/**
 * Not Boring Economics — Remote Antigravity (Neon XHigh) Prompt Generator.
 *
 * Usage:
 *   node scripts/next-remote-prompt.js             # episode-specific prompt
 *   node scripts/next-remote-prompt.js --general   # evergreen episode-agnostic plain-text prompt
 *   node scripts/next-remote-prompt.js --copy      # copy output to Windows clipboard
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { checkQueueCap } = require("./sync-to-laptop");

const ROOT = path.resolve(__dirname, "..");

const NBE_SINGLE_TRACK_ROTATION = [
  "bgm_nbe_market_a.mp3",
  "bgm_nbe_forensic_a.mp3",
  "bgm_nbe_market_b.mp3",
];

const NBE_TRACK_TITLES = {
  "bgm_nbe_market_a.mp3": "Funkeriffic",
  "bgm_nbe_forensic_a.mp3": "Gotta Keep On Movin",
  "bgm_nbe_market_b.mp3": "Take the Ride",
};

function computeNextBgmActs(lastEp) {
  const prevActs = Array.isArray(lastEp && lastEp.bgmActs) && lastEp.bgmActs.length > 0 ? lastEp.bgmActs : null;
  const prevOpener = prevActs ? path.basename(String(prevActs[0])).toLowerCase() : "bgm_nbe_market_a.mp3";
  const idx = NBE_SINGLE_TRACK_ROTATION.findIndex((t) => t.toLowerCase() === prevOpener);
  return [NBE_SINGLE_TRACK_ROTATION[idx >= 0 ? (idx + 1) % NBE_SINGLE_TRACK_ROTATION.length : 1]];
}

function buildGeneralPrompt() {
  return [
    `Run the full autonomous flagship production cycle for the next sequential Not Boring Economics episode (v5.3 Forensic Editorial Surfaces, Kinetic Editorial Explanatory Text, Gate S Pre-TTS Script Review, Consistent Two-Sided Post-Trim VO Tempo Lock, Single-Track Rotated Continuous Master CC0 Audio, Kinetic 3D Editorial Stage, B-Roll Overlays, and Autonomous Self-Evolution standards) in this Remote session.`,
    ``,
    `Follow studio-brain/runbook/cycle.md, AGENTS.md, .agents/skills/nbe-pipeline/SKILL.md, .agents/skills/nbe-scriptwriter/SKILL.md, .agents/skills/nbe-script-reviewer/SKILL.md, .agents/skills/nbe-studio-roles/SKILL.md, .agents/skills/nbe-thumbnail-art/SKILL.md, .agents/skills/nbe-visual-craft/SKILL.md, and .agents/skills/nbe-pipeline/references/voice.md strictly.`,
    ``,
    `1. Pre-Flight, Auto Episode Resolution, Smart Queue Gate, Autonomous Evolution Commitment, and Timer`,
    `Pull the latest origin/main from syntheticae/not-boring-economics and clone or pull the private brain repo syntheticae/not-boring-economics-brain into gitignored studio-brain/. Run bash scripts/bootstrap_remote_env.sh. Read data/episode_registry.json and data/curated_slate.json to automatically determine the next sequential episode number (EPXX / epXX), whether it is a curated slate slot or live scout slot, and the next rotated openingArchetype, thumbnailArchetype, and single continuous BGM track after the latest completed entry. Inspect studio-brain/state/lock.json and enforce the Smart Queue Cap (if parkedEpisodes is at maxParkedEpisodes, stop cleanly and notify me to run laptop sync via Syntheticae Studio Hub or node scripts/sync-to-laptop.js --clean-vps). Heal stale activeSession locks older than 3 hours, claim activeSession, push studio-brain, start python3 scripts/episode_timer.py start --episode <epXX>, check Gemini TTS quota with python3 scripts/gemini_tts_pool.py --quota, and read the latest row in evolution-log.md so 100 percent of logged defects and lessons from the previous episode are fixed and inherited while self-initiating at least 1 autonomous visual or editing innovation bet without waiting for external human references.`,
    ``,
    `2. 4-Pillar Slate, Visual R&D Scout, and Primary Source Forensics`,
    `Check data/curated_slate.json for the resolved episode slot. If the slot is curated, honor its locked pillar, evidenceTrack, title angle, primary source hint, visual artifact, and YPP guardrail (never force SEC 10-K edgartools on Track 2 or Track 3 episodes). Otherwise select the top live non-duplicate Company Forensics candidate against data/episode_registry.json and verify SEC Form 10-K/10-Q/20-F figures via edgartools. Always run python3 scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --rnd-board out/rnd_outlier_board.jpg, inspect out/rnd_outlier_board.jpg and studio-brain/references/taste_anchor_board.jpg via read_file, validate the title and 0 to 4 word thumbnail hook with 0 percent overlap via .agents/skills/nbe-yt-package/title.py, write out/<epXX>_rnd_brief.json with exactly 1 autonomous scoped visual or editing innovation bet, and log all verified figures and source URLs into data/<epXX>_sources.md without financial advice framing.`,
    ``,
    `3. Parallel Thumbnail Generation and Gate A Blind Critic Before TSX`,
    `Once the R&D brief is locked, run thumbnail generation in parallel with primary source research: generate 2 contrasting 1280x720 Nano Banana thumbnail candidates following .agents/skills/nbe-thumbnail-art/SKILL.md (single dominant visual metaphor, uncropped silhouettes, bold solid legible typography, strict 3-episode non-repetition across the 6 editorial families, clear bottom-right 140x44 duration pill zone). Run scripts/qa_thumbnail.py on both, inspect full-res, 320x180, and 160x90 downscales via read_file, keep the stronger candidate, and pass Gate A Blind Packaging Critic (fresh-context research subagent, Model inherit, visual-only, 5 binary VETO rules, max 3 rounds with Autonomous Round-3 Tiebreaker if 0 Hard Objective Blockers exist) before running --install and starting TSX assembly.`,
    ``,
    `4. Unified v5.3 Script, Gate S Blind Script Critic, Consistent Two-Sided Puck Voice Tempo, Single-Track Rotated Master CC0 Music, and Daylight B-Roll Overlays`,
    `Draft both 16:9 chapters (1,900 to 2,800 words) and 2 standalone 9:16 explainer Shorts (short1 and short2, 125 to 155 words each, at most 6 to 8 numeric concepts, 1 to 2 explicit 0.50 second PAUSE twist breaths, distinct opening 2-word stems between short1 and short2, logical seamless loop, zero promo outro or end-card, no Teaser1, no Launch Teaser titles, strictly 9 Puck TTS calls total) following .agents/skills/nbe-scriptwriter/SKILL.md and references/voice.md (keep core title twist inside the first 40 characters for mobile feeds, 5-hook competition scoring at least 65 on Ch01, Short1, and Short2 via hookscore.py without recycling the previous episode opener template, at most 3 numeric concepts in the first 60 words, anti-number-wall cap of at most 14 to 18 spoken numbers per 300 words per chapter, direct you address in at least 5 of 7 chapters and both Shorts, 12 to 18 word sentences, contractions at least 60 percent, at most 6 em-dashes, selective humanizer Pass-2). Pass python3 scripts/audit_script_craft.py --episode <epXX> --strict and python3 scripts/pre_flight_lint.py --episode <epXX> --pre-tts, then pass independent fresh-context Gate S Blind Script Critic (.agents/skills/nbe-script-reviewer/SKILL.md, Model inherit, score at least 88/100 with 0 auto-fails) before spending Gemini TTS quota. Launch scripts/generate_episode_vo.py --episode <epXX> --phase synth --target all using strictly voice Puck on model gemini-3.8-flash-tts via the 13-key pool, fail-closed with zero fallback to edge-tts or lite-tts: polish both 16:9 Long-Form (steady 192 WPM target, two-sided post-trim 0.88 to 1.12x, max_silence 0.24s; pre_flight_lint enforces chapter 180 to 204 WPM, intra-episode chapter spread at most 12 WPM, and adjacent chapter jump at most 10 WPM so narration never speeds up mid-video) and Standalone Shorts (breathable 180 WPM target, two-sided post-trim 0.88 to 1.08x, max_silence 0.28s, plus zero-extra-TTS post-Whisper twist pause splicing during --phase align). Lock chapter bgmFile to strictly 1 single continuous BGM track across all 7 chapters of the 16:9 episode (zero mid-episode track switches or crossfades) drawn from the 3-track user-curated full-groove CC0 1.0 studio bank in public/audio/nbe_studio/ (bgm_nbe_market_a.mp3 Funkeriffic, bgm_nbe_forensic_a.mp3 Gotta Keep On Movin, and bgm_nbe_market_b.mp3 Take the Ride only — permanently ban dramatic tracks bgm_nbe_tension_a.mp3 Final Step, bgm_nbe_tension_b.mp3 Asking Questions, retired tracks bgm_nbe_forensic_b/payoff_a/payoff_b, and legacy nbe_grooves). Rotate that single track across consecutive episodes (never repeat the previous episode bgmActs[0] in data/episode_registry.json) and record bgmActs on the completed episode entry. Pass bgmMode="master" on every 16:9 chapter CinemaAudioBedNBE with bgmUnderVoVol at 0.28 (keep within 0.24 to 0.30, never below 0.22) and store local silenceDipsSec per chapter so master_v5_singlepass.py mixes one unbroken qsin groove-looped bed (bgmActCount strictly 1); keep bgmMode="embedded" on single-file 9:16 Shorts. In parallel, reuse assets from data/asset_vault.json first, run scripts/broll_fetcher.py --mode search, and generate any new hero cutouts on #FF00FF hot-magenta background keyed via scripts/key_magenta_cutout.py. Listen to generated QA WAV files via read_file before --phase align, run --phase align for word timestamps, and export an English-only .en.srt file via scripts/srt_exporter.py (never generate .id.srt; zero burned-in subtitles on 16:9). Trim screened real daylight Full-HD B-roll (at least 25 percent of runtime, at most 40 MB total) and visually inspect out/<epXX>_broll_verify.jpg via read_file to confirm zero non-English signage before writing TSX.`,
    ``,
    `5. Visual v5.3 Assembly (Preserve Real B-Roll Baseline, Upgraded 3-Surface Ledger Grid, Kinetic Editorial Text, Kinetic 3D Editorial Stage, Anti-Collision Maps, and Autonomous Craft)`,
    `Assemble src/episodes/<epXX>/ following nbe-visual-craft treating reusable motion components as flexible craft tools rather than rigid templates, while preserving the real daylight B-roll plus Forensic Receipt documentary baseline (zero CSS blur, zero Blueprint Earth cyanotype blue or CAD dimension arrows):`,
    `- Use upgraded GraphPaperDesk across all three studio-lit precision ledger grid surfaces: surface="cream" (warm archival ledger), surface="ink" (obsidian financial ledger), and surface="crimson" (Signal Red paradox slab) with editorial print registration marks and zero 2D gold.`,
    `- Keep real daylight B-roll alive every 3 seconds by mounting at least 2 transient B-roll overlays (BrollStickerPopupNBE for Nano Banana 3D cutouts, BrollFloatingStatChartNBE for compact comparison bars, and BrollRedMarkerSpotNBE for roughjs Signal Red highlights) inside SplitFootageDesk mode="fullbleed" children.`,
    `- Mix in selective v5.3 motion pieces where the story calls for them: EditorialTextReveal (automatic masked Fraunces serif headline reveal supporting *italic* keyword emphasis plus staggered subtitles built into MarkerCharts, MarkerChart, and StagedMarkerLineChart), optional EditorialBarChart (horizontal roughjs hachure bars with bar-synced label reveal on ranked comparisons), ForensicMapCanvas (2-path merged world map with automatic 2D pin collision avoidance and dashed leader lines), StagedMarkerLineChart, SplitFlapCounterNBE, and VerticalForensicSlab (staggered 9:16 ink/crimson slabs with balanced lower evidence anchors), alongside at least 3 distinct hand-drawn chart types from MarkerCharts.tsx, at least 2 tactile NBETransitions.tsx wipes, CutoutStage, EvidenceHighlightCard, DeskCameraCanvas, Kinetic Bright Studio 3D IsoDiorama (mean luma at least 165 with continuous mid-beat 3D action plus DioramaEditorialLayer ledger grid, timed Caveat spidol arrows, roughjs markers, hoisted 3D cutout stickers, floating mini-chart, and slamming stamp evolving every 3 to 4 seconds on every hold over 6 seconds — never slice a static bare diorama into duplicate sequences), DOM-anchored RedPenWrap only (padY at least 8, no multi-word circle wraps), plus the 1 autonomous scoped innovationBet.`,
    `- Enforce zero blank-paper cold open (0 to 5 seconds opens on real daylight footage plus kinetic marker hook), at least 7 visual shifts in 0 to 30 seconds, zero promo end-cards on Shorts, and high-contrast 9:16 surface alternation under 3.5 seconds per cut on both Shorts.`,
    ``,
    `6. Pre-Still Lint, Persistent-Browser Stills, and Hybrid Gate B Blind Critic`,
    `Pass python3 scripts/pre_flight_lint.py --episode <epXX> --pre-still with exit code 0, npx tsc --noEmit, and node --test tests/test_nbe_v5_contract.mjs. Save lint and audit_nbe_pacing.py output to out/<epXX>_lint_report.txt, and render stills with python3 scripts/render_episode_stills.py --episode <epXX> --build. Pass Gate B Hybrid Blind Craft and R&D Critic (max 3 rounds: Round 1 Model inherit visual-only with a hard ban on reading .tsx or .ts files; Rounds 2 and 3 Model flash visual-only delta re-checks after batching fixes and re-rendering changed clips with --only; score at least 90/100 in R1/R2 or at least 86 with 0 Auto-Fails in R3, or Autonomous Round-3 Tiebreaker when 0 Hard Objective Blockers exist) and record the innovationBet verdict (PROMOTE, EPISODE_ONLY, or KILL).`,
    ``,
    `7. Zero-Leak Preflight, Unified Cloud Dispatch, Proof-Only QA, and Autonomous Evolution Handoff`,
    `Wire the new episode compositions into src/Root.tsx, pass node scripts/preflight-public-repo.js with 0 leaks, and push the public repo. Dispatch one unified render-episode.yml run covering both master_chapters and teasers set to EpXXShort1Vertical,EpXXShort2Vertical (AES-256-GCM, superfast preset, concurrency 3, dual-stage lookahead limiter, post-mastered ebur128 true peak at most -1.0 dBTP). Immediately record the runId in studio-brain/state/pending_runs.json, push studio-brain, and monitor with one single gh run watch <RUN_ID> -R syntheticae/not-boring-economics --exit-status --interval 30 command. Pull only lightweight proof sheets and manifests via python3 scripts/pull_cloud_artifacts.py --run-id <RUN_ID> --episode <epXX> --out out/proof_<epXX> --proof-only --keep-cloud, inspect all 3 4x3 QA contact sheets via read_file, and verify bgmActCount strictly 1, -14 LUFS, and true peak at most -1.0 dBTP. Close telemetry via episode_timer.py finish --episode <epXX> --apply, update data/episode_registry.json (recording single-track bgmActs), copy metadata and English-only .en.srt sidecar to studio-brain/episodes/ (never generate .id.srt), dispatch archive-broll-vault.yml, promote PROMOTE bets, append the 4-Pillar Self-Critique to evolution-log.md, re-run node scripts/preflight-public-repo.js (0 leaks), set qaApproved to true in pending_runs.json, set activeSession to null in lock.json, and push both repos.`,
  ].join("\n");
}

function buildNextPrompt(rootDir = ROOT) {
  const regPath = path.join(rootDir, "data", "episode_registry.json");
  const lockPath = path.join(rootDir, "studio-brain", "state", "lock.json");
  const evoPath = path.join(rootDir, ".agents", "skills", "nbe-pipeline", "references", "evolution-log.md");

  const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
  const slatePath = path.join(rootDir, "data", "curated_slate.json");
  const slate = fs.existsSync(slatePath) ? JSON.parse(fs.readFileSync(slatePath, "utf8")) : { queue: [] };
  const lock = fs.existsSync(lockPath)
    ? JSON.parse(fs.readFileSync(lockPath, "utf8"))
    : { maxParkedEpisodes: 10, parkedEpisodes: [], activeSession: null };

  const completed = (reg.episodes || []).filter((e) => e.status === "completed");
  const lastEp = completed[completed.length - 1] || { id: "ep00", openingArchetype: "", thumbnailArchetype: "" };
  const lastNum = Number((lastEp.id || "ep00").replace(/\D+/g, "")) || 0;
  const nextNum = String(lastNum + 1).padStart(2, "0");
  const nextId = `ep${nextNum}`;
  const nextCode = `EP${nextNum}`;
  const slateEntry = (slate.queue || []).find((q) => String(q.episode || "").toLowerCase() === nextId) || null;
  const isCurated = Boolean(slateEntry && slateEntry.mode === "curated");

  const pool = reg.openingArchetypes || [
    "LiveWarehouseReceiptHook",
    "Form10KLineAuditSlam",
    "PriceTagParadoxSplit",
    "CounterintuitiveNumberReveal",
    "PhysicalObjectTearDown",
  ];
  const prevIdx = pool.indexOf(lastEp.openingArchetype);
  const nextArchetype = pool[prevIdx >= 0 ? (prevIdx + 1) % pool.length : 0];

  const thumbPool = reg.thumbnailArchetypes || [
    "EditorialFlatLayForensics",
    "SurrealMaterialTransform",
    "RippedPaperMacroReveal",
    "MixedMediaPhotoCollage",
    "TactilePhysicalMetaphor",
    "MonumentalScaleDepth",
  ];
  const prevThumbIdx = thumbPool.indexOf(lastEp.thumbnailArchetype);
  const nextThumbArchetype = thumbPool[prevThumbIdx >= 0 ? (prevThumbIdx + 1) % thumbPool.length : 0];
  const nextBgmActs = computeNextBgmActs(lastEp);
  const nextTrackLabel = `${nextBgmActs[0]} (${NBE_TRACK_TITLES[nextBgmActs[0]] || nextBgmActs[0]})`;

  let latestRow = "(read evolution-log.md)";
  if (fs.existsSync(evoPath)) {
    const rows = fs
      .readFileSync(evoPath, "utf8")
      .split(/\r?\n/)
      .filter((ln) => ln.trim().startsWith("| **"));
    if (rows.length > 0) latestRow = rows[rows.length - 1].trim();
  }

  const cap = checkQueueCap(lock);
  const warnBanner = cap.blocked
    ? `WARNING: SMART QUEUE CAP REACHED (${cap.parkedCount}/${cap.maxParkedEpisodes} parked: ${lock.parkedEpisodes.join(", ")}). Run Syntheticae Studio Hub or node scripts/sync-to-laptop.js --clean-vps on laptop before starting!\n\n`
    : "";

  const cleanGuardrail = isCurated ? String(slateEntry.yppGuardrail || "").replace(/\.+$/, "") : "";
  const step2Body = isCurated
    ? `Slot ${nextCode} is locked in data/curated_slate.json — Pillar: ${slateEntry.pillar} (${slateEntry.evidenceTrack}), Title: "${slateEntry.title}", Primary Evidence: ${slateEntry.primarySourceHint}, Visual Artifact: ${slateEntry.visualArtifact}, YPP Guardrail: ${cleanGuardrail}. Still run python3 scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --rnd-board out/rnd_outlier_board.jpg, inspect out/rnd_outlier_board.jpg and studio-brain/references/taste_anchor_board.jpg via read_file, lock openingArchetype to ${nextArchetype} (previous: ${lastEp.openingArchetype}) and thumbnailArchetype to ${nextThumbArchetype} (previous: ${lastEp.thumbnailArchetype}), validate the title and 0 to 4 word thumbnail hook with 0 percent overlap via .agents/skills/nbe-yt-package/title.py, write out/${nextId}_rnd_brief.json with exactly 1 scoped visual or editing innovation bet, and verify all figures and source URLs into data/${nextId}_sources.md using ${slateEntry.evidenceTrack} (never force SEC 10-K edgartools on Track 2 or Track 3 episodes, and never use financial advice framing).`
    : `Run python3 scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --mine-hooks --rnd-board out/rnd_outlier_board.jpg. Inspect out/rnd_outlier_board.jpg and studio-brain/references/taste_anchor_board.jpg via read_file, select the top live non-duplicate Company Forensics candidate against data/episode_registry.json, validate the title and 0 to 4 word thumbnail hook with 0 percent overlap via .agents/skills/nbe-yt-package/title.py, lock openingArchetype to ${nextArchetype} (previous: ${lastEp.openingArchetype}) and thumbnailArchetype to ${nextThumbArchetype} (previous: ${lastEp.thumbnailArchetype}), write out/${nextId}_rnd_brief.json with exactly 1 scoped visual or editing innovation bet, and verify all figures via SEC Form 10-K/10-Q/20-F (edgartools) into data/${nextId}_sources.md without financial advice framing.`;

  const prompt = [
    `Run the full autonomous flagship production cycle for Not Boring Economics v5.3 (Forensic Editorial Surfaces, Kinetic Editorial Text, Gate S Pre-TTS Script Review, Consistent Two-Sided Post-Trim VO Tempo Lock, Single-Track Rotated Master CC0 Audio, Kinetic 3D Editorial Stage, B-Roll Overlays, and Autonomous Self-Evolution standards) ${nextCode} (${nextId}) in this Remote session.`,
    ``,
    `Follow studio-brain/runbook/cycle.md, AGENTS.md, .agents/skills/nbe-pipeline/SKILL.md, .agents/skills/nbe-scriptwriter/SKILL.md, .agents/skills/nbe-script-reviewer/SKILL.md, .agents/skills/nbe-studio-roles/SKILL.md, .agents/skills/nbe-thumbnail-art/SKILL.md, .agents/skills/nbe-visual-craft/SKILL.md, and .agents/skills/nbe-pipeline/references/voice.md strictly.`,
    ``,
    `1. Pre-Flight, Bootstrap, Smart Queue Gate, Autonomous Evolution Commitment, and Timer`,
    `Pull the latest origin/main from syntheticae/not-boring-economics and clone or pull the private brain repo syntheticae/not-boring-economics-brain into gitignored studio-brain/. Run bash scripts/bootstrap_remote_env.sh. Inspect studio-brain/state/lock.json and enforce the Smart Queue Cap (${cap.parkedCount}/${cap.maxParkedEpisodes} parked; if full, stop cleanly and notify me to run laptop sync via Syntheticae Studio Hub or node scripts/sync-to-laptop.js --clean-vps). Heal stale activeSession locks older than 3 hours, claim activeSession, push studio-brain, start python3 scripts/episode_timer.py start --episode ${nextId}, check Gemini TTS quota with python3 scripts/gemini_tts_pool.py --quota, and read the latest row (${lastEp.id.toUpperCase()}) in evolution-log.md so 100 percent of logged defects and lessons from the previous episode are fixed and inherited while self-initiating at least 1 autonomous visual or editing innovation bet without waiting for human references.`,
    ``,
    `2. 4-Pillar Slate, Visual R&D Scout, and Primary Source Forensics`,
    step2Body,
    ``,
    `3. Parallel Thumbnail Generation and Gate A Blind Critic Before TSX`,
    `Once the R&D brief is locked, run thumbnail generation in parallel with primary source research: generate 2 contrasting 1280x720 Nano Banana thumbnail candidates following .agents/skills/nbe-thumbnail-art/SKILL.md (single dominant visual metaphor, uncropped silhouettes, bold solid legible typography, strict 3-episode non-repetition across the 6 editorial families, clear bottom-right 140x44 duration pill zone). Run scripts/qa_thumbnail.py on both, inspect full-res, 320x180, and 160x90 downscales via read_file, keep the stronger candidate, and pass Gate A Blind Packaging Critic (fresh-context research subagent, Model inherit, visual-only, 5 binary VETO rules, max 3 rounds with Autonomous Round-3 Tiebreaker if 0 Hard Objective Blockers exist) before running --install and starting TSX assembly.`,
    ``,
    `4. Unified v5.3 Script, Gate S Blind Script Critic, Consistent Two-Sided Puck Voice Tempo, Single-Track Rotated Master CC0 Music, Kinetic Editorial Text, Kinetic 3D Editorial Stage, and Daylight B-Roll Overlays`,
    `Draft both 16:9 chapters (1,900 to 2,800 words) and 2 standalone 9:16 explainer Shorts (short1 and short2, 125 to 155 words each, at most 6 to 8 numeric concepts, 1 to 2 explicit 0.50 second PAUSE twist breaths, distinct opening 2-word stems between short1 and short2, logical seamless loop, zero promo outro or end-card, no Teaser1, no Launch Teaser titles, strictly 9 Puck TTS calls total) following .agents/skills/nbe-scriptwriter/SKILL.md and references/voice.md (keep core title twist inside the first 40 characters for mobile feeds, 5-hook competition scoring at least 65 on Ch01, Short1, and Short2 via hookscore.py without recycling the previous opener template, at most 3 opening numbers, anti-number-wall cap of at most 14 to 18 spoken numbers per 300 words, direct you address in at least 5 of 7 chapters and both Shorts, 12 to 18 word sentences, contractions at least 60 percent, at most 6 em-dashes, selective humanizer Pass-2). Pass python3 scripts/audit_script_craft.py --episode ${nextId} --strict and python3 scripts/pre_flight_lint.py --episode ${nextId} --pre-tts, then pass independent fresh-context Gate S Blind Script Critic (.agents/skills/nbe-script-reviewer/SKILL.md, Model inherit, score at least 88/100 with 0 auto-fails) before spending TTS quota. Launch scripts/generate_episode_vo.py --episode ${nextId} --phase synth --target all using strictly voice Puck on model gemini-3.8-flash-tts via the 13-key pool, fail-closed with zero fallback to edge-tts or lite-tts: polish 16:9 Long-Form with two-sided post-trim polish_adaptive_audio targeting steady 192 WPM (0.88 to 1.12x, max_silence 0.24s; chapter 180 to 204 WPM, intra-episode spread at most 12 WPM, adjacent chapter jump at most 10 WPM), while Standalone Shorts target breathable 180 WPM (0.88 to 1.08x, max_silence 0.28s) plus zero-extra-TTS post-Whisper twist pause splicing during --phase align. Lock all 7 chapters of ${nextCode} to strictly 1 single continuous BGM track ${nextTrackLabel} (zero mid-episode track switches; never repeat ${lastEp.id.toUpperCase()}; record single-track bgmActs in data/episode_registry.json) from the 3-track user-curated full-groove CC0 1.0 bank in public/audio/nbe_studio/ (permanently ban dramatic tracks bgm_nbe_tension_a.mp3, bgm_nbe_tension_b.mp3, retired tracks bgm_nbe_forensic_b/payoff_a/payoff_b, and legacy nbe_grooves). Pass bgmMode="master" on every 16:9 chapter CinemaAudioBedNBE with bgmUnderVoVol at 0.28 (keep within 0.24 to 0.30, never below 0.22) and per-chapter local silenceDipsSec so master_v5_singlepass.py mixes one unbroken qsin groove-looped bed (bgmActCount strictly 1); keep bgmMode="embedded" on single-file 9:16 Shorts. In parallel, reuse assets from data/asset_vault.json first, run scripts/broll_fetcher.py --mode search, and generate any new hero cutouts on #FF00FF hot-magenta background keyed via scripts/key_magenta_cutout.py. Listen to generated QA WAV files via read_file before --phase align, run --phase align for word timestamps, and export an English-only .en.srt file via scripts/srt_exporter.py (never generate .id.srt; zero burned-in subtitles on 16:9). Trim screened real daylight Full-HD B-roll (at least 25 percent of runtime, at most 40 MB total) and visually inspect out/${nextId}_broll_verify.jpg via read_file to confirm zero non-English signage before writing TSX. Assemble src/episodes/${nextId}/ treating reusable components as flexible craft tools (never rigid templates) while preserving real daylight B-roll plus Forensic Receipt baseline: use upgraded GraphPaperDesk (surface="cream", "ink", or "crimson" precision ledger grids with editorial registration marks, zero CSS blur, and zero cyanotype blue), mount at least 2 transient B-roll overlays (BrollStickerPopupNBE, BrollFloatingStatChartNBE, BrollRedMarkerSpotNBE) inside SplitFootageDesk mode="fullbleed" children, mix selective v5.3 motion pieces (EditorialTextReveal masked serif *italic* headlines, optional EditorialBarChart horizontal roughjs bars with bar-synced labels, ForensicMapCanvas with 2D pin collision avoidance, StagedMarkerLineChart, SplitFlapCounterNBE, and VerticalForensicSlab for staggered lower-balanced Shorts slabs) alongside at least 3 MarkerCharts.tsx types, at least 2 NBETransitions.tsx wipes, CutoutStage, EvidenceHighlightCard, DeskCameraCanvas, Kinetic Bright Studio 3D IsoDiorama (mean luma at least 165 with continuous mid-beat 3D action plus DioramaEditorialLayer spidol arrows, roughjs markers, 3D cutout stickers, floating mini-chart, and slamming stamp evolving every 3 to 4 seconds on every hold over 6 seconds), DOM-anchored RedPenWrap only (padY at least 8, no multi-word circle wraps), zero promo end-cards on Shorts, high-contrast 9:16 surface alternation under 3.5 seconds per cut, plus the 1 autonomous scoped innovationBet.`,
    ``,
    `5. Pre-Still Lint, Persistent-Browser Stills, and Hybrid Gate B Blind Critic`,
    `Pass python3 scripts/pre_flight_lint.py --episode ${nextId} --pre-still with exit code 0, npx tsc --noEmit, and node --test tests/test_nbe_v5_contract.mjs. Save lint and audit_nbe_pacing.py output to out/${nextId}_lint_report.txt, and render stills with python3 scripts/render_episode_stills.py --episode ${nextId} --build. Pass Gate B Hybrid Blind Craft and R&D Critic (max 3 rounds: Round 1 Model inherit visual-only with a hard ban on reading .tsx or .ts files; Rounds 2 and 3 Model flash visual-only delta re-checks after batching all fixes and re-rendering changed clips with --only; score at least 90/100 in R1/R2 or at least 86 with 0 Auto-Fails in R3, or Autonomous Round-3 Tiebreaker when 0 Hard Objective Blockers exist) and record the innovationBet verdict (PROMOTE, EPISODE_ONLY, or KILL).`,
    ``,
    `6. Zero-Leak Preflight, Unified Cloud Dispatch, and Lightweight Proof-Only QA`,
    `Wire <Ep${nextNum}Compositions /> into src/Root.tsx, pass node scripts/preflight-public-repo.js with 0 leaks, and push the public repo. Dispatch one unified render-episode.yml run covering both master_chapters and teasers set to Ep${nextNum}Short1Vertical,Ep${nextNum}Short2Vertical (AES-256-GCM, superfast preset, concurrency 3, dual-stage lookahead limiter, post-mastered ebur128 true peak at most -1.0 dBTP). Immediately record the runId in studio-brain/state/pending_runs.json and push studio-brain. Monitor with one single gh run watch <RUN_ID> -R syntheticae/not-boring-economics --exit-status --interval 30 command. After green completion, pull only lightweight proof sheets and manifests via python3 scripts/pull_cloud_artifacts.py --run-id <RUN_ID> --episode ${nextId} --out out/proof_${nextId} --proof-only --keep-cloud, visually inspect all 3 4x3 QA contact sheets (Master, Short1, Short2) via read_file, and verify manifest_16x9.json and manifest_teasers.json broadcast specs (-14 LUFS, true peak at most -1.0 dBTP).`,
    ``,
    `7. Telemetry Close, B-Roll Vault Archive, Self-Critique, and VPS Relay Handoff`,
    `Pull the latest studio-brain, append the completed episode (including bgmActs) to data/episode_registry.json, copy Final/Episode ${nextNum}/Ep${nextNum}_Metadata.json and .en.srt (English-only; never generate .id.srt) into studio-brain/episodes/, and finalize timing via python3 scripts/episode_timer.py finish --episode ${nextId} --apply. Trigger gh workflow run archive-broll-vault.yml -R syntheticae/not-boring-economics -f episode=${nextId} so main stays under 90 MB. If Gate B verdict was PROMOTE, register the graduated component or pattern in data/asset_vault.json and .agents/skills/nbe-visual-craft/SKILL.md. Append the 4-Pillar Self-Critique (including Gate A/B verdicts and rndVerdict) to evolution-log.md, mirror registry and evolution-log into studio-brain/, re-run node scripts/preflight-public-repo.js (0 leaks), set qaApproved to true in pending_runs.json, set activeSession to null in lock.json, and push both repos.`,
  ].join("\n");

  return { nextId, nextCode, nextArchetype, nextThumbArchetype, nextBgmActs, cap, latestRow, warnBanner, prompt };
}

function main() {
  const copy = process.argv.includes("--copy");
  const general = process.argv.includes("--general");
  if (general) {
    const prompt = buildGeneralPrompt();
    console.log(prompt);
    if (copy && process.platform === "win32") {
      execFileSync("clip", [], { input: prompt, encoding: "utf8" });
      console.log(`\n[next-remote-prompt] Copied evergreen general NBE v5.3 prompt to Windows clipboard!`);
    }
    return;
  }
  const info = buildNextPrompt(ROOT);
  if (info.warnBanner) {
    console.warn(info.warnBanner);
  }
  console.log(info.prompt);
  if (copy && process.platform === "win32") {
    execFileSync("clip", [], { input: info.prompt, encoding: "utf8" });
    console.log(`\n[next-remote-prompt] Copied ${info.nextCode} (${info.nextArchetype} / ${info.nextThumbArchetype}) prompt to Windows clipboard!`);
  }
}

if (require.main === module) {
  main();
}

module.exports = { buildNextPrompt, buildGeneralPrompt, computeNextBgmActs };
