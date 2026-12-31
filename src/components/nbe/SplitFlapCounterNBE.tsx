import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export interface SplitFlapCounterNBEProps {
  label: string;
  fromValue: string;
  toValue: string;
  flipFrame?: number;
  flipDuration?: number;
  tone?: "ink" | "paper" | "red";
  width?: number;
  fontSize?: number;
}

/**
 * Tactile hinged split-flap exchange/price counter for Not Boring Economics v5.
 * Strict Forensic Receipt palette (obsidian ink, warm receipt paper, Signal Red — zero 2D gold).
 */
export const SplitFlapCounterNBE: React.FC<SplitFlapCounterNBEProps> = ({
  label,
  fromValue,
  toValue,
  flipFrame = 8,
  flipDuration = 10,
  tone = "ink",
  width = 360,
  fontSize = 76,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [flipFrame, flipFrame + Math.max(2, flipDuration)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });
  const topFlipDeg = interpolate(p, [0, 0.5], [0, -90], CLAMP);
  const botFlipDeg = interpolate(p, [0.5, 1], [90, 0], CLAMP);
  const showingNew = p >= 0.5;

  const bg = tone === "paper" ? NBE_COLORS.receipt : tone === "red" ? NBE_COLORS.red : NBE_COLORS.ink;
  const fg = tone === "paper" ? NBE_COLORS.ink : "#FFFFFF";
  const inkRed = "#FF625B";
  const flipFg = showingNew && tone !== "red" ? (tone === "ink" ? inkRed : NBE_COLORS.red) : fg;
  const borderCol = showingNew
    ? tone === "red"
      ? "#FFFFFF"
      : tone === "ink"
        ? inkRed
        : NBE_COLORS.red
    : tone === "paper"
      ? NBE_COLORS.ink
      : "rgba(255,255,255,0.34)";
  const tileH = Math.round(fontSize * 1.68);

  const renderHalf = (text: string, half: "top" | "bottom", extraStyle?: React.CSSProperties) => (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: half === "top" ? 0 : "50%",
        height: "50%",
        overflow: "hidden",
        backgroundColor: bg,
        borderLeft: `3px solid ${borderCol}`,
        borderRight: `3px solid ${borderCol}`,
        borderTop: half === "top" ? `3px solid ${borderCol}` : "none",
        borderBottom: half === "bottom" ? `3px solid ${borderCol}` : "2px solid rgba(0,0,0,0.38)",
        boxSizing: "border-box",
        ...extraStyle,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: half === "top" ? 0 : "-100%",
          height: "200%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: NBE_FONTS.condensed,
          fontSize,
          fontWeight: 700,
          letterSpacing: -1,
          color: flipFg,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );

  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 8 }}>
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: 1.5,
          color: tone === "paper" ? NBE_COLORS.ink : "#FFFFFF",
          backgroundColor: tone === "paper" ? "rgba(253,253,251,0.92)" : "rgba(17,17,17,0.84)",
          borderLeft: `4px solid ${NBE_COLORS.red}`,
          padding: "4px 10px",
          alignSelf: "flex-start",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div style={{ position: "relative", width, height: tileH, perspective: 900, boxShadow: "0 14px 28px rgba(17,17,17,0.28)" }}>
        {p === 0 && (
          <>
            {renderHalf(fromValue, "top")}
            {renderHalf(fromValue, "bottom")}
          </>
        )}
        {p > 0 && p < 1 && (
          <>
            {renderHalf(toValue, "top")}
            {renderHalf(fromValue, "bottom")}
            {p < 0.5 &&
              renderHalf(fromValue, "top", {
                transformOrigin: "bottom center",
                transform: `rotateX(${topFlipDeg.toFixed(1)}deg)`,
                backfaceVisibility: "hidden",
              })}
            {p >= 0.5 &&
              renderHalf(toValue, "bottom", {
                transformOrigin: "top center",
                transform: `rotateX(${botFlipDeg.toFixed(1)}deg)`,
                backfaceVisibility: "hidden",
              })}
          </>
        )}
        {p === 1 && (
          <>
            {renderHalf(toValue, "top")}
            {renderHalf(toValue, "bottom")}
          </>
        )}
        <div
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            height: 2,
            marginTop: -1,
            backgroundColor: "rgba(0,0,0,0.52)",
            zIndex: 5,
          }}
        />
      </div>
    </div>
  );
};
