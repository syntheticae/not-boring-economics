import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS } from "../../design/tokens";

export interface PhotoCutoutProps {
  src: string;
  x: number;
  y: number;
  width: number;
  startFrame?: number;
  rotationDeg?: number;
  /** Thick tactile white die-cut sticker outline */
  stickerBorderPx?: number;
  zIndex?: number;
}

/**
 * Die-cut photorealistic product cutout with white sticker border + soft paper drop shadow.
 * Drops in smoothly with slight rotation settle.
 */
export const PhotoCutout: React.FC<PhotoCutoutProps> = ({
  src,
  x,
  y,
  width,
  startFrame = 0,
  rotationDeg = -4,
  stickerBorderPx = 8,
  zIndex = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.75 },
  });
  if (frame < startFrame) return null;

  const s = 0.86 + 0.14 * p;
  const r = rotationDeg + (1 - p) * 9;
  const b = stickerBorderPx;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        zIndex,
        transform: `translateY(${(1 - p) * -42}px) rotate(${r}deg) scale(${s})`,
        transformOrigin: "center center",
        filter: [
          `drop-shadow(${b}px 0 0 ${NBE_COLORS.receipt})`,
          `drop-shadow(-${b}px 0 0 ${NBE_COLORS.receipt})`,
          `drop-shadow(0 ${b}px 0 ${NBE_COLORS.receipt})`,
          `drop-shadow(0 -${b}px 0 ${NBE_COLORS.receipt})`,
          "drop-shadow(0 22px 28px rgba(17,17,17,0.22))",
        ].join(" "),
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{ width: "100%", height: "auto", display: "block" }}
      />
    </div>
  );
};
