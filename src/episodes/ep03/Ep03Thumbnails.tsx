import React from "react";
import { NBEThumbnailV2 } from "../../components/nbe/NBEThumbnailV2";

/**
 * Ep03 Thumbnail A v5 — `RisographSingleGroundBait` (1280x720)
 * Single unified grainy Signal Red risograph ground (NO floor split, NO faces)
 * + engraved halftone commercial jetliner paired with a metallic fishing hook dangling
 *   a gleaming embossed brushed-gold & obsidian blank credit card
 * + diegetic kraft-paper "$0 SEAT" price tag pinned beside the fishing line above the tail fin
 * + 2-token, 2-color left stack ("$8.2B" yellow + "BANK." white).
 */
export const Ep03ThumbA: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="RisographSingleGroundBait"
      primaryImageSrc="media/ep03/ep03_thumb_v5a_risograph_bait_nano.jpg"
      headline="$8.2B BANK"
      stackTop="$8.2B"
      stackBottom="BANK."
      tagPrice="$0 SEAT"
      tagX={906}
      tagY={52}
      tagRotateDeg={3}
    />
  );
};
