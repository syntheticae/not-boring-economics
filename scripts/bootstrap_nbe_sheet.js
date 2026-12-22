#!/usr/bin/env node
"use strict";

/**
 * Not Boring Economics v3 — Idempotent 4-Tab Production Hub Sheet Bootstrap.
 *
 * Reads NBE_SHEET_ID strictly from untracked `.env` / environment (never hardcoded!).
 * Transforms the target spreadsheet into a 4-tab Forensic Receipt Production Hub:
 *   1. Dashboard             (executive KPI scorecard + live episode tracker)
 *   2. Content Library       (13-col master & vertical pack rows, Posting BLANK)
 *   3. Topic Pipeline        (9-col market-scouted backlog + archetype rotation)
 *   4. Production Telemetry  (13-col cycle time, bottleneck & quality ratchet log)
 *
 * Usage:
 *   node scripts/bootstrap_nbe_sheet.js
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

function getSheetsInfo(sid) {
  return JSON.parse(runGsheets(["readonly", "info", sid, "--json"]));
}

function ensureTabs(sid) {
  const desired = ["Dashboard", "Content Library", "Topic Pipeline", "Production Telemetry"];
  let info = getSheetsInfo(sid);
  const existing = info.sheets || [];
  const names = new Set(existing.map((s) => s.properties?.title));

  // Repurpose default Sheet1 / first tab as Dashboard if Dashboard doesn't exist yet
  if (!names.has("Dashboard") && existing.length > 0) {
    const first = existing[0];
    const firstTitle = first.properties?.title || "";
    const firstId = first.properties?.sheetId ?? 0;
    if (firstTitle === "Sheet1" || firstTitle === "Sheet 1") {
      runGsheets(["mutate", "rename-sheet", sid, "--sheet-id", String(firstId), "--title", "Dashboard"]);
      names.delete(firstTitle);
      names.add("Dashboard");
    }
  }

  for (const tab of desired) {
    if (!names.has(tab)) {
      runGsheets(["mutate", "add-sheet", sid, "--title", tab]);
    }
  }

  info = getSheetsInfo(sid);
  const map = {};
  for (const s of info.sheets || []) {
    if (s.properties?.title) map[s.properties.title] = s.properties.sheetId ?? 0;
  }
  return map;
}

function loadTopScoutedTopics(limit = 5) {
  const qPath = path.join(ROOT, "out", "topic_queue.json");
  if (!fs.existsSync(qPath)) return [];
  try {
    const q = JSON.parse(fs.readFileSync(qPath, "utf8"));
    return (q.rankedCandidates || []).slice(0, limit);
  } catch {
    return [];
  }
}

function main() {
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, ROOT);
  const sid = (envCopy.NBE_SHEET_ID || "").trim();
  if (!sid) throw new Error("NBE_SHEET_ID missing in untracked .env or environment");

  runGsheets(["mutate", "rename", sid, "Not Boring Economics — Production Hub"]);
  const sheetIds = ensureTabs(sid);

  const meta = JSON.parse(fs.readFileSync(path.join(ROOT, "Final", "Ep01_Metadata.json"), "utf8"));
  const scouted = loadTopScoutedTopics(5);

  const dashRows = [
    ["NOT BORING ECONOMICS — EXECUTIVE PRODUCTION HUB (v3)", "", "", "", "", "", ""],
    ["Global English Forensic Economics  |  Manual Upload Governance  |  @NotBoringEconomics", "", "", "", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["METRIC", "LIVE VALUE", "TARGET / LAW", "NOTES", "", "", ""],
    ["Long-Form Count (16:9)", '=COUNTIF(\'Content Library\'!D2:D,"16:9*")', "1–2 / week", "Human-paced YPP cadence", "", "", ""],
    ["Vertical Pack Count (9:16)", '=COUNTIF(\'Content Library\'!D2:D,"9:16*")', "3 per ep", "1 Funnel Teaser + 2 Standalone Shorts", "", "", ""],
    ["Ready to Upload (YT)", '=COUNTIF(\'Content Library\'!J2:J,"Siap Upload")', "Manual Queue", "Upload manually, then update status", "", "", ""],
    ["Published (YT)", '=COUNTIF(\'Content Library\'!J2:J,"Published")', "Live", "Fill Link Live in Content Library col L", "", "", ""],
    ["Total Produced Minutes", "=ROUND(SUM('Content Library'!E2:E),1)", "12–16m / ep", "Combined 16:9 + 9:16 runtime", "", "", ""],
    ["Avg 16:9 Cycle Time (min)", '=IFERROR(ROUND(AVERAGEIF(\'Production Telemetry\'!B2:B,"16:9 Master",\'Production Telemetry\'!E2:E),1),0)', "<= 65m (<= 85m all)", "Ep01 baseline: 154.0m 16:9 / 199.2m total", "", "", ""],
    ["Next Archetype Rotation", "Form10KLineAuditSlam  →  PriceTagParadoxSplit  →  CounterintuitiveNumberReveal", "Thumb: CleanHalftoneZineCutout", "Never repeat prior ep opening or thumb", "", "", ""],
    ["", "", "", "", "", "", ""],
    ["EPISODE", "TITLE", "16:9 MIN", "VERTICALS", "PROD TIME (M)", "YT STATUS", "LINK LIVE"],
    [
      "EP01",
      `=IFERROR(INDEX('Content Library'!G2:G,MATCH("EP01",'Content Library'!B2:B,0)),"")`,
      `=IFERROR(INDEX('Content Library'!E2:E,MATCH("EP01",'Content Library'!B2:B,0)),0)`,
      `=COUNTIF('Content Library'!B2:B,"EP01-*")`,
      `=IFERROR(SUMIF('Production Telemetry'!A2:A,"EP01*",'Production Telemetry'!E2:E),0)`,
      `=IFERROR(INDEX('Content Library'!J2:J,MATCH("EP01",'Content Library'!B2:B,0)),"")`,
      `=IFERROR(INDEX('Content Library'!L2:L,MATCH("EP01",'Content Library'!B2:B,0)),"")`,
    ],
  ];

  const libHeader = [
    "No", "Kode", "File Video", "Format", "Durasi (Menit)", "Platform Target",
    "Judul Final", "Deskripsi / Caption Siap Copy", "Thumbnail / Asset",
    "Status YouTube", "Status FB/IG", "Link Live / Posting", "Catatan Audit & Produksi",
  ];
  const libRows = [
    libHeader,
    [
      1, "EP01", "Ep01_Master_16x9.mp4", "16:9 Long-Form", 13.02,
      "YouTube & FB Video", meta.primaryTitle, meta.facebookLongCaption || meta.youtubeDescription || "",
      meta.thumbnailFile || "Ep01_Thumb_A_v5.png", "Siap Upload", "Siap Upload", "",
      "v2.0 Master (487.4 MB, -14.6 LUFS / -1.3 dBTP, YT 0 failed, 38.6% B-roll, dual SRT EN+ID 277 cues). Prod: 154.0m.",
    ],
    [
      2, "EP01-T1", "Ep01_Teaser1_9x16.mp4", "9:16 Funnel Teaser", 0.7,
      "YT Shorts, IG & FB Reels", `${meta.primaryTitle} — Launch Teaser`, meta.facebookReelsCaption1 || "",
      meta.thumbnailFile || "Ep01_Thumb_A_v5.png", "Siap Upload", "Siap Upload", "",
      "v2.1 Funnel Teaser (19.2 MB, -14.7 LUFS / -2.6 dBTP, tempo 4.6%, 44.7% B-roll). Link Related Video to Master.",
    ],
    [
      3, "EP01-S1", "Ep01_Short1_9x16.mp4", "9:16 Explainer Short", 0.93,
      "YT Shorts, IG & FB Reels", meta.short1Title || `${meta.primaryTitle} — Short 1`, meta.short1Caption || "",
      meta.thumbnailFile || "Ep01_Thumb_A_v5.png", "Siap Upload", "Siap Upload", "",
      "v2.1 Standalone Short 1 (27.6 MB, -14.6 LUFS / -3.6 dBTP, tempo 3.8%, 46.8% B-roll).",
    ],
    [
      4, "EP01-S2", "Ep01_Short2_9x16.mp4", "9:16 Explainer Short", 0.85,
      "YT Shorts, IG & FB Reels", meta.short2Title || `${meta.primaryTitle} — Short 2`, meta.short2Caption || "",
      meta.thumbnailFile || "Ep01_Thumb_A_v5.png", "Siap Upload", "Siap Upload", "",
      "v2.1 Standalone Short 2 (25.0 MB, -14.8 LUFS / -2.1 dBTP, tempo 3.4%, 44.1% B-roll).",
    ],
  ];

  const pipeHeader = [
    "Episode", "Working Title / Concept", "Primary Filing / Ticker", "Pillar",
    "Market Score", "Opening Archetype", "Thumbnail Archetype", "Status", "Notes / Research Angle",
  ];
  const pipeRows = [
    pipeHeader,
    [
      "EP01", meta.primaryTitle, "COST FY2025 Form 10-K", "Business Model",
      95, "LiveWarehouseReceiptHook", "RisographSingleGroundBait", "Completed",
      "Shipped 16:9 Master + 3x 9:16 pack. Raw B-roll archived in GitHub Release asset-vault-ep01.",
    ],
    [
      "EP02", "Why Airlines Are Actually Banks Disguised as Planes", "DAL / UAL / AAL 10-K", "Business Model",
      92, "Form10KLineAuditSlam", "CleanHalftoneZineCutout", "Queued",
      "Pre-queued flagship candidate; credit-card loyalty sales & air traffic liability float. Confirm against nbe_topic_scout.py.",
    ],
  ];
  scouted.forEach((c, i) => {
    pipeRows.push([
      `SCOUT-${i + 1}`,
      c.curiosityTitleIdeas?.[0] || c.title,
      c.tickerHint ? `${c.tickerHint} 10-K` : "Verify SEC/FRED",
      "Business Model",
      c.totalScore || 0,
      c.suggestedOpeningArchetype || "PriceTagParadoxSplit",
      c.suggestedThumbnailArchetype || "CleanHalftoneZineCutout",
      "Backlog",
      `Source: ${c.source} | Views: ${c.views || 0} | Outlier: ${c.outlierRatio || 1}x | Thumb seed: ${c.thumbnailTextSeed || ""}`,
    ]);
  });

  const telHeader = [
    "Episode", "Track / Format", "Date (UTC)", "Pipeline Ver",
    "Total Cycle (min)", "Pre-Prod (min)", "Cloud Render (min)", "Pull & QA (min)",
    "Delta vs Prev (min)", "Tempo Median (%)", "Loudness (LUFS / dBTP)",
    "Top Bottleneck", "Efficiency Upgrade Applied",
  ];
  const telRows = [
    telHeader,
    [
      "EP01", "16:9 Master", "2026-12-22", "v2.0",
      154.0, 85.8, 47.5, 20.7, 0.0, 1.3, "-14.6 LUFS / -1.3 dBTP",
      "master-16x9 x264 faster (24.9m) + 12-stream pull (11.7m)",
      "Switched master-16x9 to veryfast + unified dispatch + asset vault in v3",
    ],
    [
      "EP01-V", "9:16 Pack (3 clips)", "2026-12-22", "v2.1",
      45.2, 15.5, 15.5, 14.2, 0.0, 3.9, "-14.7 LUFS / -2.8 dBTP",
      "Short1 AAC true-peak overshoot (-0.4 dBTP) rework",
      "Hardened alimiter=0.62:attack=0.1:release=40 + post-master ebur128 hard gate",
    ],
  ];

  const batchOps = [
    { op: "clear", range: "Dashboard!A1:G25" },
    { op: "clear", range: "'Content Library'!A1:M30" },
    { op: "clear", range: "'Topic Pipeline'!A1:I30" },
    { op: "clear", range: "'Production Telemetry'!A1:M30" },
    { op: "write", range: "Dashboard!A1:G14", data: dashRows },
    { op: "write", range: `'Content Library'!A1:M${libRows.length}`, data: libRows },
    { op: "write", range: `'Topic Pipeline'!A1:I${pipeRows.length}`, data: pipeRows },
    { op: "write", range: `'Production Telemetry'!A1:M${telRows.length}`, data: telRows },
  ];

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "nbe-bootstrap-"));
  try {
    const batchFile = path.join(tmpDir, "bootstrap.json");
    fs.writeFileSync(batchFile, JSON.stringify(batchOps, null, 2), "utf8");
    runGsheets(["mutate", "batch", sid, "-f", batchFile]);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  // Formatting — NBE Forensic Receipt Palette (#111111 Ink, #D7261E Signal Red, #FAFAF7 Paper, #FFD43B Yellow)
  const dId = String(sheetIds["Dashboard"]);
  const lId = String(sheetIds["Content Library"]);
  const pId = String(sheetIds["Topic Pipeline"]);
  const tId = String(sheetIds["Production Telemetry"]);

  // Dashboard merges & banners
  try {
    runGsheets(["mutate", "merge", sid, "--sheet-id", dId, "--start-row", "0", "--end-row", "1", "--start-col", "0", "--end-col", "7"]);
    runGsheets(["mutate", "merge", sid, "--sheet-id", dId, "--start-row", "1", "--end-row", "2", "--start-col", "0", "--end-col", "7"]);
  } catch { /* ignore if already merged */ }
  runGsheets(["mutate", "format", sid, "--sheet-id", dId, "--start-row", "0", "--end-row", "1", "--start-col", "0", "--end-col", "7", "--bold", "--bg-color", "#111111", "--fg-color", "#FAFAF7", "--align", "LEFT"]);
  runGsheets(["mutate", "format", sid, "--sheet-id", dId, "--start-row", "1", "--end-row", "2", "--start-col", "0", "--end-col", "7", "--bold", "--bg-color", "#D7261E", "--fg-color", "#FFFFFF", "--align", "LEFT"]);
  runGsheets(["mutate", "format", sid, "--sheet-id", dId, "--start-row", "3", "--end-row", "4", "--start-col", "0", "--end-col", "7", "--bold", "--bg-color", "#111111", "--fg-color", "#FAFAF7"]);
  runGsheets(["mutate", "format", sid, "--sheet-id", dId, "--start-row", "4", "--end-row", "10", "--start-col", "0", "--end-col", "7", "--bg-color", "#FAFAF7", "--fg-color", "#111111", "--wrap"]);
  runGsheets(["mutate", "format", sid, "--sheet-id", dId, "--start-row", "10", "--end-row", "11", "--start-col", "0", "--end-col", "7", "--bold", "--bg-color", "#FFD43B", "--fg-color", "#111111", "--wrap"]);
  runGsheets(["mutate", "format", sid, "--sheet-id", dId, "--start-row", "12", "--end-row", "13", "--start-col", "0", "--end-col", "7", "--bold", "--bg-color", "#111111", "--fg-color", "#FAFAF7"]);
  runGsheets(["mutate", "format", sid, "--sheet-id", dId, "--start-row", "13", "--end-row", "14", "--start-col", "0", "--end-col", "7", "--bg-color", "#FAFAF7", "--fg-color", "#111111", "--wrap"]);
  [210, 320, 145, 190, 130, 130, 180].forEach((px, i) => {
    runGsheets(["mutate", "set-col-width", sid, "--sheet-id", dId, "--start-col", String(i), "--end-col", String(i + 1), "--pixels", String(px)]);
  });

  // Headers + freeze + warm paper body for tabs 2–4
  const tabConfigs = [
    { id: lId, cols: 13, rows: libRows.length, widths: [45, 85, 190, 145, 95, 165, 290, 340, 165, 115, 115, 150, 310] },
    { id: pId, cols: 9, rows: pipeRows.length, widths: [90, 310, 165, 125, 100, 210, 195, 120, 330] },
    { id: tId, cols: 13, rows: telRows.length, widths: [85, 150, 105, 90, 115, 105, 115, 105, 115, 115, 165, 285, 310] },
  ];
  for (const cfg of tabConfigs) {
    runGsheets(["mutate", "format", sid, "--sheet-id", cfg.id, "--start-row", "0", "--end-row", "1", "--start-col", "0", "--end-col", String(cfg.cols), "--bold", "--bg-color", "#111111", "--fg-color", "#FAFAF7", "--wrap"]);
    runGsheets(["mutate", "format", sid, "--sheet-id", cfg.id, "--start-row", "1", "--end-row", String(cfg.rows), "--start-col", "0", "--end-col", String(cfg.cols), "--bg-color", "#FAFAF7", "--fg-color", "#111111", "--wrap"]);
    runGsheets(["mutate", "freeze", sid, "--sheet-id", cfg.id, "--rows", "1", "--cols", "0"]);
    cfg.widths.forEach((px, i) => {
      runGsheets(["mutate", "set-col-width", sid, "--sheet-id", cfg.id, "--start-col", String(i), "--end-col", String(i + 1), "--pixels", String(px)]);
    });
  }

  // Dropdown data validation
  runGsheets(["mutate", "data-validation", sid, "--range", "'Content Library'!J2:K200", "--values", "Siap Upload,Scheduled,Published,Archived"]);
  runGsheets(["mutate", "data-validation", sid, "--range", "'Topic Pipeline'!H2:H100", "--values", "Backlog,Queued,In Production,Completed,Skipped"]);

  console.log(JSON.stringify({
    ok: true,
    tabs: Object.keys(sheetIds),
    contentRows: libRows.length - 1,
    pipelineRows: pipeRows.length - 1,
    telemetryRows: telRows.length - 1,
    postingColumnBlank: true,
  }, null, 2));
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error(`[bootstrap_nbe_sheet] ERROR: ${err.message}`);
    process.exit(1);
  }
}
