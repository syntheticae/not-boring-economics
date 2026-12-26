import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep17ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1E1612" }}>
    <Img
      src={staticFile("media/ep17/Ep17_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
