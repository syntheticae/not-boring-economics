import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

export interface MultiAngleShotDirectorProps {
  children: React.ReactNode;
  durationFrames: number;
  /** Initial camera framing punch */
  entry?: "whip-left" | "whip-right" | "drop-up" | "punch-zoom" | "desk-settle" | "none";
  /** Continuous Ken Burns motion keeping every frame alive */
  fromScale?: number;
  toScale?: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  /** Optional subtle mid-shot micro-punch frame (local frame) */
  punchAtFrame?: number;
  punchBoost?: number;
}

/**
 * Kinetic multi-angle camera director for NBE desk beats.
 * Eliminates flat static slides while respecting safe headline margins.
 */
export const MultiAngleShotDirector: React.FC<MultiAngleShotDirectorProps> = ({
  children,
  durationFrames,
  entry = "desk-settle",
  fromScale = 1.0,
  toScale = 1.045,
  fromX = 0,
  toX = 0,
  fromY = 0,
  toY = 0,
  punchAtFrame = -1,
  punchBoost = 0.032,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  let tx = fromX + (toX - fromX) * progress;
  let ty = fromY + (toY - fromY) * progress;
  let scale = fromScale + (toScale - fromScale) * progress;
  let rot = 0;

  if (entry === "whip-left" || entry === "whip-right") {
    const p = interpolate(frame, [0, 9], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const dir = entry === "whip-left" ? 1 : -1;
    tx += (1 - p) * 140 * dir;
    rot += (1 - p) * 0.65 * dir;
    scale *= 1 + (1 - p) * 0.025;
  } else if (entry === "drop-up") {
    const p = interpolate(frame, [0, 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    ty += (1 - p) * 90;
    scale *= 1 + (1 - p) * 0.02;
  } else if (entry === "punch-zoom") {
    const p = interpolate(frame, [0, 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    scale *= 1.1 - p * 0.1;
  } else if (entry === "desk-settle") {
    const p = interpolate(frame, [0, 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    scale *= 1.03 - p * 0.03;
  }

  if (punchAtFrame >= 0) {
    const kick = interpolate(
      frame,
      [punchAtFrame, punchAtFrame + 6, punchAtFrame + 28],
      [0, punchBoost, punchBoost * 0.5],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) },
    );
    scale += kick;
  }

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) rotate(${rot.toFixed(3)}deg) scale(${scale.toFixed(4)})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
