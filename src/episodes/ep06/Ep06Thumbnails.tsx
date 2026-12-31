import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

/**
 * EP06 Thumbnail A — Gate-A-approved direct Nano Banana `MonumentalScaleDepth`
 * render ("+345% HIKE", Round 3 PASS, score 78, 0 VETO reasons).
 * Displays the exact approved PNG so Remotion never overwrites Final/Thumbnails/.
 */
export const Ep06ThumbA: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F2EFE9" }}>
      <Img
        src={staticFile("media/ep06/ep06_thumb_a.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};
