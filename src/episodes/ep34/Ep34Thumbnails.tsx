import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep34ThumbA: React.FC = () => (
  <AbsoluteFill>
    <Img
      src={staticFile("media/ep34/Ep34_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
