import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep07ThumbA: React.FC = () => (
  <AbsoluteFill>
    <Img
      src={staticFile("media/ep07/ep07_thumb_a.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
