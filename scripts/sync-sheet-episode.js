#!/usr/bin/env node
"use strict";

/**
 * Not Boring Economics — Idempotent Production Hub Google Sheets Sync CLI.
 *
 * Reads NBE_SHEET_ID strictly from untracked `.env` / environment and
 * uses `gsheets readonly` / `gsheets mutate` to append a newly synced episode's
 * 3-row cluster (Master + 2 Teasers) into `Content Library`, insert its live
 * formula row into `Dashboard`, update `Next Rotation`, and mark matching
 * `Topic Pipeline` target `Completed`.
 *
 * Safe to re-run: skips automatically if `EPXX` already exists in `Content Library`.
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { loadDotEnvInto } = require("./artifact-crypto");

const ROOT = path.resolve(__dirname, "..");

function gsheetsBin() {
  return process.platform === "win32" ? "gsheets.cmd" : "gsheets";
}

function runGsheets(args) {
  const opts = { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] };
  if (process.platform === "win32") {
    return execFileSync("cmd.exe", ["/d", "/s", "/c", "gsheets", ...args], opts).trim();
  }
  return execFileSync(gsheetsBin(), args, opts).trim();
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
  } catch {
    // Fallback to metadata duration
  }
  return Number((fallbackSec / 60).toFixed(2));
}

function computeNextRotation(archetypes, currentArchetype) {
  const pool = archetypes && archetypes.length > 0
    ? archetypes
    : ["LiveFootageKineticSlam", "MacroPortalZoom", "TelemetryCountdownHook", "SplitCompareReveal", "BlueprintUnfoldStage"];
  const idx = pool.indexOf(currentArchetype);
  const start = idx >= 0 ? (idx + 1) % pool.length : 0;
  return [0, 1, 2].map((o) => pool[(start + o) % pool.length]).join("  →  ");
}

function resolveSheetIds(sid) {
  const info = JSON.parse(runGsheets(["readonly", "info", sid, "--json"]));
  const map = {};
  for (const s of info.sheets || []) {
    const title = s.properties?.title;
    if (title) map[title] = s.properties.sheetId ?? 0;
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
  const hasTeaserFiles =
    !masterOnly &&
    (fs.existsSync(path.join(safeFinalDir, `${epCap}_Teaser1_9x16.mp4`)) ||
      fs.existsSync(path.join(safeFinalDir, `${epCap}_Teaser2_9x16.mp4`)));
  const title = meta.primaryTitle || `${epCode} Documentary`;
  const thumbFile = meta.thumbnailFile || `${epCap}_Thumb_A_v5.png`;
  const desc = meta.facebookLongCaption || meta.youtubeDescription || "";
  const notes = meta.notes || "Full 16:9 Master (NBE v2, Puck VO, Cloud Matrix Render, -14 LUFS, YT 0 failed, dual SRT EN+ID).";

  const rows = [
    [
      lastNo + 1, epCode, `${epCap}_Master_16x9.mp4`, "16:9 Long-Form", masterMin,
      "YouTube & FB Video", title, desc,
      thumbFile, "Siap Upload", "Siap Upload", "", notes,
    ],
  ];

  if (hasShortFiles) {
    const t1Min = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Teaser1_9x16.mp4`), 38);
    const short1Min = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Short1_9x16.mp4`), 60);
    const short2Min = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Short2_9x16.mp4`), 60);
    rows.push(
      [
        lastNo + 2, `${epCode}-T1`, `${epCap}_Teaser1_9x16.mp4`, "9:16 Funnel Teaser", t1Min,
        "YT Shorts, IG & FB Reels", `${title} — Launch Teaser`, meta.facebookReelsCaption1 || "",
        thumbFile, "Siap Upload", "Siap Upload", "", "Launch Funnel Teaser (link Related Video to Master).",
      ],
      [
        lastNo + 3, `${epCode}-S1`, `${epCap}_Short1_9x16.mp4`, "9:16 Explainer Short", short1Min,
        "YT Shorts, IG & FB Reels", meta.short1Title || `${title} — Short 1`, meta.short1Caption || "",
        thumbFile, "Siap Upload", "Siap Upload", "", "Standalone Explainer Short 1.",
      ],
      [
        lastNo + 4, `${epCode}-S2`, `${epCap}_Short2_9x16.mp4`, "9:16 Explainer Short", short2Min,
        "YT Shorts, IG & FB Reels", meta.short2Title || `${title} — Short 2`, meta.short2Caption || "",
        thumbFile, "Siap Upload", "Siap Upload", "", "Standalone Explainer Short 2.",
      ],
    );
  } else if (hasTeaserFiles) {
    const t1Min = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Teaser1_9x16.mp4`), 54);
    const t2Min = ffprobeDurationMin(path.join(safeFinalDir, `${epCap}_Teaser2_9x16.mp4`), 54);
    rows.push(
      [
        lastNo + 2, `${epCode}-T1`, `${epCap}_Teaser1_9x16.mp4`, "9:16 Teaser", t1Min,
        "YT Shorts, IG & FB Reels", `${title} — Teaser 1`, meta.facebookReelsCaption1 || "",
        thumbFile, "Siap Upload", "Siap Upload", "", "Full-HD Teaser 1.",
      ],
      [
        lastNo + 3, `${epCode}-T2`, `${epCap}_Teaser2_9x16.mp4`, "9:16 Teaser", t2Min,
        "YT Shorts, IG & FB Reels", `${title} — Teaser 2`, meta.facebookReelsCaption2 || "",
        thumbFile, "Siap Upload", "Siap Upload", "", "Full-HD Teaser 2.",
      ],
    );
  }

  return { rows, masterMin, thumbFile };
}

function syncEpisodeToSheet(episodeId, options = {}) {
  const dryRun = Boolean(options.dryRun);
  const masterOnly = Boolean(options.masterOnly);
  const appendVerticals = Boolean(options.appendVerticals);
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, ROOT);
  const sid = (envCopy.NBE_SHEET_ID || "").trim();
  if (!sid) {
    throw new Error("NBE_SHEET_ID is not set in environment or untracked .env");
  }

  const epLower = episodeId.trim().toLowerCase();
  const epCode = epLower.toUpperCase();
  const epCap = epLower.charAt(0).toUpperCase() + epLower.slice(1);

  const metaCandidates = [
    path.join(ROOT, "Final", `${epCap}_Metadata.json`),
    path.join(ROOT, "studio-brain", "episodes", `${epCap}_Metadata.json`),
  ];
  const metaPath = metaCandidates.find((p) => fs.existsSync(p));
  if (!metaPath) {
    throw new Error(`Metadata file not found for ${epCode} in Final/ or studio-brain/episodes/`);
  }
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));

  const sheetIds = resolveSheetIds(sid);

  // Check idempotency in Content Library!A1:B200 (header row 1, data starts row 2)
  const libRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Content Library'!A1:B200", "--json"]));
  const existingCodes = new Set(libRaw.slice(1).map((row) => String(row[1] || "").trim().toUpperCase()));
  if (existingCodes.has(epCode) && !appendVerticals) {
    console.log(`[sync-sheet] ${epCode} already exists in Content Library — skipping (idempotent).`);
    return { synced: false, reason: "already_exists", episode: epCode };
  }

  let lastRow = 1;
  let lastNo = 0;
  for (let i = 1; i < libRaw.length; i += 1) {
    const code = String(libRaw[i]?.[1] || "").trim().toUpperCase();
    if (code) {
      lastRow = i + 1;
      const n = Number(libRaw[i]?.[0]);
      if (Number.isFinite(n) && n > lastNo) lastNo = n;
    }
  }
  const startRow = lastRow + 1;
  const cluster = buildEpisodeSheetCluster({
    epCode,
    epCap,
    lastNo,
    meta,
    finalDir: path.join(ROOT, "Final"),
    masterOnly: appendVerticals ? false : masterOnly,
  });
  let rows = cluster.rows;
  if (appendVerticals) {
    rows = rows
      .filter((r) => !existingCodes.has(String(r[1] || "").trim().toUpperCase()))
      .map((r, idx) => [lastNo + 1 + idx, ...r.slice(1)]);
    if (rows.length === 0) {
      console.log(`[sync-sheet] All ${epCode} vertical rows already exist in Content Library — skipping (idempotent).`);
      return { synced: false, reason: "already_exists", episode: epCode };
    }
  }
  const { masterMin, thumbFile } = cluster;
  const endRow = startRow + rows.length - 1;

  // Locate Long-Form Count formula row dynamically inside Dashboard!A1:C25
  const dashRaw = JSON.parse(runGsheets(["readonly", "read", sid, "Dashboard!A1:C25", "--json"]));
  let countRowNum = null;
  for (let i = 0; i < dashRaw.length; i += 1) {
    const metric = String(dashRaw[i]?.[0] || "").trim().toLowerCase();
    if (metric.includes("long-form count")) {
      countRowNum = i + 1;
      break;
    }
  }

  // Locate matching episode row in Topic Pipeline!A1:F40 (Status is column F)
  const pipeRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Topic Pipeline'!A1:F40", "--json"]));
  let pipeMatchRow = null;
  for (let i = 1; i < pipeRaw.length; i += 1) {
    if (String(pipeRaw[i]?.[0] || "").trim().toUpperCase() === epCode) {
      pipeMatchRow = i + 1;
      break;
    }
  }

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          episode: epCode,
          sheetIds,
          contentLibraryRange: `'Content Library'!A${startRow}:M${endRow}`,
          masterMin,
          thumbnailFile: thumbFile,
          postingColumnValue: rows[0][11],
          dashboardLongFormCountCell: countRowNum ? `Dashboard!B${countRowNum}` : null,
          topicPipelineStatusCell: pipeMatchRow ? `'Topic Pipeline'!F${pipeMatchRow}` : null,
          rowCount: rows.length,
        },
        null,
        2,
      ),
    );
    return { synced: false, dryRun: true, episode: epCode };
  }

  const batchOps = [
    { op: "write", range: `'Content Library'!A${startRow}:M${endRow}`, data: rows },
  ];
  if (!appendVerticals && countRowNum) {
    batchOps.push({
      op: "write",
      range: `Dashboard!B${countRowNum}:B${countRowNum}`,
      data: [['=COUNTIF(\'Content Library\'!D2:D,"16:9*")']],
    });
  }
  if (!appendVerticals && pipeMatchRow) {
    batchOps.push({
      op: "write",
      range: `'Topic Pipeline'!F${pipeMatchRow}:F${pipeMatchRow}`,
      data: [["Completed"]],
    });
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "nbe-sheet-"));
  try {
    const batchFile = path.join(tmpDir, "batch.json");
    fs.writeFileSync(batchFile, JSON.stringify(batchOps, null, 2), "utf8");
    runGsheets(["mutate", "batch", sid, "-f", batchFile]);
    console.log(
      `[sync-sheet] Synced ${epCode} -> Content Library rows ${startRow}-${endRow} (Posting blank), ` +
      `Dashboard!B${countRowNum || "?"}, Topic Pipeline!F${pipeMatchRow || "?"}.`,
    );
    return { synced: true, episode: epCode, startRow, endRow, countRowNum, pipeMatchRow };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function main() {
  const epIdx = process.argv.indexOf("--episode");
  if (epIdx < 0 || !process.argv[epIdx + 1]) {
    throw new Error("Usage: node scripts/sync-sheet-episode.js --episode <epXX> [--master-only] [--append-verticals] [--dry-run]");
  }
  const dryRun = process.argv.includes("--dry-run");
  const masterOnly = process.argv.includes("--master-only");
  const appendVerticals = process.argv.includes("--append-verticals");
  syncEpisodeToSheet(process.argv[epIdx + 1], { dryRun, masterOnly, appendVerticals });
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
