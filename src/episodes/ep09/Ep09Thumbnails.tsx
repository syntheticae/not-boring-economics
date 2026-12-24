import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep09ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#151920" }}>
    <Img
      src={staticFile("media/ep09/ep09_thumb_a.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
