import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

/**
 * Inherited EP05 tempo.py anti-freeze helper: keeps subtle continuous
 * micro-zoom and drift on static cards/charts so no 2s window drops to 0.0% change.
 */
export function antiFreezeMotion(frame: number, seed = 0): string {
  const f = frame + seed * 17;
  const scale = 1.008 + Math.sin(f * 0.042) * 0.011;
  const tx = Math.sin(f * 0.029) * 5.2;
  const ty = Math.cos(f * 0.023) * 3.8;
  return `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`;
}

/** Safe-margined kicker pill placed >= 112px from top edge on 16:9 frames. */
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

/** Dark-ink backing pill so handwritten callouts NEVER wash out over sunlit B-roll. */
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
  const drift = Math.sin((frame - startFrame) * 0.045) * 2.5;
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
        transform: `rotate(${rotateDeg}deg) scale(${(0.9 + p * 0.1).toFixed(3)}) translateY(${(((1 - p) * 18) + drift).toFixed(1)}px)`,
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
        color: dark ? "#FFFFFF" : NBE_COLORS.red,
        backgroundColor: dark ? NBE_COLORS.red : "transparent",
        padding: dark ? "2px 8px" : 0,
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
        color: dark ? "rgba(255,255,255,0.65)" : NBE_COLORS.red,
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

/** Bold editorial stat card with spring entrance + gentle anti-freeze drift. */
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
  const subFg = accent === "light" ? NBE_COLORS.red : "#FFFFFF";
  const tagFg = accent === "light" ? NBE_COLORS.muted : "rgba(255,255,255,0.88)";
  const borderColor = accent === "red" ? "#FFFFFF" : accent === "ink" ? NBE_COLORS.red : NBE_COLORS.ink;
  const breathe = 1 + Math.sin(frame * 0.04) * 0.008;

  return (
    <div
      style={{
        width,
        backgroundColor: bg,
        border: `4px solid ${borderColor}`,
        padding: "24px 32px 26px 32px",
        boxShadow: "0 22px 48px rgba(17,17,17,0.34)",
        transform: `translateY(${((1 - p) * 34).toFixed(1)}px) scale(${((0.92 + p * 0.08) * breathe).toFixed(4)})`,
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
          marginBottom: 22,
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
          marginTop: 24,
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
