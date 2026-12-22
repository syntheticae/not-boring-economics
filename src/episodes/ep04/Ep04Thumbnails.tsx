import React from "react";
import { NBEThumbnailV2 } from "../../components/nbe/NBEThumbnailV2";

/**
 * Ep04 Thumbnail A — `CleanHalftoneZineCutout` (1280x720)
 * Single unified warm archival halftone newsprint cream ground
 * + giant Signal Red "$78B" sitting behind the keyed halftone zine collage cutout
 * (unbranded kraft shipping box overflowing with engraved green US banknotes & Signal Red tollbooth ribbons)
 * + strictly 2-color text (Signal Red "$78B" + Obsidian Ink "AD" underlined & "TAX.").
 *
 * Placement `fgWidth={482} fgX={520} fgY={214} fgRotateDeg={-2}` keeps "$", "7", "8", and "B"
 * instantaneously legible at 160x90 while delivering bold Z-depth overlap across the lower
 * strokes of "$78B" and keeping the bottom-right safe zone (x>=1040, y>=610) 100% clear.
 */
export const Ep04ThumbA: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="CleanHalftoneZineCutout"
      foregroundCutoutSrc="media/ep04/ep04_thumb_zine_cutout.png"
      headline="$78B AD TAX."
      bigNumber="$78B"
      stackTop="AD"
      stackBottom="TAX."
      fgWidth={482}
      fgX={520}
      fgY={214}
      fgRotateDeg={-2}
    />
  );
};
