#!/usr/bin/env node
"use strict";

/**
 * Not Boring Economics v3 — Idempotent 4-Tab Production Hub Google Sheets Sync CLI.
 *
 * Reads NBE_SHEET_ID strictly from untracked `.env` / environment and syncs:
 *   1. `Content Library`      — appends Master + Vertical Pack rows (`Posting` BLANK)
 *   2. `Dashboard`            — refreshes live KPI counts + Next Rotation + episode tracker row
 *   3. `Topic Pipeline`       — marks matching `EPXX` row `Completed` (header-detected Status col)
 *   4. `Production Telemetry` — appends `productionTiming` row (idempotent on Episode + Track)
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { loadDotEnvInto } = require("./artifact-crypto");

const ROOT = path.resolve(__dirname, "..");

function runGsheets(args) {
  const opts = { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] };
  if (process.platform === "win32") {
    return execFileSync("cmd.exe", ["/d", "/s", "/c", "gsheets", ...args], opts).trim();
  }
  return execFileSync("gsheets", args, opts).trim();
}

function ffprobeDurationMin(mp4Path, fallbackSec = 0) {
  if (!fs.existsSync(mp4Path)) return Number((fallbackSec / 60).toFixed(2));
  try {
    const out = execFileSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", mp4Path],
      { encoding: "utf8" },
    ).trim();
    const sec = Number(out);
    if (Number.isFinite(sec) && sec > 0) return Number((sec / 60).toFixed(2));
  } catch { /* fallback */ }
  return Number((fallbackSec / 60).toFixed(2));
}

function colIndexToA1(idx) {
  let n = idx + 1;
  let s = "";
  while (n > 0) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function computeNextRotation(archetypes, currentArchetype) {
  const pool = archetypes && archetypes.length > 0
    ? archetypes
    : ["LiveWarehouseReceiptHook", "Form10KLineAuditSlam", "PriceTagParadoxSplit", "CounterintuitiveNumberReveal", "PhysicalObjectTearDown"];
  const idx = pool.indexOf(currentArchetype);
  const start = idx >= 0 ? (idx + 1) % pool.length : 0;
  return [0, 1, 2].map((o) => pool[(start + o) % pool.length]).join("  →  ");
}

function resolveSheetIds(sid) {
  const info = JSON.parse(runGsheets(["readonly", "info", sid, "--json"]));
  const map = {};
  for (const s of info.sheets || []) {
    if (s.properties?.title) map[s.properties.title] = s.properties.sheetId ?? 0;
  }
  return map;
}

function buildEpisodeSheetCluster({ epCode, epCap, lastNo, meta = {}, finalDir, masterOnly = false }) {
  const safeFinalDir = finalDir || path.join(ROOT, "Final");
  const masterMin = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Master_16x9.mp4`), Number(meta.durationSec || 800));
  const hasShortFiles =
    !masterOnly &&
    (fs.existsSync(path.join(safeFinalDir, `${epCap}_Short1_9x16.mp4`)) ||
      fs.existsSync(path.join(safeFinalDir, `${epCap}_Short2_9x16.mp4`)));
  const title = meta.primaryTitle || `${epCode} Documentary`;
  const thumbFile = meta.thumbnailFile || `${epCap}_Thumb_A_v5.png`;
  const desc = meta.facebookLongCaption || meta.youtubeDescription || "";
  const t = meta.productionTiming || null;
  const prodSuffix = t && Number.isFinite(Number(t.totalCycleMinutes)) ? ` Prod: ${Number(t.totalCycleMinutes).toFixed(1)}m.` : "";
  const notes = `${meta.notes || "NBE v3 Master (-14 LUFS, YT 0 failed, dual SRT EN+ID)."}${prodSuffix}`.trim();

  const rows = [
    [
      lastNo + 1, epCode, `${epCap}_Master_16x9.mp4`, "16:9 Long-Form", masterMin,
      "YouTube & FB Video", title, desc, thumbFile, "Siap Upload", "Siap Upload", "", notes,
    ],
  ];

  if (hasShortFiles) {
    const t1Min = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Teaser1_9x16.mp4`), 42);
    const s1Min = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Short1_9x16.mp4`), 56);
    const s2Min = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Short2_9x16.mp4`), 51);
    rows.push(
      [lastNo + 2, `${epCode}-T1`, `${epCap}_Teaser1_9x16.mp4`, "9:16 Funnel Teaser", t1Min, "YT Shorts, IG & FB Reels", `${title} — Launch Teaser`, meta.facebookReelsCaption1 || "", thumbFile, "Siap Upload", "Siap Upload", "", "Launch Funnel Teaser (link Related Video to Master)."],
      [lastNo + 3, `${epCode}-S1`, `${epCap}_Short1_9x16.mp4`, "9:16 Explainer Short", s1Min, "YT Shorts, IG & FB Reels", meta.short1Title || `${title} — Short 1`, meta.short1Caption || "", thumbFile, "Siap Upload", "Siap Upload", "", "Standalone Explainer Short 1."],
      [lastNo + 4, `${epCode}-S2`, `${epCap}_Short2_9x16.mp4`, "9:16 Explainer Short", s2Min, "YT Shorts, IG & FB Reels", meta.short2Title || `${title} — Short 2`, meta.short2Caption || "", thumbFile, "Siap Upload", "Siap Upload", "", "Standalone Explainer Short 2."],
    );
  }
  return { rows, masterMin, thumbFile };
}

function buildTelemetryRow(epCode, meta) {
  const pt = meta.productionTiming;
  if (!pt || !Number.isFinite(Number(pt.totalCycleMinutes))) return null;
  const dateStr = String(pt.completedUtc || new Date().toISOString()).slice(0, 10);
  const loud = (pt.lufs != null && pt.truePeak != null) ? `${pt.lufs} LUFS / ${pt.truePeak} dBTP` : "";
  return [
    epCode,
    pt.track || "16:9+9:16 Unified",
    dateStr,
    pt.pipelineVersion || "v3.0",
    Number(pt.totalCycleMinutes),
    Number(pt.preProdMinutes || 0),
    Number(pt.cloudRenderMinutes || 0),
    Number(pt.proofQaMinutes || 0),
    pt.deltaVsPrevMinutes != null ? Number(pt.deltaVsPrevMinutes) : "",
    pt.tempoMedianPct != null ? Number(pt.tempoMedianPct) : "",
    loud,
    pt.topBottleneck || "",
    pt.upgradeApplied || "",
  ];
}

function syncEpisodeToSheet(episodeId, options = {}) {
  const dryRun = Boolean(options.dryRun);
  const masterOnly = Boolean(options.masterOnly);
  const appendVerticals = Boolean(options.appendVerticals);
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, ROOT);
  const sid = (envCopy.NBE_SHEET_ID || "").trim();
  if (!sid) throw new Error("NBE_SHEET_ID is not set in environment or untracked .env");

  const epLower = episodeId.trim().toLowerCase();
  const epCode = epLower.toUpperCase();
  const epCap = epLower.charAt(0).toUpperCase() + epLower.slice(1);

  const metaPath = path.join(ROOT, "Final", `${epCap}_Metadata.json`);
  if (!fs.existsSync(metaPath)) throw new Error(`Metadata file not found: Final/${epCap}_Metadata.json`);
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));

  const regPath = path.join(ROOT, "data", "episode_registry.json");
  const reg = fs.existsSync(regPath) ? JSON.parse(fs.readFileSync(regPath, "utf8")) : {};
  const sheetIds = resolveSheetIds(sid);

  const libRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Content Library'!A1:B200", "--json"]));
  const existingCodes = new Set(libRaw.slice(1).map((r) => String(r[1] || "").trim().toUpperCase()));

  let lastRow = 1;
  let lastNo = 0;
  for (let i = 1; i < libRaw.length; i += 1) {
    if (String(libRaw[i]?.[1] || "").trim()) {
      lastRow = i + 1;
      const n = Number(libRaw[i]?.[0]);
      if (Number.isFinite(n) && n > lastNo) lastNo = n;
    }
  }
  const cluster = buildEpisodeSheetCluster({ epCode, epCap, lastNo, meta, finalDir: path.join(ROOT, "Final"), masterOnly: appendVerticals ? false : masterOnly });
  let rows = cluster.rows;
  if (appendVerticals || existingCodes.has(epCode)) {
    rows = rows.filter((r) => !existingCodes.has(String(r[1] || "").trim().toUpperCase()))
      .map((r, i) => [lastNo + 1 + i, ...r.slice(1)]);
  }

  // Telemetry tab idempotency
  let telAppendRow = null;
  let telNextRow = 2;
  const candidateTel = buildTelemetryRow(epCode, meta);
  if (sheetIds["Production Telemetry"] !== undefined && candidateTel) {
    const telRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Production Telemetry'!A1:B200", "--json"]));
    const seen = new Set(telRaw.slice(1).map((r) => `${String(r[0] || "").trim().toUpperCase()}|${String(r[1] || "").trim().toLowerCase()}`));
    telNextRow = telRaw.length + 1;
    if (!seen.has(`${epCode}|${String(candidateTel[1]).toLowerCase()}`)) telAppendRow = candidateTel;
  }

  // Topic Pipeline Status column (header-detected!)
  const pipeRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Topic Pipeline'!A1:K60", "--json"]));
  const pipeHeader = (pipeRaw[0] || []).map((h) => String(h || "").trim().toLowerCase());
  const statusColIdx = Math.max(0, pipeHeader.indexOf("status"));
  const statusColA1 = colIndexToA1(pipeHeader.indexOf("status") >= 0 ? statusColIdx : 7);
  let pipeMatchRow = null;
  for (let i = 1; i < pipeRaw.length; i += 1) {
    if (String(pipeRaw[i]?.[0] || "").trim().toUpperCase() === epCode) {
      pipeMatchRow = i + 1;
      break;
    }
  }

  // Dashboard tracker check
  const dashRaw = JSON.parse(runGsheets(["readonly", "read", sid, "Dashboard!A1:G40", "--json"]));
  const dashEpRows = dashRaw.slice(13).map((r) => String(r[0] || "").trim().toUpperCase()).filter(Boolean);
  const dashHasEp = dashEpRows.includes(epCode);
  const dashNextRow = Math.max(14, dashRaw.length + 1);
  let rotRowNum = null;
  for (let i = 0; i < dashRaw.length; i += 1) {
    if (String(dashRaw[i]?.[0] || "").trim().toLowerCase().includes("next archetype rotation")) {
      rotRowNum = i + 1;
      break;
    }
  }

  if (dryRun) {
    console.log(JSON.stringify({
      dryRun: true,
      episode: epCode,
      tabs: Object.keys(sheetIds),
      contentRowsToAdd: rows.length,
      alreadyInContentLibrary: existingCodes.has(epCode),
      telemetryRowToAdd: Boolean(telAppendRow),
      topicPipelineStatusCell: pipeMatchRow ? `'Topic Pipeline'!${statusColA1}${pipeMatchRow}` : null,
      dashboardHasEpisode: dashHasEp,
      dashboardRotationRow: rotRowNum,
    }, null, 2));
    return { synced: false, dryRun: true, episode: epCode };
  }

  if (rows.length === 0 && !telAppendRow && dashHasEp) {
    console.log(`[sync-sheet] ${epCode} already fully synced across all 4 tabs — skipping (idempotent).`);
    return { synced: false, reason: "already_exists", episode: epCode };
  }

  const batchOps = [];
  if (rows.length > 0) {
    batchOps.push({ op: "write", range: `'Content Library'!A${lastRow + 1}:M${lastRow + rows.length}`, data: rows });
  }
  if (telAppendRow) {
    batchOps.push({ op: "write", range: `'Production Telemetry'!A${telNextRow}:M${telNextRow}`, data: [telAppendRow] });
  }
  if (pipeMatchRow) {
    batchOps.push({ op: "write", range: `'Topic Pipeline'!${statusColA1}${pipeMatchRow}:${statusColA1}${pipeMatchRow}`, data: [["Completed"]] });
  }
  if (!dashHasEp) {
    batchOps.push({
      op: "write",
      range: `Dashboard!A${dashNextRow}:G${dashNextRow}`,
      data: [[
        epCode,
        `=IFERROR(INDEX('Content Library'!G2:G,MATCH("${epCode}",'Content Library'!B2:B,0)),"")`,
        `=IFERROR(INDEX('Content Library'!E2:E,MATCH("${epCode}",'Content Library'!B2:B,0)),0)`,
        `=COUNTIF('Content Library'!B2:B,"${epCode}-*")`,
        `=IFERROR(SUMIF('Production Telemetry'!A2:A,"${epCode}*",'Production Telemetry'!E2:E),0)`,
        `=IFERROR(INDEX('Content Library'!J2:J,MATCH("${epCode}",'Content Library'!B2:B,0)),"")`,
        `=IFERROR(INDEX('Content Library'!L2:L,MATCH("${epCode}",'Content Library'!B2:B,0)),"")`,
      ]],
    });
  }
  if (rotRowNum && meta.openingArchetype) {
    batchOps.push({
      op: "write",
      range: `Dashboard!B${rotRowNum}:B${rotRowNum}`,
      data: [[computeNextRotation(reg.openingArchetypes, meta.openingArchetype)]],
    });
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "nbe-sheet-"));
  try {
    const batchFile = path.join(tmpDir, "batch.json");
    fs.writeFileSync(batchFile, JSON.stringify(batchOps, null, 2), "utf8");
    runGsheets(["mutate", "batch", sid, "-f", batchFile]);
    console.log(`[sync-sheet] Synced ${epCode} (${batchOps.length} batch op(s), Posting left blank).`);
    return { synced: true, episode: epCode, ops: batchOps.length };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function main() {
  const epIdx = process.argv.indexOf("--episode");
  if (epIdx < 0 || !process.argv[epIdx + 1]) {
    throw new Error("Usage: node scripts/sync-sheet-episode.js --episode <epXX> [--master-only] [--append-verticals] [--dry-run]");
  }
  syncEpisodeToSheet(process.argv[epIdx + 1], {
    dryRun: process.argv.includes("--dry-run"),
    masterOnly: process.argv.includes("--master-only"),
    appendVerticals: process.argv.includes("--append-verticals"),
  });
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error(`[sync-sheet] ERROR: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { syncEpisodeToSheet, computeNextRotation, buildEpisodeSheetCluster };
