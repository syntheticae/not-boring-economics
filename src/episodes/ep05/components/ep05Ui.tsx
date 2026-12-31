import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

/** Safe-margined kicker pill placed >= 96px from top edge on 16:9 frames. */
export const SafeKicker: React.FC<{
  label: string;
  tone?: "light" | "red" | "ink";
  left?: number;
  top?: number;
}> = ({ label, tone = "light", left = 88, top = 112 }) => {
  const bg =
    tone === "red"
      ? NBE_COLORS.red
      : tone === "ink"
        ? NBE_COLORS.ink
        : "rgba(255,255,255,0.96)";
  const fg = tone === "light" ? NBE_COLORS.ink : "#FFFFFF";
  const dot = tone === "red" ? "#FFFFFF" : NBE_COLORS.red;
  const border = tone === "light" ? NBE_COLORS.ink : "rgba(255,255,255,0.28)";
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: Math.max(112, top),
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        backgroundColor: bg,
        border: `2.5px solid ${border}`,
        padding: "9px 20px",
        boxShadow: "0 12px 26px rgba(17,17,17,0.24)",
        zIndex: 30,
      }}
    >
      <span
        style={{
          width: 11,
          height: 11,
          borderRadius: "50%",
          backgroundColor: dot,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2.0,
          color: fg,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
};

/** Inherited EP04 Lesson: Dark-ink backing pill so handwritten callouts NEVER wash out over sunlit B-roll. */
export const ContrastPenTag: React.FC<{
  text: string;
  left?: number;
  right?: number;
  top?: number;
  bottom?: number;
  fontSize?: number;
  rotateDeg?: number;
  startFrame?: number;
  tone?: "ink" | "red";
}> = ({
  text,
  left,
  right,
  top,
  bottom,
  fontSize = 46,
  rotateDeg = -1.6,
  startFrame = 4,
  tone = "ink",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 15, stiffness: 220, mass: 0.7 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left,
        right,
        top,
        bottom,
        display: "inline-block",
        backgroundColor: tone === "red" ? NBE_COLORS.red : "rgba(17,17,17,0.90)",
        borderLeft: `7px solid ${tone === "red" ? "#FFFFFF" : NBE_COLORS.red}`,
        padding: "8px 22px 10px 20px",
        boxShadow: "0 14px 30px rgba(17,17,17,0.34)",
        transform: `rotate(${rotateDeg}deg) scale(${(0.9 + p * 0.1).toFixed(3)}) translateY(${((1 - p) * 18).toFixed(1)}px)`,
        opacity: Math.min(1, p * 1.5),
        zIndex: 35,
      }}
    >
      <span
        style={{
          fontFamily: NBE_FONTS.hand,
          fontSize,
          fontWeight: 700,
          lineHeight: 0.96,
          color: "#FFFFFF",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
    </div>
  );
};

/** Compact recurring primary-source citation strip anchored bottom-safe. */
export const SourceBadge: React.FC<{
  tag: string;
  text: string;
  left?: number;
  right?: number;
  bottom?: number;
  top?: number;
  dark?: boolean;
}> = ({ tag, text, left, right, bottom, top, dark = false }) => (
  <div
    style={{
      position: "absolute",
      left,
      right,
      bottom,
      top,
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "7px 15px",
      backgroundColor: dark ? "rgba(17,17,17,0.90)" : "rgba(253,253,251,0.96)",
      border: `2px solid ${NBE_COLORS.red}`,
      boxShadow: "0 10px 22px rgba(17,17,17,0.16)",
      zIndex: 28,
    }}
  >
    <span
      style={{
        fontFamily: NBE_FONTS.mono,
        fontSize: 12,
        fontWeight: 800,
        letterSpacing: 1.5,
        color: NBE_COLORS.red,
        whiteSpace: "nowrap",
      }}
    >
      {tag}
    </span>
    <span
      style={{
        fontFamily: NBE_FONTS.mono,
        fontSize: 12,
        fontWeight: 800,
        color: NBE_COLORS.red,
      }}
    >
      ·
    </span>
    <span
      style={{
        fontFamily: NBE_FONTS.mono,
        fontSize: 12,
        fontWeight: 600,
        color: dark ? "#FFFFFF" : NBE_COLORS.ink,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  </div>
);

/** Bold editorial stat card with spring entrance for 16:9 overlays. */
export const HeroMetricCard: React.FC<{
  tag: string;
  children: React.ReactNode;
  sub: string;
  accent?: "red" | "light" | "ink";
  startFrame?: number;
  width?: number;
}> = ({ tag, children, sub, accent = "light", startFrame = 0, width = 560 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 215, mass: 0.78 },
  });
  const bg =
    accent === "red"
      ? NBE_COLORS.red
      : accent === "ink"
        ? NBE_COLORS.ink
        : "rgba(253,253,251,0.97)";
  const fg = accent === "light" ? NBE_COLORS.ink : "#FFFFFF";
  const subFg = accent === "red" ? "#FFFFFF" : NBE_COLORS.red;
  const tagFg = accent === "light" ? NBE_COLORS.muted : "rgba(255,255,255,0.85)";
  const borderColor = accent === "red" ? "#FFFFFF" : accent === "ink" ? NBE_COLORS.red : NBE_COLORS.ink;

  return (
    <div
      style={{
        width,
        backgroundColor: bg,
        border: `4px solid ${borderColor}`,
        padding: "22px 30px 24px 30px",
        boxShadow: "0 22px 48px rgba(17,17,17,0.34)",
        transform: `translateY(${((1 - p) * 34).toFixed(1)}px) scale(${(0.92 + p * 0.08).toFixed(3)})`,
        opacity: Math.min(1, p * 1.65),
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: 1.9,
          color: tagFg,
          marginBottom: 8,
        }}
      >
        {tag}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.serif,
          fontSize: 78,
          fontWeight: 800,
          lineHeight: 0.96,
          letterSpacing: -2.4,
          color: fg,
        }}
      >
        {children}
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          color: subFg,
          letterSpacing: 0.4,
        }}
      >
        {sub}
      </div>
    </div>
  );
};
