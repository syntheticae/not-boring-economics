#!/usr/bin/env node
"use strict";

/**
 * Not Boring Economics v5.6 — Lean Plain-Text Remote Dispatch Card Generator (<= 3.5 KB).
 *
 * Usage:
 *   node scripts/next-remote-prompt.js             # episode-specific v5.6 dispatch card
 *   node scripts/next-remote-prompt.js --general   # evergreen episode-agnostic v5.6 dispatch card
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

function sanitizePlain(text) {
  return String(text || "")
    .replace(/\*+/g, "")
    .replace(/##+/g, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractLastNextUpgrade(evoPath, maxLen = 220) {
  if (!fs.existsSync(evoPath)) return "Run scripts/session_brief.py --episode auto for N-1 lessons.";
  const rows = fs
    .readFileSync(evoPath, "utf8")
    .split(/\r?\n/)
    .filter((ln) => ln.trim().startsWith("| **"));
  if (rows.length === 0) return "";
  const cols = rows[rows.length - 1].trim().replace(/^\||\|$/g, "").split("|");
  const cell = sanitizePlain(cols[4] || cols[cols.length - 1] || "");
  return cell.length > maxLen ? `${cell.slice(0, maxLen - 3).trim()}...` : cell;
}

function buildGeneralPrompt() {
  return [
    "Run the autonomous Not Boring Economics v5.6 flagship cycle (target <= 75-85m active) for the next sequential episode in this Remote session.",
    "",
    "Invariants: Follow AGENTS.md and studio-brain/runbook/cycle.md, loading .agents/skills/ JIT per wave (nbe-studio-roles, nbe-thumbnail-art, sec-10k-forensics, nbe-scriptwriter, nbe-script-reviewer, nbe-visual-craft, nbe-pipeline). Self-initiate 1 scoped innovationBet; lock 1 single continuous BGM track rotated from public/audio/nbe_studio/ (bgmMode=\"master\", bgmActCount=1), strict Puck VO (gemini-3.8-flash-tts, 4-wide, 0 fallback), EN-only .en.srt, and 3-Axis Thumbnail Tuple (avoid last 3 bgPalette and last 2 layoutGeometry).",
    "",
    "W0 (2m): Pull public + studio-brain, run bash scripts/bootstrap_remote_env.sh + python3 scripts/session_brief.py --episode auto (check Smart Queue Cap, curated slot, rotated bgmActs, N-1 upgrades), claim lock.json, start episode_timer.py, run nbe_topic_scout.py --curated-fast, write out/<epXX>_rnd_brief.json.",
    "W1 (10m parallel): Research subagent -> <= 8 KB data/<epXX>_sources.md (Track 1: scripts/sec_audit.py) || 2 orthogonal Nano Banana thumbs -> qa_thumbnail.py --compare-ab -> 1-call Gate A (gate_a_ab_board.png, >= 86) || broll_fetcher.py --mode search + cutouts.",
    "W2 (18m overlapped): Draft 16:9 (>= 1,550w / >= 8:30 mid-roll, 2 open loops Ch02-Ch04) + 2 Shorts (90-115w / 30-38s, <= 11w hook, 1A linked-below micro-bridge or open loop) -> audit_script_craft.py --strict + Gate S Hybrid 1C (>= 88, flash R2). Launch generate_episode_vo.py --phase synth --target all --workers 4 async while trimming B-roll & building innovationBet + Ch05 3D -> view_file QA MP3s + qa_diff_report.json -> --phase align + srt_exporter.py.",
    "W3-W4 (39m): scaffold_episode_tsx.py + timeline_summary.py -> 3 disjoint TSX workers (Ch01-04, Ch05-07, Shorts) -> pre_flight_lint --pre-still + tsc + stills --build -> Gate B Hybrid 1C -> closeout_episode.py promote BEFORE push -> preflight (0 leaks) + 1 render-episode.yml run + background gh run watch while staging closeout_episode.py stage-metadata (incl. pinnedComment) -> inspect 3 proof sheets -> closeout_episode.py finalize --archive-broll --push.",
  ].join("\n");
}

function buildNextPrompt(rootDir = ROOT) {
  const regPath = path.join(rootDir, "data", "episode_registry.json");
  const lockPath = path.join(rootDir, "studio-brain", "state", "lock.json");
  const evoPath = path.join(rootDir, ".agents", "skills", "nbe-pipeline", "references", "evolution-log.md");
  const slatePath = path.join(rootDir, "data", "curated_slate.json");

  const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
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

  const last3 = completed.slice(-3);
  const avoidPalettes = last3.map((e) => e.bgPalette).filter(Boolean);
  const avoidGeoms = completed.slice(-2).map((e) => e.layoutGeometry).filter(Boolean);
  const last3Ids = last3.map((e) => String(e.id || "").toUpperCase()).join("/");
  const nextThumbArchetype = "3AxisTuple";
  const nextBgmActs = computeNextBgmActs(lastEp);
  const nextTrackLabel = `${nextBgmActs[0]} (${NBE_TRACK_TITLES[nextBgmActs[0]] || nextBgmActs[0]})`;

  const latestUpgrade = extractLastNextUpgrade(evoPath, 210);
  const cap = checkQueueCap(lock);
  const warnBanner = cap.blocked
    ? `WARNING: SMART QUEUE CAP REACHED (${cap.parkedCount}/${cap.maxParkedEpisodes} parked: ${lock.parkedEpisodes.join(", ")}). Run Syntheticae Studio Hub or node scripts/sync-to-laptop.js --clean-vps on laptop before starting!\n\n`
    : "";

  const slotLine = isCurated
    ? `Slot ${nextCode} (${nextId}): ${slateEntry.pillar} / ${slateEntry.evidenceTrack}${slateEntry.ticker ? ` / ${slateEntry.ticker}` : ""} | Title: "${slateEntry.title}" | Hook: "${slateEntry.thumbnailHook || "0-3 words"}" | YPP: ${sanitizePlain(slateEntry.yppGuardrail)}`
    : `Slot ${nextCode} (${nextId}): Auto-Scout Company Forensics (Track 1 SEC 10-K via scripts/sec_audit.py).`;

  const tupleLine = `Thumb 3-Axis Tuple: avoid last-3 bgPalette (${avoidPalettes.length ? avoidPalettes.join(", ") : `see ${last3Ids}`}) + last-2 layoutGeometry (${avoidGeoms.length ? avoidGeoms.join(", ") : "vary vs last 2"}); run 2 orthogonal A/B -> qa_thumbnail.py --compare-ab -> 1-call Gate A.`;

  const prompt = [
    `Run Not Boring Economics v5.6 autonomous flagship cycle for ${nextCode} (${nextId}) in this Remote session (target <= 75-85m active).`,
    ``,
    slotLine,
    `Locks: Queue ${cap.parkedCount}/${cap.maxParkedEpisodes} | Opening: ${nextArchetype} | Single BGM (bgmMode="master", bgmActCount=1): public/audio/nbe_studio/${nextTrackLabel} | Strict Puck VO (4-wide, 0 fallback) | EN-only .en.srt.`,
    tupleLine,
    `N-1 Upgrade (${String(lastEp.id || "N-1").toUpperCase()}): ${latestUpgrade}`,
    ``,
    `Follow studio-brain/runbook/cycle.md (Wave 0-4 DAG) + AGENTS.md invariants, loading .agents/skills/ JIT per wave:`,
    `- W0 (2m): git pull public+brain, bootstrap_remote_env.sh, python3 scripts/session_brief.py --episode ${nextId}, claim lock.json, episode_timer.py start, nbe_topic_scout.py --curated-fast, write out/${nextId}_rnd_brief.json (1 scoped innovationBet).`,
    `- W1 (10m parallel): Research subagent -> <= 8 KB data/${nextId}_sources.md (Track 1: sec_audit.py) || 2 orthogonal thumbs -> qa_thumbnail.py --compare-ab -> Gate A (>= 86) || broll_fetcher.py --mode search + cutouts.`,
    `- W2 (18m overlapped): Draft 16:9 (>= 1,550w / >= 8:30 mid-roll, 2 open loops Ch02-Ch04) + 2 Shorts (90-115w / 30-38s, <= 11w hook, 1A linked-below or open loop) -> audit_script_craft.py --strict + Gate S Hybrid 1C (>= 88, flash R2). Launch generate_episode_vo.py --phase synth --target all --workers 4 async while trimming B-roll & building innovationBet + Ch05 3D -> view_file QA MP3s -> --phase align + srt_exporter.py.`,
    `- W3-W4 (39m): scaffold_episode_tsx.py + timeline_summary.py -> 3 disjoint TSX workers (Ch01-04, Ch05-07, Shorts) -> pre_flight_lint --pre-still + tsc + stills --build -> Gate B Hybrid 1C -> closeout_episode.py promote BEFORE push -> preflight (0 leaks) + 1 render-episode.yml run + background gh run watch while running closeout_episode.py stage-metadata (incl. pinnedComment) -> view 3 proof sheets -> closeout_episode.py finalize --archive-broll --push.`,
  ].join("\n");

  return {
    nextId,
    nextCode,
    nextArchetype,
    nextThumbArchetype,
    nextBgmActs,
    avoidPalettes,
    avoidGeoms,
    cap,
    latestRow: latestUpgrade,
    warnBanner,
    prompt,
  };
}

function main() {
  const copy = process.argv.includes("--copy");
  const general = process.argv.includes("--general");
  if (general) {
    const prompt = buildGeneralPrompt();
    console.log(prompt);
    if (copy && process.platform === "win32") {
      execFileSync("clip", [], { input: prompt, encoding: "utf8" });
      console.log("\n[next-remote-prompt] Copied evergreen general NBE v5.6 prompt to Windows clipboard!");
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
    console.log(`\n[next-remote-prompt] Copied ${info.nextCode} (${info.nextArchetype} / ${info.nextBgmActs[0]}) prompt to Windows clipboard!`);
  }
}

if (require.main === module) {
  main();
}

module.exports = { buildNextPrompt, buildGeneralPrompt, computeNextBgmActs };
