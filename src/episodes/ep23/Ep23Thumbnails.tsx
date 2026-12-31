import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep23ThumbA: React.FC = () => (
  <AbsoluteFill>
    <Img
      src={staticFile("media/ep23/Ep23_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
