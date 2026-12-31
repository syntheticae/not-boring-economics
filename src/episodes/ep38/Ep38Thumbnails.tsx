import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep38ThumbA: React.FC = () => (
  <AbsoluteFill>
    <Img
      src={staticFile("media/ep38/Ep38_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
