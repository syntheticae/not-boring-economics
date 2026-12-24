import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep10ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#F3EEE4" }}>
    <Img
      src={staticFile("media/ep10/Ep10_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
