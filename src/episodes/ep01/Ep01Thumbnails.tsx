import React from "react";
import { NBEThumbnailV2 } from "../../components/nbe/NBEThumbnailV2";
import { NBE_COLORS } from "../../design/tokens";

/**
 * Ep01 Thumbnail A v3 — `VisualMetaphorHero` (1280x720)
 * Inspired by "The Dark Side of Accounting" & "The Fall of SpiceJet".
 * Bespoke Nano Banana hot-dog fishing-hook bait over $100 bills & wholesale club card.
 */
export const Ep01ThumbA: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="VisualMetaphorHero"
      primaryImageSrc="media/ep01/ep01_thumb_metaphor_nano.jpg"
      headline="THE $1.50 TRAP"
      accentWord="TRAP"
      spidolNote="Pure bait!"
      accentColor={NBE_COLORS.red}
    />
  );
};

/**
 * Ep01 Thumbnail B v3 — `ZineCollageDepth` (1280x720)
 * Inspired by "Its Getting WORSE" & "The Next Front for War".
 * Torn-paper cream halftone + Signal Red zine backdrop + yellow highlight bar + keyed 3D hero cluster overlapping text!
 */
export const Ep01ThumbB: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="ZineCollageDepth"
      foregroundCutoutSrc="media/ep01/ep01_thumb_fg_cutout.png"
      headline="THE REAL PROFIT"
      spidolNote="Not the hot dog..."
      accentColor={NBE_COLORS.red}
      fgWidth={600}
      fgX={-16}
      fgY={92}
      fgRotateDeg={-2.2}
    />
  );
};

/**
 * Ep01 Thumbnail C v3 — `BigNumberDepthSandwich` (1280x720)
 * Inspired by "Alexander 1917".
 * Dramatic warehouse pallet aisles fading into warm-cream upper sky + GIANT "$5.3B" sandwiched BEHIND the keyed 3D hero cluster!
 */
export const Ep01ThumbC: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="BigNumberDepthSandwich"
      primaryImageSrc="media/ep01/ep01_thumb_bignum_bg_nano.jpg"
      foregroundCutoutSrc="media/ep01/ep01_thumb_fg_cutout.png"
      headline="COSTCO'S REAL SECRET"
      bigNumber="$5.3B"
      spidolNote="Membership fees!"
      accentColor={NBE_COLORS.red}
      fgWidth={405}
      fgX={436}
      fgY={328}
      fgRotateDeg={-2.0}
    />
  );
};
