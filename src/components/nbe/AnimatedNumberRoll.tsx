import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface AnimatedNumberRollProps {
  to: number;
  from?: number;
  startFrame: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  useCommas?: boolean;
  style?: React.CSSProperties;
}

/** Smoothly animates a numeric figure synced to spoken audio cues. */
export const AnimatedNumberRoll: React.FC<AnimatedNumberRollProps> = ({
  to,
  from = 0,
  startFrame,
  durationFrames = 24,
  prefix = "",
  suffix = "",
  decimals = 0,
  useCommas = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const current = from + (to - from) * p;
  const absVal = Math.abs(current);
  const formattedNum = useCommas
    ? absVal.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : absVal.toFixed(decimals);
  const sign = current < -0.0001 ? "-" : "";

  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {sign}
      {prefix}
      {formattedNum}
      {suffix}
    </span>
  );
};
