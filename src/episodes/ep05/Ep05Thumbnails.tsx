import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

/**
 * EP05 Thumbnail A — Gate-A-approved direct Nano Banana `TactilePhysicalMetaphor`
 * balance-scale render ("0.4% KEPT", Round 2 PASS, score 76, 0 VETO reasons).
 * Displays the exact approved PNG so Remotion never overwrites Final/Thumbnails/.
 */
export const Ep05ThumbA: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1A1B1E" }}>
      <Img
        src={staticFile("media/ep05/ep05_thumb_a.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};
