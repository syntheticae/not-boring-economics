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
  const lock = fs.existsSync(lockPath)
    ? JSON.parse(fs.readFileSync(lockPath, "utf8"))
    : { maxParkedEpisodes: 3, parkedEpisodes: [], activeSession: null };

  const completed = (reg.episodes || []).filter((e) => e.status === "completed");
  const lastEp = completed[completed.length - 1] || { id: "ep00", openingArchetype: "", thumbnailArchetype: "" };
  const lastNum = Number((lastEp.id || "ep00").replace(/\D+/g, "")) || 0;
  const nextNum = String(lastNum + 1).padStart(2, "0");
  const nextId = `ep${nextNum}`;
  const nextCode = `EP${nextNum}`;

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
    ? `⚠️ SMART QUEUE CAP REACHED (${cap.parkedCount}/${cap.maxParkedEpisodes} parked: ${lock.parkedEpisodes.join(", ")}). Run Syntheticae Studio Hub or node scripts/sync-to-laptop.js --clean-vps on laptop before starting!\n\n`
    : "";

  const prompt = [
    `Jalankan siklus produksi flagship Not Boring Economics v3 **${nextCode}** (\`${nextId}\`) di sesi Remote (Neon XHigh) mengikuti \`studio-brain/runbook/cycle.md\` dan 100% aturan \`AGENTS.md\` + \`.agents/skills/nbe-pipeline/SKILL.md\`:`,
    ``,
    `1. **Pre-Flight, Bootstrap & Smart Queue Gate:** Pull \`syntheticae/not-boring-economics\` + \`studio-brain/\` (\`syntheticae/not-boring-economics-brain\`), jalankan \`bash scripts/bootstrap_remote_env.sh\`, cek \`studio-brain/state/lock.json\` (Smart Queue Cap \`${cap.parkedCount}/${cap.maxParkedEpisodes}\`), klaim \`activeSession\`, jalankan \`python3 scripts/episode_timer.py start --episode ${nextId}\`, lalu warisi pelajaran terbaru dari \`${lastEp.id.toUpperCase()}\` di \`evolution-log.md\`.`,
    `2. **Topik Market-First & Rotasi Archetype:** Jalankan \`python3 scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --mine-hooks\` (anti-duplikasi terhadap \`data/episode_registry.json\`, validasi judul via \`title.py\`), kunci \`openingArchetype: ${nextArchetype}\` (prev: \`${lastEp.openingArchetype}\`) & \`thumbnailArchetype: ${nextThumbArchetype}\` (prev: \`${lastEp.thumbnailArchetype}\`), lalu audit metrik via SEC Form 10-K (\`edgartools\`).`,
    `3. **Produksi Terpadu v4 (16:9 + 9:16) & QA Still/Thumb:** Tulis script 16:9 + 3 vertikal (1 Funnel Teaser + 2 Standalone Shorts), lolos \`pre_flight_lint.py --pre-tts\`, generate VO \`Puck\` (\`tts_polish.py\` + dengarkan via \`read_file\`) + dual SRT (\`gemini-3.8-flash\`), reuse \`data/asset_vault.json\`, screen daylight B-roll \`<= 40 MB\` (0 signage non-English / 0 klip banned), assembly Forensic Receipt mengikuti \`.agents/skills/nbe-visual-craft/SKILL.md\` (\`>= 3\` jenis chart spidol \`MarkerCharts.tsx\`, \`>= 2\` transisi \`NBETransitions.tsx\`, \`CutoutStage\`, \`EvidenceHighlightCard\`, \`DeskCameraCanvas\`, \`<RedPenWrap>\`, Bright Studio 3D \`luma >= 165\`, 0 plain-text slide), generate thumbnail langsung via Nano Banana (\`.agents/skills/nbe-thumbnail-art/SKILL.md\` Pass-2 solidness + \`scripts/qa_thumbnail.py\`), lolos \`pre_flight_lint.py --pre-still\` + \`npx tsc --noEmit\`, inspeksi stills + thumbnail \`1280x720\`/\`160x90\`/\`140x44\`.`,
    `4. **Preflight Zero-Leak & Unified Cloud Dispatch:** Wire \`<Ep${nextNum}Compositions />\` ke \`src/Root.tsx\`, WAJIB lolos \`node scripts/preflight-public-repo.js\` (0 leaks), push public repo, dispatch **SATU** run \`render-episode.yml\` (gabungan \`master_chapters\` + \`teasers\`, AES-256-GCM, \`veryfast\`, \`ebur128\` hard gate), dan catat \`runId\` di \`studio-brain/state/pending_runs.json\`.`,
    `5. **Remote Visual QA Ringan (\`--proof-only --keep-cloud\`):** Setelah hijau, tarik HANYA proof sheets (~5 MB) via \`python3 scripts/pull_cloud_artifacts.py --run-id <RUN_ID> --episode ${nextId} --out out/proof_${nextId} --proof-only --keep-cloud\`, audit 4 contact sheet \`4x3\` & \`manifest_*.json\` (\`<= -1.0 dBTP\`). JANGAN tarik MP4 di sesi Remote.`,
    `6. **Telemetry Close, Archive & VPS Parking Relay:** Update \`data/episode_registry.json\`, copy \`Ep${nextNum}_Metadata.json\` + \`.en.srt\`/\`.id.srt\` ke \`studio-brain/episodes/\`, jalankan \`episode_timer.py finish --episode ${nextId} --apply\`, \`archive_episode_media.py archive --episode ${nextId} --prune\`, append 4-Pillar Self-Critique ke \`evolution-log.md\` (mirror ke \`studio-brain/\`), set \`qaApproved: true\` di \`pending_runs.json\`, kosongkan \`activeSession\` di \`lock.json\`, lalu push kedua repo.`,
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
