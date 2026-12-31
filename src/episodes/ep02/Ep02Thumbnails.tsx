import React from "react";
import { NBEThumbnailV2 } from "../../components/nbe/NBEThumbnailV2";

/**
 * Ep02 Thumbnail A — `CleanHalftoneZineCutout` (1280x720)
 * Single unified warm archival halftone newsprint cream ground
 * + giant Signal Red "60.4%" sitting behind the keyed halftone zine collage cutout
 * (matte-black/titanium AI GPU chip + gold silicon wafer + green banknote loop & crimson arrows)
 * + strictly 2-color text (Signal Red "60.4%" + Obsidian Ink "$64B" underlined & "LOOP.").
 *
 * Placement `fgWidth={490} fgX={535} fgY={198} fgRotateDeg={-2}` keeps the decimal
 * dot in "60.4%" cleanly legible at 160x90 while maintaining Z-depth overlap across
 * the lower strokes of "4%", generous bottom margin, and 0px overlap inside the
 * bottom-right safe zone (x>=1040, y>=610).
 */
export const Ep02ThumbA: React.FC = () => {
  return (
    <NBEThumbnailV2
      archetype="CleanHalftoneZineCutout"
      foregroundCutoutSrc="media/ep02/ep02_thumb_zine_cutout.png"
      headline="60.4% $64B LOOP"
      bigNumber="60.4%"
      stackTop="$64B"
      stackBottom="LOOP."
      fgWidth={490}
      fgX={535}
      fgY={198}
      fgRotateDeg={-2}
    />
  );
};
