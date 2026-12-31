import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const Ep11ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2C6EB5" }}>
    <Img
      src={staticFile("media/ep11/Ep11_Thumb_A.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
