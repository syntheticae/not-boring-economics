import React from "react";
import { NBEThumbnailV2 } from "../../components/nbe/NBEThumbnailV2";
import { NBE_COLORS } from "../../design/tokens";

/**
 * Ep01 Thumbnail A v4 — `MagazineZineCutout` (1280x720)
 * Raw mixed-media crumpled-paper magazine cover inspired by Dana White UFC collage:
 * giant red masthead, left-column teasers, keyed crumpled-paper hand + red-blue card + hot dog + portrait dollar bills,
 * playful hand-drawn marker doodles, and diagonal plastic-wrap sheen.
 */
export const Ep01ThumbA: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="MagazineZineCutout"
      foregroundCutoutSrc="media/ep01/ep01_thumb_v4a_hero_cutout.png"
      headline="COSTCO"
      accentColor={NBE_COLORS.red}
      fgWidth={676}
      fgX={396}
      fgY={56}
      fgRotateDeg={-1.4}
      teasers={[
        { big: "$1.50", small: "HOT DOG BAIT", color: "#0D8A9E" },
        { big: "$5.3B", small: "MEMBERSHIP FEES", color: "#111316" },
        { big: "92.3%", small: "RENEWAL RATE", color: NBE_COLORS.red },
      ]}
    />
  );
};

/**
 * Ep01 Thumbnail B v4 — `RisographDuotoneMinimal` (1280x720)
 * Inspired directly by Alif Mahmud's "egg / chicken?" risograph poster masterpiece:
 * vivid vermilion red + textured white paper floor shelf + Ben Franklin & halftone hot dog dead-center,
 * flanked cleanly by ONLY two minimal bold white words ("$1.50" left, "$5.3B?" right).
 */
export const Ep01ThumbB: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="RisographDuotoneMinimal"
      primaryImageSrc="media/ep01/ep01_thumb_v4b_duotone_nano.jpg"
      headline="$1.50 $5.3B"
      leftWord="$1.50"
      rightWord="$5.3B?"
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
