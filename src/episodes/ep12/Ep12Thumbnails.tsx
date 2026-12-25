import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep12ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#4B2E1A" }}>
    <Img
      src={staticFile("media/ep12/Ep12_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
