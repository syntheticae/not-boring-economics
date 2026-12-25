import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep13ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#15171A" }}>
    <Img
      src={staticFile("media/ep13/Ep13_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
