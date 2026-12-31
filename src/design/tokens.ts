import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";

const { fontFamily: serifFont } = loadFraunces("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});
loadFraunces("italic", {
  weights: ["600"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});
const { fontFamily: monoFont } = loadJetBrainsMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});
const { fontFamily: handFont } = loadCaveat("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});
const { fontFamily: condensedFont } = loadOswald("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

export const NBE_FONTS = {
  serif: serifFont,
  condensed: condensedFont,
  body: bodyFont,
  mono: monoFont,
  hand: handFont,
} as const;

/**
 * Not Boring Economics — "Forensic Receipt" Design System
 * Distinct from Blueprint Earth (cream #F2EDE4 + navy #0E2A4D).
 * Palette: Warm-white graph paper + black ink + ONE Signal Red accent.
 * Gold is ONLY allowed for coin particles inside the Three.js IsoDiorama.
 */
export const NBE_COLORS = {
  paper: "#FAFAF7",
  receipt: "#FDFDFB",
  gridMinor: "rgba(17, 17, 17, 0.052)",
  gridMajor: "rgba(17, 17, 17, 0.125)",
  ink: "#111111",
  inkSoft: "#2A2A2A",
  muted: "#6B6B6B",
  rule: "rgba(17, 17, 17, 0.18)",
  ruleStrong: "rgba(17, 17, 17, 0.55)",
  red: "#D7261E",
  redWash: "rgba(215, 38, 30, 0.12)",
  barGrey: "#C6C6C1",
  barGreyDark: "#9A9A94",
  // Gold strictly for IsoDiorama coin particles (bright studio gold!)
  dioramaGold: "#F5B800",
  dioramaGoldBright: "#FFD43B",
  // Bright Daylight Studio 3D palette (anti-murk standard)
  dioramaBg: "#FAFAF7",
  dioramaWall: "#FFFFFF",
  dioramaFloor: "#F3F1EB",
  dioramaSlab: "#E5E2D9",
  dioramaShelf: "#2C4A6E",
  dioramaBox: "#DDA663",
  dioramaBoxAlt: "#4B86B4",
  dioramaCheckout: "#1E293B",
  dioramaEdge: "#1E242B",
} as const;

export type NbeSurfaceVariant = "cream" | "ink" | "crimson";

/**
 * Not Boring Economics v5 — 3-Surface Studio-Lit Forensic Ledger Grid Palette.
 * Strictly zero cyanotype blue (reserved for Blueprint Earth) and zero 2D gold:
 *  - cream: warm sunlit archival ledger paper (#FCFBF7 -> #ECE7DB) + warm-graphite precision grid
 *  - ink: studio-lit obsidian financial ledger (#1C1F26 -> #0E1014) + crisp ivory grid
 *  - crimson: studio-lit Signal Red paradox surface (#E02B22 -> #AE1811) + warm-cream grid
 */
export const NBE_SURFACES: Record<
  NbeSurfaceVariant,
  {
    center: string;
    edge: string;
    gridMajor: string;
    gridMinor: string;
    regMark: string;
    regAccent: string;
    accentText: string;
    text: string;
    muted: string;
    landFill: string;
    landStroke: string;
  }
> = {
  cream: {
    center: "#FCFBF7",
    edge: "#ECE7DB",
    gridMajor: "rgba(17, 17, 17, 0.125)",
    gridMinor: "rgba(17, 17, 17, 0.052)",
    regMark: "rgba(17, 17, 17, 0.34)",
    regAccent: "#D7261E",
    accentText: "#D7261E",
    text: "#111111",
    muted: "#5A5852",
    landFill: "#E8E3D6",
    landStroke: "#111111",
  },
  ink: {
    center: "#1C1F26",
    edge: "#0E1014",
    gridMajor: "rgba(250, 250, 247, 0.14)",
    gridMinor: "rgba(250, 250, 247, 0.055)",
    regMark: "rgba(250, 250, 247, 0.36)",
    regAccent: "#D7261E",
    accentText: "#FF7A73",
    text: "#FAFAF7",
    muted: "rgba(250, 250, 247, 0.68)",
    landFill: "#2A2F3A",
    landStroke: "#FAFAF7",
  },
  crimson: {
    center: "#E02B22",
    edge: "#AE1811",
    gridMajor: "rgba(255, 250, 245, 0.19)",
    gridMinor: "rgba(255, 250, 245, 0.075)",
    regMark: "rgba(255, 250, 245, 0.50)",
    regAccent: "#111111",
    accentText: "#FFFFFF",
    text: "#FFFFFF",
    muted: "rgba(255, 250, 245, 0.80)",
    landFill: "#C62018",
    landStroke: "#FFFFFF",
  },
};

export const NBE_GRID = {
  minorPx: 24,
  majorPx: 120,
} as const;

export const NBE_SAFE_16X9 = {
  width: 1920,
  height: 1080,
  padX: 88,
  padY: 64,
} as const;
