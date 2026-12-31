import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep30ThumbA: React.FC = () => (
  <AbsoluteFill>
    <Img
      src={staticFile("media/ep30/Ep30_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
