import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildGeneralPrompt, buildNextPrompt } from "../scripts/next-remote-prompt.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NBE_DIR = path.join(ROOT, "src", "components", "nbe");
const STUDIO_MANIFEST = path.join(ROOT, "public", "audio", "nbe_studio", "manifest.json");

const V5_FILES = [
  "GraphPaperDesk.tsx",
  "BrollOverlayKitNBE.tsx",
  "ForensicMapCanvas.tsx",
  "StagedMarkerLineChart.tsx",
  "SplitFlapCounterNBE.tsx",
  "CinemaAudioBedNBE.tsx",
  "DioramaEditorialLayer.tsx",
  "EditorialTextReveal.tsx",
  "EpisodeEditorialKit.tsx",
];

const BPE_TRACK_TITLES = new Set([
  "Planeteer Reaction",
  "Driving Concern",
  "Arpent",
  "Limit 70",
  "From Page to Practice",
  "Chronos",
  "Screen Saver",
  "Hidden Truth",
  "Meditating Beat",
  "Horizon Flare",
]);

test("all NBE v5 TSX components satisfy swangle, zero-2D-gold, zero-cyanotype-blue, and React #310 guardrails", () => {
  for (const fname of V5_FILES) {
    const src = fs.readFileSync(path.join(NBE_DIR, fname), "utf-8");
    assert.equal(/filter:\s*.*blur\(/i.test(src), false, `${fname} must not use CSS blur()`);
    assert.equal(/<feTurbulence\b/.test(src), false, `${fname} must not use <feTurbulence>`);
    assert.equal(/mixBlendMode:\s*["']multiply["']/.test(src), false, `${fname} must not use mixBlendMode: multiply`);
    assert.equal(/\buseFrame\s*\(/.test(src), false, `${fname} must not use useFrame()`);
    assert.equal(/\bMath\.random\s*\(/.test(src), false, `${fname} must not use Math.random()`);
    assert.equal(/#(ffd43b|f5b800)\b/i.test(src), false, `${fname} must not use 2D gold tokens`);
    assert.equal(/#(0e2a4d|1456a6|1a67b8)\b/i.test(src), false, `${fname} must not leak Blueprint Earth cyanotype blue`);
    assert.equal(
      /if\s*\([^)]*frame\s*<[^)]*\)\s*return\s+null;[\s\S]{0,600}\buseMemo\s*\(/.test(src),
      false,
      `${fname} must never call useMemo after an early return (React #310)`,
    );
  }
});

test("GraphPaperDesk exposes 3 forensic ledger surfaces, accentText tokens, NbeSurfaceContext, and editorial registration marks", () => {
  const src = fs.readFileSync(path.join(NBE_DIR, "GraphPaperDesk.tsx"), "utf-8");
  assert.ok(src.includes("NBE_SURFACES") && src.includes('surface = "cream"'), "GraphPaperDesk must default surface='cream' via NBE_SURFACES");
  assert.ok(src.includes("showRegistrationMarks"), "GraphPaperDesk must expose showRegistrationMarks");
  assert.ok(src.includes("export const NbeSurfaceContext") && src.includes("export const useNbeSurface"), "GraphPaperDesk must export NbeSurfaceContext and useNbeSurface");
  const tok = fs.readFileSync(path.join(ROOT, "src", "design", "tokens.ts"), "utf-8");
  assert.ok(tok.includes("cream:") && tok.includes("ink:") && tok.includes("crimson:"), "NBE_SURFACES must define cream, ink, crimson");
  assert.ok(
    tok.includes("accentText:") && /(#FF625B|#FF7A73)/i.test(tok),
    "NBE_SURFACES must define accentText including high-contrast dark-ink red (#FF625B or #FF7A73)",
  );
});

test("ForensicMapCanvas merges world-atlas polygons into 2 fast SVG paths and includes greedy 2D pin collision avoidance", () => {
  const src = fs.readFileSync(path.join(NBE_DIR, "ForensicMapCanvas.tsx"), "utf-8");
  assert.ok(src.includes("merge(topo") && src.includes("mesh(topo"), "ForensicMapCanvas must use topojson.merge + topojson.mesh");
  assert.ok(src.includes("placedBoxes") && src.includes("labelSide?:"), "ForensicMapCanvas must include greedy 2D pin collision solver and labelSide override");
});

test("VerticalEditorialKit exports staggered VerticalForensicSlab and TLD-normalizing VerticalCaptionBand obeying color firewall", () => {
  const src = fs.readFileSync(path.join(NBE_DIR, "VerticalEditorialKit.tsx"), "utf-8");
  assert.ok(src.includes("export const VerticalForensicSlab"), "VerticalEditorialKit must export VerticalForensicSlab");
  assert.ok(src.includes("revealStartFrame") && src.includes("bottomCallout"), "VerticalForensicSlab must support staggered reveal and bottomCallout");
  assert.ok(src.includes("displayMap"), "VerticalCaptionBand must support displayMap normalization");
  assert.equal(/#(ffd43b|f5b800)\b/i.test(src), false, "VerticalEditorialKit must not use 2D gold tokens");
  assert.equal(/#(0e2a4d|1456a6|1a67b8)\b/i.test(src), false, "VerticalEditorialKit must not leak Blueprint Earth cyanotype blue");
});

test("CinemaAudioBedNBE raises default bgmUnderVoVol to calibrated 0.25-0.30 band, supports bgmMode='master' dry chapters, loops BGM, and supports pauseBloomWindows", () => {
  const src = fs.readFileSync(path.join(NBE_DIR, "CinemaAudioBedNBE.tsx"), "utf-8");
  const m = src.match(/bgmUnderVoVol\s*=\s*([0-9.]+)/);
  assert.ok(m, "CinemaAudioBedNBE must define default bgmUnderVoVol");
  assert.ok(Number(m[1]) >= 0.24 && Number(m[1]) <= 0.32, `Expected default bgmUnderVoVol in [0.24, 0.32], got ${m[1]}`);
  assert.ok(src.includes("pauseBloomWindows"), "CinemaAudioBedNBE must support pauseBloomWindows");
  assert.ok(src.includes('bgmMode = "embedded"') && src.includes('bgmMode !== "master"'), "CinemaAudioBedNBE must support bgmMode='master' to emit dry VO+SFX for seamless master BGM mixing");
  assert.ok(/<Audio\s+src=\{staticFile\(bgmSrc\)\}[^>]*\bloop\b/.test(src), "CinemaAudioBedNBE must loop bgmSrc when embedded");
});

test("public/audio/nbe_studio/manifest.json contains 3 user-curated full-groove CC0 1.0 studio tracks <= 12 MB with dramatic & retired tracks removed", () => {
  assert.ok(fs.existsSync(STUDIO_MANIFEST), "Missing public/audio/nbe_studio/manifest.json");
  const man = JSON.parse(fs.readFileSync(STUDIO_MANIFEST, "utf-8"));
  assert.equal(man.version, "v5.2.1");
  assert.equal(man.tracks.length, 3, "Expected 3 user-curated studio tracks (Funkeriffic, Gotta Keep On Movin, Take the Ride)");
  assert.ok(man.totalBytes <= 12 * 1024 * 1024, `Studio bank ${man.totalBytes} bytes exceeds 12 MB cap`);
  const titles = new Set(man.tracks.map((t) => t.title));
  for (const title of ["Funkeriffic", "Gotta Keep On Movin", "Take the Ride"]) {
    assert.ok(titles.has(title), `Missing approved NBE studio track ${title}`);
  }
  for (const absent of ["bgm_nbe_tension_a.mp3", "bgm_nbe_tension_b.mp3", "bgm_nbe_forensic_b.mp3", "bgm_nbe_payoff_a.mp3", "bgm_nbe_payoff_b.mp3"]) {
    assert.equal(fs.existsSync(path.join(ROOT, "public", "audio", "nbe_studio", absent)), false, `Banned/retired track ${absent} must not exist on disk`);
  }
  for (const t of man.tracks) {
    assert.ok(String(t.license).includes("CC0 1.0"), `Track ${t.id} must be CC0 1.0`);
    assert.equal(BPE_TRACK_TITLES.has(t.title), false, `Track ${t.title} must not overlap with Blueprint Earth`);
    assert.ok(Number(t.loopStartSec) > 0, `Track ${t.id} must define loopStartSec`);
    assert.ok(Number(t.durationSec) >= 130, `Track ${t.id} should be full natural groove length (>= 130s)`);
    assert.ok(fs.existsSync(path.join(ROOT, "public", "audio", "nbe_studio", t.file)), `Missing MP3 ${t.file}`);
  }
});

test("next-remote-prompt.js emits lean <= 3.5 KB plain-text English v5.4 episode & general dispatch cards with single-track bgmActs rotation and zero markdown symbols", () => {
  const { prompt, nextBgmActs } = buildNextPrompt(ROOT);
  const general = buildGeneralPrompt();
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "episode_registry.json"), "utf-8"));
  const completed = (reg.episodes || []).filter((e) => e.status === "completed");
  const lastEp = completed[completed.length - 1];
  assert.ok(Array.isArray(nextBgmActs) && nextBgmActs.length === 1, "v5.4 buildNextPrompt must emit strictly 1 single rotated track per episode");
  if (Array.isArray(lastEp?.bgmActs) && lastEp.bgmActs.length > 0) {
    assert.notEqual(nextBgmActs[0], lastEp.bgmActs[0], `Next track must rotate away from ${lastEp.id}'s ${lastEp.bgmActs[0]}`);
  }
  for (const [name, text] of [
    ["episode", prompt],
    ["general", general],
  ]) {
    assert.ok(Buffer.byteLength(text, "utf-8") <= 3500, `${name} v5.4 dispatch card must stay <= 3500 B (got ${Buffer.byteLength(text, "utf-8")} B)`);
    assert.ok(text.includes("Not Boring Economics") && text.includes("v5.4"), `${name} prompt must reference NBE v5.4`);
    assert.ok(text.includes("session_brief.py") && text.includes("closeout_episode.py"), `${name} prompt must wire v5.4 session_brief.py & closeout_episode.py`);
    assert.ok(text.includes("Gate S") && text.includes("Gate A") && text.includes("Gate B"), `${name} prompt must reference 3-Gate Hybrid critics`);
    assert.ok(text.includes("bgmActCount=1") && text.includes('bgmMode="master"') && text.includes("public/audio/nbe_studio/"), `${name} prompt must enforce single-track nbe_studio master BGM`);
    assert.ok(text.includes("qa_thumbnail.py --compare-ab") && text.includes("--workers 4"), `${name} prompt must reference Orthogonal A/B Gate A and 4-wide Puck TTS`);
    assert.equal(text.includes("ledger_tension"), false, `${name} prompt must never reference banned ledger_tension mood`);
    assert.equal(text.includes("Beat One"), false, `${name} prompt must never reference retired Beat One`);
    assert.equal(text.includes("**"), false, `${name} prompt must contain zero ** markdown symbols`);
    assert.equal(text.includes("##"), false, `${name} prompt must contain zero ## markdown headings`);
    assert.equal(text.includes("`"), false, `${name} prompt must contain zero backticks`);
  }
  assert.equal(/\bEP20\b|\bep20\b|\bEP19\b|\bep19\b|\bEP18\b|\bep18\b|\bEP25\b|\bep25\b/.test(general), false, "general prompt must be episode-agnostic");
});

test("EditorialTextReveal, MarkerCharts auto-dark/auto-fit, and EpisodeEditorialKit satisfy v5.4 craft & Channel Firewall contracts", () => {
  const txtSrc = fs.readFileSync(path.join(NBE_DIR, "EditorialTextReveal.tsx"), "utf-8");
  for (const sym of ["export function parseItalicSegments", "export const EditorialHeadlineReveal", "export const EditorialSubtitleReveal", "export const SyncedLabelWipe"]) {
    assert.ok(txtSrc.includes(sym), `EditorialTextReveal.tsx missing ${sym}`);
  }
  const chartsSrc = fs.readFileSync(path.join(NBE_DIR, "MarkerCharts.tsx"), "utf-8");
  assert.ok(chartsSrc.includes("export const EditorialBarChart"), "MarkerCharts.tsx must export EditorialBarChart");
  assert.ok(chartsSrc.includes("useNbeSurface"), "MarkerCharts.tsx must consume useNbeSurface() for auto-dark support across all charts");
  assert.ok(chartsSrc.includes("labelColW") && chartsSrc.includes("textOverflow"), "EditorialBarChart must auto-size labelColW and guard overflow");
  assert.ok(chartsSrc.includes("EditorialHeadlineReveal") && chartsSrc.includes("SyncedLabelWipe"), "MarkerCharts.tsx must wire EditorialTextReveal into ChartHeader and EditorialBarChart");
  assert.equal(/#(0e2a4d|1456a6|1a67b8)\b/i.test(chartsSrc), false, "MarkerCharts.tsx must never leak Blueprint Earth cyanotype blue");
  const markerSingle = fs.readFileSync(path.join(NBE_DIR, "MarkerChart.tsx"), "utf-8");
  assert.ok(markerSingle.includes("useNbeSurface"), "MarkerChart.tsx must consume useNbeSurface()");
  const kitSrc = fs.readFileSync(path.join(NBE_DIR, "EpisodeEditorialKit.tsx"), "utf-8");
  for (const sym of ["MotionHold", "SafeKicker", "ContrastPenTag", "SourceBadge", "HeroMetricCard", "CutoutSpecimenStrip", "LowerLedgerAnchor", "VerticalEvidenceStrip"]) {
    assert.ok(kitSrc.includes(sym), `EpisodeEditorialKit.tsx missing ${sym}`);
  }
  const helpersSrc = fs.readFileSync(path.join(ROOT, "src", "lib", "episodeHelpers.ts"), "utf-8");
  assert.ok(helpersSrc.includes("createChapterHelpers") && helpersSrc.includes("createVerticalHelpers"), "src/lib/episodeHelpers.ts must export chapter/vertical helper factories");
});

test("NBE v5.5 mobile legibility floors eliminate sub-15px micro-text across shared editorial charts and kits", () => {
  for (const fname of ["MarkerCharts.tsx", "MarkerChart.tsx", "EpisodeEditorialKit.tsx"]) {
    const src = fs.readFileSync(path.join(NBE_DIR, fname), "utf-8");
    for (const m of src.matchAll(/fontSize\s*[:=]\s*\{?\s*(\d+)\b/g)) {
      const sz = Number(m[1]);
      assert.ok(sz >= 15, `${fname} contains sub-15px mobile fontSize=${sz} (${m[0]})`);
    }
  }
  const chartsSrc = fs.readFileSync(path.join(NBE_DIR, "MarkerCharts.tsx"), "utf-8");
  assert.ok(chartsSrc.includes("pillH = 32"), "MarkerFlowDiagram edge label pill must use upgraded pillH = 32");
  const kitSrc = fs.readFileSync(path.join(NBE_DIR, "EpisodeEditorialKit.tsx"), "utf-8");
  assert.ok(kitSrc.includes('padding: "8px 16px"'), "SourceBadge must use upgraded 16px typography padding");
});

test("DioramaEditorialLayer provides kinetic 3D editorial overlays with avoidRects and SwapChainDiorama integrates it cleanly", () => {
  const layerPath = path.join(NBE_DIR, "DioramaEditorialLayer.tsx");
  assert.ok(fs.existsSync(layerPath), "Missing src/components/nbe/DioramaEditorialLayer.tsx");
  const layerSrc = fs.readFileSync(layerPath, "utf-8");
  for (const token of ["export const DioramaEditorialLayer", "showLedgerGrid", "notes", "markers", "stickers", "miniChart", "stamp", "avoidRects"]) {
    assert.ok(layerSrc.includes(token), `DioramaEditorialLayer must support ${token}`);
  }
  const dioSrc = fs.readFileSync(path.join(NBE_DIR, "SwapChainDiorama.tsx"), "utf-8");
  assert.ok(dioSrc.includes("DioramaEditorialLayer"), "SwapChainDiorama must mount DioramaEditorialLayer");
  assert.ok(dioSrc.includes("BlockedAttemptStream"), "SwapChainDiorama DeadlockScene must include BlockedAttemptStream mid-beat physics");
  assert.ok(dioSrc.includes("editorialLayer?:"), "SwapChainDiorama must accept optional editorialLayer props");
  assert.equal(dioSrc.includes("media/ep21/"), false, "Shared SwapChainDiorama must never hardcode media/ep21/ paths");
});

test("v5.4 rules, skills, and rolling evolution-log stay strictly within SSOT byte budgets and sync-sheet supports EP08-EP26+ metadata schema", () => {
  const budgets = [
    ["AGENTS.md", 5000],
    [".agents/skills/nbe-pipeline/SKILL.md", 3500],
    [".agents/skills/nbe-studio-roles/SKILL.md", 7500],
    [".agents/skills/nbe-script-reviewer/SKILL.md", 4000],
    [".agents/skills/nbe-visual-craft/SKILL.md", 7500],
    [".agents/skills/sec-10k-forensics/SKILL.md", 2200],
    [".agents/skills/nbe-pipeline/references/evolution-log.md", 32000],
  ];
  for (const [rel, maxB] of budgets) {
    const size = Buffer.byteLength(
      fs.readFileSync(path.join(ROOT, rel), "utf-8").replace(/\r\n/g, "\n"),
      "utf-8",
    );
    assert.ok(size <= maxB, `${rel} exceeded v5.4 byte budget: ${size} > ${maxB}`);
  }
  const syncSrc = fs.readFileSync(path.join(ROOT, "scripts", "sync-sheet-episode.js"), "utf-8");
  assert.ok(syncSrc.includes("meta.title") && syncSrc.includes("meta.description") && syncSrc.includes("meta.verticals"), "sync-sheet-episode.js must support modern EP08-EP26+ metadata schema");
});

test("render-episode.yml sparse-checkout includes public/audio/nbe_studio across bundle, render-matrix, and master-16x9 with --bgm-timeline and vault auto-restore", () => {
  const wf = fs.readFileSync(path.join(ROOT, ".github", "workflows", "render-episode.yml"), "utf-8");
  const matches = wf.match(/public\/audio\/nbe_studio/g) || [];
  assert.ok(matches.length >= 3, `Expected public/audio/nbe_studio in >= 3 sparse-checkout blocks (bundle, render-matrix, master-16x9), found ${matches.length}`);
  assert.ok(wf.includes("--bgm-timeline"), "master-16x9 must pass --bgm-timeline to master_v5_singlepass.py");
  assert.ok(wf.includes("archive_episode_media.py") && wf.includes("vault_manifest.json"), "render-episode.yml must auto-restore archived B-roll from asset-vault when re-rendering vaulted episodes");
});

test("data/curated_slate.json preserves ep06-ep21, locks ep22-ep41 in strict 2:1 Company Forensics cadence, and resolves next uncompleted curated slot", () => {
  const slate = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "curated_slate.json"), "utf-8"));
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "episode_registry.json"), "utf-8"));
  const queue = slate.queue || [];
  const byId = new Map(queue.map((e) => [String(e.episode).toLowerCase(), e]));

  for (let n = 6; n <= 21; n++) {
    assert.ok(byId.has(`ep${String(n).padStart(2, "0")}`), `Historical slot ep${String(n).padStart(2, "0")} must remain intact`);
  }

  const companySlots = new Set(["ep23", "ep26", "ep29", "ep32", "ep35", "ep38", "ep41"]);
  const completedEntries = (reg.episodes || []).filter((e) => e.status === "completed");
  const completedIds = new Set(completedEntries.map((e) => String(e.id).toLowerCase()));
  const completedTitleToId = new Map(completedEntries.map((e) => [String(e.title).toLowerCase(), String(e.id).toLowerCase()]));
  const stopWords = new Set(["the", "a", "an", "of", "for", "to", "in", "on", "and", "or", "is", "are", "with", "your", "you", "my", "i", "this", "that", "it", "how", "what", "why"]);
  const toks = (s) => new Set((String(s).toLowerCase().match(/[a-z0-9']+/g) || []).filter((w) => !stopWords.has(w)));

  let whStreak = 0;
  let maxWhStreak = 0;
  for (let n = 22; n <= 41; n++) {
    const id = `ep${String(n).padStart(2, "0")}`;
    const entry = byId.get(id);
    assert.ok(entry, `Missing forward curated slot ${id}`);
    assert.equal(entry.mode, "curated", `${id} must be locked mode='curated'`);
    assert.ok(entry.title.length <= 58, `${id} title exceeds 58 chars: ${entry.title}`);
    assert.ok(entry.thumbnailHook && String(entry.thumbnailHook).trim().length > 0, `${id} missing thumbnailHook`);
    const dupOwner = completedTitleToId.get(entry.title.toLowerCase());
    assert.ok(!dupOwner || dupOwner === id, `${id} duplicates another completed episode title (${dupOwner})`);

    const shared = [...toks(entry.title)].filter((w) => toks(entry.thumbnailHook).has(w));
    assert.deepEqual(shared, [], `${id} thumbnailHook repeats title words: ${shared.join(", ")}`);

    if (companySlots.has(id)) {
      assert.equal(entry.pillar, "Company Forensics", `${id} must be Company Forensics`);
      assert.equal(entry.evidenceTrack, "Track 1", `${id} must be Track 1`);
      assert.ok(entry.ticker && String(entry.ticker).trim().length > 0, `${id} must lock an SEC ticker`);
    } else {
      assert.notEqual(entry.pillar, "Company Forensics", `${id} must be Non-Company to maintain 2:1 cadence`);
    }

    whStreak = /^(why|how)\b/i.test(entry.title.trim()) ? whStreak + 1 : 0;
    maxWhStreak = Math.max(maxWhStreak, whStreak);
  }
  assert.ok(maxWhStreak <= 2, `Why/How streak ${maxWhStreak} exceeds 2`);

  assert.ok(
    String(byId.get("ep22").title).includes("Rolex") && !String(byId.get("ep22").title).includes("Karl Marx"),
    "EP22 curated slot must remain Rolex instead of Karl Marx",
  );

  const nextCurated = queue.find((e) => !completedIds.has(String(e.episode).toLowerCase()));
  const { prompt } = buildNextPrompt(ROOT);
  if (nextCurated) {
    assert.ok(
      prompt.includes(nextCurated.title),
      `Next prompt must resolve to ${nextCurated.episode.toUpperCase()} (${nextCurated.title})`,
    );
  }
  assert.equal(prompt.includes("Karl Marx"), false, "Karl Marx must never appear in next prompt");
});
