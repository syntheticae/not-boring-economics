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
];

const BPE_TRACK_TITLES = new Set([
  "Limit 70",
  "From Page to Practice",
  "Chronos",
  "Screen Saver",
  "Driving Concern",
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

test("GraphPaperDesk exposes 3 forensic ledger surfaces (cream, ink, crimson) and editorial registration marks", () => {
  const src = fs.readFileSync(path.join(NBE_DIR, "GraphPaperDesk.tsx"), "utf-8");
  assert.ok(src.includes("NBE_SURFACES") && src.includes('surface = "cream"'), "GraphPaperDesk must default surface='cream' via NBE_SURFACES");
  assert.ok(src.includes("showRegistrationMarks"), "GraphPaperDesk must expose showRegistrationMarks");
  const tok = fs.readFileSync(path.join(ROOT, "src", "design", "tokens.ts"), "utf-8");
  assert.ok(tok.includes("cream:") && tok.includes("ink:") && tok.includes("crimson:"), "NBE_SURFACES must define cream, ink, crimson");
});

test("ForensicMapCanvas merges world-atlas polygons into 2 fast SVG paths and includes greedy 2D pin collision avoidance", () => {
  const src = fs.readFileSync(path.join(NBE_DIR, "ForensicMapCanvas.tsx"), "utf-8");
  assert.ok(src.includes("merge(topo") && src.includes("mesh(topo"), "ForensicMapCanvas must use topojson.merge + topojson.mesh");
  assert.ok(src.includes("placedBoxes") && src.includes("labelSide?:"), "ForensicMapCanvas must include greedy 2D pin collision solver and labelSide override");
});

test("VerticalEditorialKit exports staggered VerticalForensicSlab obeying zero-2D-gold and zero-cyanotype-blue guardrails", () => {
  const src = fs.readFileSync(path.join(NBE_DIR, "VerticalEditorialKit.tsx"), "utf-8");
  assert.ok(src.includes("export const VerticalForensicSlab"), "VerticalEditorialKit must export VerticalForensicSlab");
  assert.ok(src.includes("revealStartFrame") && src.includes("bottomCallout"), "VerticalForensicSlab must support staggered reveal and bottomCallout");
  assert.equal(/#(ffd43b|f5b800)\b/i.test(src), false, "VerticalEditorialKit must not use 2D gold tokens");
  assert.equal(/#(0e2a4d|1456a6|1a67b8)\b/i.test(src), false, "VerticalEditorialKit must not leak Blueprint Earth cyanotype blue");
});

test("CinemaAudioBedNBE raises default bgmUnderVoVol to calibrated 0.25-0.30 band, loops BGM, and supports pauseBloomWindows", () => {
  const src = fs.readFileSync(path.join(NBE_DIR, "CinemaAudioBedNBE.tsx"), "utf-8");
  const m = src.match(/bgmUnderVoVol\s*=\s*([0-9.]+)/);
  assert.ok(m, "CinemaAudioBedNBE must define default bgmUnderVoVol");
  assert.ok(Number(m[1]) >= 0.24 && Number(m[1]) <= 0.32, `Expected default bgmUnderVoVol in [0.24, 0.32], got ${m[1]}`);
  assert.ok(src.includes("pauseBloomWindows"), "CinemaAudioBedNBE must support pauseBloomWindows");
  assert.ok(/<Audio\s+src=\{staticFile\(bgmSrc\)\}[^>]*\bloop\b/.test(src), "CinemaAudioBedNBE must loop bgmSrc");
});

test("public/audio/nbe_studio/manifest.json contains 8 CC0 1.0 studio tracks <= 12 MB with 0% overlap against Blueprint Earth", () => {
  assert.ok(fs.existsSync(STUDIO_MANIFEST), "Missing public/audio/nbe_studio/manifest.json");
  const man = JSON.parse(fs.readFileSync(STUDIO_MANIFEST, "utf-8"));
  assert.equal(man.version, "v5");
  assert.equal(man.tracks.length, 8, "Expected 8 studio tracks (4 moods x A/B)");
  assert.ok(man.totalBytes <= 12 * 1024 * 1024, `Studio bank ${man.totalBytes} bytes exceeds 12 MB cap`);
  const moods = new Set(man.tracks.map((t) => t.mood));
  for (const mood of ["forensic_groove", "market_pulse", "ledger_tension", "payoff_lift"]) {
    assert.ok(moods.has(mood), `Missing NBE studio mood ${mood}`);
  }
  for (const t of man.tracks) {
    assert.ok(String(t.license).includes("CC0 1.0"), `Track ${t.id} must be CC0 1.0`);
    assert.equal(BPE_TRACK_TITLES.has(t.title), false, `Track ${t.title} must not overlap with Blueprint Earth`);
    assert.ok(fs.existsSync(path.join(ROOT, "public", "audio", "nbe_studio", t.file)), `Missing MP3 ${t.file}`);
  }
});

test("next-remote-prompt.js emits clean plain-text English v5.1 episode & general prompts with zero markdown symbols", () => {
  const { prompt } = buildNextPrompt(ROOT);
  const general = buildGeneralPrompt();
  for (const [name, text] of [
    ["episode", prompt],
    ["general", general],
  ]) {
    assert.ok(text.includes("Not Boring Economics") && text.includes("v5.1"), `${name} prompt must reference NBE v5.1`);
    assert.ok(text.includes("nbe-scriptwriter") && text.includes("nbe-script-reviewer") && text.includes("Gate S"), `${name} prompt must reference Gate S script skills`);
    assert.ok(text.includes("190 to 200") && text.includes("178 to 188"), `${name} prompt must reference locked Long vs breathable Shorts tempo`);
    assert.ok(text.includes("public/audio/nbe_studio/") && text.includes("0.28"), `${name} prompt must reference v5 audio bank & level`);
    assert.ok(text.includes("BrollStickerPopupNBE") && text.includes("ForensicMapCanvas") && text.includes("VerticalForensicSlab"), `${name} prompt must reference v5.1 components`);
    assert.equal(text.includes("**"), false, `${name} prompt must contain zero ** markdown symbols`);
    assert.equal(text.includes("##"), false, `${name} prompt must contain zero ## markdown headings`);
    assert.equal(text.includes("`"), false, `${name} prompt must contain zero backticks`);
  }
  assert.equal(/\bEP20\b|\bep20\b|\bEP19\b|\bep19\b|\bEP18\b|\bep18\b/.test(general), false, "general prompt must be episode-agnostic (no hardcoded EP18/EP19/EP20)");
});

test("render-episode.yml sparse-checkout includes public/audio/nbe_studio for both bundle and render-matrix jobs", () => {
  const wf = fs.readFileSync(path.join(ROOT, ".github", "workflows", "render-episode.yml"), "utf-8");
  const matches = wf.match(/public\/audio\/nbe_studio/g) || [];
  assert.ok(matches.length >= 2, `Expected public/audio/nbe_studio in >= 2 sparse-checkout blocks, found ${matches.length}`);
});
