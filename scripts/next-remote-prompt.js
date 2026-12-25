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
    ? `⚠️ SMART QUEUE CAP REACHED (${cap.parkedCount}/${cap.maxParkedEpisodes} parked: ${lock.parkedEpisodes.join(", ")}). Run Syntheticae Studio Hub or node scripts/sync-to-laptop.js --clean-vps on laptop before starting!\n\n`
    : "";

  const cleanGuardrail = isCurated ? String(slateEntry.yppGuardrail || "").replace(/\.+$/, "") : "";
  const step2Line = isCurated
    ? `2. **Role 1 — Curated 4-Pillar Slot + Visual R&D:** Slot **${nextCode}** terkunci di \`data/curated_slate.json\` — Pilar: **${slateEntry.pillar}** (${slateEntry.evidenceTrack}), Judul: **"${slateEntry.title}"**, Bukti Primer: ${slateEntry.primarySourceHint}, Artefak Visual: ${slateEntry.visualArtifact}, YPP Guardrail: ${cleanGuardrail}. Tetap jalankan \`python3 scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --rnd-board out/rnd_outlier_board.jpg\`, inspeksi \`out/rnd_outlier_board.jpg\` + \`studio-brain/references/taste_anchor_board.jpg\`, kunci \`openingArchetype: ${nextArchetype}\` (prev: \`${lastEp.openingArchetype}\`) & \`thumbnailArchetype: ${nextThumbArchetype}\` (prev: \`${lastEp.thumbnailArchetype}\`), tulis \`out/${nextId}_rnd_brief.json\` (TEPAT 1 \`innovationBet\` kontekstual), lalu verifikasi semua angka lewat **${slateEntry.evidenceTrack}** ke \`data/${nextId}_sources.md\` (JANGAN paksa \`edgartools\` 10-K jika Track 2/3!).`
    : `2. **Role 1 — R&D Scout & 1-Bet Brief (Company Forensics Track 1):** Jalankan \`python3 scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --mine-hooks --rnd-board out/rnd_outlier_board.jpg\`, inspeksi \`out/rnd_outlier_board.jpg\` + \`studio-brain/references/taste_anchor_board.jpg\`, kunci topik Company Forensics bebas duplikasi (\`title.py\` 0% overlap), \`openingArchetype: ${nextArchetype}\` (prev: \`${lastEp.openingArchetype}\`) & \`thumbnailArchetype: ${nextThumbArchetype}\` (prev: \`${lastEp.thumbnailArchetype}\`), tulis \`out/${nextId}_rnd_brief.json\` (TEPAT 1 \`innovationBet\` kontekstual), lalu audit SEC Form 10-K (\`edgartools\`) ke \`data/${nextId}_sources.md\`.`;

  const prompt = [
    `Jalankan siklus produksi flagship Not Boring Economics v4.1 **${nextCode}** (\`${nextId}\`) di sesi Remote (Neon XHigh) mengikuti \`studio-brain/runbook/cycle.md\` dan 100% aturan \`AGENTS.md\` + \`.agents/skills/nbe-pipeline/SKILL.md\` + \`.agents/skills/nbe-studio-roles/SKILL.md\`:`,
    ``,
    `1. **Pre-Flight, Bootstrap & Smart Queue Gate:** Pull \`syntheticae/not-boring-economics\` + \`studio-brain/\` (\`syntheticae/not-boring-economics-brain\`), jalankan \`bash scripts/bootstrap_remote_env.sh\`, cek \`studio-brain/state/lock.json\` (Smart Queue Cap \`${cap.parkedCount}/${cap.maxParkedEpisodes}\`), klaim \`activeSession\`, jalankan \`python3 scripts/episode_timer.py start --episode ${nextId}\`, lalu warisi pelajaran terbaru dari \`${lastEp.id.toUpperCase()}\` di \`evolution-log.md\`.`,
    step2Line,
    `3. **Thumbnail + Gate A Blind Critic (SEBELUM TSX):** Generate thumbnail langsung via Nano Banana (\`.agents/skills/nbe-thumbnail-art/SKILL.md\`: siluet utuh tidak terpotong, teks masif-lurus-solid, anti-slop) + \`scripts/qa_thumbnail.py\`, lalu WAJIB lolos **Gate A Blind Packaging Critic** (subagent \`research\` fresh-context, 5 VETO biner, max 2 rebuild) sebelum \`--install\`.`,
    `4. **Produksi Terpadu v4.2 (16:9 + 2 Standalone Shorts) + Gate B Blind Craft Critic:** Tulis script 16:9 + **2 Standalone Shorts (\`short1\`, \`short2\`, TANPA \`Teaser1\`, 9 call Puck)**, lolos \`pre_flight_lint.py --pre-tts\`, generate VO **STRICT \`Puck\`** (\`gemini-3.8-flash-tts\`, 13-key pool, TANPA fallback \`edge-tts\`/\`lite-tts\` — jika kuota habis, STOP & tunggu reset \`15:00 WIB\`) + \`tts_polish.py\` + dengarkan via \`read_file\` + SRT (\`gemini-3.8-flash\`), reuse \`data/asset_vault.json\`, screen daylight B-roll \`<= 40 MB\`, assembly Forensic Receipt (\`nbe-visual-craft\`: \`>= 3\` jenis chart \`MarkerCharts.tsx\`, \`>= 2\` transisi \`NBETransitions.tsx\`, \`CutoutStage\`, \`EvidenceHighlightCard\`, \`DeskCameraCanvas\`, \`<RedPenWrap padY>=8>\`, Bright Studio 3D \`luma >= 165\`, + 1 prototipe \`innovationBet\`), WAJIB \`pre_flight_lint.py --pre-still\` exit \`0\`, simpan output lint/audit ke \`out/${nextId}_lint_report.txt\`, render stills via \`python3 scripts/render_episode_stills.py --episode ${nextId} --build\`, lalu lolos **Gate B Blind Craft Critic** (max 3 ronde, batch semua fix + delta \`--only\`; \`>= 90/100\` R1/R2 atau \`>= 86\` dgn \`0\` Auto-Fail R3, vonis \`PROMOTE | EPISODE_ONLY | KILL\`).`,
    `5. **Preflight Zero-Leak, Unified Cloud Dispatch & Single Watch:** Wire \`<Ep${nextNum}Compositions />\` ke \`src/Root.tsx\`, WAJIB lolos \`node scripts/preflight-public-repo.js\` (0 leaks), push public repo, dispatch **SATU** run \`render-episode.yml\` (gabungan \`master_chapters\` + \`teasers=Ep${nextNum}Short1Vertical,Ep${nextNum}Short2Vertical\`, AES-256-GCM, \`superfast\`, dual-stage limiter + \`ebur128\` hard gate), catat \`runId\` di \`studio-brain/state/pending_runs.json\`, lalu pantau dengan SATU \`gh run watch <RUN_ID> -R syntheticae/not-boring-economics --exit-status --interval 30\` (dilarang loop \`time.sleep\` 400s berulang!).`,
    `6. **Remote Visual QA Ringan (\`--proof-only --keep-cloud\`):** Setelah hijau, tarik HANYA proof sheets (~5 MB) via \`python3 scripts/pull_cloud_artifacts.py --run-id <RUN_ID> --episode ${nextId} --out out/proof_${nextId} --proof-only --keep-cloud\`, audit 3 contact sheet \`4x3\` (Master + Short1 + Short2) & \`manifest_*.json\` (\`<= -1.0 dBTP\`). JANGAN tarik MP4 di sesi Remote.`,
    `7. **Telemetry Close, R&D Promote, Archive & VPS Parking Relay:** Update \`data/episode_registry.json\`, copy \`Final/Episode ${nextNum}/Ep${nextNum}_Metadata.json\` + \`.en.srt\` (plus \`.id.srt\` jika dibuat) ke \`studio-brain/episodes/\`, jalankan \`episode_timer.py finish --episode ${nextId} --apply\`, \`gh workflow run archive-broll-vault.yml -R syntheticae/not-boring-economics -f episode=${nextId}\` (hindari HTTP 401 proxy Remote), jika \`PROMOTE\` daftarkan komponen baru ke \`asset_vault.json\` + \`nbe-visual-craft/SKILL.md\`, append 4-Pillar Self-Critique (+ vonis Gate A/B) ke \`evolution-log.md\` (mirror ke \`studio-brain/\`), set \`qaApproved: true\` di \`pending_runs.json\`, kosongkan \`activeSession\` di \`lock.json\`, lalu push kedua repo.`,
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
