import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep20ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#F5F1E6" }}>
    <Img
      src={staticFile("media/ep20/Ep20_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
