import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep22ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#14241B" }}>
    <Img
      src={staticFile("media/ep22/Ep22_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
