import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

export interface CameraRigProps {
  /** Subtle push-in zoom from start -> end over the beat */
  fromScale?: number;
  toScale?: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  durationFrames: number;
  /** Quick crisp whip-in slide (zero blur!) */
  whipIn?: "left" | "right" | "up" | "none";
  children: React.ReactNode;
}

/**
 * Zero-blur GPU transform CameraRig for smooth dolly push-ins and crisp whip entries.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  fromScale = 1,
  toScale = 1.045,
  fromX = 0,
  toX = 0,
  fromY = 0,
  toY = 0,
  durationFrames,
  whipIn = "none",
  children,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const whipP =
    whipIn === "none"
      ? 1
      : interpolate(frame, [0, 9], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
  const whipOffsetX =
    whipIn === "left" ? (1 - whipP) * -140 : whipIn === "right" ? (1 - whipP) * 140 : 0;
  const whipOffsetY = whipIn === "up" ? (1 - whipP) * 90 : 0;

  const scale = fromScale + (toScale - fromScale) * t;
  const tx = fromX + (toX - fromX) * t + whipOffsetX;
  const ty = fromY + (toY - fromY) * t + whipOffsetY;

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
