#!/usr/bin/env node
"use strict";

/**
 * Not Boring Economics — Next-Episode Remote Antigravity (Neon XHigh) Prompt Generator.
 *
 * Reads `data/episode_registry.json`, `studio-brain/state/lock.json`, and
 * `.agents/skills/nbe-pipeline/references/evolution-log.md` to emit a ready-to-paste
 * prompt for manual Remote Antigravity (model: Neon XHigh) sessions.
 *
 * Usage:
 *   node scripts/next-remote-prompt.js          # print prompt
 *   node scripts/next-remote-prompt.js --copy   # print + copy to Windows clipboard
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { checkQueueCap } = require("./sync-to-laptop");

const ROOT = path.resolve(__dirname, "..");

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
    `Run the full autonomous flagship production cycle for Not Boring Economics (v4.2 and v4.3 standards) ${nextCode} (${nextId}) in this Remote session.`,
    ``,
    `Follow studio-brain/runbook/cycle.md, AGENTS.md, .agents/skills/nbe-pipeline/SKILL.md, .agents/skills/nbe-studio-roles/SKILL.md, .agents/skills/nbe-thumbnail-art/SKILL.md, .agents/skills/nbe-visual-craft/SKILL.md, and .agents/skills/nbe-pipeline/references/voice.md strictly.`,
    ``,
    `1. Pre-Flight, Bootstrap, Smart Queue Gate, and Timer`,
    `Pull the latest origin/main from syntheticae/not-boring-economics and clone or pull the private brain repo syntheticae/not-boring-economics-brain into gitignored studio-brain/. Run bash scripts/bootstrap_remote_env.sh. Inspect studio-brain/state/lock.json and enforce the Smart Queue Cap (${cap.parkedCount}/${cap.maxParkedEpisodes} parked; if full, stop cleanly and notify me to run laptop sync via Syntheticae Studio Hub or node scripts/sync-to-laptop.js --clean-vps). Heal stale activeSession locks older than 3 hours, claim activeSession, push studio-brain, start python3 scripts/episode_timer.py start --episode ${nextId}, check Gemini TTS quota with python3 scripts/gemini_tts_pool.py --quota, and read the latest row (${lastEp.id.toUpperCase()}) in evolution-log.md so 100 percent of logged defects and lessons from the previous episode are fixed and inherited.`,
    ``,
    `2. 4-Pillar Slate, Visual R&D Scout, and Primary Source Forensics`,
    step2Body,
    ``,
    `3. Parallel Thumbnail Generation and Gate A Blind Critic Before TSX`,
    `Once the R&D brief is locked, run thumbnail generation in parallel with primary source research: generate 2 contrasting 1280x720 Nano Banana thumbnail candidates following .agents/skills/nbe-thumbnail-art/SKILL.md (single dominant visual metaphor, uncropped silhouettes, bold solid legible typography, strict 3-episode non-repetition across the 6 editorial families, clear bottom-right 140x44 duration pill zone). Run scripts/qa_thumbnail.py on both, inspect full-res, 320x180, and 160x90 downscales via read_file, keep the stronger candidate, and pass Gate A Blind Packaging Critic (fresh-context research subagent, Model inherit, visual-only, 5 binary VETO rules, max 3 rounds with Autonomous Round-3 Tiebreaker if 0 Hard Objective Blockers exist) before running --install and starting TSX assembly.`,
    ``,
    `4. Unified v4.2 Script, Strict Puck Voice, Daylight B-Roll, and Forensic Receipt Assembly`,
    `Draft both 16:9 chapters (1,900 to 2,800 words) and 2 standalone 9:16 explainer Shorts (short1 and short2, 100 to 175 words each, no Teaser1, no Launch Teaser titles, 9 Puck TTS calls total) following references/voice.md (12 to 18 word sentences, contractions at least 60 percent, at most 6 em-dashes, hook scored with hookscore.py, selective humanizer Pass-2). Pass python3 scripts/pre_flight_lint.py --episode ${nextId} --pre-tts before spending TTS quota. Launch scripts/gemini_tts_pool.py in the background using strictly voice Puck on model gemini-3.8-flash-tts via the 13-key pool, fail-closed with zero fallback to edge-tts or lite-tts (if all keys exhaust daily quota, stop cleanly, preserve cached WAVs, release activeSession, and wait for the 15:00 WIB reset). In parallel, reuse assets from data/asset_vault.json first, run scripts/broll_fetcher.py --mode search, and generate any new hero cutouts on #FF00FF hot-magenta background keyed via scripts/key_magenta_cutout.py. Polish voice tracks via scripts/tts_polish.py (target 175 to 190 WPM), listen to generated WAV/MP3 files via read_file before rendering any frame, extract word timestamps via scripts/word_timestamps.py, and export separate .srt files via scripts/srt_exporter.py (zero burned-in subtitles on 16:9). Trim screened real daylight Full-HD B-roll (at least 25 percent of runtime, at most 40 MB total) and visually inspect out/${nextId}_broll_verify.jpg via read_file to confirm zero non-English signage before writing TSX. Assemble src/episodes/${nextId}/ following nbe-visual-craft: zero blank-paper cold open (0 to 5 seconds opens on real daylight footage plus kinetic marker hook), at least 7 visual shifts in 0 to 30 seconds, DOM-anchored RedPenWrap only (padY at least 8, no multi-word circle wraps), Bright Studio 3D with RoomEnvironment and Edges at mean luma at least 165, at least 3 distinct hand-drawn chart types from MarkerCharts.tsx, at least 2 tactile NBETransitions.tsx wipes, CutoutStage, EvidenceHighlightCard, DeskCameraCanvas, CinemaAudioBedNBE with real audio/foley and pre-punchline silence dips, high-contrast 9:16 surface alternation under 4.0 seconds per cut, plus the 1 scoped innovationBet.`,
    ``,
    `5. Pre-Still Lint, Persistent-Browser Stills, and Hybrid Gate B Blind Critic`,
    `Pass python3 scripts/pre_flight_lint.py --episode ${nextId} --pre-still with exit code 0 and npx tsc --noEmit. Save lint and audit_nbe_pacing.py output to out/${nextId}_lint_report.txt, and render stills with python3 scripts/render_episode_stills.py --episode ${nextId} --build. Pass Gate B Hybrid Blind Craft and R&D Critic (max 3 rounds: Round 1 Model inherit visual-only with a hard ban on reading .tsx or .ts files; Rounds 2 and 3 Model flash visual-only delta re-checks after batching all fixes and re-rendering changed clips with --only; score at least 90/100 in R1/R2 or at least 86 with 0 Auto-Fails in R3, or Autonomous Round-3 Tiebreaker when 0 Hard Objective Blockers exist) and record the innovationBet verdict (PROMOTE, EPISODE_ONLY, or KILL).`,
    ``,
    `6. Zero-Leak Preflight, Unified Cloud Dispatch, and Lightweight Proof-Only QA`,
    `Wire <Ep${nextNum}Compositions /> into src/Root.tsx, pass node scripts/preflight-public-repo.js with 0 leaks, and push the public repo. Dispatch one unified render-episode.yml run covering both master_chapters and teasers set to Ep${nextNum}Short1Vertical,Ep${nextNum}Short2Vertical (AES-256-GCM, superfast preset, concurrency 3, dual-stage lookahead limiter, post-mastered ebur128 true peak at most -1.0 dBTP). Immediately record the runId in studio-brain/state/pending_runs.json and push studio-brain. Monitor with one single gh run watch <RUN_ID> -R syntheticae/not-boring-economics --exit-status --interval 30 command (never run repeated sleep polling loops). After green completion, pull only lightweight proof sheets and manifests via python3 scripts/pull_cloud_artifacts.py --run-id <RUN_ID> --episode ${nextId} --out out/proof_${nextId} --proof-only --keep-cloud (never pull full MP4s in Remote), visually inspect all 3 4x3 QA contact sheets (Master, Short1, Short2) via read_file, and verify manifest_16x9.json and manifest_teasers.json broadcast specs (-14 LUFS, true peak at most -1.0 dBTP).`,
    ``,
    `7. Telemetry Close, B-Roll Vault Archive, Self-Critique, and VPS Relay Handoff`,
    `Pull the latest studio-brain, append the completed episode to data/episode_registry.json, copy Final/Episode ${nextNum}/Ep${nextNum}_Metadata.json and .en.srt (plus .id.srt if generated) into studio-brain/episodes/, and finalize timing via python3 scripts/episode_timer.py finish --episode ${nextId} --apply (use pause and resume for any idle gaps so activeCycleMinutes stays accurate). Trigger gh workflow run archive-broll-vault.yml -R syntheticae/not-boring-economics -f episode=${nextId} so main stays under 90 MB. If Gate B verdict was PROMOTE, register the graduated component or pattern in data/asset_vault.json and .agents/skills/nbe-visual-craft/SKILL.md. Append the 4-Pillar Self-Critique (including Gate A/B verdicts and rndVerdict) to evolution-log.md, mirror registry and evolution-log into studio-brain/, re-run node scripts/preflight-public-repo.js (0 leaks), set qaApproved to true in pending_runs.json, set activeSession to null in lock.json, and push both repos.`,
  ].join("\n");

  return { nextId, nextCode, nextArchetype, nextThumbArchetype, cap, latestRow, warnBanner, prompt };
}

function main() {
  const copy = process.argv.includes("--copy");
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

module.exports = { buildNextPrompt };
