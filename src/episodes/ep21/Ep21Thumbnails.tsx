import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep21ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#16181C" }}>
    <Img
      src={staticFile("media/ep21/Ep21_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
