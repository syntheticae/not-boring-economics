#!/usr/bin/env node
"use strict";

/**
 * Not Boring Economics v4 — Executive 4-Tab Production Hub Sheet Bootstrap.
 *
 * Reads NBE_SHEET_ID strictly from untracked `.env` / environment (never hardcoded!).
 * Transforms the target spreadsheet via Google Sheets API `raw-batch` into a
 * Blueprint-Earth-caliber Forensic Receipt Executive Hub:
 *   - Palette: Ink #111111, Signal Red #D7261E, Warm Paper #F5F3EC, Signal Yellow #FFD43B
 *   1. Dashboard             (zero gridlines, 4 KPI cards, live catalog, status chart, quick links)
 *   2. Content Library       (split-freeze banners, format/status pills, episode-block banding, Posting BLANK)
 *   3. Topic Pipeline        (split-freeze banners, market-scouted backlog, score & status pills)
 *   4. Production Telemetry  (split-freeze banners, DATE formatting, cycle/delta conditional alerts)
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

const PALETTE = {
  INK: "#111111",
  RED: "#D7261E",
  PAPER: "#F5F3EC",
  YELLOW: "#FFD43B",
  WHITE: "#FFFFFF",
  MUTED: "#5C5850",
  BORDER: "#D8D3C8",
  CHARCOAL: "#3A3835",
  // Status pills
  PUB_BG: "#DCFCE7",
  PUB_FG: "#166534",
  READY_BG: "#FEF08A",
  READY_FG: "#854D0E",
  SCHED_BG: "#DBEAFE",
  SCHED_FG: "#1E40AF",
  PROD_BG: "#FEE2E2",
  PROD_FG: "#991B1B",
  ARCH_BG: "#F1EFEA",
  ARCH_FG: "#57534E",
};

function hexRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    red: Number((parseInt(clean.slice(0, 2), 16) / 255).toFixed(6)),
    green: Number((parseInt(clean.slice(2, 4), 16) / 255).toFixed(6)),
    blue: Number((parseInt(clean.slice(4, 6), 16) / 255).toFixed(6)),
  };
}

function rgbStyle(hex) {
  return { rgbColor: hexRgb(hex) };
}

function runGsheets(args) {
  const opts = { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] };
  if (process.platform === "win32") {
    return execFileSync("cmd.exe", ["/d", "/s", "/c", "gsheets", ...args], opts).trim();
  }
  return execFileSync("gsheets", args, opts).trim();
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

function getSheetsInfo(sid) {
  return JSON.parse(runGsheets(["readonly", "info", sid, "--json"]));
}

function ensureTabs(sid) {
  const desired = ["Dashboard", "Content Library", "Topic Pipeline", "Production Telemetry"];
  let info = getSheetsInfo(sid);
  const existing = info.sheets || [];
  const names = new Set(existing.map((s) => s.properties?.title));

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
  return { info, map };
}

function gridRange(sheetId, r0, r1, c0, c1) {
  return { sheetId, startRowIndex: r0, endRowIndex: r1, startColumnIndex: c0, endColumnIndex: c1 };
}

function mergeReq(sheetId, r0, r1, c0, c1) {
  return { mergeCells: { range: gridRange(sheetId, r0, r1, c0, c1), mergeType: "MERGE_ALL" } };
}

function cellFormatReq(sheetId, r0, r1, c0, c1, opts = {}) {
  const fmt = {};
  const fields = [];
  if (opts.bg) {
    fmt.backgroundColor = hexRgb(opts.bg);
    fmt.backgroundColorStyle = rgbStyle(opts.bg);
    fields.push("backgroundColor", "backgroundColorStyle");
  }
  if (opts.ha) {
    fmt.horizontalAlignment = opts.ha;
    fields.push("horizontalAlignment");
  }
  if (opts.va) {
    fmt.verticalAlignment = opts.va;
    fields.push("verticalAlignment");
  }
  if (opts.wrap) {
    fmt.wrapStrategy = opts.wrap;
    fields.push("wrapStrategy");
  }
  if (opts.padding) {
    fmt.padding = opts.padding;
    fields.push("padding");
  }
  if (opts.numberFormat) {
    fmt.numberFormat = opts.numberFormat;
    fields.push("numberFormat");
  }
  if (opts.fg || opts.fontFamily || opts.fontSize || opts.bold !== undefined || opts.italic !== undefined) {
    const tf = {};
    if (opts.fg) {
      tf.foregroundColor = hexRgb(opts.fg);
      tf.foregroundColorStyle = rgbStyle(opts.fg);
    }
    if (opts.fontFamily) tf.fontFamily = opts.fontFamily;
    if (opts.fontSize) tf.fontSize = opts.fontSize;
    if (opts.bold !== undefined) tf.bold = opts.bold;
    if (opts.italic !== undefined) tf.italic = opts.italic;
    fmt.textFormat = tf;
    fields.push("textFormat");
  }
  if (opts.borders) {
    fmt.borders = opts.borders;
    fields.push("borders");
  }
  return {
    repeatCell: {
      range: gridRange(sheetId, r0, r1, c0, c1),
      cell: { userEnteredFormat: fmt },
      fields: `userEnteredFormat(${fields.join(",")})`,
    },
  };
}

function borderSpec(hex, style = "SOLID") {
  return { style, color: hexRgb(hex), colorStyle: rgbStyle(hex) };
}

function updateBordersReq(sheetId, r0, r1, c0, c1, specs) {
  return {
    updateBorders: {
      range: gridRange(sheetId, r0, r1, c0, c1),
      ...specs,
    },
  };
}

function colWidthsReqs(sheetId, widths) {
  return widths.map((px, i) => ({
    updateDimensionProperties: {
      range: { sheetId, dimension: "COLUMNS", startIndex: i, endIndex: i + 1 },
      properties: { pixelSize: px },
      fields: "pixelSize",
    },
  }));
}

function rowHeightReq(sheetId, r0, r1, px) {
  return {
    updateDimensionProperties: {
      range: { sheetId, dimension: "ROWS", startIndex: r0, endIndex: r1 },
      properties: { pixelSize: px },
      fields: "pixelSize",
    },
  };
}

function cfTextEqReq(range, value, bgHex, fgHex, bold = true, index = 0) {
  return {
    addConditionalFormatRule: {
      rule: {
        ranges: [range],
        booleanRule: {
          condition: { type: "TEXT_EQ", values: [{ userEnteredValue: value }] },
          format: {
            backgroundColor: hexRgb(bgHex),
            backgroundColorStyle: rgbStyle(bgHex),
            textFormat: {
              bold,
              foregroundColor: hexRgb(fgHex),
              foregroundColorStyle: rgbStyle(fgHex),
            },
          },
        },
      },
      index,
    },
  };
}

function cfFormulaReq(range, formula, bgHex, fgHex = null, index = 0) {
  const format = {
    backgroundColor: hexRgb(bgHex),
    backgroundColorStyle: rgbStyle(bgHex),
  };
  if (fgHex) {
    format.textFormat = {
      foregroundColor: hexRgb(fgHex),
      foregroundColorStyle: rgbStyle(fgHex),
    };
  }
  return {
    addConditionalFormatRule: {
      rule: {
        ranges: [range],
        booleanRule: {
          condition: { type: "CUSTOM_FORMULA", values: [{ userEnteredValue: formula }] },
          format,
        },
      },
      index,
    },
  };
}

function cfNumberReq(range, type, value, bgHex, fgHex, bold = true, index = 0) {
  return {
    addConditionalFormatRule: {
      rule: {
        ranges: [range],
        booleanRule: {
          condition: { type, values: [{ userEnteredValue: String(value) }] },
          format: {
            backgroundColor: hexRgb(bgHex),
            backgroundColorStyle: rgbStyle(bgHex),
            textFormat: {
              bold,
              foregroundColor: hexRgb(fgHex),
              foregroundColorStyle: rgbStyle(fgHex),
            },
          },
        },
      },
      index,
    },
  };
}

function validationReq(sheetId, r0, r1, c0, c1, values) {
  return {
    setDataValidation: {
      range: gridRange(sheetId, r0, r1, c0, c1),
      rule: {
        condition: {
          type: "ONE_OF_LIST",
          values: values.map((v) => ({ userEnteredValue: v })),
        },
        showCustomUi: true,
        strict: false,
      },
    },
  };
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

function buildCleanupRequests(info, targetTitles) {
  const reqs = [];
  for (const s of info.sheets || []) {
    const title = s.properties?.title || "";
    if (!targetTitles.has(title)) continue;
    const sheetId = s.properties?.sheetId ?? 0;

    for (const m of s.merges || []) {
      reqs.push({ unmergeCells: { range: { ...m, sheetId } } });
    }
    const cfCount = (s.conditionalFormats || []).length;
    for (let i = cfCount - 1; i >= 0; i -= 1) {
      reqs.push({ deleteConditionalFormatRule: { sheetId, index: i } });
    }
    for (const ch of s.charts || []) {
      if (ch.chartId != null) {
        reqs.push({ deleteEmbeddedObject: { objectId: ch.chartId } });
      }
    }
    for (const br of s.bandedRanges || []) {
      if (br.bandedRangeId != null) {
        reqs.push({ deleteBanding: { bandedRangeId: br.bandedRangeId } });
      }
    }
  }
  return reqs;
}

function buildStatusPillRules(ranges, extraRules = []) {
  const defs = [
    ["Published", PALETTE.PUB_BG, PALETTE.PUB_FG],
    ["Siap Upload", PALETTE.READY_BG, PALETTE.READY_FG],
    ["Scheduled", PALETTE.SCHED_BG, PALETTE.SCHED_FG],
    ["In Production", PALETTE.PROD_BG, PALETTE.PROD_FG],
    ["Archived", PALETTE.ARCH_BG, PALETTE.ARCH_FG],
    ...extraRules,
  ];
  return defs.map(([label, bg, fg], idx) =>
    cfTextEqReq(ranges[0], label, bg, fg, true, idx),
  );
}

function main() {
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, ROOT);
  const sid = (envCopy.NBE_SHEET_ID || "").trim();
  if (!sid) throw new Error("NBE_SHEET_ID missing in untracked .env or environment");

  runGsheets(["mutate", "rename", sid, "Not Boring Economics — Production Hub"]);
  const { info, map: sheetIds } = ensureTabs(sid);

  const dId = sheetIds["Dashboard"];
  const lId = sheetIds["Content Library"];
  const pId = sheetIds["Topic Pipeline"];
  const tId = sheetIds["Production Telemetry"];

  // Pass 1: Idempotent cleanup of old merges, CF rules, charts, banding, and values
  const cleanupReqs = buildCleanupRequests(
    info,
    new Set(["Dashboard", "Content Library", "Topic Pipeline", "Production Telemetry"]),
  );
  if (cleanupReqs.length > 0) {
    runJsonBatch(sid, "raw-batch", { requests: cleanupReqs }, "nbe-clean-");
  }

  // Ensure clean grid dimensions & tab order/colors/freeze/hideGridlines
  const prepReqs = [
    {
      updateSheetProperties: {
        properties: {
          sheetId: dId,
          index: 0,
          tabColor: hexRgb(PALETTE.RED),
          tabColorStyle: rgbStyle(PALETTE.RED),
          gridProperties: { rowCount: 55, columnCount: 11, hideGridlines: true, frozenRowCount: 0, frozenColumnCount: 0 },
        },
        fields: "index,tabColor,tabColorStyle,gridProperties(rowCount,columnCount,hideGridlines,frozenRowCount,frozenColumnCount)",
      },
    },
    {
      updateSheetProperties: {
        properties: {
          sheetId: lId,
          index: 1,
          tabColor: hexRgb(PALETTE.INK),
          tabColorStyle: rgbStyle(PALETTE.INK),
          gridProperties: { rowCount: 200, columnCount: 13, hideGridlines: false, frozenRowCount: 3, frozenColumnCount: 2 },
        },
        fields: "index,tabColor,tabColorStyle,gridProperties(rowCount,columnCount,hideGridlines,frozenRowCount,frozenColumnCount)",
      },
    },
    {
      updateSheetProperties: {
        properties: {
          sheetId: pId,
          index: 2,
          tabColor: hexRgb(PALETTE.YELLOW),
          tabColorStyle: rgbStyle(PALETTE.YELLOW),
          gridProperties: { rowCount: 100, columnCount: 9, hideGridlines: false, frozenRowCount: 3, frozenColumnCount: 1 },
        },
        fields: "index,tabColor,tabColorStyle,gridProperties(rowCount,columnCount,hideGridlines,frozenRowCount,frozenColumnCount)",
      },
    },
    {
      updateSheetProperties: {
        properties: {
          sheetId: tId,
          index: 3,
          tabColor: hexRgb(PALETTE.CHARCOAL),
          tabColorStyle: rgbStyle(PALETTE.CHARCOAL),
          gridProperties: { rowCount: 100, columnCount: 13, hideGridlines: false, frozenRowCount: 3, frozenColumnCount: 2 },
        },
        fields: "index,tabColor,tabColorStyle,gridProperties(rowCount,columnCount,hideGridlines,frozenRowCount,frozenColumnCount)",
      },
    },
  ];
  // Clear prior formatting gently across active ranges by resetting background/borders on Dashboard
  prepReqs.push(
    cellFormatReq(dId, 0, 55, 0, 11, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: false, italic: false, borders: {} }),
    cellFormatReq(lId, 0, 200, 0, 13, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: false, italic: false, borders: {} }),
    cellFormatReq(pId, 0, 100, 0, 9, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: false, italic: false, borders: {} }),
    cellFormatReq(tId, 0, 100, 0, 13, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: false, italic: false, borders: {} }),
  );
  runJsonBatch(sid, "raw-batch", { requests: prepReqs }, "nbe-prep-");

  const meta = JSON.parse(fs.readFileSync(path.join(ROOT, "Final", "Ep01_Metadata.json"), "utf8"));
  const scouted = loadTopScoutedTopics(5);

  // Build data payloads
  const dashValues = [
    ["", "NOT BORING ECONOMICS  //  EXECUTIVE PRODUCTION HUB", "", "", "", "", "", "", ""],
    ["", "Global English Forensic Economics (@NotBoringEconomics)  •  Forensic Receipt v3 Engine  •  Manual Upload Governance", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", ""],
    ["", "LONG-FORM EPISODES", "", "TOTAL PACK ASSETS", "", "SIAP UPLOAD (YT)", "", "TOTAL RUNTIME", ""],
    [
      "",
      '=COUNTIF(\'Content Library\'!D4:D200,"16:9*")', "",
      "=COUNTA('Content Library'!B4:B200)", "",
      '=COUNTIF(\'Content Library\'!J4:J200,"Siap Upload")', "",
      "=SUM('Content Library'!E4:E200)", "",
    ],
    [
      "",
      "16:9 Masters • 1–2/wk YPP Cadence", "",
      "16:9 Long-Form + 3× 9:16 Verticals", "",
      '="Published YT: "&COUNTIF(\'Content Library\'!J4:J200,"Published")&"  •  FB/IG: "&COUNTIF(\'Content Library\'!K4:K200,"Published")', "",
      '="Avg 16:9 Cycle: "&IFERROR(ROUND(AVERAGEIF(\'Production Telemetry\'!B4:B100,"*Master*",\'Production Telemetry\'!E4:E100),1),0)&"m  •  Target <= 85m"', "",
    ],
    ["", "", "", "", "", "", "", "", ""],
    ["", "EPISODE CATALOG & PUBLISHING TRACKER", "", "", "", "", "", "", ""],
    ["", "Code", "Episode Title (16:9 Master)", "Vertical Pack", "Opening Archetype", "16:9 Min", "Cycle (Min)", "YT Status", "FB / IG Status"],
    [
      "",
      "EP01",
      '=IFERROR(INDEX(\'Content Library\'!G4:G200,MATCH("EP01",\'Content Library\'!B4:B200,0)),"")',
      '=COUNTIF(\'Content Library\'!B4:B200,"EP01-*")&" Clips (9:16)"',
      "LiveWarehouseReceiptHook",
      '=IFERROR(INDEX(\'Content Library\'!E4:E200,MATCH("EP01",\'Content Library\'!B4:B200,0)),0)',
      '=IFERROR(SUMIF(\'Production Telemetry\'!A4:A100,"EP01*",\'Production Telemetry\'!E4:E100),0)',
      '=IFERROR(INDEX(\'Content Library\'!J4:J200,MATCH("EP01",\'Content Library\'!B4:B200,0)),"")',
      '=IFERROR(INDEX(\'Content Library\'!K4:K200,MATCH("EP01",\'Content Library\'!B4:B200,0)),"")',
    ],
    ["", "", "", "", "", "", "", "", ""],
    ["", "ASSET STATUS BREAKDOWN (LIVE)", "", "", "", "BRAND, ROTATION & QUICK LINKS", "", "", ""],
    ["", "Status", "YouTube", "FB / IG", "", "YouTube Channel", '=HYPERLINK("https://www.youtube.com/@NotBoringEconomics","Open @NotBoringEconomics ↗")', "", ""],
    ["", "Siap Upload", '=COUNTIF(\'Content Library\'!J4:J200,"Siap Upload")', '=COUNTIF(\'Content Library\'!K4:K200,"Siap Upload")', "", "YouTube Studio", '=HYPERLINK("https://studio.youtube.com","Open YouTube Studio Dashboard ↗")', "", ""],
    ["", "Scheduled", '=COUNTIF(\'Content Library\'!J4:J200,"Scheduled")', '=COUNTIF(\'Content Library\'!K4:K200,"Scheduled")', "", "Cloud Render Farm", '=HYPERLINK("https://github.com/syntheticae/not-boring-economics/actions","syntheticae/not-boring-economics Actions ↗")', "", ""],
    ["", "Published", '=COUNTIF(\'Content Library\'!J4:J200,"Published")', '=COUNTIF(\'Content Library\'!K4:K200,"Published")', "", "Forensic Palette", "Ink #111111 • Red #D7261E • Paper #F5F3EC • Yellow #FFD43B  |  -14 LUFS", "", ""],
    ["", "In Production", '=COUNTIF(\'Content Library\'!J4:J200,"In Production")', '=COUNTIF(\'Content Library\'!K4:K200,"In Production")', "", "Next Rotation", "Form10KLineAuditSlam → PriceTagParadoxSplit → CounterintuitiveNumberReveal (Thumb: CleanHalftoneZineCutout)", "", ""],
    ["", "Archived", '=COUNTIF(\'Content Library\'!J4:J200,"Archived")', '=COUNTIF(\'Content Library\'!K4:K200,"Archived")', "", "Scout Backlog", '=(COUNTIF(\'Topic Pipeline\'!H4:H100,"Queued")+COUNTIF(\'Topic Pipeline\'!H4:H100,"Backlog"))&" Market-Validated Topics Ready (Ep02+)"', "", ""],
  ];

  const libRows = [
    ["NOT BORING", "", "ECONOMICS  //  MASTER CONTENT LIBRARY (16:9 LONG-FORM & 9:16 PACK)", "", "", "", "", "", "", "", "", "", ""],
    [
      "LIVE STATS", "",
      '="Total Assets: "&COUNTA(B4:B200)&"   •   16:9 Masters: "&COUNTIF(D4:D200,"16:9*")&"   •   9:16 Verticals: "&COUNTIF(D4:D200,"9:16*")&"   •   YT Ready: "&COUNTIF(J4:J200,"Siap Upload")&"   •   YT Published: "&COUNTIF(J4:J200,"Published")',
      "", "", "", "", "", "", "", "", "", "",
    ],
    [
      "No", "Kode", "File Video", "Format", "Durasi (Menit)", "Platform Target",
      "Judul Final", "Deskripsi / Caption Siap Copy", "Thumbnail / Asset",
      "Status YouTube", "Status FB/IG", "Link Live / Posting", "Catatan Audit & Produksi",
    ],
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

  const pipeRows = [
    ["TOPIC", "PIPELINE  //  MARKET-VALIDATED HIGH-VIEW SCOUT BACKLOG", "", "", "", "", "", "", ""],
    [
      "SCOUT",
      '="Source: nbe_topic_scout.py (14 YT Outliers + US Trends + Reddit + SEC 10-K)   •   Queued/Backlog: "&(COUNTIF(H4:H100,"Queued")+COUNTIF(H4:H100,"Backlog"))&"   •   Completed: "&COUNTIF(H4:H100,"Completed")',
      "", "", "", "", "", "", "",
    ],
    [
      "Episode", "Working Title / Concept", "Primary Filing / Ticker", "Pillar",
      "Market Score", "Opening Archetype", "Thumbnail Archetype", "Status", "Notes / Research Angle",
    ],
    [
      "EP01", meta.primaryTitle, "COST FY2025 Form 10-K", "Business Model",
      95.0, "LiveWarehouseReceiptHook", "RisographSingleGroundBait", "Completed",
      "Shipped 16:9 Master + 3x 9:16 pack. Raw B-roll archived in GitHub Release asset-vault-ep01.",
    ],
    [
      "EP02", "Why Airlines Are Actually Banks Disguised as Planes", "DAL / UAL / AAL 10-K", "Business Model",
      92.0, "Form10KLineAuditSlam", "CleanHalftoneZineCutout", "Queued",
      "Pre-queued flagship candidate; credit-card loyalty sales & air traffic liability float. Confirm against nbe_topic_scout.py.",
    ],
  ];
  scouted.forEach((c, i) => {
    pipeRows.push([
      `SCOUT-${i + 1}`,
      c.curiosityTitleIdeas?.[0] || c.title,
      c.tickerHint ? `${c.tickerHint} 10-K` : "Verify SEC/FRED",
      "Business Model",
      Number(c.totalScore || 0),
      c.suggestedOpeningArchetype || "PriceTagParadoxSplit",
      c.suggestedThumbnailArchetype || "CleanHalftoneZineCutout",
      "Backlog",
      `Source: ${c.source} | Views: ${c.views || 0} | Outlier: ${c.outlierRatio || 1}x | Thumb seed: ${c.thumbnailTextSeed || ""}`,
    ]);
  });

  const telRows = [
    ["TELEMETRY", "", "EFFICIENCY RATCHET  //  CYCLE TIME, LOUDNESS & BOTTLENECK LOG", "", "", "", "", "", "", "", "", "", ""],
    [
      "TARGET", "",
      '="Target Combined Cycle <= 85m   •   Logged Tracks: "&COUNTA(A4:A100)&"   •   Avg Track Cycle: "&IFERROR(ROUND(AVERAGE(E4:E100),1),0)&"m   •   Ep01 Combined Baseline: 199.2m"',
      "", "", "", "", "", "", "", "", "", "",
    ],
    [
      "Episode", "Track / Format", "Date (UTC)", "Pipeline Ver",
      "Total Cycle (min)", "Pre-Prod (min)", "Cloud Render (min)", "Pull & QA (min)",
      "Delta vs Prev (min)", "Tempo Median (%)", "Loudness (LUFS / dBTP)",
      "Top Bottleneck", "Efficiency Upgrade Applied",
    ],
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

  // Pass 2: Clear & write all values cleanly
  const batchOps = [
    { op: "clear", range: "Dashboard!A1:K55" },
    { op: "clear", range: "'Content Library'!A1:M200" },
    { op: "clear", range: "'Topic Pipeline'!A1:I100" },
    { op: "clear", range: "'Production Telemetry'!A1:M100" },
    { op: "write", range: `Dashboard!A1:I${dashValues.length}`, data: dashValues },
    { op: "write", range: `'Content Library'!A1:M${libRows.length}`, data: libRows },
    { op: "write", range: `'Topic Pipeline'!A1:I${pipeRows.length}`, data: pipeRows },
    { op: "write", range: `'Production Telemetry'!A1:M${telRows.length}`, data: telRows },
  ];
  runJsonBatch(sid, "batch", batchOps, "nbe-vals-");

  // Pass 3: Executive styling via raw-batch (Forensic Receipt palette)
  const thinBorder = borderSpec(PALETTE.BORDER, "SOLID");
  const medInk = borderSpec(PALETTE.INK, "SOLID_MEDIUM");
  const medRed = borderSpec(PALETTE.RED, "SOLID_MEDIUM");
  const medYellow = borderSpec(PALETTE.YELLOW, "SOLID_MEDIUM");

  const reqs = [];

  // ==================== TAB 1: DASHBOARD ====================
  reqs.push(
    ...colWidthsReqs(dId, [24, 95, 295, 115, 175, 130, 110, 125, 125, 24, 24]),
    rowHeightReq(dId, 0, 1, 40),
    rowHeightReq(dId, 1, 2, 26),
    rowHeightReq(dId, 2, 3, 14),
    rowHeightReq(dId, 3, 4, 24),
    rowHeightReq(dId, 4, 5, 44),
    rowHeightReq(dId, 5, 6, 22),
    rowHeightReq(dId, 6, 7, 14),
    rowHeightReq(dId, 7, 8, 28),
    rowHeightReq(dId, 8, 9, 30),
    rowHeightReq(dId, 9, 10, 34),
    rowHeightReq(dId, 10, 11, 16),
    rowHeightReq(dId, 11, 12, 28),
    rowHeightReq(dId, 12, 13, 28),
    rowHeightReq(dId, 13, 16, 26),
    rowHeightReq(dId, 16, 17, 34),
    rowHeightReq(dId, 17, 18, 26),
    rowHeightReq(dId, 18, 19, 14),
    // Header banners
    mergeReq(dId, 0, 1, 1, 9),
    mergeReq(dId, 1, 2, 1, 9),
    cellFormatReq(dId, 0, 1, 1, 9, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 18, bold: true, ha: "LEFT", va: "BOTTOM", padding: { left: 10, bottom: 2 } }),
    cellFormatReq(dId, 1, 2, 1, 9, { bg: PALETTE.RED, fg: PALETTE.WHITE, fontFamily: "DM Sans", fontSize: 10, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 10 }, borders: { bottom: medYellow } }),
  );

  // 4 KPI Big-Number Cards (B:C, D:E, F:G, H:I)
  const kpiCards = [
    { c0: 1, c1: 3, top: medInk, valFg: PALETTE.INK, nf: { type: "NUMBER", pattern: "0" } },
    { c0: 3, c1: 5, top: medInk, valFg: PALETTE.INK, nf: { type: "NUMBER", pattern: "0" } },
    { c0: 5, c1: 7, top: medRed, valFg: PALETTE.RED, nf: { type: "NUMBER", pattern: "0" } },
    { c0: 7, c1: 9, top: medYellow, valFg: PALETTE.INK, nf: { type: "NUMBER", pattern: '0.0" m"' } },
  ];
  for (const card of kpiCards) {
    reqs.push(
      mergeReq(dId, 3, 4, card.c0, card.c1),
      mergeReq(dId, 4, 5, card.c0, card.c1),
      mergeReq(dId, 5, 6, card.c0, card.c1),
      cellFormatReq(dId, 3, 4, card.c0, card.c1, { bg: PALETTE.PAPER, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 8, bold: true, ha: "CENTER", va: "MIDDLE" }),
      cellFormatReq(dId, 4, 5, card.c0, card.c1, { bg: PALETTE.WHITE, fg: card.valFg, fontFamily: "Roboto Mono", fontSize: 22, bold: true, ha: "CENTER", va: "MIDDLE", numberFormat: card.nf }),
      cellFormatReq(dId, 5, 6, card.c0, card.c1, { bg: PALETTE.WHITE, fg: PALETTE.MUTED, fontFamily: "DM Sans", fontSize: 8, ha: "CENTER", va: "TOP", wrap: "WRAP" }),
      updateBordersReq(dId, 3, 6, card.c0, card.c1, { top: card.top, left: thinBorder, right: thinBorder, bottom: thinBorder }),
    );
  }

  // Episode catalog section
  reqs.push(
    mergeReq(dId, 7, 8, 1, 9),
    cellFormatReq(dId, 7, 8, 1, 9, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 11, bold: true, ha: "LEFT", va: "BOTTOM", borders: { bottom: medRed } }),
    cellFormatReq(dId, 8, 9, 1, 9, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE", wrap: "WRAP" }),
    // EP01 row
    cellFormatReq(dId, 9, 10, 1, 2, { bg: PALETTE.WHITE, fg: PALETTE.RED, fontFamily: "Roboto Mono", fontSize: 10, bold: true, ha: "CENTER", va: "MIDDLE" }),
    cellFormatReq(dId, 9, 10, 2, 3, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "LEFT", va: "MIDDLE", wrap: "WRAP" }),
    cellFormatReq(dId, 9, 10, 3, 4, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER", va: "MIDDLE" }),
    cellFormatReq(dId, 9, 10, 4, 5, { bg: PALETTE.WHITE, fg: PALETTE.MUTED, fontFamily: "Roboto Mono", fontSize: 8, ha: "CENTER", va: "MIDDLE", wrap: "WRAP" }),
    cellFormatReq(dId, 9, 10, 5, 6, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER", va: "MIDDLE", numberFormat: { type: "NUMBER", pattern: '0.00" m"' } }),
    cellFormatReq(dId, 9, 10, 6, 7, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER", va: "MIDDLE", numberFormat: { type: "NUMBER", pattern: '0.0" m"' } }),
    cellFormatReq(dId, 9, 10, 7, 9, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE" }),
    updateBordersReq(dId, 9, 10, 1, 9, { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder, innerVertical: thinBorder }),
    ...buildStatusPillRules([gridRange(dId, 9, 20, 7, 9)]),
  );

  // Row 12 side-by-side section headers
  reqs.push(
    mergeReq(dId, 11, 12, 1, 4),
    mergeReq(dId, 11, 12, 5, 9),
    cellFormatReq(dId, 11, 12, 1, 4, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 10, bold: true, ha: "LEFT", va: "BOTTOM", borders: { bottom: medInk } }),
    cellFormatReq(dId, 11, 12, 5, 9, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 10, bold: true, ha: "LEFT", va: "BOTTOM", borders: { bottom: medRed } }),
    // Left breakdown table (B13:D18)
    cellFormatReq(dId, 12, 13, 1, 4, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE" }),
    cellFormatReq(dId, 13, 18, 1, 2, { bg: PALETTE.PAPER, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "LEFT", va: "MIDDLE" }),
    cellFormatReq(dId, 13, 18, 2, 4, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 10, bold: true, ha: "CENTER", va: "MIDDLE", numberFormat: { type: "NUMBER", pattern: "0" } }),
    updateBordersReq(dId, 12, 18, 1, 4, { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder, innerHorizontal: thinBorder, innerVertical: thinBorder }),
  );

  // Right Quick Links / Brand / Rotation (F13:I18)
  for (let r = 12; r < 18; r += 1) {
    reqs.push(mergeReq(dId, r, r + 1, 6, 9));
  }
  reqs.push(
    cellFormatReq(dId, 12, 18, 5, 6, { bg: PALETTE.PAPER, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 6 } }),
    cellFormatReq(dId, 12, 15, 6, 9, { bg: PALETTE.WHITE, fg: PALETTE.RED, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 6 } }),
    cellFormatReq(dId, 15, 16, 6, 9, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 8, ha: "LEFT", va: "MIDDLE", wrap: "WRAP", padding: { left: 6 } }),
    cellFormatReq(dId, 16, 17, 6, 9, { bg: PALETTE.YELLOW, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 8, bold: true, ha: "LEFT", va: "MIDDLE", wrap: "WRAP", padding: { left: 6 } }),
    cellFormatReq(dId, 17, 18, 6, 9, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 6 } }),
    updateBordersReq(dId, 12, 18, 5, 9, { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder, innerHorizontal: thinBorder, innerVertical: thinBorder }),
  );

  // Embedded Column Chart at B20 (rowIndex 19, colIndex 1)
  reqs.push({
    addChart: {
      chart: {
        spec: {
          title: "Publishing Pipeline Status — YouTube vs. Facebook / IG",
          titleTextFormat: {
            fontFamily: "DM Sans",
            fontSize: 12,
            bold: true,
            foregroundColor: hexRgb(PALETTE.INK),
            foregroundColorStyle: rgbStyle(PALETTE.INK),
          },
          fontName: "Roboto",
          hiddenDimensionStrategy: "SKIP_HIDDEN_ROWS_AND_COLUMNS",
          backgroundColor: hexRgb(PALETTE.WHITE),
          backgroundColorStyle: rgbStyle(PALETTE.WHITE),
          basicChart: {
            chartType: "COLUMN",
            legendPosition: "TOP_LEGEND",
            headerCount: 1,
            axis: [
              { position: "BOTTOM_AXIS", title: "Publishing Status", format: { fontFamily: "DM Sans" } },
              { position: "LEFT_AXIS", title: "Assets", format: { fontFamily: "Roboto Mono" } },
            ],
            domains: [{ domain: { sourceRange: { sources: [gridRange(dId, 12, 18, 1, 2)] } } }],
            series: [
              {
                series: { sourceRange: { sources: [gridRange(dId, 12, 18, 2, 3)] } },
                targetAxis: "LEFT_AXIS",
                color: hexRgb(PALETTE.RED),
                colorStyle: rgbStyle(PALETTE.RED),
              },
              {
                series: { sourceRange: { sources: [gridRange(dId, 12, 18, 3, 4)] } },
                targetAxis: "LEFT_AXIS",
                color: hexRgb(PALETTE.INK),
                colorStyle: rgbStyle(PALETTE.INK),
              },
            ],
          },
        },
        position: {
          overlayPosition: {
            anchorCell: { sheetId: dId, rowIndex: 19, columnIndex: 1 },
            widthPixels: 1120,
            heightPixels: 310,
          },
        },
      },
    },
  });

  // ==================== TAB 2: CONTENT LIBRARY ====================
  reqs.push(
    ...colWidthsReqs(lId, [48, 88, 195, 160, 96, 170, 290, 355, 170, 120, 120, 165, 320]),
    rowHeightReq(lId, 0, 1, 36),
    rowHeightReq(lId, 1, 2, 26),
    rowHeightReq(lId, 2, 3, 32),
    rowHeightReq(lId, 3, libRows.length, 108),
    // Split-freeze banners
    mergeReq(lId, 0, 1, 0, 2),
    mergeReq(lId, 0, 1, 2, 13),
    mergeReq(lId, 1, 2, 0, 2),
    mergeReq(lId, 1, 2, 2, 13),
    cellFormatReq(lId, 0, 1, 0, 2, { bg: PALETTE.RED, fg: PALETTE.WHITE, fontFamily: "DM Sans", fontSize: 12, bold: true, ha: "CENTER", va: "MIDDLE" }),
    cellFormatReq(lId, 0, 1, 2, 13, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 14, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 10 } }),
    cellFormatReq(lId, 1, 2, 0, 2, { bg: PALETTE.YELLOW, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE", borders: { bottom: medInk } }),
    cellFormatReq(lId, 1, 2, 2, 13, { bg: PALETTE.PAPER, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 10 }, borders: { bottom: medInk } }),
    cellFormatReq(lId, 2, 3, 0, 13, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE", wrap: "WRAP" }),
    // Data formatting (rows 4..7)
    cellFormatReq(lId, 3, libRows.length, 0, 13, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, ha: "LEFT", va: "MIDDLE", wrap: "WRAP" }),
    cellFormatReq(lId, 3, libRows.length, 0, 1, { fg: PALETTE.MUTED, fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER" }),
    cellFormatReq(lId, 3, libRows.length, 1, 2, { fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "CENTER" }),
    cellFormatReq(lId, 3, libRows.length, 3, 4, { fontFamily: "DM Sans", fontSize: 8, bold: true, ha: "CENTER" }),
    cellFormatReq(lId, 3, libRows.length, 4, 5, { fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER", numberFormat: { type: "NUMBER", pattern: "0.00" } }),
    cellFormatReq(lId, 3, libRows.length, 9, 11, { fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "CENTER" }),
    cellFormatReq(lId, 3, 4, 6, 7, { bold: true }),
    updateBordersReq(lId, 3, libRows.length, 0, 13, { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder, innerHorizontal: thinBorder, innerVertical: thinBorder }),
    updateBordersReq(lId, 3, 4, 0, 13, { top: medInk }),
    // Status pills (J4:K200)
    ...buildStatusPillRules([gridRange(lId, 3, 200, 9, 11)]),
    // Format pills (D4:D200)
    cfTextEqReq(gridRange(lId, 3, 200, 3, 4), "16:9 Long-Form", PALETTE.INK, PALETTE.PAPER, true, 5),
    cfTextEqReq(gridRange(lId, 3, 200, 3, 4), "9:16 Funnel Teaser", PALETTE.RED, PALETTE.WHITE, true, 6),
    cfTextEqReq(gridRange(lId, 3, 200, 3, 4), "9:16 Explainer Short", PALETTE.YELLOW, PALETTE.INK, true, 7),
    // Episode-block banding (excluding format col D and status cols J:K)
    cfFormulaReq(gridRange(lId, 3, 200, 0, 3), '=AND($B4<>"",ISODD(VALUE(REGEXEXTRACT($B4,"\\d+"))))', PALETTE.WHITE, null, 8),
    cfFormulaReq(gridRange(lId, 3, 200, 0, 3), '=AND($B4<>"",ISEVEN(VALUE(REGEXEXTRACT($B4,"\\d+"))))', PALETTE.PAPER, null, 9),
    cfFormulaReq(gridRange(lId, 3, 200, 4, 9), '=AND($B4<>"",ISODD(VALUE(REGEXEXTRACT($B4,"\\d+"))))', PALETTE.WHITE, null, 10),
    cfFormulaReq(gridRange(lId, 3, 200, 4, 9), '=AND($B4<>"",ISEVEN(VALUE(REGEXEXTRACT($B4,"\\d+"))))', PALETTE.PAPER, null, 11),
    cfFormulaReq(gridRange(lId, 3, 200, 11, 13), '=AND($B4<>"",ISODD(VALUE(REGEXEXTRACT($B4,"\\d+"))))', PALETTE.WHITE, null, 12),
    cfFormulaReq(gridRange(lId, 3, 200, 11, 13), '=AND($B4<>"",ISEVEN(VALUE(REGEXEXTRACT($B4,"\\d+"))))', PALETTE.PAPER, null, 13),
    validationReq(lId, 3, 200, 9, 11, ["Siap Upload", "Scheduled", "Published", "In Production", "Archived"]),
  );

  // ==================== TAB 3: TOPIC PIPELINE ====================
  reqs.push(
    ...colWidthsReqs(pId, [96, 320, 170, 130, 105, 220, 205, 125, 340]),
    rowHeightReq(pId, 0, 1, 36),
    rowHeightReq(pId, 1, 2, 26),
    rowHeightReq(pId, 2, 3, 30),
    rowHeightReq(pId, 3, pipeRows.length, 42),
    // Split-freeze banners
    mergeReq(pId, 0, 1, 1, 9),
    mergeReq(pId, 1, 2, 1, 9),
    cellFormatReq(pId, 0, 1, 0, 1, { bg: PALETTE.RED, fg: PALETTE.WHITE, fontFamily: "DM Sans", fontSize: 12, bold: true, ha: "CENTER", va: "MIDDLE" }),
    cellFormatReq(pId, 0, 1, 1, 9, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 14, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 10 } }),
    cellFormatReq(pId, 1, 2, 0, 1, { bg: PALETTE.YELLOW, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE", borders: { bottom: medInk } }),
    cellFormatReq(pId, 1, 2, 1, 9, { bg: PALETTE.PAPER, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 10 }, borders: { bottom: medInk } }),
    cellFormatReq(pId, 2, 3, 0, 9, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE", wrap: "WRAP" }),
    // Data formatting
    cellFormatReq(pId, 3, pipeRows.length, 0, 9, { bg: PALETTE.WHITE, fg: PALETTE.INK, fontFamily: "DM Sans", fontSize: 9, ha: "LEFT", va: "MIDDLE", wrap: "WRAP" }),
    cellFormatReq(pId, 3, pipeRows.length, 0, 1, { fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "CENTER" }),
    cellFormatReq(pId, 3, pipeRows.length, 4, 5, { fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "CENTER", numberFormat: { type: "NUMBER", pattern: "0.0" } }),
    cellFormatReq(pId, 3, pipeRows.length, 7, 8, { fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "CENTER" }),
    updateBordersReq(pId, 3, pipeRows.length, 0, 9, { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder, innerHorizontal: thinBorder, innerVertical: thinBorder }),
    // Status pills (H4:H100)
    cfTextEqReq(gridRange(pId, 3, 100, 7, 8), "Completed", PALETTE.PUB_BG, PALETTE.PUB_FG, true, 0),
    cfTextEqReq(gridRange(pId, 3, 100, 7, 8), "In Production", PALETTE.PROD_BG, PALETTE.PROD_FG, true, 1),
    cfTextEqReq(gridRange(pId, 3, 100, 7, 8), "Queued", PALETTE.YELLOW, PALETTE.INK, true, 2),
    cfTextEqReq(gridRange(pId, 3, 100, 7, 8), "Backlog", PALETTE.ARCH_BG, PALETTE.ARCH_FG, true, 3),
    cfTextEqReq(gridRange(pId, 3, 100, 7, 8), "Skipped", PALETTE.ARCH_BG, PALETTE.MUTED, true, 4),
    // Subtle zebra striping on A4:G100 & I4:I100
    cfFormulaReq(gridRange(pId, 3, 100, 0, 7), '=AND($A4<>"",ISEVEN(ROW()))', PALETTE.PAPER, null, 5),
    cfFormulaReq(gridRange(pId, 3, 100, 8, 9), '=AND($A4<>"",ISEVEN(ROW()))', PALETTE.PAPER, null, 6),
    validationReq(pId, 3, 100, 7, 8, ["Backlog", "Queued", "In Production", "Completed", "Skipped"]),
  );

  // ==================== TAB 4: PRODUCTION TELEMETRY ====================
  reqs.push(
    ...colWidthsReqs(tId, [88, 155, 112, 92, 118, 106, 118, 106, 118, 118, 175, 295, 320]),
    rowHeightReq(tId, 0, 1, 36),
    rowHeightReq(tId, 1, 2, 26),
    rowHeightReq(tId, 2, 3, 30),
    rowHeightReq(tId, 3, telRows.length, 44),
    // Split-freeze banners
    mergeReq(tId, 0, 1, 0, 2),
    mergeReq(tId, 0, 1, 2, 13),
    mergeReq(tId, 1, 2, 0, 2),
    mergeReq(tId, 1, 2, 2, 13),
    cellFormatReq(tId, 0, 1, 0, 2, { bg: PALETTE.RED, fg: PALETTE.WHITE, fontFamily: "DM Sans", fontSize: 12, bold: true, ha: "CENTER", va: "MIDDLE" }),
    cellFormatReq(tId, 0, 1, 2, 13, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 14, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 10 } }),
    cellFormatReq(tId, 1, 2, 0, 2, { bg: PALETTE.YELLOW, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE", borders: { bottom: medInk } }),
    cellFormatReq(tId, 1, 2, 2, 13, { bg: PALETTE.PAPER, fg: PALETTE.INK, fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "LEFT", va: "MIDDLE", padding: { left: 10 }, borders: { bottom: medInk } }),
    cellFormatReq(tId, 2, 3, 0, 13, { bg: PALETTE.INK, fg: PALETTE.PAPER, fontFamily: "DM Sans", fontSize: 9, bold: true, ha: "CENTER", va: "MIDDLE", wrap: "WRAP" }),
    // Data rows + explicit number formats (DATE yyyy-mm-dd fixes serial display!)
    cellFormatReq(tId, 3, 100, 0, 13, { fontFamily: "DM Sans", fontSize: 9, va: "MIDDLE", wrap: "WRAP" }),
    cellFormatReq(tId, 3, 100, 0, 1, { fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "CENTER" }),
    cellFormatReq(tId, 3, 100, 2, 3, { fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER", numberFormat: { type: "DATE", pattern: "yyyy-mm-dd" } }),
    cellFormatReq(tId, 3, 100, 3, 4, { fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER" }),
    cellFormatReq(tId, 3, 100, 4, 8, { fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER", numberFormat: { type: "NUMBER", pattern: "0.0" } }),
    cellFormatReq(tId, 3, 100, 8, 9, { fontFamily: "Roboto Mono", fontSize: 9, bold: true, ha: "CENTER", numberFormat: { type: "NUMBER", pattern: "+0.0;-0.0;0.0" } }),
    cellFormatReq(tId, 3, 100, 9, 10, { fontFamily: "Roboto Mono", fontSize: 9, ha: "CENTER", numberFormat: { type: "NUMBER", pattern: '0.0"%"' } }),
    cellFormatReq(tId, 3, 100, 10, 11, { fontFamily: "Roboto Mono", fontSize: 8, ha: "CENTER" }),
    updateBordersReq(tId, 3, telRows.length, 0, 13, { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder, innerHorizontal: thinBorder, innerVertical: thinBorder }),
    // Cycle-time & delta alerts
    cfNumberReq(gridRange(tId, 3, 100, 4, 5), "NUMBER_LESS_THAN_EQ", 85, PALETTE.PUB_BG, PALETTE.PUB_FG, true, 0),
    cfNumberReq(gridRange(tId, 3, 100, 4, 5), "NUMBER_GREATER", 85, PALETTE.READY_BG, PALETTE.READY_FG, true, 1),
    cfNumberReq(gridRange(tId, 3, 100, 8, 9), "NUMBER_LESS", 0, PALETTE.PUB_BG, PALETTE.PUB_FG, true, 2),
    cfNumberReq(gridRange(tId, 3, 100, 8, 9), "NUMBER_GREATER", 0, PALETTE.PROD_BG, PALETTE.PROD_FG, true, 3),
    // Subtle zebra striping on non-alert cells
    cfFormulaReq(gridRange(tId, 3, 100, 0, 4), '=AND($A4<>"",ISEVEN(ROW()))', PALETTE.PAPER, null, 4),
    cfFormulaReq(gridRange(tId, 3, 100, 5, 8), '=AND($A4<>"",ISEVEN(ROW()))', PALETTE.PAPER, null, 5),
    cfFormulaReq(gridRange(tId, 3, 100, 9, 13), '=AND($A4<>"",ISEVEN(ROW()))', PALETTE.PAPER, null, 6),
  );

  runJsonBatch(sid, "raw-batch", { requests: reqs }, "nbe-style-");

  console.log(JSON.stringify({
    ok: true,
    version: "v4-executive",
    tabs: Object.keys(sheetIds),
    cleanedItems: cleanupReqs.length,
    styleRequests: reqs.length,
    contentRows: libRows.length - 3,
    pipelineRows: pipeRows.length - 3,
    telemetryRows: telRows.length - 3,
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
