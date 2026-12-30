import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface InversionSplitRow {
  label: string;
  revenuePct: number;
  revenueLabel: string;
  profitPct: number;
  profitLabel: string;
  sub?: string;
  isHeroRed?: boolean;
}

export interface SupplySettlementTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface CaptiveSupplyChainBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftHeader?: string;
  leftBadge?: string;
  leftHeroValue?: string;
  leftHeroSub?: string;
  leftMarginBadge?: string;
  leftDetailLine?: string;
  conduitTopLabel?: string;
  conduitCenterBadge?: string;
  conduitBottomLabel?: string;
  rightHeader?: string;
  rightBadge?: string;
  splitRows?: InversionSplitRow[];
  metrics?: SupplySettlementTile[];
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

const DEFAULT_SPLIT_ROWS: InversionSplitRow[] = [
  {
    label: "SUPPLY CHAIN (DOUGH · CHEESE · BOXES)",
    revenuePct: 60.5,
    revenueLabel: "60.5% REV ($2.99B)",
    profitPct: 27.0,
    profitLabel: "27.0% SEG INC ($320M)",
    sub: "11.5% GAAP gross margin · 85.1% of segment CapEx ($57.4M)",
  },
  {
    label: "FRANCHISE ROYALTIES (U.S. + INTL)",
    revenuePct: 20.6,
    revenueLabel: "20.6% REV ($1.02B)",
    profitPct: 71.8,
    profitLabel: "71.8% EX-AD GROSS SHARE",
    sub: "$0 cost of sales · Intl franchise runs 85.2% segment margin",
    isHeroRed: true,
  },
];

const COMPACT_SPLIT_ROWS: InversionSplitRow[] = [
  {
    label: "SUPPLY CHAIN (DOUGH & GOODS)",
    revenuePct: 60.5,
    revenueLabel: "60.5% REV",
    profitPct: 27.0,
    profitLabel: "27.0% SEG INC",
  },
  {
    label: "FRANCHISE ROYALTIES ($0 COGS)",
    revenuePct: 20.6,
    revenueLabel: "20.6% REV",
    profitPct: 71.8,
    profitLabel: "71.8% GROSS",
    isHeroRed: true,
  },
];

const DEFAULT_METRICS: SupplySettlementTile[] = [
  { label: "VOLUNTARY BUY-IN", value: ">99.5%", sub: ">7,800 of 7,836 U.S. & Canada stores" },
  { label: "50% PROFIT REBATE", value: "$193.0M", sub: "~$25,500 avg check / franchised store" },
  { label: "INTL ROYALTY MARGIN", value: "85.2%", sub: "$288.5M seg income · 0% dough cost", isRed: true },
];

const COMPACT_METRICS: SupplySettlementTile[] = [
  { label: "VOLUNTARY", value: ">99.5%" },
  { label: "50% REBATE", value: "$193M" },
  { label: "INTL MARGIN", value: "85.2%", isRed: true },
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

export const CaptiveSupplyChainBoard: React.FC<CaptiveSupplyChainBoardProps> = ({
  sourceTag = "DPZ FY2025 FORM 10-K · ITEM 1 & NOTE 11 (SEGMENT REPORTING)",
  modelBadge = "CAPTIVE SUPPLY CHAIN INVERSION",
  headline = "60.5% of Revenue. *Only 27% of Segment Income.*",
  leftHeader = "1. WHOLESALE DOUGH ENGINE",
  leftBadge = "30 CENTERS",
  leftHeroValue = "$2.99B",
  leftHeroSub = "60.5% of $4.94B FY25 revenue",
  leftMarginBadge = "10.7% SEG MARGIN",
  leftDetailLine = "1,100+ leased trucks · 11.5% gross margin",
  conduitTopLabel = "50% REBATE",
  conduitCenterBadge = "$193M BACK",
  conduitBottomLabel = "99.5% LOCK-IN",
  rightHeader = "2. REVENUE VS. PROFIT SHARE",
  rightBadge = "NOTE 11 SPLIT",
  splitRows,
  metrics,
  stampLabel = "PROFIT FLIP",
  stampSub = "71.8% ROYALTY GROSS",
  footerLeft = "Low-margin dough logistics funds franchisee loyalty so $0-COGS royalties compound untouched",
  footerRight = "SEC 10-K FORENSICS",
  cutoutSrc = "media/nbe/dough_ball_cutout.png",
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
  const cardBg = isDark ? "#181B22" : isCrimson ? "#981610" : "#FFFFFF";
  const innerBg = isDark ? "#11141B" : isCrimson ? "#7E110C" : "#FAF8F2";
  const borderCol = isDark ? "rgba(250,250,247,0.28)" : isCrimson ? "rgba(255,255,255,0.45)" : NBE_COLORS.ink;
  const subtleLine = isDark ? "rgba(250,250,247,0.16)" : isCrimson ? "rgba(255,255,255,0.24)" : "rgba(17,17,17,0.14)";
  const trackBg = isDark ? "rgba(250,250,247,0.10)" : isCrimson ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.08)";

  const activeRows = splitRows ?? (compact ? COMPACT_SPLIT_ROWS : DEFAULT_SPLIT_ROWS);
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
      topArc: toRoughPaths((g) => g.line(12, 34, 134, 34, { stroke: strokeMain, strokeWidth: 3.2, roughness: 1.1, seed: 321 })),
      topHeadA: toRoughPaths((g) => g.line(118, 22, 136, 34, { stroke: strokeMain, strokeWidth: 3.2, roughness: 1.0, seed: 322 })),
      topHeadB: toRoughPaths((g) => g.line(118, 46, 136, 34, { stroke: strokeMain, strokeWidth: 3.2, roughness: 1.0, seed: 323 })),
      botArc: toRoughPaths((g) => g.line(12, 92, 134, 92, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.1, seed: 324 })),
      botHeadA: toRoughPaths((g) => g.line(118, 80, 136, 92, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.0, seed: 325 })),
      botHeadB: toRoughPaths((g) => g.line(118, 104, 136, 92, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.0, seed: 326 })),
      downShaft: toRoughPaths((g) => g.line(44, 6, 44, 48, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.1, seed: 327 })),
      downHeadA: toRoughPaths((g) => g.line(32, 36, 44, 50, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.0, seed: 328 })),
      downHeadB: toRoughPaths((g) => g.line(56, 36, 44, 50, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.0, seed: 329 })),
      barInk: toRoughPaths((g) =>
        g.rectangle(2, 2, 316, 18, {
          stroke: strokeMain,
          strokeWidth: 1.6,
          fill: isDark ? "#B7BDC8" : isCrimson ? "#F7D3D0" : "#22252D",
          fillStyle: "hachure",
          fillWeight: 2.8,
          hachureGap: 6,
          roughness: 0.9,
          seed: 330,
        })
      ),
      barMuted: toRoughPaths((g) =>
        g.rectangle(2, 2, 316, 18, {
          stroke: strokeMain,
          strokeWidth: 1.5,
          fill: isDark ? "#6E7685" : isCrimson ? "#E5A5A0" : "#6F747F",
          fillStyle: "hachure",
          fillWeight: 2.2,
          hachureGap: 7,
          roughness: 0.9,
          seed: 331,
        })
      ),
      barRed: toRoughPaths((g) =>
        g.rectangle(2, 2, 316, 18, {
          stroke: strokeRed,
          strokeWidth: 1.8,
          fill: strokeRed,
          fillStyle: "hachure",
          fillWeight: 2.6,
          hachureGap: 6,
          roughness: 0.9,
          seed: 332,
        })
      ),
    };
  }, [isDark, isCrimson]);

  const renderPaths = (paths: RoughPath[]) =>
    paths.map((p, idx) => (
      <path
        key={idx}
        d={p.d}
        stroke={p.stroke ?? "none"}
        strokeWidth={p.strokeWidth ?? 1.5}
        fill={p.fill ?? "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ));

  const renderBar = (pct: number, kind: "ink" | "muted" | "red", h: number) => {
    const wPct = Math.max(8, Math.min(100, pct)) * barProg;
    const paths = kind === "red" ? roughDeco.barRed : kind === "ink" ? roughDeco.barInk : roughDeco.barMuted;
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: h,
          backgroundColor: trackBg,
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div style={{ width: `${wPct}%`, height: "100%", overflow: "hidden" }}>
          <svg width="320" height={h} viewBox="0 0 320 22" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
            {renderPaths(paths)}
          </svg>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: boardWidth,
        backgroundColor: cardBg,
        border: `2.5px solid ${borderCol}`,
        borderRadius: compact ? 10 : 12,
        boxShadow: isDark ? "0 18px 42px rgba(0,0,0,0.48)" : "0 14px 32px rgba(17,17,17,0.12)",
        padding: compact ? "22px 24px 18px" : "24px 30px 20px",
        display: "flex",
        flexDirection: "column",
        gap: compact ? 14 : 16,
        opacity: interpolate(cardIn, [0, 1], [0.2, 1]),
        transform: `translateY(${interpolate(cardIn, [0, 1], [16, 0])}px)`,
        boxSizing: "border-box",
      }}
    >
      {/* Top Source + Model Badge */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 13 : 14,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: muted,
            textTransform: "uppercase",
          }}
        >
          {sourceTag}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12 : 13,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: isCrimson ? NBE_COLORS.red : "#FFFFFF",
            backgroundColor: isCrimson ? "#FFFFFF" : NBE_COLORS.red,
            padding: "5px 12px",
            borderRadius: 4,
            whiteSpace: "nowrap",
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Headline + Optional Stamp */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <EditorialHeadlineReveal
          text={headline}
          fontSize={compact ? 38 : 48}
          color={ink}
          italicColor={redAccent}
          startFrame={startFrame}
          lineHeight={1.06}
        />
        {!compact && stampLabel && (
          <div
            style={{
              flexShrink: 0,
              border: `3px solid ${redAccent}`,
              borderRadius: 6,
              padding: "6px 14px",
              textAlign: "center",
              backgroundColor: isDark ? "rgba(255,122,115,0.12)" : isCrimson ? "rgba(255,255,255,0.14)" : "rgba(215,38,30,0.06)",
              transform: `rotate(-3deg) scale(${interpolate(stampProg, [0, 1], [1.22, 1])})`,
              opacity: interpolate(stampProg, [0, 1], [0, 1]),
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 900, color: redAccent, letterSpacing: "0.08em", lineHeight: 1.05 }}>
              {stampLabel}
            </div>
            {stampSub && (
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 800, color: ink, letterSpacing: "0.06em", marginTop: 2 }}>
                {stampSub}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Split Body */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 12 : 16,
        }}
      >
        {/* Left: Captive Wholesale Engine */}
        <div
          style={{
            flex: compact ? "none" : "0 0 430px",
            backgroundColor: innerBg,
            border: `2px solid ${subtleLine}`,
            borderRadius: 8,
            padding: compact ? "14px 16px" : "18px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, color: muted, letterSpacing: "0.06em" }}>
              {leftHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 12,
                fontWeight: 800,
                color: ink,
                border: `1.5px solid ${borderCol}`,
                padding: "3px 8px",
                borderRadius: 4,
              }}
            >
              {leftBadge}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {cutoutSrc && (
              <Img
                src={staticFile(cutoutSrc)}
                style={{
                  width: compact ? 88 : 118,
                  height: compact ? 88 : 118,
                  objectFit: "contain",
                  flexShrink: 0,
                  filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.22))",
                }}
              />
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 48 : 58,
                  fontWeight: 900,
                  color: ink,
                  lineHeight: 0.98,
                  letterSpacing: "-0.03em",
                }}
              >
                {leftHeroValue}
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 16 : 18, fontWeight: 700, color: muted }}>
                {leftHeroSub}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: 10,
              borderTop: `1.5px dashed ${subtleLine}`,
              gap: 8,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 14 : 15, fontWeight: 700, color: muted }}>
              {leftDetailLine}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 13 : 14,
                fontWeight: 900,
                color: redAccent,
                whiteSpace: "nowrap",
              }}
            >
              {leftMarginBadge}
            </span>
          </div>
        </div>

        {/* Center: RoughJS Profit-Sharing Conduit */}
        {!compact ? (
          <div
            style={{
              flex: "0 0 162px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 900, color: ink, letterSpacing: "0.06em" }}>
              {conduitTopLabel}
            </div>
            <svg width="148" height="122" viewBox="0 0 148 122" style={{ display: "block", overflow: "visible" }}>
              {renderPaths(roughDeco.topArc)}
              {renderPaths(roughDeco.topHeadA)}
              {renderPaths(roughDeco.topHeadB)}
              {renderPaths(roughDeco.botArc)}
              {renderPaths(roughDeco.botHeadA)}
              {renderPaths(roughDeco.botHeadB)}
            </svg>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 900,
                color: isCrimson ? NBE_COLORS.red : "#FFFFFF",
                backgroundColor: isCrimson ? "#FFFFFF" : NBE_COLORS.red,
                padding: "4px 10px",
                borderRadius: 4,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
              }}
            >
              {conduitCenterBadge}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: muted, letterSpacing: "0.06em" }}>
              {conduitBottomLabel}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, padding: "2px 0" }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 900, color: ink }}>{conduitTopLabel}</span>
            <svg width="40" height="44" viewBox="0 0 88 56" style={{ display: "block" }}>
              {renderPaths(roughDeco.downShaft)}
              {renderPaths(roughDeco.downHeadA)}
              {renderPaths(roughDeco.downHeadB)}
            </svg>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 14,
                fontWeight: 900,
                color: "#FFFFFF",
                backgroundColor: NBE_COLORS.red,
                padding: "4px 10px",
                borderRadius: 4,
              }}
            >
              {conduitCenterBadge}
            </span>
          </div>
        )}

        {/* Right: Revenue vs Profit Inversion Bars */}
        <div
          style={{
            flex: 1,
            backgroundColor: innerBg,
            border: `2px solid ${subtleLine}`,
            borderRadius: 8,
            padding: compact ? "14px 16px" : "18px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 12 : 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, color: muted, letterSpacing: "0.06em" }}>
              {rightHeader}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: redAccent }}>
              {rightBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 12 : 16 }}>
            {activeRows.map((row, idx) => (
              <div key={idx} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 14 : 15,
                      fontWeight: 900,
                      color: row.isHeroRed ? redAccent : ink,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {row.label}
                  </span>
                </div>

                {/* Revenue Share Bar */}
                <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr 125px" : "1fr 220px", alignItems: "center", gap: 10 }}>
                  {renderBar(row.revenuePct, "ink", compact ? 16 : 18)}
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, color: muted, textAlign: "right", whiteSpace: "nowrap" }}>
                    {row.revenueLabel}
                  </span>
                </div>

                {/* Profit Share Bar */}
                <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr 125px" : "1fr 220px", alignItems: "center", gap: 10 }}>
                  {renderBar(row.profitPct, row.isHeroRed ? "red" : "muted", compact ? 18 : 20)}
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 13 : 15,
                      fontWeight: 900,
                      color: row.isHeroRed ? redAccent : ink,
                      textAlign: "right",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.profitLabel}
                  </span>
                </div>

                {!compact && row.sub && (
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 14, fontWeight: 600, color: muted }}>
                    {row.sub}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Grounded Settlement Tape */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${activeMetrics.length}, minmax(0, 1fr))`,
          gap: compact ? 10 : 14,
        }}
      >
        {activeMetrics.map((m, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: innerBg,
              border: `1.5px solid ${m.isRed ? redAccent : subtleLine}`,
              borderRadius: 6,
              padding: compact ? "10px 12px" : "12px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, color: m.isRed ? redAccent : muted, letterSpacing: "0.06em" }}>
              {m.label}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 26 : 32, fontWeight: 900, color: m.isRed ? redAccent : ink, lineHeight: 1.05 }}>
              {m.value}
            </div>
            {!compact && m.sub && (
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 14, fontWeight: 600, color: muted }}>
                {m.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1.5px solid ${subtleLine}`,
          paddingTop: 10,
          gap: 12,
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13 : 15, fontWeight: 600, color: muted }}>
          {footerLeft}
        </div>
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, color: ink, whiteSpace: "nowrap" }}>
          {footerRight}
        </div>
      </div>
    </div>
  );
};
