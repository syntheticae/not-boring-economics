import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { AnimatedNumberRoll } from "./AnimatedNumberRoll";
import { RedPenWrap } from "./RedPen";

export interface ComparisonScaleBoardProps {
  leftEyebrow: string;
  leftValue: number;
  leftPrefix?: string;
  leftSuffix?: string;
  leftDecimals?: number;
  leftSub: string;
  unitCount?: number;
  unitShape?: "ticket" | "box" | "coin" | "server" | "card" | "dot";
  rightEyebrow: string;
  rightStat: string;
  rightSub: string;
  rightCutoutSrc?: string;
  startFrame?: number;
  slamFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

const UnitGlyph: React.FC<{ shape: NonNullable<ComparisonScaleBoardProps["unitShape"]>; active: boolean }> = ({ shape, active }) => {
  const c = active ? NBE_COLORS.ink : "rgba(17,17,17,0.1)";
  if (shape === "coin" || shape === "dot") {
    return <div style={{ width: shape === "coin" ? 28 : 18, height: shape === "coin" ? 28 : 18, borderRadius: "50%", backgroundColor: shape === "coin" ? "transparent" : c, border: shape === "coin" ? `3.5px solid ${c}` : "none" }} />;
  }
  if (shape === "ticket") {
    return <div style={{ width: 52, height: 30, border: `2.5px solid ${c}`, borderRadius: 4, backgroundColor: active ? "rgba(17,17,17,0.08)" : "transparent" }} />;
  }
  if (shape === "card") {
    return <div style={{ width: 34, height: 22, borderRadius: 4, backgroundColor: c }} />;
  }
  if (shape === "server") {
    return <div style={{ width: 22, height: 32, border: `2.5px solid ${c}`, backgroundColor: active ? "rgba(17,17,17,0.14)" : "transparent" }} />;
  }
  return (
    <div
      style={{
        width: 24,
        height: 24,
        borderRadius: 3,
        border: `2px solid ${active ? NBE_COLORS.ink : "rgba(17,17,17,0.18)"}`,
        backgroundColor: active ? NBE_COLORS.ink : "rgba(17,17,17,0.08)",
        boxShadow: active ? "inset 0 -4px 0 rgba(215,38,30,0.85)" : "none",
      }}
    />
  );
};

/** Universal scale comparison board (replaces Costco-only VisualScaleGrid for EP05+). */
export const ComparisonScaleBoard: React.FC<ComparisonScaleBoardProps> = ({
  leftEyebrow,
  leftValue,
  leftPrefix = "",
  leftSuffix = "",
  leftDecimals,
  leftSub,
  unitCount = 80,
  unitShape = "ticket",
  rightEyebrow,
  rightStat,
  rightSub,
  rightCutoutSrc,
  startFrame = 0,
  slamFrame = 34,
  x = 88,
  y = 148,
  width = 1744,
  height = 800,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const resolvedDecimals = leftDecimals ?? (Number.isInteger(leftValue) ? 0 : 1);
  const local = Math.max(0, frame - startFrame);
  const count = Math.max(16, Math.min(100, unitCount));
  const cols = count === 30 ? 6 : count <= 25 ? 5 : count <= 64 ? 8 : 10;
  const visible = Math.min(
    count,
    Math.floor(interpolate(local, [2, 30], [0, count], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) })),
  );
  const slam = spring({ frame: Math.max(0, frame - (startFrame + slamFrame)), fps, config: { damping: 12, stiffness: 210, mass: 0.78 } });
  const cutoutMaxH = Math.min(200, Math.round(height * 0.33));

  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, display: "grid", gridTemplateColumns: "1fr 110px 1fr", alignItems: "center", gap: 16 }}>
      <div style={{ backgroundColor: NBE_COLORS.receipt, border: `2.5px solid ${NBE_COLORS.ink}`, padding: "32px 36px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 22px 46px rgba(17,17,17,0.12)" }}>
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.muted }}>{leftEyebrow}</div>
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 8 }}>
            <AnimatedNumberRoll from={0} to={leftValue} startFrame={startFrame + 1} durationFrames={12} decimals={resolvedDecimals} prefix={leftPrefix} suffix={leftSuffix} />
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, color: NBE_COLORS.muted, marginTop: 6 }}>{leftSub}</div>
        </div>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12, justifyItems: "center", alignContent: "center", padding: "14px 6px 6px 6px" }}>
          {Array.from({ length: count }, (_, i) => (
            <UnitGlyph key={i} shape={unitShape} active={i < visible} />
          ))}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: NBE_COLORS.muted }}>
        VS
      </div>

      <div style={{ backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, padding: "32px 40px", height: "100%", display: "flex", flexDirection: "column", justifyContent: rightCutoutSrc ? "space-between" : "center", gap: rightCutoutSrc ? 20 : 48, alignItems: "center", textAlign: "center", transform: `scale(${0.95 + slam * 0.05}) translateY(${(1 - slam) * -18}px)`, opacity: Math.min(1, 0.94 + slam * 0.06), boxShadow: "0 26px 52px rgba(17,17,17,0.28)" }}>
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.4, color: "rgba(255,255,255,0.9)" }}>{rightEyebrow}</div>
        {rightCutoutSrc && (
          <Img src={staticFile(rightCutoutSrc)} style={{ width: "auto", maxWidth: 320, height: cutoutMaxH, maxHeight: cutoutMaxH, objectFit: "contain", filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.45))" }} />
        )}
        <div style={{ paddingTop: rightCutoutSrc ? 8 : 0 }}>
          <div style={{ fontFamily: NBE_FONTS.serif, fontSize: rightCutoutSrc ? 98 : 124, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96 }}>
            <RedPenWrap mode="circle" startFrame={startFrame + slamFrame + 4} durationFrames={12} strokeWidth={5.5} padX={28} padY={12}>
              {rightStat}
            </RedPenWrap>
          </div>
          <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>{rightSub}</div>
        </div>
      </div>
    </div>
  );
};
