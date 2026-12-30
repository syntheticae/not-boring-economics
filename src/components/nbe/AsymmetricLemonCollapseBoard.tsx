import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface UnravelRoundRow {
  label: string;
  qualityPct: number;
  statusText: string;
  sub?: string;
  isHeroRed?: boolean;
}

export interface AsymmetrySettlementTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface AsymmetricLemonCollapseBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftHeader?: string;
  leftBadge?: string;
  goodTitle?: string;
  goodTag?: string;
  goodDetail?: string;
  badTitle?: string;
  badTag?: string;
  badDetail?: string;
  blindRuleLabel?: string;
  blindRuleValue?: string;
  conduitTopLabel?: string;
  conduitCenterBadge?: string;
  conduitBottomLabel?: string;
  rightHeader?: string;
  rightBadge?: string;
  rounds?: UnravelRoundRow[];
  metrics?: AsymmetrySettlementTile[];
  stampLabel?: string;
  stampSub?: string;
  footerLeft?: string;
  footerRight?: string;
  cutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_ROUNDS: UnravelRoundRow[] = [
  {
    label: "1. MIXED POOL",
    qualityPct: 86,
    statusText: "BUYER BIDS AVG",
    sub: "Blind buyer offers midpoint E[q] = p/2 · refuses top-grade price",
  },
  {
    label: "2. PEACHES EXIT",
    qualityPct: 44,
    statusText: "SELLERS WALK",
    sub: "Good-car owners reject lowball offer · lemon share spikes",
  },
  {
    label: "3. MARKET COLLAPSE",
    qualityPct: 16,
    statusText: "0.75p < p -> Q=0",
    sub: "At every p > 0, max buyer bid (3/2)(p/2) stays strictly below p",
    isHeroRed: true,
  },
];

const COMPACT_ROUNDS: UnravelRoundRow[] = [
  { label: "1. MIXED POOL", qualityPct: 86, statusText: "BLIND AVG BID" },
  { label: "2. PEACHES EXIT", qualityPct: 44, statusText: "GOOD LEAVE" },
  { label: "3. COLLAPSE", qualityPct: 16, statusText: "0.75p < p", isHeroRed: true },
];

const DEFAULT_METRICS: AsymmetrySettlementTile[] = [
  { label: "10-FT CURB HIT", value: "~10%", sub: "~$5,109 off $51,091 KBB avg" },
  { label: "DEFECT-FREE RATE", value: "52.7%", sub: "Private vs 83.3% dealer (Swiss)" },
  { label: "CPO SIGNAL FIX", value: "+3.6%", sub: "2.61M certified sales erase fear", isRed: true },
];

const COMPACT_METRICS: AsymmetrySettlementTile[] = [
  { label: "CURB HIT", value: "~10%" },
  { label: "PRIVATE PASS", value: "52.7%" },
  { label: "CPO FIX", value: "+3.6%", isRed: true },
];

type RoughPath = { d: string; stroke?: string; strokeWidth?: number; fill?: string };

function toRoughPaths(
  drawFn: (gen: ReturnType<typeof rough.generator>) => ReturnType<ReturnType<typeof rough.generator>["rectangle"]>
): RoughPath[] {
  const gen = rough.generator();
  return gen.toPaths(drawFn(gen)).map((p) => ({
    d: p.d,
    stroke: p.stroke && p.stroke !== "none" ? p.stroke : undefined,
    strokeWidth: p.strokeWidth,
    fill: p.fill && p.fill !== "none" ? p.fill : undefined,
  }));
}

export const AsymmetricLemonCollapseBoard: React.FC<AsymmetricLemonCollapseBoardProps> = ({
  sourceTag = "AKERLOF (1970) · QJE VOL. 84(3) · FORMAL ADVERSE SELECTION MODEL",
  modelBadge = "INFORMATION ASYMMETRY TRAP",
  headline = "Hidden Flaws. *Honest Sellers Exit First.*",
  leftHeader = "1. SELLER PRIVATE INFO",
  leftBadge = "q ~ U[0,2]",
  goodTitle = "CLEAN PEACH",
  goodTag = "WALKS AWAY",
  goodDetail = "Seller knows true q · buyer values at 1.5q but cannot verify",
  badTitle = "HIDDEN LEMON",
  badTag = "SPRINTS TO SELL",
  badDetail = "Seller happily dumps low-q unit at any blind average bid",
  blindRuleLabel = "AKERLOF MAX BUYER WTP",
  blindRuleValue = "(3/2)(p/2) = 0.75p < p",
  conduitTopLabel = "BLIND OFFER",
  conduitCenterBadge = "0.75p < p",
  conduitBottomLabel = "PEACHES EXIT",
  rightHeader = "2. ADVERSE SELECTION SPIRAL",
  rightBadge = "3-STEP UNRAVEL",
  rounds,
  metrics,
  stampLabel = "LEMON TRAP",
  stampSub = "BAD DRIVES OUT GOOD",
  footerLeft = "Gains from trade exist at every quality q > 0, yet unverified secrets collapse demand to zero",
  footerRight = "NOBEL MODEL · 2001",
  cutoutSrc = "media/nbe/fresh_lemon_cutout.png",
  startFrame = -12,
  stampFrame = 10,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surface = useNbeSurface();
  const isDark = surface === "ink";
  const isCrimson = surface === "crimson";

  const ink = isDark || isCrimson ? "#FAFAF7" : NBE_COLORS.ink;
  const muted = isDark ? "#D5D2CA" : isCrimson ? "#F8DCD9" : NBE_COLORS.muted;
  const redAccent = isDark ? NBE_SURFACES.ink.accentText : isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const redSolid = isCrimson ? "#111111" : NBE_COLORS.red;
  const cardBg = isDark ? "#181B22" : isCrimson ? "#981610" : "#FFFFFF";
  const innerBg = isDark ? "#11141B" : isCrimson ? "#7E110C" : "#FAF8F2";
  const borderCol = isDark ? "rgba(250,250,247,0.28)" : isCrimson ? "rgba(255,255,255,0.45)" : NBE_COLORS.ink;
  const subtleLine = isDark ? "rgba(250,250,247,0.16)" : isCrimson ? "rgba(255,255,255,0.24)" : "rgba(17,17,17,0.14)";
  const trackBg = isDark ? "rgba(250,250,247,0.10)" : isCrimson ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.08)";

  const activeRounds = rounds ?? (compact ? COMPACT_ROUNDS : DEFAULT_ROUNDS);
  const activeMetrics = metrics ?? (compact ? COMPACT_METRICS : DEFAULT_METRICS);
  const boardWidth = width ?? (compact ? 920 : 1560);

  const localF = Math.max(0, frame - startFrame);
  const cardIn = spring({ frame: localF, fps, config: { damping: 18, stiffness: 150 } });
  const barProg = interpolate(localF, [2, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stampProg = spring({
    frame: Math.max(0, localF - stampFrame),
    fps,
    config: { damping: 13, stiffness: 210 },
  });

  const roughDeco = useMemo(() => {
    const strokeMain = isDark || isCrimson ? "#FAFAF7" : "#111111";
    const strokeRed = isDark ? "#FF7A73" : isCrimson ? "#FFFFFF" : "#D7261E";
    return {
      topLine: toRoughPaths((g) => g.line(12, 34, 134, 34, { stroke: strokeMain, strokeWidth: 3.2, roughness: 1.1, seed: 331 })),
      topHeadA: toRoughPaths((g) => g.line(118, 22, 136, 34, { stroke: strokeMain, strokeWidth: 3.2, roughness: 1.0, seed: 332 })),
      topHeadB: toRoughPaths((g) => g.line(118, 46, 136, 34, { stroke: strokeMain, strokeWidth: 3.2, roughness: 1.0, seed: 333 })),
      botLine: toRoughPaths((g) => g.line(12, 92, 134, 92, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.1, seed: 334 })),
      botHeadA: toRoughPaths((g) => g.line(118, 80, 136, 92, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.0, seed: 335 })),
      botHeadB: toRoughPaths((g) => g.line(118, 104, 136, 92, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.0, seed: 336 })),
      underline: toRoughPaths((g) => g.line(4, 8, 240, 6, { stroke: strokeRed, strokeWidth: 3.2, roughness: 1.2, seed: 337 })),
      compactDown: toRoughPaths((g) => g.line(20, 4, 20, 36, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.1, seed: 338 })),
      compactHeadA: toRoughPaths((g) => g.line(10, 26, 20, 38, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.0, seed: 339 })),
      compactHeadB: toRoughPaths((g) => g.line(30, 26, 20, 38, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.0, seed: 340 })),
    };
  }, [isDark, isCrimson]);

  const padX = compact ? 22 : 34;
  const padY = compact ? 18 : 24;

  return (
    <div
      style={{
        width: boardWidth,
        backgroundColor: cardBg,
        border: `2.5px solid ${borderCol}`,
        borderRadius: 6,
        padding: `${padY}px ${padX}px`,
        boxSizing: "border-box",
        boxShadow: isDark
          ? "0 18px 48px rgba(0,0,0,0.45)"
          : isCrimson
            ? "0 14px 36px rgba(0,0,0,0.28)"
            : "0 12px 30px rgba(17,17,17,0.08)",
        transform: `translateY(${interpolate(cardIn, [0, 1], [16, 0])}px)`,
        opacity: interpolate(cardIn, [0, 1], [0.25, 1]),
        display: "flex",
        flexDirection: "column",
        gap: compact ? 14 : 18,
      }}
    >
      {/* Header Ribbon */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1.5px solid ${subtleLine}`,
          paddingBottom: compact ? 10 : 12,
          gap: 12,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, minWidth: 0 }}>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 14,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: muted,
              textTransform: "uppercase",
            }}
          >
            {sourceTag}
          </span>
          <EditorialHeadlineReveal
            text={headline}
            fontSize={compact ? 30 : 40}
            color={ink}
            italicColor={redAccent}
            startFrame={startFrame}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
          {cutoutSrc && !compact && (
            <Img
              src={staticFile(cutoutSrc)}
              style={{
                height: 62,
                width: "auto",
                objectFit: "contain",
                filter: "drop-shadow(0 5px 10px rgba(17,17,17,0.18))",
              }}
            />
          )}
          <div
            style={{
              backgroundColor: redSolid,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 13,
              fontWeight: 800,
              letterSpacing: "0.1em",
              padding: compact ? "6px 10px" : "8px 14px",
              borderRadius: 3,
              textTransform: "uppercase",
            }}
          >
            {modelBadge}
          </div>
        </div>
      </div>

      {/* Main Split Stage */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 12 : 18,
        }}
      >
        {/* Stage 1: Seller Private Information */}
        <div
          style={{
            flex: compact ? "none" : "0 0 36%",
            backgroundColor: innerBg,
            border: `1.5px solid ${subtleLine}`,
            borderRadius: 4,
            padding: compact ? "14px 16px" : "18px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 10 : 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 14,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: ink,
              }}
            >
              {leftHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 12,
                fontWeight: 700,
                color: muted,
                border: `1px solid ${subtleLine}`,
                padding: "2px 8px",
                borderRadius: 2,
              }}
            >
              {leftBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: compact ? "row" : "column", gap: 10 }}>
            {/* Peach Card */}
            <div
              style={{
                flex: 1,
                border: `1.5px solid ${subtleLine}`,
                borderLeft: `5px solid ${ink}`,
                borderRadius: 3,
                padding: compact ? "10px 12px" : "12px 14px",
                backgroundColor: cardBg,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 16 : 20, fontWeight: 900, color: ink }}>
                  {goodTitle}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 11,
                    fontWeight: 800,
                    color: redAccent,
                    letterSpacing: "0.06em",
                  }}
                >
                  {goodTag}
                </span>
              </div>
              {!compact && (
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 14, color: muted, marginTop: 4, lineHeight: 1.3 }}>
                  {goodDetail}
                </div>
              )}
            </div>

            {/* Lemon Card */}
            <div
              style={{
                flex: 1,
                border: `1.5px solid ${redAccent}`,
                borderLeft: `5px solid ${redAccent}`,
                borderRadius: 3,
                padding: compact ? "10px 12px" : "12px 14px",
                backgroundColor: cardBg,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 16 : 20, fontWeight: 900, color: redAccent }}>
                  {badTitle}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 11,
                    fontWeight: 800,
                    backgroundColor: redSolid,
                    color: "#FFFFFF",
                    padding: "2px 6px",
                    borderRadius: 2,
                  }}
                >
                  {badTag}
                </span>
              </div>
              {!compact && (
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 14, color: muted, marginTop: 4, lineHeight: 1.3 }}>
                  {badDetail}
                </div>
              )}
            </div>
          </div>

          {/* Blind Rule Strip */}
          <div style={{ borderTop: `1px dashed ${subtleLine}`, paddingTop: 10 }}>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: muted,
              }}
            >
              {blindRuleLabel}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 18 : 22, fontWeight: 900, color: redAccent, marginTop: 2 }}>
              {blindRuleValue}
            </div>
            <svg width={compact ? 210 : 250} height={14} style={{ display: "block", marginTop: 2 }}>
              {roughDeco.underline.map((p, idx) => (
                <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
              ))}
            </svg>
          </div>
        </div>

        {/* Center RoughJS Conduit */}
        {!compact ? (
          <div
            style={{
              flex: "0 0 156px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: ink, letterSpacing: "0.06em" }}>
              {conduitTopLabel}
            </span>
            <div style={{ position: "relative", width: 148, height: 122 }}>
              <svg width={148} height={122} viewBox="0 0 148 122">
                {[...roughDeco.topLine, ...roughDeco.topHeadA, ...roughDeco.topHeadB, ...roughDeco.botLine, ...roughDeco.botHeadA, ...roughDeco.botHeadB].map(
                  (p, idx) => (
                    <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" strokeLinecap="round" />
                  )
                )}
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  backgroundColor: redSolid,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 900,
                  padding: "4px 10px",
                  borderRadius: 3,
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.22)",
                }}
              >
                {conduitCenterBadge}
              </div>
            </div>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: redAccent, letterSpacing: "0.06em" }}>
              {conduitBottomLabel}
            </span>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: ink }}>{conduitTopLabel}</span>
            <svg width={40} height={42} viewBox="0 0 40 42">
              {[...roughDeco.compactDown, ...roughDeco.compactHeadA, ...roughDeco.compactHeadB].map((p, idx) => (
                <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" strokeLinecap="round" />
              ))}
            </svg>
            <span
              style={{
                backgroundColor: redSolid,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: 12,
                fontWeight: 900,
                padding: "4px 10px",
                borderRadius: 3,
              }}
            >
              {conduitCenterBadge}
            </span>
          </div>
        )}

        {/* Stage 2: Cascading Adverse-Selection Spiral */}
        <div
          style={{
            flex: 1,
            backgroundColor: innerBg,
            border: `1.5px solid ${subtleLine}`,
            borderRadius: 4,
            padding: compact ? "14px 16px" : "18px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 10 : 12,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 14, fontWeight: 800, letterSpacing: "0.08em", color: ink }}>
              {rightHeader}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 700, color: muted }}>{rightBadge}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 10 : 14 }}>
            {activeRounds.map((row, i) => {
              const rowDelay = interpolate(barProg, [i * 0.14, Math.min(1, i * 0.14 + 0.65)], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const fillPct = Math.max(8, row.qualityPct * rowDelay);
              const fillColor = row.isHeroRed ? redAccent : isDark ? "#B8B5AC" : "#22242A";
              return (
                <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 13 : 15,
                        fontWeight: 900,
                        color: row.isHeroRed ? redAccent : ink,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 13 : 15,
                        fontWeight: 900,
                        color: row.isHeroRed ? redAccent : ink,
                      }}
                    >
                      {row.statusText}
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: compact ? 18 : 24,
                      backgroundColor: trackBg,
                      borderRadius: 3,
                      overflow: "hidden",
                      border: `1px solid ${subtleLine}`,
                    }}
                  >
                    <div
                      style={{
                        width: `${fillPct}%`,
                        height: "100%",
                        backgroundColor: fillColor,
                      }}
                    />
                  </div>
                  {!compact && row.sub && (
                    <span style={{ fontFamily: NBE_FONTS.body, fontSize: 14, color: muted }}>{row.sub}</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Editorial Stamp Footer inside Stage 2 */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              paddingTop: 4,
            }}
          >
            <div
              style={{
                border: `2.5px solid ${redAccent}`,
                borderRadius: 4,
                padding: compact ? "4px 10px" : "6px 14px",
                transform: `rotate(-2deg) scale(${interpolate(stampProg, [0, 1], [1.22, 1])})`,
                opacity: interpolate(stampProg, [0, 1], [0.2, 1]),
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: cardBg,
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 15, fontWeight: 900, color: redAccent }}>
                {stampLabel}
              </span>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12, fontWeight: 700, color: muted }}>
                {stampSub}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Settlement Tape */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: compact ? 10 : 14,
        }}
      >
        {activeMetrics.map((m) => (
          <div
            key={m.label}
            style={{
              backgroundColor: innerBg,
              border: `1.5px solid ${m.isRed ? redAccent : subtleLine}`,
              borderRadius: 4,
              padding: compact ? "10px 12px" : "12px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12, fontWeight: 800, color: muted, letterSpacing: "0.08em" }}>
              {m.label}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: compact ? 26 : 34,
                fontWeight: 900,
                lineHeight: 1.05,
                color: m.isRed ? redAccent : ink,
              }}
            >
              {m.value}
            </span>
            {!compact && m.sub && (
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 13, color: muted }}>{m.sub}</span>
            )}
          </div>
        ))}
      </div>

      {/* Footer Strip */}
      {!compact && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${subtleLine}`,
            paddingTop: 8,
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.body, fontSize: 14, color: muted }}>{footerLeft}</span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: redAccent, letterSpacing: "0.1em" }}>
            {footerRight}
          </span>
        </div>
      )}
    </div>
  );
};
