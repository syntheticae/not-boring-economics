import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep16ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1E2228" }}>
    <Img
      src={staticFile("media/ep16/Ep16_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
