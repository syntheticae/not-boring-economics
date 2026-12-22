import React from "react";
import { NBEThumbnailV2 } from "../../components/nbe/NBEThumbnailV2";
import { NBE_COLORS } from "../../design/tokens";

/**
 * Ep01 Thumbnail A v5 — `RisographSingleGroundBait` (1280x720)
 * Single unified grainy Signal Red risograph ground (NO floor split, NO faces)
 * + engraved halftone hot dog dangling from a metallic fishing hook
 * + diegetic kraft-paper "$1.50" price tag tied beside the hook eyelet
 * + 2-token, 2-color left stack ("$5.3B" yellow + "BAIT." white).
 */
export const Ep01ThumbA: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="RisographSingleGroundBait"
      primaryImageSrc="media/ep01/ep01_thumb_v5a_risograph_bait_nano.jpg"
      headline="$5.3B BAIT"
      stackTop="$5.3B"
      stackBottom="BAIT."
      tagPrice="$1.50"
      tagX={928}
      tagY={102}
      tagRotateDeg={5}
    />
  );
};

/**
 * Ep01 Thumbnail B v5 — `CleanHalftoneZineCutout` (1280x720)
 * Single unified warm archival halftone newsprint cream ground (ZERO neon doodles, ZERO faces)
 * + giant Signal Red "$5.3B" sitting behind the keyed halftone zine collage cutout
 * (hot dog + blank red/blue membership card + wavy receipt + ornate green bills)
 * + strictly 2-color text (Signal Red "$5.3B" + Obsidian Ink "$1.50" underlined & "TRAP.").
 */
export const Ep01ThumbB: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="CleanHalftoneZineCutout"
      foregroundCutoutSrc="media/ep01/ep01_thumb_v5b_zine_collage_cutout.png"
      headline="$1.50 TRAP"
      bigNumber="$5.3B"
      stackTop="$1.50"
      stackBottom="TRAP."
      fgWidth={548}
      fgX={508}
      fgY={178}
      fgRotateDeg={-2}
    />
  );
};

/**
 * Ep01 Thumbnail C v4 — `HalftoneEditorialCream` (1280x720)
 * Inspired directly by "The Evolution of Diversification" on BRIGHT WARM CREAM (#F5F1E8):
 * crimson/black Ben-Day halftone portrait over text-free newspaper + blank masking tape tag ("FY2025 10-K")
 * + ghosted warehouse silhouettes + crisp 3-tier right-side editorial typography.
 */
export const Ep01ThumbC: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="HalftoneEditorialCream"
      primaryImageSrc="media/ep01/ep01_thumb_v4c_editorial_nano.jpg"
      headline="THE COSTCO PROFIT"
      eyebrow="FROM $1.50 HOT DOG TO $5.3B"
      titleLines={["THE COSTCO", "PROFIT TRAP"]}
      deck="how a loss-leader receipt hides a subscription empire"
      tapeLabel="FY2025 10-K"
      accentColor={NBE_COLORS.red}
    />
  );
};
