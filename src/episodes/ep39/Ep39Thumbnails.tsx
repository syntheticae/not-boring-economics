import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep39ThumbA: React.FC = () => (
  <AbsoluteFill>
    <Img
      src={staticFile("media/ep39/Ep39_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
