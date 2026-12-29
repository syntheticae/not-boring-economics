#!/usr/bin/env node
"use strict";

/**
 * Not Boring Economics v4 — Idempotent Executive 4-Tab Production Hub Sync CLI.
 *
 * Reads NBE_SHEET_ID strictly from untracked `.env` / environment and syncs with
 * the Row-3 header / Row-4 data Executive layout:
 *   1. `Content Library`      — appends Master + Vertical Pack rows (`Posting` BLANK),
 *                               copies format + dropdown validation + heavy Master top border
 *   2. `Dashboard`            — inserts live formula row directly into Episode Catalog
 *                               (expanding rows cleanly above the status breakdown & chart)
 *                               and updates Next Rotation
 *   3. `Topic Pipeline`       — marks matching `EPXX` row `Completed` (header-detected Status col)
 *   4. `Production Telemetry` — appends `productionTiming` row (idempotent on Episode + Track)
 *                               copying cell/DATE/number formatting from previous row
 */

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { loadDotEnvInto } = require("./artifact-crypto");

const ROOT = path.resolve(__dirname, "..");

function resolveGsheetsCandidates() {
  if (process.platform !== "win32") return ["gsheets"];
  const candidates = [];
  // Prefer newest Antigravity plugin CLI shims, falling through if an ephemeral shim rotated
  const shimsDir = path.join(os.homedir(), ".gemini", "antigravity", "plugin_cli_shims");
  if (fs.existsSync(shimsDir)) {
    const shims = [];
    for (const d of fs.readdirSync(shimsDir, { withFileTypes: true })) {
      if (!d.isDirectory() || !d.name.startsWith("agy-plugin-cli-")) continue;
      const cmdPath = path.join(shimsDir, d.name, "gsheets.cmd");
      if (fs.existsSync(cmdPath)) {
        shims.push({ cmdPath, mtimeMs: fs.statSync(cmdPath).mtimeMs });
      }
    }
    shims.sort((a, b) => b.mtimeMs - a.mtimeMs);
    for (const s of shims) candidates.push(s.cmdPath);
  }
  candidates.push("gsheets");
  return candidates;
}

function runGsheets(args) {
  const opts = { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] };
  const candidates = resolveGsheetsCandidates();
  let lastErr = null;
  for (const bin of candidates) {
    try {
      if (process.platform === "win32") {
        return execFileSync("cmd.exe", ["/d", "/s", "/c", bin, ...args], opts).trim();
      }
      return execFileSync(bin, args, opts).trim();
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("No working gsheets CLI shim found");
}

function episodeFinalDir(ep, baseFinalDir = path.join(ROOT, "Final")) {
  const m = String(ep || "").trim().match(/(\d+)/);
  return m ? path.join(baseFinalDir, `Episode ${m[1].padStart(2, "0")}`) : baseFinalDir;
}

function resolveEpisodeFile(ep, filename, baseFinalDir = path.join(ROOT, "Final")) {
  const sub = path.join(episodeFinalDir(ep, baseFinalDir), filename);
  if (fs.existsSync(sub)) return sub;
  return path.join(baseFinalDir, filename);
}

function runJsonBatch(sid, subcmd, payload, prefix) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  try {
    const file = path.join(tmpDir, "req.json");
    fs.writeFileSync(file, JSON.stringify(payload, null, 2), "utf8");
    return runGsheets(["mutate", subcmd, sid, "-f", file]);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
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
  return [0, 1, 2].map((o) => pool[(start + o) % pool.length]).join(" → ");
}

function computeNextThumbRotation(thumbs, currentThumb) {
  const pool = thumbs && thumbs.length > 0
    ? thumbs
    : [
        "EditorialFlatLayForensics",
        "SurrealMaterialTransform",
        "RippedPaperMacroReveal",
        "MixedMediaPhotoCollage",
        "TactilePhysicalMetaphor",
        "MonumentalScaleDepth",
      ];
  const idx = pool.indexOf(currentThumb);
  return pool[idx >= 0 ? (idx + 1) % pool.length : 0];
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
  const masterMin = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Master_16x9.mp4`, safeFinalDir), Number(meta.durationSec || 800));
  const hasTeaser1File =
    !masterOnly && fs.existsSync(resolveEpisodeFile(epCode, `${epCap}_Teaser1_9x16.mp4`, safeFinalDir));
  const hasShort1File =
    !masterOnly && fs.existsSync(resolveEpisodeFile(epCode, `${epCap}_Short1_9x16.mp4`, safeFinalDir));
  const hasShort2File =
    !masterOnly && fs.existsSync(resolveEpisodeFile(epCode, `${epCap}_Short2_9x16.mp4`, safeFinalDir));
  const hasShortFiles = hasTeaser1File || hasShort1File || hasShort2File;
  const title = meta.title || meta.primaryTitle || `${epCode} Documentary`;
  const thumbFile = path.basename(String(meta.thumbnailFile || meta.thumbnailPath || `${epCap}_Thumb_A.png`));
  const desc = meta.description || meta.facebookLongCaption || meta.youtubeDescription || "";
  const vertList = Array.isArray(meta.verticals) ? meta.verticals : [];
  const nonTeaserVerts = vertList.filter((v) => String(v?.id || "").toLowerCase() !== "teaser1");
  const findVert = (id, idx) =>
    vertList.find((v) => String(v?.id || "").toLowerCase() === id) || nonTeaserVerts[idx] || null;
  const t1Vert = vertList.find((v) => String(v?.id || "").toLowerCase() === "teaser1") || null;
  const s1Vert = findVert("short1", 0);
  const s2Vert = findVert("short2", 1);
  const vCaps = meta.verticalCaptions && typeof meta.verticalCaptions === "object" ? meta.verticalCaptions : {};
  const t = meta.productionTiming || null;
  const prodSuffix = t && Number.isFinite(Number(t.totalCycleMinutes)) ? ` Prod: ${Number(t.totalCycleMinutes).toFixed(1)}m.` : "";
  const notes = `${meta.notes || "NBE v5.4 Master (-14 LUFS, YT 0 failed, EN SRT)."} ${prodSuffix}`.trim();

  const rows = [
    [
      lastNo + 1, epCode, `${epCap}_Master_16x9.mp4`, "16:9 Long-Form", masterMin,
      "YouTube & FB Video", title, desc, thumbFile, "Siap Upload", "Siap Upload", "", notes,
    ],
  ];

  if (hasShortFiles) {
    let nextNo = lastNo + 2;
    if (hasTeaser1File) {
      const t1Min = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Teaser1_9x16.mp4`, safeFinalDir), 42);
      rows.push([
        nextNo++, `${epCode}-T1`, `${epCap}_Teaser1_9x16.mp4`, "9:16 Funnel Teaser", t1Min,
        "YT Shorts, IG & FB Reels", t1Vert?.title || `${title} — Launch Teaser`,
        t1Vert?.description || meta.facebookReelsCaption1 || vCaps.teaser1 || "",
        thumbFile, "Siap Upload", "Siap Upload", "", "Launch Funnel Teaser (link Related Video to Master).",
      ]);
    }
    if (hasShort1File) {
      const s1Min = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Short1_9x16.mp4`, safeFinalDir), 56);
      rows.push([
        nextNo++, `${epCode}-S1`, `${epCap}_Short1_9x16.mp4`, "9:16 Explainer Short", s1Min,
        "YT Shorts, IG & FB Reels", s1Vert?.title || meta.short1Title || `${title} — Short 1`,
        s1Vert?.description || meta.short1Caption || vCaps.short1 || "",
        thumbFile, "Siap Upload", "Siap Upload", "", "Standalone Explainer Short 1.",
      ]);
    }
    if (hasShort2File) {
      const s2Min = ffprobeDurationMin(resolveEpisodeFile(epCode, `${epCap}_Short2_9x16.mp4`, safeFinalDir), 51);
      rows.push([
        nextNo++, `${epCode}-S2`, `${epCap}_Short2_9x16.mp4`, "9:16 Explainer Short", s2Min,
        "YT Shorts, IG & FB Reels", s2Vert?.title || meta.short2Title || `${title} — Short 2`,
        s2Vert?.description || meta.short2Caption || vCaps.short2 || "",
        thumbFile, "Siap Upload", "Siap Upload", "", "Standalone Explainer Short 2.",
      ]);
    }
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
    pt.pipelineVersion || "v5.4",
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

  const metaCandidates = [
    path.join(episodeFinalDir(epLower), `${epCap}_Metadata.json`),
    path.join(ROOT, "Final", `${epCap}_Metadata.json`),
    path.join(ROOT, "studio-brain", "episodes", `${epCap}_Metadata.json`),
  ];
  const metaPath = metaCandidates.find((p) => fs.existsSync(p));
  if (!metaPath) throw new Error(`Metadata file not found for ${epCode} in Final/Episode XX/, Final/, or studio-brain/episodes/`);
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));

  const regPath = path.join(ROOT, "data", "episode_registry.json");
  const reg = fs.existsSync(regPath) ? JSON.parse(fs.readFileSync(regPath, "utf8")) : {};
  const sheetIds = resolveSheetIds(sid);

  // Content Library: Row 3 header, Row 4+ data (index 3+)
  const libRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Content Library'!A1:B200", "--json"]));
  const existingCodes = new Set(libRaw.slice(3).map((r) => String(r[1] || "").trim().toUpperCase()).filter(Boolean));

  let lastRow = 3;
  let lastNo = 0;
  let lastMasterRowIdx = 3;
  for (let i = 3; i < libRaw.length; i += 1) {
    const code = String(libRaw[i]?.[1] || "").trim().toUpperCase();
    if (code) {
      lastRow = i + 1; // 1-indexed
      if (/^EP\d+$/.test(code)) lastMasterRowIdx = i; // 0-indexed
      const n = Number(libRaw[i]?.[0]);
      if (Number.isFinite(n) && n > lastNo) lastNo = n;
    }
  }
  const lastVerticalRowIdx = Math.max(3, lastRow - 1);
  const cluster = buildEpisodeSheetCluster({
    epCode,
    epCap,
    lastNo,
    meta,
    finalDir: path.join(ROOT, "Final"),
    masterOnly: appendVerticals ? false : masterOnly,
  });
  let rows = cluster.rows;
  if (appendVerticals || existingCodes.has(epCode)) {
    rows = rows
      .filter((r) => !existingCodes.has(String(r[1] || "").trim().toUpperCase()))
      .map((r, i) => [lastNo + 1 + i, ...r.slice(1)]);
  }
  const startRow = lastRow + 1;
  const endRow = startRow + rows.length - 1;

  // Production Telemetry: Row 3 header, Row 4+ data (index 3+)
  let telAppendRow = null;
  let telNextRow = 4;
  const candidateTel = buildTelemetryRow(epCode, meta);
  if (sheetIds["Production Telemetry"] !== undefined && candidateTel) {
    const telRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Production Telemetry'!A1:B100", "--json"]));
    const seen = new Set(
      telRaw.slice(3).map((r) => `${String(r[0] || "").trim().toUpperCase()}|${String(r[1] || "").trim().toLowerCase()}`),
    );
    let lastTelRow = 3;
    for (let i = 3; i < telRaw.length; i += 1) {
      if (String(telRaw[i]?.[0] || "").trim()) lastTelRow = i + 1;
    }
    telNextRow = lastTelRow + 1;
    if (!seen.has(`${epCode}|${String(candidateTel[1]).toLowerCase()}`)) telAppendRow = candidateTel;
  }

  // Topic Pipeline: Row 3 header (index 2), Row 4+ data (index 3+)
  const pipeRaw = JSON.parse(runGsheets(["readonly", "read", sid, "'Topic Pipeline'!A1:K100", "--json"]));
  const pipeHeader = (pipeRaw[2] || []).map((h) => String(h || "").trim().toLowerCase());
  const statusIdx = pipeHeader.indexOf("status");
  const statusColA1 = colIndexToA1(statusIdx >= 0 ? statusIdx : 7);
  let pipeMatchRow = null;
  for (let i = 3; i < pipeRaw.length; i += 1) {
    if (String(pipeRaw[i]?.[0] || "").trim().toUpperCase() === epCode) {
      pipeMatchRow = i + 1;
      break;
    }
  }

  // Dashboard: scan Col B (r[1]) for EPxx catalog rows, Col F (r[5]) for Next Rotation
  const dashRaw = JSON.parse(runGsheets(["readonly", "read", sid, "Dashboard!A1:I45", "--value-render-option", "FORMULA", "--json"]));
  let lastEpRow = 10;
  let dashHasEp = false;
  let rotRowNum = null;
  for (let i = 0; i < dashRaw.length; i += 1) {
    const colB = String(dashRaw[i]?.[1] || "").trim().toUpperCase();
    const colF = String(dashRaw[i]?.[5] || "").trim().toLowerCase();
    if (/^EP\d+$/.test(colB)) {
      lastEpRow = i + 1;
      if (colB === epCode) dashHasEp = true;
    }
    if (colF === "next rotation") rotRowNum = i + 1;
  }
  const newDashRowNum = lastEpRow + 1;
  const shiftedRotRow = !dashHasEp && rotRowNum ? rotRowNum + 1 : rotRowNum;

  if (dryRun) {
    console.log(JSON.stringify({
      dryRun: true,
      episode: epCode,
      tabs: Object.keys(sheetIds),
      contentRowsToAdd: rows.length,
      contentLibraryRange: rows.length > 0 ? `'Content Library'!A${startRow}:M${endRow}` : null,
      alreadyInContentLibrary: existingCodes.has(epCode),
      telemetryRowToAdd: Boolean(telAppendRow),
      telemetryNextRow: telNextRow,
      topicPipelineStatusCell: pipeMatchRow ? `'Topic Pipeline'!${statusColA1}${pipeMatchRow}` : null,
      dashboardHasEpisode: dashHasEp,
      dashboardInsertRow: dashHasEp ? null : newDashRowNum,
      dashboardRotationRow: shiftedRotRow,
    }, null, 2));
    return { synced: false, dryRun: true, episode: epCode };
  }

  if (rows.length === 0 && !telAppendRow && dashHasEp) {
    console.log(`[sync-sheet] ${epCode} already fully synced across all 4 tabs — skipping (idempotent).`);
    return { synced: false, reason: "already_exists", episode: epCode };
  }

  const rawReqs = [];
  if (!dashHasEp) {
    rawReqs.push({
      insertDimension: {
        range: { sheetId: sheetIds["Dashboard"], dimension: "ROWS", startIndex: lastEpRow, endIndex: lastEpRow + 1 },
        inheritFromBefore: true,
      },
    });
  }
  if (rows.length > 0) {
    const lId = sheetIds["Content Library"];
    rawReqs.push(
      {
        copyPaste: {
          source: { sheetId: lId, startRowIndex: lastMasterRowIdx, endRowIndex: lastMasterRowIdx + 1, startColumnIndex: 0, endColumnIndex: 13 },
          destination: { sheetId: lId, startRowIndex: startRow - 1, endRowIndex: startRow, startColumnIndex: 0, endColumnIndex: 13 },
          pasteType: "PASTE_FORMAT",
        },
      },
      {
        copyPaste: {
          source: { sheetId: lId, startRowIndex: lastMasterRowIdx, endRowIndex: lastMasterRowIdx + 1, startColumnIndex: 0, endColumnIndex: 13 },
          destination: { sheetId: lId, startRowIndex: startRow - 1, endRowIndex: startRow, startColumnIndex: 0, endColumnIndex: 13 },
          pasteType: "PASTE_DATA_VALIDATION",
        },
      },
      {
        updateBorders: {
          range: { sheetId: lId, startRowIndex: startRow - 1, endRowIndex: startRow, startColumnIndex: 0, endColumnIndex: 13 },
          top: { style: "SOLID_MEDIUM", color: { red: 0.066667, green: 0.066667, blue: 0.066667 } },
        },
      },
    );
    if (rows.length > 1) {
      rawReqs.push(
        {
          copyPaste: {
            source: { sheetId: lId, startRowIndex: lastVerticalRowIdx, endRowIndex: lastVerticalRowIdx + 1, startColumnIndex: 0, endColumnIndex: 13 },
            destination: { sheetId: lId, startRowIndex: startRow, endRowIndex: endRow, startColumnIndex: 0, endColumnIndex: 13 },
            pasteType: "PASTE_FORMAT",
          },
        },
        {
          copyPaste: {
            source: { sheetId: lId, startRowIndex: lastVerticalRowIdx, endRowIndex: lastVerticalRowIdx + 1, startColumnIndex: 0, endColumnIndex: 13 },
            destination: { sheetId: lId, startRowIndex: startRow, endRowIndex: endRow, startColumnIndex: 0, endColumnIndex: 13 },
            pasteType: "PASTE_DATA_VALIDATION",
          },
        },
      );
    }
  }
  if (telAppendRow && telNextRow > 4) {
    const tId = sheetIds["Production Telemetry"];
    rawReqs.push({
      copyPaste: {
        source: { sheetId: tId, startRowIndex: telNextRow - 2, endRowIndex: telNextRow - 1, startColumnIndex: 0, endColumnIndex: 13 },
        destination: { sheetId: tId, startRowIndex: telNextRow - 1, endRowIndex: telNextRow, startColumnIndex: 0, endColumnIndex: 13 },
        pasteType: "PASTE_FORMAT",
      },
    });
  }

  const batchOps = [];
  if (rows.length > 0) {
    batchOps.push({ op: "write", range: `'Content Library'!A${startRow}:M${endRow}`, data: rows });
  }
  if (telAppendRow) {
    batchOps.push({ op: "write", range: `'Production Telemetry'!A${telNextRow}:M${telNextRow}`, data: [telAppendRow] });
  }
  if (pipeMatchRow) {
    batchOps.push({ op: "write", range: `'Topic Pipeline'!${statusColA1}${pipeMatchRow}:${statusColA1}${pipeMatchRow}`, data: [["Completed"]] });
  }
  if (!dashHasEp) {
    const opening = meta.openingArchetype || "Form10KLineAuditSlam";
    batchOps.push({
      op: "write",
      range: `Dashboard!B${newDashRowNum}:I${newDashRowNum}`,
      data: [[
        epCode,
        `=IFERROR(INDEX('Content Library'!G4:G200,MATCH("${epCode}",'Content Library'!B4:B200,0)),"")`,
        `=COUNTIF('Content Library'!B4:B200,"${epCode}-*")&" Clips (9:16)"`,
        opening,
        `=IFERROR(INDEX('Content Library'!E4:E200,MATCH("${epCode}",'Content Library'!B4:B200,0)),0)`,
        `=IFERROR(SUMIF('Production Telemetry'!A4:A100,"${epCode}*",'Production Telemetry'!E4:E100),0)`,
        `=IFERROR(INDEX('Content Library'!J4:J200,MATCH("${epCode}",'Content Library'!B4:B200,0)),"")`,
        `=IFERROR(INDEX('Content Library'!K4:K200,MATCH("${epCode}",'Content Library'!B4:B200,0)),"")`,
      ]],
    });
  }
  if (shiftedRotRow && meta.openingArchetype) {
    const nextRot = computeNextRotation(reg.openingArchetypes, meta.openingArchetype);
    const nextThumb = computeNextThumbRotation(reg.thumbnailArchetypes, meta.thumbnailArchetype);
    batchOps.push({
      op: "write",
      range: `Dashboard!G${shiftedRotRow}:G${shiftedRotRow}`,
      data: [[`${nextRot} (Thumb: ${nextThumb})`]],
    });
  }

  if (rawReqs.length > 0) {
    runJsonBatch(sid, "raw-batch", { requests: rawReqs }, "nbe-sync-raw-");
  }
  if (batchOps.length > 0) {
    runJsonBatch(sid, "batch", batchOps, "nbe-sync-val-");
  }
  console.log(`[sync-sheet] Synced ${epCode} (${rawReqs.length} raw op(s), ${batchOps.length} batch op(s), Posting left blank).`);
  return { synced: true, episode: epCode, ops: batchOps.length };
}

function syncTopicPipelineToSheet(options = {}) {
  const dryRun = Boolean(options.dryRun);
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, ROOT);
  const sid = (envCopy.NBE_SHEET_ID || "").trim();
  if (!sid) throw new Error("NBE_SHEET_ID is not set in environment or untracked .env");

  const regPath = path.join(ROOT, "data", "episode_registry.json");
  const slatePath = path.join(ROOT, "data", "curated_slate.json");
  const lockPath = path.join(ROOT, "studio-brain", "state", "lock.json");
  const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
  const slate = fs.existsSync(slatePath) ? JSON.parse(fs.readFileSync(slatePath, "utf8")) : { queue: [] };
  const lock = fs.existsSync(lockPath) ? JSON.parse(fs.readFileSync(lockPath, "utf8")) : {};

  const openPool = reg.openingArchetypes || ["LiveWarehouseReceiptHook"];
  const thumbPool = reg.thumbnailArchetypes || ["EditorialFlatLayForensics"];
  const rows = [];
  const seenIds = new Set();
  let lastOpen = "";
  let lastThumb = "";
  let completedCount = 0;

  for (const ep of reg.episodes || []) {
    const id = String(ep.id || "").toLowerCase();
    if (!id) continue;
    seenIds.add(id);
    const done = ep.status === "completed";
    if (done) completedCount += 1;
    lastOpen = ep.openingArchetype || lastOpen;
    lastThumb = ep.thumbnailArchetype || lastThumb;
    rows.push([
      id.toUpperCase(),
      ep.title || "",
      ep.primaryFiling || "",
      ep.pillar || "Company Forensics",
      ep.metrics?.titleScore != null ? Number(ep.metrics.titleScore) : 95,
      ep.openingArchetype || "",
      ep.thumbnailArchetype || "",
      done ? "Completed" : "In Progress",
      done ? `Completed ${ep.durationSec16x9 || ""}s master` : "Active production",
    ]);
  }

  const activeEp = String(lock.activeSession?.episode || "").toLowerCase();
  if (activeEp && !seenIds.has(activeEp)) {
    seenIds.add(activeEp);
    rows.push([activeEp.toUpperCase(), `Active Remote Session (${activeEp.toUpperCase()})`, "TBD", "Company Forensics", 90, "", "", "In Progress", "Claimed by Remote session"]);
  }

  let openIdx = Math.max(0, openPool.indexOf(lastOpen));
  let thumbIdx = Math.max(0, thumbPool.indexOf(lastThumb));
  let queuedCount = 0;
  for (const q of slate.queue || []) {
    const id = String(q.episode || "").toLowerCase();
    if (!id || seenIds.has(id)) continue;
    seenIds.add(id);
    openIdx = (openIdx + 1) % openPool.length;
    thumbIdx = (thumbIdx + 1) % thumbPool.length;
    queuedCount += 1;
    const isCurated = q.mode === "curated";
    rows.push([
      id.toUpperCase(),
      q.title || "",
      `${q.evidenceTrack || "Track 1"}: ${q.primarySourceHint || ""}`,
      q.pillar || "",
      Number(q.targetScore || 90),
      openPool[openIdx],
      thumbPool[thumbIdx],
      isCurated ? "Queued" : "Backlog",
      `Visual: ${q.visualArtifact || ""} | YPP: ${q.yppGuardrail || "Standard"}`,
    ]);
  }

  const endRow = 3 + rows.length;
  const subBanner = `4-Pillar Slate (2 Non-Company : 1 Company Forensics)   •   Queued/Backlog: ${queuedCount}   •   Completed: ${completedCount}`;

  if (dryRun) {
    console.log(JSON.stringify({
      dryRun: true,
      range: `'Topic Pipeline'!A4:I${endRow}`,
      totalRows: rows.length,
      completedCount,
      queuedCount,
      preview: rows.slice(0, 10),
    }, null, 2));
    return { synced: false, dryRun: true, totalRows: rows.length };
  }

  const sheetIds = resolveSheetIds(sid);
  const pId = sheetIds["Topic Pipeline"];
  if (pId === undefined) throw new Error("Tab 'Topic Pipeline' not found in spreadsheet");

  runJsonBatch(sid, "batch", [
    { op: "clear", range: "'Topic Pipeline'!A4:I100" },
    { op: "write", range: "'Topic Pipeline'!B2:B2", data: [[subBanner]] },
    { op: "write", range: `'Topic Pipeline'!A4:I${endRow}`, data: rows },
  ], "nbe-pipe-val-");

  if (rows.length > 1) {
    runJsonBatch(sid, "raw-batch", {
      requests: [
        {
          copyPaste: {
            source: { sheetId: pId, startRowIndex: 3, endRowIndex: 4, startColumnIndex: 0, endColumnIndex: 9 },
            destination: { sheetId: pId, startRowIndex: 4, endRowIndex: endRow, startColumnIndex: 0, endColumnIndex: 9 },
            pasteType: "PASTE_FORMAT",
          },
        },
        {
          copyPaste: {
            source: { sheetId: pId, startRowIndex: 3, endRowIndex: 4, startColumnIndex: 0, endColumnIndex: 9 },
            destination: { sheetId: pId, startRowIndex: 4, endRowIndex: endRow, startColumnIndex: 0, endColumnIndex: 9 },
            pasteType: "PASTE_DATA_VALIDATION",
          },
        },
      ],
    }, "nbe-pipe-fmt-");
  }

  console.log(`[sync-sheet] Synced Topic Pipeline (${rows.length} rows: ${completedCount} completed, ${queuedCount} queued/backlog).`);
  return { synced: true, totalRows: rows.length, completedCount, queuedCount };
}

function main() {
  if (process.argv.includes("--sync-pipeline")) {
    syncTopicPipelineToSheet({ dryRun: process.argv.includes("--dry-run") });
    return;
  }
  const epIdx = process.argv.indexOf("--episode");
  if (epIdx < 0 || !process.argv[epIdx + 1]) {
    throw new Error("Usage: node scripts/sync-sheet-episode.js --episode <epXX> [--master-only] [--append-verticals] [--dry-run] | --sync-pipeline [--dry-run]");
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

module.exports = { syncEpisodeToSheet, syncTopicPipelineToSheet, computeNextRotation, computeNextThumbRotation, buildEpisodeSheetCluster };
