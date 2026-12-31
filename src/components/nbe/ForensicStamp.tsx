import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface ForensicStampProps {
  topLabel?: string;
  text: string;
  subLabel?: string;
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  rotationDeg?: number;
  color?: string;
}

/**
 * Heavy rubber-stamp verdict overlay that slams onto the ledger with micro-rebound.
 */
export const ForensicStamp: React.FC<ForensicStampProps> = ({
  topLabel = "AUDITED  ·  FY2025 FORM 10-K",
  text,
  subLabel = "VERIFIED ECONOMICS",
  startFrame = 8,
  x = 0,
  y = 0,
  width = 780,
  rotationDeg = -6,
  color = NBE_COLORS.red,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame) return null;
  const slam = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.7 },
  });
  const scale = interpolate(slam, [0, 1], [1.75, 1.0]);
  const opacity = interpolate(frame, [startFrame, startFrame + 3], [0, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        transform: `rotate(${rotationDeg}deg) scale(${scale.toFixed(3)})`,
        transformOrigin: "center center",
        opacity,
        border: `7px solid ${color}`,
        borderRadius: 10,
        padding: "18px 28px",
        backgroundColor: "rgba(255, 252, 251, 0.92)",
        boxShadow: `0 0 0 3px rgba(255,252,251,0.85), 0 0 0 6px ${color}66, 0 22px 44px rgba(17,17,17,0.18)`,
        textAlign: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 4,
          color,
        }}
      >
        {topLabel}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.condensed,
          fontSize: 64,
          fontWeight: 700,
          letterSpacing: 2,
          lineHeight: 1.02,
          color,
          marginTop: 8,
          textTransform: "uppercase",
        }}
      >
        {text}
      </div>
      {subLabel && (
        <div
          style={{
            marginTop: 10,
            borderTop: `2.5px solid ${color}`,
            paddingTop: 8,
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 3,
            color: NBE_COLORS.ink,
          }}
        >
          {subLabel}
        </div>
      )}
    </div>
  );
};

export interface RiskAuditCardProps {
  index: string;
  tag: string;
  title: string;
  metric: string;
  explanation: string;
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  accent?: boolean;
}

/**
 * Forensic risk card for stress-test audits on warm graph paper.
 */
export const RiskAuditCard: React.FC<RiskAuditCardProps> = ({
  index,
  tag,
  title,
  metric,
  explanation,
  startFrame = 0,
  x = 88,
  y = 220,
  width = 540,
  accent = false,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        backgroundColor: accent ? "#FFF9F8" : NBE_COLORS.receipt,
        border: `2.5px solid ${accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
        borderTop: `10px solid ${accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
        padding: "28px 30px 30px 30px",
        boxShadow: "0 24px 48px rgba(17,17,17,0.12)",
        opacity: p,
        transform: `translateY(${(1 - p) * 34}px)`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 2.2,
            color: accent ? NBE_COLORS.red : NBE_COLORS.muted,
          }}
        >
          {tag}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: "#FFFFFF",
            backgroundColor: accent ? NBE_COLORS.red : NBE_COLORS.ink,
            padding: "4px 10px",
          }}
        >
          {index}
        </span>
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.serif,
          fontSize: 38,
          fontWeight: 800,
          color: NBE_COLORS.ink,
          lineHeight: 1.06,
          marginTop: 14,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 48,
          fontWeight: 700,
          color: accent ? NBE_COLORS.red : NBE_COLORS.ink,
          marginTop: 16,
          letterSpacing: -1,
        }}
      >
        {metric}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.body,
          fontSize: 21,
          fontWeight: 500,
          color: NBE_COLORS.inkSoft,
          lineHeight: 1.42,
          marginTop: 12,
        }}
      >
        {explanation}
      </div>
    </div>
  );
};
