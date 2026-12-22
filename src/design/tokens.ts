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
  gridMinor: "rgba(60, 110, 180, 0.12)",
  gridMajor: "rgba(60, 110, 180, 0.22)",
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

export const NBE_SAFE_16X9 = {
  width: 1920,
  height: 1080,
  padX: 88,
  padY: 64,
} as const;
