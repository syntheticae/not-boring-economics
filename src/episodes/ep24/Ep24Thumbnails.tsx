import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep24ThumbA: React.FC = () => (
  <AbsoluteFill>
    <Img
      src={staticFile("media/ep24/Ep24_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
