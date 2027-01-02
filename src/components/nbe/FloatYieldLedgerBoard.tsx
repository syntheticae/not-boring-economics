import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface FloatInputRow {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}

export interface BenchmarkSpreadBar {
  label: string;
  sublabel?: string;
  ratePct: number;
  rateLabel: string;
  annualCostLabel: string;
  isHeroZero?: boolean;
  isRed?: boolean;
}

export interface SettlementMetric {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface FloatYieldLedgerBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  conduitTop?: string;
  conduitBottom?: string;
  floatRows?: FloatInputRow[];
  spreadBars?: BenchmarkSpreadBar[];
  settlementMetrics?: SettlementMetric[];
  stampLabel?: string;
  stampSub?: string;
  footerLeft?: string;
  footerRight?: string;
  leftCutoutSrc?: string;
  rightCutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
  auditFileTag?: string;
}

const DEFAULT_FLOAT_ROWS: FloatInputRow[] = [
  {
    label: "PREPAID CARD & LOYALTY FLOAT",
    value: "$1.68B",
    sub: "Note 11 global balance ($1.76B BS line incl. Nestlé)",
    accent: true,
  },
  {
    label: "ANNUAL CUSTOMER RELOADS",
    value: "$15.13B / YR",
    sub: "8.74x annual turnover (~41.8d avg cash residency)",
  },
  {
    label: "ZERO-COGS ANNUAL BREAKAGE",
    value: "$222.2M / YR",
    sub: "6.02% of FY26 GAAP operating profit ($652.2M 3-yr)",
    accent: true,
  },
];

const COMPACT_FLOAT_ROWS: FloatInputRow[] = [
  {
    label: "PREPAID FLOAT",
    value: "$1.68B",
    sub: "0.00% paid to app holders",
    accent: true,
  },
  {
    label: "ANNUAL RELOADS",
    value: "$15.1B / YR",
    sub: "~42-day revolving pool",
  },
  {
    label: "ANNUAL BREAKAGE",
    value: "$222.2M",
    sub: "Pure zero-COGS revenue",
    accent: true,
  },
];

const DEFAULT_SPREAD_BARS: BenchmarkSpreadBar[] = [
  {
    label: "STARBUCKS CARD FLOAT",
    sublabel: "No charter · No FDIC · 0% yield",
    ratePct: 0.0,
    rateLabel: "0.00%",
    annualCostLabel: "$0 / YR",
    isHeroZero: true,
  },
  {
    label: "12-MO BANK CD (FDIC)",
    sublabel: "Dec 2026 national deposit rate",
    ratePct: 1.84,
    rateLabel: "1.84%",
    annualCostLabel: "$30.9M / YR",
  },
  {
    label: "SBUX EFFECTIVE DEBT",
    sublabel: "Note 9 weighted-avg ($13.3B debt)",
    ratePct: 3.83,
    rateLabel: "3.83%",
    annualCostLabel: "$64.2M / YR",
    isRed: true,
  },
  {
    label: "SBUX NEW SENIOR NOTES",
    sublabel: "Recent 2030–2035 bond coupons",
    ratePct: 5.0,
    rateLabel: "4.8–5.4%",
    annualCostLabel: "$80.6–90.6M",
    isRed: true,
  },
];

const COMPACT_SPREAD_BARS: BenchmarkSpreadBar[] = [
  {
    label: "SBUX CARD FLOAT",
    ratePct: 0.0,
    rateLabel: "0.00%",
    annualCostLabel: "$0 / YR",
    isHeroZero: true,
  },
  {
    label: "SBUX AVG DEBT",
    ratePct: 3.83,
    rateLabel: "3.83%",
    annualCostLabel: "$64.2M",
    isRed: true,
  },
  {
    label: "NEW BOND COUPON",
    ratePct: 5.0,
    rateLabel: "~5.0%",
    annualCostLabel: "$84M+",
    isRed: true,
  },
];

const DEFAULT_SETTLEMENT_METRICS: SettlementMetric[] = [
  {
    label: "PREPAID COST OF FUNDS",
    value: "0.00%",
    sub: "vs. 3.83% avg corporate bond yield",
  },
  {
    label: "AVOIDED DEBT INTEREST",
    value: "$64M–$91M",
    sub: "Annual financing cost kept in-house",
    isRed: true,
  },
  {
    label: "BREAKAGE + FLOAT VALUE",
    value: "$286M+/YR",
    sub: "WA escheatment exemption (RCW 63.30)",
    isRed: true,
  },
];

const COMPACT_SETTLEMENT_METRICS: SettlementMetric[] = [
  { label: "DEPOSIT RATE", value: "0.00%" },
  { label: "AVOIDED INT.", value: "$64M+/YR", isRed: true },
  { label: "BREAKAGE", value: "$222M/YR", isRed: true },
];

/**
 * Reusable NBE Forensic Board: 2-column Zero-Cost Prepaid Float & Commercial Yield-Spread Ledger.
 * Adapts automatically to `cream`, `ink`, and `crimson` via NbeSurfaceContext (zero 2D gold / zero cyanotype blue).
 * Supports both 16:9 documentary hero beats and compact 9:16 vertical slabs with solid lower-half anchoring.
 */
export const FloatYieldLedgerBoard: React.FC<FloatYieldLedgerBoardProps> = ({
  auditFileTag = "AUDIT FILE · EP26",
  sourceTag = "SBUX FY2026 FORM 10-K (NOTES 1, 9, 11) + FDIC DEC 2026",
  modelBadge = "SHADOW FLOAT & YIELD SPREAD LEDGER",
  headline = "The *0.00% Float* vs. *Commercial Funding* Cost",
  leftStageTitle = "STAGE 1 · ZERO-COST PREPAID ENGINE",
  rightStageTitle = "STAGE 2 · FUNDING COST BENCHMARK",
  conduitTop = "0% COST",
  conduitBottom = "ZERO FDIC",
  floatRows,
  spreadBars,
  settlementMetrics,
  stampLabel = "NO CHARTER · NO FDIC · 0% INTEREST",
  stampSub = "WA EXEMPT (RCW 63.30)",
  footerLeft = "SBUX NOTE 11 ($1,678.7M FLOAT) · BREAKAGE $222.2M",
  footerRight = "AVOIDED DEBT INTEREST: $64.2M–$90.6M / YR",
  leftCutoutSrc = "media/ep26/green_coffee_cup_cutout.png",
  rightCutoutSrc = "media/ep26/vault_wheel_cutout.png",
  startFrame = -22,
  stampFrame = 18,
  width = 1660,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surface = useNbeSurface();
  const localFrame = frame - startFrame;

  const isDark = surface === "ink";
  const isCrimson = surface === "crimson";

  const panelBg = isDark ? "#181B22" : isCrimson ? "#7F110C" : "#FFFFFF";
  const innerCardBg = isDark ? "#20242E" : isCrimson ? "#6A0D09" : "#FAFAF7";
  const subStripBg = isDark ? "#14171D" : isCrimson ? "#5A0B07" : "#F3F1EA";
  const fgInk = isDark || isCrimson ? "#FAFAF7" : NBE_COLORS.ink;
  const fgMuted = isDark || isCrimson ? "rgba(250,250,247,0.72)" : "rgba(17,17,17,0.68)";
  const accentRed = isDark ? NBE_SURFACES.ink.accentText : isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const borderColor = isDark ? "rgba(250,250,247,0.28)" : isCrimson ? "rgba(255,255,255,0.34)" : NBE_COLORS.ink;
  const subtleBorder = isDark ? "rgba(250,250,247,0.14)" : isCrimson ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.16)";
  const trackBg = isDark ? "rgba(250,250,247,0.12)" : isCrimson ? "rgba(255,255,255,0.16)" : "rgba(17,17,17,0.09)";

  const rows = floatRows ?? (compact ? COMPACT_FLOAT_ROWS : DEFAULT_FLOAT_ROWS);
  const bars = spreadBars ?? (compact ? COMPACT_SPREAD_BARS : DEFAULT_SPREAD_BARS);
  const metrics = settlementMetrics ?? (compact ? COMPACT_SETTLEMENT_METRICS : DEFAULT_SETTLEMENT_METRICS);

  const maxRate = useMemo(() => Math.max(5.5, ...bars.map((b) => b.ratePct)), [bars]);

  const cardP = spring({ frame: Math.max(0, localFrame), fps, config: { damping: 18, stiffness: 140 } });
  const stampP = spring({ frame: Math.max(0, localFrame - stampFrame), fps, config: { damping: 14, stiffness: 180 } });

  // Memoized roughjs hand-drawn conduit arrow + accent bracket
  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const arrowShaft = gen.line(8, 54, 128, 54, {
      stroke: accentRed,
      strokeWidth: 4.2,
      roughness: 1.35,
      seed: 2601,
    });
    const arrowHeadTop = gen.line(106, 36, 130, 54, {
      stroke: accentRed,
      strokeWidth: 4.2,
      roughness: 1.2,
      seed: 2602,
    });
    const arrowHeadBot = gen.line(106, 72, 130, 54, {
      stroke: accentRed,
      strokeWidth: 4.2,
      roughness: 1.2,
      seed: 2603,
    });
    const pillBox = gen.rectangle(16, 12, 108, 32, {
      stroke: fgInk,
      strokeWidth: 2,
      roughness: 1.1,
      seed: 2604,
    });
    const toPaths = (d: ReturnType<typeof gen.line>) =>
      gen.toPaths(d).map((p) => ({ d: p.d, stroke: p.stroke || accentRed, strokeWidth: p.strokeWidth || 3 }));
    return {
      shaft: toPaths(arrowShaft),
      headTop: toPaths(arrowHeadTop),
      headBot: toPaths(arrowHeadBot),
      pill: toPaths(pillBox),
    };
  }, [accentRed, fgInk]);

  const arrowDraw = interpolate(localFrame, [6, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: compact ? "100%" : width,
        backgroundColor: panelBg,
        border: `3px solid ${borderColor}`,
        boxShadow: isDark ? "0 20px 52px rgba(0,0,0,0.52)" : "12px 12px 0 rgba(17,17,17,0.14)",
        padding: compact ? "16px 18px 24px" : "24px 32px 22px",
        boxSizing: "border-box",
        transform: `translateY(${interpolate(cardP, [0, 1], [14, 0])}px)`,
        opacity: interpolate(cardP, [0, 0.35], [0.85, 1], { extrapolateRight: "clamp" }),
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top Archival Header Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `2px solid ${subtleBorder}`,
          paddingBottom: compact ? 8 : 12,
          marginBottom: compact ? 10 : 16,
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <span
            style={{
              backgroundColor: NBE_COLORS.red,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 13 : 14,
              fontWeight: 800,
              letterSpacing: 1.5,
              padding: compact ? "4px 9px" : "5px 12px",
              flexShrink: 0,
            }}
          >
            {modelBadge}
          </span>
          {!compact && (
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                color: fgMuted,
                letterSpacing: 1.1,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {sourceTag}
            </span>
          )}
        </div>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12 : 14,
            fontWeight: 800,
            color: accentRed,
            letterSpacing: 1.2,
            flexShrink: 0,
          }}
        >
          {auditFileTag}
        </span>
      </div>

      {/* Headline */}
      <div style={{ marginBottom: compact ? 12 : 18 }}>
        <EditorialHeadlineReveal
          text={headline}
          fontSize={compact ? 30 : 42}
          color={fgInk}
          italicColor={accentRed}
          startFrame={startFrame}
          lineHeight={1.12}
        />
      </div>

      {/* Main 2-Stage Comparison Grid */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 12 : 18,
        }}
      >
        {/* LEFT STAGE: Zero-Cost Prepaid Engine */}
        <div
          style={{
            flex: compact ? "none" : "1 1 46%",
            backgroundColor: innerCardBg,
            border: `2px solid ${borderColor}`,
            padding: compact ? "12px 14px" : "18px 22px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: compact ? 8 : 14,
              borderBottom: `1.5px solid ${subtleBorder}`,
              paddingBottom: 8,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 13 : 15,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: fgInk,
              }}
            >
              {leftStageTitle}
            </span>
            {leftCutoutSrc && (
              <Img
                src={staticFile(leftCutoutSrc)}
                style={{
                  width: compact ? 42 : 54,
                  height: compact ? 42 : 54,
                  objectFit: "contain",
                  flexShrink: 0,
                }}
              />
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 12 }}>
            {rows.map((row, idx) => {
              const rowP = spring({
                frame: Math.max(0, localFrame - idx * 5),
                fps,
                config: { damping: 18, stiffness: 150 },
              });
              return (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: compact ? "8px 10px" : "12px 14px",
                    backgroundColor: row.accent
                      ? isDark
                        ? "rgba(215,38,30,0.16)"
                        : isCrimson
                          ? "rgba(0,0,0,0.22)"
                          : "rgba(215,38,30,0.07)"
                      : subStripBg,
                    borderLeft: `4px solid ${row.accent ? accentRed : borderColor}`,
                    opacity: interpolate(rowP, [0, 0.4], [0.75, 1], { extrapolateRight: "clamp" }),
                    transform: `translateX(${interpolate(rowP, [0, 1], [-8, 0])}px)`,
                    gap: 12,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 13 : 15,
                        fontWeight: 800,
                        letterSpacing: 0.9,
                        color: fgInk,
                      }}
                    >
                      {row.label}
                    </div>
                    {row.sub && (
                      <div
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: compact ? 13 : 15,
                          color: fgMuted,
                          marginTop: 2,
                        }}
                      >
                        {row.sub}
                      </div>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 22 : 28,
                      fontWeight: 900,
                      color: row.accent ? accentRed : fgInk,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {row.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CENTER ROUGHJS CONDUIT (16:9 ONLY) */}
        {!compact && (
          <div
            style={{
              width: 140,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <svg width={140} height={106} viewBox="0 0 140 106" style={{ overflow: "visible" }}>
              <g opacity={0.35 + arrowDraw * 0.65}>
                {roughAssets.pill.map((p, i) => (
                  <path key={`p-${i}`} d={p.d} fill="none" stroke={p.stroke} strokeWidth={p.strokeWidth} />
                ))}
                <text
                  x={70}
                  y={33}
                  textAnchor="middle"
                  fill={fgInk}
                  fontFamily={NBE_FONTS.mono}
                  fontSize={13}
                  fontWeight={800}
                >
                  {conduitTop}
                </text>
                {[...roughAssets.shaft, ...roughAssets.headTop, ...roughAssets.headBot].map((p, i) => (
                  <path
                    key={`a-${i}`}
                    d={p.d}
                    fill="none"
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    strokeLinecap="round"
                  />
                ))}
                <text
                  x={70}
                  y={92}
                  textAnchor="middle"
                  fill={accentRed}
                  fontFamily={NBE_FONTS.mono}
                  fontSize={13}
                  fontWeight={900}
                >
                  {conduitBottom}
                </text>
              </g>
            </svg>
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 23,
                fontWeight: 700,
                color: accentRed,
                textAlign: "center",
                lineHeight: 1.05,
                transform: "rotate(-3deg)",
              }}
            >
              free capital!
            </div>
          </div>
        )}

        {/* RIGHT STAGE: Commercial Yield-Spread Benchmark */}
        <div
          style={{
            flex: compact ? "none" : "1 1 46%",
            backgroundColor: innerCardBg,
            border: `2px solid ${borderColor}`,
            padding: compact ? "12px 14px" : "18px 22px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: compact ? 8 : 14,
              borderBottom: `1.5px solid ${subtleBorder}`,
              paddingBottom: 8,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 13 : 15,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: fgInk,
              }}
            >
              {rightStageTitle}
            </span>
            {rightCutoutSrc && (
              <Img
                src={staticFile(rightCutoutSrc)}
                style={{
                  width: compact ? 40 : 52,
                  height: compact ? 40 : 52,
                  objectFit: "contain",
                  flexShrink: 0,
                }}
              />
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 9 : 13 }}>
            {bars.map((bar, idx) => {
              const barP = spring({
                frame: Math.max(0, localFrame - 4 - idx * 5),
                fps,
                config: { damping: 18, stiffness: 135 },
              });
              const fillPct = bar.isHeroZero ? 3.5 : Math.min(100, (bar.ratePct / maxRate) * 100);
              const animWidth = interpolate(barP, [0, 1], [bar.isHeroZero ? 3.5 : 18, fillPct]);
              const barColor = bar.isHeroZero
                ? fgInk
                : bar.isRed
                  ? accentRed
                  : isDark
                    ? "rgba(250,250,247,0.62)"
                    : "rgba(17,17,17,0.58)";

              return (
                <div key={bar.label}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 4,
                      gap: 10,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 13 : 15,
                          fontWeight: 800,
                          color: bar.isRed ? accentRed : fgInk,
                        }}
                      >
                        {bar.label}
                      </span>
                      {!compact && bar.sublabel && (
                        <span
                          style={{
                            fontFamily: NBE_FONTS.body,
                            fontSize: 13,
                            color: fgMuted,
                            marginLeft: 8,
                          }}
                        >
                          {bar.sublabel}
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 14 : 16,
                        fontWeight: 900,
                        color: bar.isHeroZero ? fgInk : bar.isRed ? accentRed : fgInk,
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}
                    >
                      {bar.rateLabel} · {bar.annualCostLabel}
                    </div>
                  </div>
                  <div
                    style={{
                      height: compact ? 14 : 18,
                      width: "100%",
                      backgroundColor: trackBg,
                      border: `1.5px solid ${subtleBorder}`,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${animWidth}%`,
                        backgroundColor: barColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* LOWER-HALF FORENSIC SETTLEMENT TAPE + ANIMATED REGULATORY STAMP */}
      <div
        style={{
          marginTop: compact ? 12 : 18,
          backgroundColor: subStripBg,
          border: `2px solid ${borderColor}`,
          padding: compact ? "10px 12px" : "14px 20px",
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: compact ? "stretch" : "center",
          justifyContent: "space-between",
          gap: compact ? 10 : 18,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${metrics.length}, minmax(0, 1fr))`,
            gap: compact ? 8 : 16,
            flex: 1,
          }}
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              style={{
                borderLeft: `3px solid ${m.isRed ? accentRed : borderColor}`,
                paddingLeft: compact ? 8 : 12,
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 11 : 13,
                  fontWeight: 700,
                  color: fgMuted,
                  letterSpacing: 0.9,
                }}
              >
                {m.label}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 20 : 28,
                  fontWeight: 900,
                  color: m.isRed ? accentRed : fgInk,
                  marginTop: 2,
                }}
              >
                {m.value}
              </div>
              {!compact && m.sub && (
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 13,
                    color: fgMuted,
                    marginTop: 2,
                  }}
                >
                  {m.sub}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Slammed Forensic Exemption Stamp */}
        <RedPenWrap mode="underline" color={accentRed} padX={8} padY={10} startFrame={startFrame + stampFrame}>
          <div
            style={{
              border: `3px solid ${accentRed}`,
              padding: compact ? "6px 10px" : "9px 16px",
              textAlign: "center",
              transform: `rotate(-2.2deg) scale(${interpolate(stampP, [0, 1], [1.14, 1.0])})`,
              opacity: interpolate(stampP, [0, 0.3], [0.7, 1], { extrapolateRight: "clamp" }),
              backgroundColor: isDark ? "rgba(255,98,91,0.12)" : isCrimson ? "rgba(0,0,0,0.28)" : "rgba(215,38,30,0.06)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 14,
                fontWeight: 900,
                letterSpacing: 1.4,
                color: accentRed,
                whiteSpace: "nowrap",
              }}
            >
              {stampLabel}
            </div>
            {!compact && stampSub && (
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  color: fgInk,
                  marginTop: 3,
                  letterSpacing: 1.0,
                }}
              >
                {stampSub}
              </div>
            )}
          </div>
        </RedPenWrap>
      </div>

      {/* Bottom Source Footer */}
      {!compact && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 12,
            fontFamily: NBE_FONTS.mono,
            fontSize: 13,
            fontWeight: 700,
            color: fgMuted,
            letterSpacing: 0.8,
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: accentRed }}>{footerRight}</span>
        </div>
      )}
    </div>
  );
};
