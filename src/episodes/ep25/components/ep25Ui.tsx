import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

/** Subtle continuous micro-zoom/drift so editorial beats never stall on tempo.py. */
export function antiFreezeMotion(frame: number, seed = 0): string {
  const f = frame + seed * 17;
  const scale = 1.008 + Math.sin(f * 0.042) * 0.011;
  const tx = Math.sin(f * 0.029) * 5.0;
  const ty = Math.cos(f * 0.023) * 3.6;
  return `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`;
}

export const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/** Safe-margined kicker pill placed >= 112px from top edge on 16:9 frames. */
export const SafeKicker: React.FC<{
  label: string;
  tone?: "light" | "red" | "ink";
  left?: number;
  top?: number;
}> = ({ label, tone = "light", left = 88, top = 112 }) => {
  const bg = tone === "red" ? NBE_COLORS.red : tone === "ink" ? NBE_COLORS.ink : "rgba(255,255,255,0.96)";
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
      <span style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: dot, flexShrink: 0 }} />
      <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2.0, color: fg, whiteSpace: "nowrap" }}>
        {label}
      </span>
    </div>
  );
};

/**
 * Dark-ink or Signal Red backing pill so handwritten callouts NEVER wash out over sunlit B-roll.
 * Never mount bottom-left ContrastPenTag on a SplitFootageDesk shot that also displays badgeSub!
 */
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
}> = ({ text, left, right, top, bottom, fontSize = 44, rotateDeg = -1.4, startFrame = 0, tone = "ink" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - startFrame), fps, config: { damping: 15, stiffness: 220, mass: 0.7 } });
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
        backgroundColor: tone === "red" ? NBE_COLORS.red : "rgba(17,17,17,0.92)",
        borderLeft: `7px solid ${tone === "red" ? "#FFFFFF" : NBE_COLORS.red}`,
        padding: "8px 22px 10px 20px",
        boxShadow: "0 14px 30px rgba(17,17,17,0.34)",
        transform: `rotate(${rotateDeg}deg) scale(${(0.92 + p * 0.08).toFixed(3)}) translateY(${(((1 - p) * 14) + drift).toFixed(1)}px)`,
        opacity: Math.min(1, p * 1.8),
        zIndex: 35,
      }}
    >
      <span style={{ fontFamily: NBE_FONTS.hand, fontSize, fontWeight: 700, lineHeight: 0.96, color: "#FFFFFF", whiteSpace: "nowrap" }}>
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
    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: dark ? "rgba(255,255,255,0.65)" : NBE_COLORS.red }}>·</span>
    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 600, color: dark ? "#FFFFFF" : NBE_COLORS.ink, whiteSpace: "nowrap" }}>
      {text}
    </span>
  </div>
);

/** Bold editorial stat card (max width 510px; always paired with visual anchor — never standalone text-only!). */
export const HeroMetricCard: React.FC<{
  tag: string;
  children: React.ReactNode;
  sub: string;
  accent?: "red" | "light" | "ink";
  startFrame?: number;
  width?: number;
}> = ({ tag, children, sub, accent = "light", startFrame = 0, width = 470 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - startFrame), fps, config: { damping: 14, stiffness: 215, mass: 0.78 } });
  const bg = accent === "red" ? NBE_COLORS.red : accent === "ink" ? NBE_COLORS.ink : "rgba(253,253,251,0.97)";
  const fg = accent === "light" ? NBE_COLORS.ink : "#FFFFFF";
  const subFg = accent === "light" ? NBE_COLORS.red : "#FFFFFF";
  const tagFg = accent === "light" ? NBE_COLORS.muted : "rgba(255,255,255,0.88)";
  const borderColor = accent === "red" ? "#FFFFFF" : accent === "ink" ? NBE_COLORS.red : NBE_COLORS.ink;
  const breathe = 1 + Math.sin(frame * 0.04) * 0.008;

  return (
    <div
      style={{
        width: Math.min(510, width),
        backgroundColor: bg,
        border: `4px solid ${borderColor}`,
        padding: "24px 30px 26px 30px",
        boxShadow: "0 22px 48px rgba(17,17,17,0.34)",
        transform: `translateY(${((1 - p) * 28).toFixed(1)}px) scale(${((0.94 + p * 0.06) * breathe).toFixed(4)})`,
        opacity: Math.min(1, p * 1.8),
      }}
    >
      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 1.9, color: tagFg, marginBottom: 42 }}>
        {tag}
      </div>
      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, lineHeight: 0.96, letterSpacing: -2, color: fg, paddingLeft: 18, paddingRight: 10 }}>
        {children}
      </div>
      <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, lineHeight: 1.02, color: subFg, marginTop: 22 }}>
        {sub}
      </div>
    </div>
  );
};

/**
 * Tactile photographic cutout specimen card placed in the lower half of editorial slabs & bridge cards
 * (enforces EP24 lesson #1: ZERO light lower halves on ~4s bridge cards or hero beats!).
 */
export const CutoutSpecimenStrip: React.FC<{
  src: string;
  tag: string;
  caption: string;
  right?: number;
  left?: number;
  bottom?: number;
  width?: number;
}> = ({ src, tag, caption, right, left, bottom = 104, width = 560 }) => (
  <div
    style={{
      position: "absolute",
      ...(left !== undefined ? { left } : { right: right ?? 88 }),
      bottom,
      width,
      boxSizing: "border-box",
      backgroundColor: "rgba(253,253,251,0.97)",
      border: `3px solid ${NBE_COLORS.ink}`,
      borderLeft: `9px solid ${NBE_COLORS.red}`,
      padding: "13px 18px",
      display: "flex",
      alignItems: "center",
      gap: 16,
      boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
      zIndex: 29,
    }}
  >
    <Img
      src={staticFile(src)}
      style={{
        width: 112,
        height: 84,
        objectFit: "contain",
        flexShrink: 0,
        filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.25))",
      }}
    />
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.red }}>
        {tag}
      </div>
      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.18, marginTop: 3 }}>
        {caption}
      </div>
    </div>
  </div>
);

/** Mandatory grounded lower-half mini ledger strip for ~4s bridge/transition cards (EP24 Lesson #1). */
export const LowerLedgerAnchor: React.FC<{
  items: Array<{ label: string; value: string; accent?: boolean }>;
  cutoutSrc?: string;
  bottom?: number;
  dark?: boolean;
}> = ({ items, cutoutSrc, bottom = 92, dark = false }) => (
  <div
    style={{
      position: "absolute",
      left: 88,
      right: 88,
      bottom,
      display: "flex",
      alignItems: "center",
      gap: 20,
      backgroundColor: dark ? "rgba(24,24,26,0.94)" : "rgba(253,253,251,0.96)",
      border: `3px solid ${dark ? "rgba(255,255,255,0.24)" : NBE_COLORS.ink}`,
      borderTop: `6px solid ${NBE_COLORS.red}`,
      padding: "16px 26px",
      boxShadow: "0 18px 36px rgba(0,0,0,0.28)",
      zIndex: 28,
    }}
  >
    {cutoutSrc ? (
      <Img
        src={staticFile(cutoutSrc)}
        style={{
          width: 96,
          height: 76,
          objectFit: "contain",
          flexShrink: 0,
          filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.26))",
        }}
      />
    ) : null}
    <div style={{ display: "flex", flex: 1, justifyContent: "space-between", gap: 18 }}>
      {items.map((it, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            borderLeft: i > 0 ? `2px dashed ${dark ? "rgba(255,255,255,0.2)" : "rgba(17,17,17,0.22)"}` : "none",
            paddingLeft: i > 0 ? 18 : 0,
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: dark ? "rgba(255,255,255,0.82)" : NBE_COLORS.muted,
            }}
          >
            {it.label}
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 38,
              fontWeight: 700,
              lineHeight: 1.04,
              color: it.accent ? (dark ? "#FF6E67" : NBE_COLORS.red) : dark ? "#FFFFFF" : NBE_COLORS.ink,
              marginTop: 4,
            }}
          >
            {it.value}
          </div>
        </div>
      ))}
    </div>
  </div>
);

/** Reusable 9:16 top/bottom evidence header strip (requires explicit sourceRight per EP10 Lesson #3). */
export const VerticalEvidenceStrip: React.FC<{
  badge: string;
  sourceRight: string;
  top?: number;
}> = ({ badge, sourceRight, top = 212 }) => (
  <div
    style={{
      position: "absolute",
      left: 60,
      right: 60,
      top,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 18px",
      backgroundColor: "rgba(17,17,17,0.92)",
      border: `2px solid ${NBE_COLORS.red}`,
      zIndex: 32,
    }}
  >
    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: "#FFFFFF" }}>
      {badge}
    </span>
    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 1.2, color: "#FF524A" }}>
      {sourceRight}
    </span>
  </div>
);
