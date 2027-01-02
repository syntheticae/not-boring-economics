import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface EscrowTimelineRow {
  label: string;
  tag: string;
  startLabel: string;
  midLabel: string;
  endLabel: string;
  isEscrowHero?: boolean;
}

export interface SeasonalFloatBar {
  quarter: string;
  valueBillions: number;
  displayLabel: string;
  tag?: string;
  isPeak?: boolean;
}

export interface EscrowMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface EscrowFloatCalendarBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftTitle?: string;
  leftBadge?: string;
  timelines?: EscrowTimelineRow[];
  rightTitle?: string;
  rightBadge?: string;
  seasonalBars?: SeasonalFloatBar[];
  metrics?: EscrowMetricTile[];
  stampLabel?: string;
  stampSub?: string;
  footerLeft?: string;
  footerRight?: string;
  cutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean | "vertical";
}

const DEFAULT_TIMELINES: EscrowTimelineRow[] = [
  {
    label: "CLASSIC DIRECT HOTEL",
    tag: "$0 HELD IN ADVANCE",
    startLabel: "FEB: Card on file",
    midLabel: "No cash collected",
    endLabel: "JUL: Paid at checkout",
    isEscrowHero: false,
  },
  {
    label: "AIRBNB ESCROW CLOCK",
    tag: "MONTHS IN SEGREGATED VAULT",
    startLabel: "FEB: 100% charged",
    midLabel: "Terms §3.9: Airbnb keeps yield",
    endLabel: "JUL: Check-in + 24h",
    isEscrowHero: true,
  },
];

const VERTICAL_TIMELINES: EscrowTimelineRow[] = [
  {
    label: "DIRECT HOTEL",
    tag: "$0 PREPAID",
    startLabel: "FEB: Hold",
    midLabel: "No float",
    endLabel: "JUL: Pay",
    isEscrowHero: false,
  },
  {
    label: "AIRBNB ESCROW",
    tag: "§3.9 YIELD KEPT",
    startLabel: "FEB: 100% Paid",
    midLabel: "Held in Vault",
    endLabel: "JUL +24h Host",
    isEscrowHero: true,
  },
];

const DEFAULT_SEASONAL_BARS: SeasonalFloatBar[] = [
  { quarter: "Q4 24", valueBillions: 5.93, displayLabel: "$5.93B", tag: "Winter" },
  { quarter: "Q2 25", valueBillions: 11.07, displayLabel: "$11.07B", tag: "Peak" },
  { quarter: "Q4 25", valueBillions: 6.96, displayLabel: "$6.96B", tag: "Floor" },
  { quarter: "Q1 26", valueBillions: 10.55, displayLabel: "$10.55B", tag: "Surge" },
  { quarter: "Q2 26", valueBillions: 12.22, displayLabel: "$12.22B", tag: "RECORD", isPeak: true },
  { quarter: "Q3 26", valueBillions: 7.42, displayLabel: "$7.42B", tag: "Flush" },
];

const VERTICAL_SEASONAL_BARS: SeasonalFloatBar[] = [
  { quarter: "Q4 25", valueBillions: 6.96, displayLabel: "$6.96B", tag: "Floor" },
  { quarter: "Q1 26", valueBillions: 10.55, displayLabel: "$10.55B", tag: "Surge" },
  { quarter: "Q2 26", valueBillions: 12.22, displayLabel: "$12.22B", tag: "PEAK", isPeak: true },
  { quarter: "Q3 26", valueBillions: 7.42, displayLabel: "$7.42B", tag: "Flush" },
];

const DEFAULT_METRICS: EscrowMetricTile[] = [
  {
    label: "Q2 2026 PEAK CUSTOMER FLOAT",
    value: "$12.22B",
    sub: "+$2.83B unearned fees = $15.06B total",
    isRed: true,
  },
  {
    label: "HOST PAYOUT TRIGGER",
    value: "CHECK-IN + 24H",
    sub: "Airbnb Help / 10-K Item 1 payout rule",
  },
  {
    label: "COMBINED FY25 INTEREST",
    value: "$705M",
    sub: "Corp cash + 43% avg customer pool",
    isRed: true,
  },
];

const VERTICAL_METRICS: EscrowMetricTile[] = [
  { label: "Q2 26 PEAK FLOAT", value: "$12.22B", sub: "1:1 Segregated", isRed: true },
  { label: "HOST PAYOUT", value: "+24 HRS", sub: "After check-in" },
  { label: "FY25 INTEREST", value: "$705M", sub: "Combined pool", isRed: true },
];

function roughDrawableToPaths(drawable: ReturnType<ReturnType<typeof rough.generator>["rectangle"]>): string[] {
  const gen = rough.generator();
  const sets = gen.toPaths(drawable);
  return sets.map((s) => s.d);
}

/**
 * EP41 Scoped Innovation Bet: EscrowFloatCalendarBoard.
 * Visualizes a platform's pre-delivery cash timing gap (Direct Checkout vs. Escrow Clock)
 * alongside a multi-quarter seasonal customer-funds sawtooth wave with roughjs hachure bars,
 * DOM-anchored RedPenWrap peak emphasis, solid backing pills over bars, and strict 3-color
 * NbeSurfaceContext support (cream / ink / crimson) plus native unscaled 760px portrait mode.
 */
export const EscrowFloatCalendarBoard: React.FC<EscrowFloatCalendarBoardProps> = ({
  sourceTag = "AIRBNB INC. (ABNB) SEC FORM 10-K & Q1–Q3 2026 FORM 10-Q · PAYMENTS TERMS §3.9",
  modelBadge = "SEASONAL ESCROW ENGINE",
  headline = "HOW PREPAID SUMMER BOOKINGS BUILD A $12.22B SEASONAL FLOAT WAVE",
  leftTitle = "1. THE CHECKOUT-TO-CHECK-IN CASH CLOCK",
  leftBadge = "PAYMENT TIMING FLIP",
  timelines,
  rightTitle = "2. QUARTERLY CUSTOMER FUNDS SAWTOOTH",
  rightBadge = "Q4 24 → Q3 26 SEC",
  seasonalBars,
  metrics,
  stampLabel = "PRE-CHECK-IN FLOAT",
  stampSub = "1:1 SEGREGATED",
  footerLeft = "Source: ABNB FY25 10-K, Q2–Q3 2026 10-Q (Funds Held = Funds Payable)",
  footerRight = "Interest income reported combined with corp cash",
  cutoutSrc = "media/ep41/booking_calendar_cutout.png",
  startFrame = 0,
  stampFrame = 42,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surface = useNbeSurface();

  const isVertical = compact === "vertical";
  const isCompact = compact === true || isVertical;
  const boardW = width ?? (isVertical ? 760 : isCompact ? 940 : 1540);
  const localFrame = Math.max(0, frame - startFrame);

  const activeTimelines = timelines ?? (isVertical ? VERTICAL_TIMELINES : DEFAULT_TIMELINES);
  const activeBars = seasonalBars ?? (isVertical ? VERTICAL_SEASONAL_BARS : DEFAULT_SEASONAL_BARS);
  const activeMetrics = metrics ?? (isVertical ? VERTICAL_METRICS : DEFAULT_METRICS);

  // Strict 3-color surface tokens (no hardcoded #D7261E on dark ink; zero cyanotype blue; zero 2D gold)
  const isDark = surface === "ink";
  const isCrimson = surface === "crimson";
  const surfCfg = NBE_SURFACES[surface];
  const cardBg = isDark ? "#181B22" : isCrimson ? "#8F140E" : NBE_COLORS.paper;
  const subPanelBg = isDark ? "#111318" : isCrimson ? "#75100B" : "#F3F1EA";
  const inkText = isDark || isCrimson ? NBE_COLORS.paper : NBE_COLORS.ink;
  const mutedText = isDark
    ? "rgba(250,250,247,0.72)"
    : isCrimson
      ? "rgba(250,250,247,0.82)"
      : NBE_COLORS.muted;
  const borderCol = isDark
    ? "rgba(250,250,247,0.28)"
    : isCrimson
      ? "rgba(250,250,247,0.45)"
      : NBE_COLORS.ink;
  const accentCol = surfCfg.accentText; // #D7261E on cream, #FF625B on ink, #FFFFFF on crimson
  const accentBarFill = isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const neutralBarFill = isDark ? "rgba(250,250,247,0.34)" : isCrimson ? "rgba(250,250,247,0.32)" : "#2A2A2A";
  const pillBg = isDark ? "#111318" : isCrimson ? "#6E0F0A" : NBE_COLORS.paper;

  const entrySpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 135, mass: 0.9 },
  });
  const stampSpring = spring({
    frame: Math.max(0, localFrame - stampFrame),
    fps,
    config: { damping: 13, stiffness: 210, mass: 0.7 },
  });
  const clockSweep = interpolate(localFrame, [10, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Chart dimensions for memoized roughjs seasonal sawtooth
  const chartW = isVertical ? 696 : isCompact ? 428 : 740;
  const chartH = isVertical ? 230 : 284;
  const padL = 16;
  const padR = 16;
  const padTop = 52;
  const padBot = 46;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padTop - padBot;
  const maxVal = useMemo(
    () => Math.max(13, ...activeBars.map((b) => b.valueBillions)) * 1.06,
    [activeBars],
  );

  // Memoize roughjs paths strictly before any conditional returns
  const roughBarData = useMemo(() => {
    const gen = rough.generator();
    const count = activeBars.length;
    const slotW = plotW / Math.max(1, count);
    const barW = Math.min(isVertical ? 96 : 82, slotW * 0.62);

    const bars = activeBars.map((b, idx) => {
      const h = Math.max(18, (b.valueBillions / maxVal) * plotH);
      const cx = padL + slotW * idx + slotW * 0.5;
      const x = cx - barW * 0.5;
      const y = padTop + plotH - h;
      const drawable = gen.rectangle(x, y, barW, h, {
        roughness: 1.35,
        strokeWidth: b.isPeak ? 2.4 : 1.7,
        fill: b.isPeak ? accentBarFill : neutralBarFill,
        fillStyle: b.isPeak ? "hachure" : "cross-hatch",
        hachureAngle: b.isPeak ? -42 : 45,
        hachureGap: b.isPeak ? 5.5 : 8.5,
        seed: 410 + idx * 17,
      });
      return {
        ...b,
        idx,
        x,
        y,
        w: barW,
        h,
        cx,
        paths: roughDrawableToPaths(drawable),
      };
    });

    const baseline = gen.line(padL, padTop + plotH, chartW - padR, padTop + plotH, {
      roughness: 0.9,
      strokeWidth: 2,
      seed: 991,
    });

    return {
      bars,
      baselinePaths: roughDrawableToPaths(baseline),
    };
  }, [activeBars, plotW, plotH, maxVal, padL, padR, padTop, chartW, isVertical, accentBarFill, neutralBarFill]);

  // Build crisp animated sawtooth polyline connecting bar tops
  const wavePolyline = useMemo(() => {
    return roughBarData.bars.map((b) => `${b.cx.toFixed(1)},${(b.y - 6).toFixed(1)}`).join(" ");
  }, [roughBarData]);

  return (
    <div
      style={{
        width: boardW,
        backgroundColor: cardBg,
        border: `2.5px solid ${borderCol}`,
        boxShadow: isDark ? "10px 10px 0px rgba(0,0,0,0.45)" : "10px 10px 0px rgba(17,17,17,0.14)",
        padding: isVertical ? "18px 20px 16px" : "24px 28px 20px",
        boxSizing: "border-box",
        position: "relative",
        transform: `translateY(${interpolate(entrySpring, [0, 1], [18, 0])}px)`,
        opacity: interpolate(entrySpring, [0, 1], [0, 1]),
      }}
    >
      {/* Top forensic filing header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          borderBottom: `2px solid ${borderCol}`,
          paddingBottom: 10,
          marginBottom: isVertical ? 12 : 16,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 13 : 14,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: mutedText,
            textTransform: "uppercase",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {sourceTag}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 13 : 13.5,
            fontWeight: 900,
            letterSpacing: "0.08em",
            color: isCrimson ? NBE_COLORS.red : NBE_COLORS.paper,
            backgroundColor: isCrimson ? NBE_COLORS.paper : NBE_COLORS.red,
            padding: "4px 10px",
            flexShrink: 0,
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Editorial headline + optional stamp */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          marginBottom: isVertical ? 14 : 18,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <EditorialHeadlineReveal
            text={headline}
            startFrame={startFrame + 2}
            fontSize={isVertical ? 26 : isCompact ? 28 : 34}
            lineHeight={1.08}
            color={inkText}
          />
        </div>
        {!isVertical && (
          <div
            style={{
              transform: `rotate(-4deg) scale(${interpolate(stampSpring, [0, 1], [1.45, 1])})`,
              opacity: stampSpring,
              border: `3px solid ${accentCol}`,
              padding: "6px 12px",
              textAlign: "center",
              flexShrink: 0,
              backgroundColor: pillBg,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 14,
                fontWeight: 900,
                letterSpacing: "0.09em",
                color: accentCol,
                lineHeight: 1.05,
              }}
            >
              {stampLabel}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: inkText,
                marginTop: 2,
              }}
            >
              {stampSub}
            </div>
          </div>
        )}
      </div>

      {/* Main dual-panel forensic workspace (side-by-side 16:9, stacked native 760px 9:16) */}
      <div
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          gap: isVertical ? 14 : 22,
          alignItems: "stretch",
        }}
      >
        {/* Stage 1: Payment Timing Escrow Clock */}
        <div
          style={{
            flex: isVertical ? undefined : "0 0 46%",
            backgroundColor: subPanelBg,
            border: `2px solid ${borderCol}`,
            padding: isVertical ? "14px 16px" : "16px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 12 : 16,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 15,
                fontWeight: 900,
                letterSpacing: "0.05em",
                color: inkText,
              }}
            >
              {leftTitle}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 12.5 : 12,
                fontWeight: 800,
                color: accentCol,
                border: `1.5px solid ${accentCol}`,
                padding: "2px 7px",
                flexShrink: 0,
              }}
            >
              {leftBadge}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 12 : 16 }}>
            {activeTimelines.map((row, idx) => {
              const rowDelay = 6 + idx * 10;
              const rowProg = interpolate(localFrame - rowDelay, [0, 22], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const isHero = Boolean(row.isEscrowHero);
              const barColor = isHero ? accentBarFill : mutedText;
              return (
                <div
                  key={row.label}
                  style={{
                    backgroundColor: cardBg,
                    border: `2px solid ${isHero ? accentCol : borderCol}`,
                    padding: isVertical ? "11px 13px" : "13px 15px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 8,
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 15 : 14.5,
                        fontWeight: 900,
                        color: isHero ? accentCol : inkText,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 13 : 12,
                        fontWeight: 800,
                        color: isHero ? (isCrimson ? NBE_COLORS.red : NBE_COLORS.paper) : mutedText,
                        backgroundColor: isHero ? (isCrimson ? NBE_COLORS.paper : NBE_COLORS.red) : "transparent",
                        padding: isHero ? "2px 8px" : "0px",
                      }}
                    >
                      {row.tag}
                    </span>
                  </div>

                  {/* Timeline conduit track */}
                  <div
                    style={{
                      position: "relative",
                      height: 14,
                      backgroundColor: isDark ? "rgba(250,250,247,0.12)" : "rgba(17,17,17,0.09)",
                      border: `1.5px solid ${borderCol}`,
                      overflow: "hidden",
                      marginBottom: 8,
                    }}
                  >
                    <div
                      style={{
                        width: `${(isHero ? rowProg * clockSweep : rowProg * 0.22) * 100}%`,
                        height: "100%",
                        backgroundColor: barColor,
                        opacity: isHero ? 0.92 : 0.45,
                      }}
                    />
                  </div>

                  {/* 3 milestone nodes */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: 6,
                      fontFamily: NBE_FONTS.body,
                      fontSize: isVertical ? 15 : 14,
                      fontWeight: 700,
                      color: inkText,
                    }}
                  >
                    <span>{row.startLabel}</span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 13.5 : 12.5,
                        fontWeight: 800,
                        color: isHero ? accentCol : mutedText,
                        textAlign: "center",
                      }}
                    >
                      {row.midLabel}
                    </span>
                    <span style={{ textAlign: "right" }}>{row.endLabel}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Grounded calendar specimen note in 16:9 */}
          {!isVertical && cutoutSrc && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                borderTop: `1.5px dashed ${borderCol}`,
                paddingTop: 10,
              }}
            >
              <Img
                src={staticFile(cutoutSrc)}
                style={{
                  width: 68,
                  height: 68,
                  objectFit: "contain",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 12.5,
                    fontWeight: 900,
                    color: accentCol,
                    letterSpacing: "0.06em",
                  }}
                >
                  PAY LESS UPFRONT FOOTNOTE (10-K NOTE 2)
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 14,
                    fontWeight: 600,
                    color: inkText,
                    lineHeight: 1.3,
                    textWrap: "balance",
                  }}
                >
                  Even on split plans, Airbnb collects 100% of its full service fee from installment #1 while host funds stay parked until check-in + 24h.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Stage 2: Quarterly Seasonal Float Sawtooth */}
        <div
          style={{
            flex: 1,
            backgroundColor: subPanelBg,
            border: `2px solid ${borderCol}`,
            padding: isVertical ? "14px 16px" : "16px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 15,
                fontWeight: 900,
                letterSpacing: "0.05em",
                color: inkText,
              }}
            >
              {rightTitle}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 12.5 : 12,
                fontWeight: 800,
                color: mutedText,
              }}
            >
              {rightBadge}
            </div>
          </div>

          <div style={{ position: "relative", width: chartW, height: chartH, margin: "0 auto" }}>
            <svg width={chartW} height={chartH} style={{ overflow: "visible", display: "block" }}>
              {/* Baseline */}
              {roughBarData.baselinePaths.map((d, i) => (
                <path key={`base-${i}`} d={d} fill="none" stroke={borderCol} strokeWidth={2} />
              ))}

              {/* Animated sawtooth ridge connecting peaks & troughs */}
              <polyline
                points={wavePolyline}
                fill="none"
                stroke={accentCol}
                strokeWidth={2.5}
                strokeDasharray="6 5"
                opacity={interpolate(localFrame, [20, 42], [0, 0.85], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              />

              {/* Hachure seasonal columns */}
              {roughBarData.bars.map((bar) => {
                const barProg = spring({
                  frame: Math.max(0, localFrame - (6 + bar.idx * 5)),
                  fps,
                  config: { damping: 16, stiffness: 150, mass: 0.85 },
                });
                const scaleY = interpolate(barProg, [0, 1], [0.02, 1]);
                const originY = padTop + plotH;
                return (
                  <g
                    key={bar.quarter}
                    transform={`translate(0, ${originY}) scale(1, ${scaleY}) translate(0, ${-originY})`}
                  >
                    {bar.paths.map((d, pi) => (
                      <path
                        key={pi}
                        d={d}
                        fill="none"
                        stroke={bar.isPeak ? accentBarFill : neutralBarFill}
                        strokeWidth={bar.isPeak ? 2.4 : 1.7}
                      />
                    ))}
                  </g>
                );
              })}
            </svg>

            {/* DOM-anchored solid backing value pills & X-axis labels */}
            {roughBarData.bars.map((bar) => {
              const labelProg = interpolate(localFrame - (10 + bar.idx * 5), [0, 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const pillNode = (
                <div
                  style={{
                    backgroundColor: bar.isPeak ? (isCrimson ? NBE_COLORS.paper : NBE_COLORS.red) : pillBg,
                    color: bar.isPeak ? (isCrimson ? NBE_COLORS.red : NBE_COLORS.paper) : inkText,
                    border: `1.5px solid ${bar.isPeak ? accentCol : borderCol}`,
                    padding: isVertical ? "3px 7px" : "2px 7px",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: isVertical ? 15.5 : 14.5,
                    fontWeight: 900,
                    whiteSpace: "nowrap",
                    lineHeight: 1.1,
                  }}
                >
                  {bar.displayLabel}
                </div>
              );

              return (
                <React.Fragment key={`lbl-${bar.quarter}`}>
                  <div
                    style={{
                      position: "absolute",
                      left: bar.cx,
                      top: Math.max(4, bar.y - 38),
                      transform: "translateX(-50%)",
                      opacity: labelProg,
                      pointerEvents: "none",
                    }}
                  >
                    {bar.isPeak ? (
                      <RedPenWrap
                        mode="circle"
                        startFrame={startFrame + 28}
                        durationFrames={14}
                        padX={12}
                        padY={10}
                        color={accentCol}
                      >
                        {pillNode}
                      </RedPenWrap>
                    ) : (
                      pillNode
                    )}
                  </div>

                  {/* Quarter & seasonal tag below baseline */}
                  <div
                    style={{
                      position: "absolute",
                      left: bar.cx,
                      top: padTop + plotH + 6,
                      transform: "translateX(-50%)",
                      textAlign: "center",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 15 : 13.5,
                        fontWeight: 900,
                        color: bar.isPeak ? accentCol : inkText,
                      }}
                    >
                      {bar.quarter}
                    </div>
                    {bar.tag && (
                      <div
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: isVertical ? 12.5 : 11,
                          fontWeight: 700,
                          color: bar.isPeak ? accentCol : mutedText,
                        }}
                      >
                        {bar.tag}
                      </div>
                    )}
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom 3-Metric Settlement Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: isVertical ? 10 : 16,
          marginTop: isVertical ? 14 : 16,
        }}
      >
        {activeMetrics.map((m) => (
          <div
            key={m.label}
            style={{
              backgroundColor: subPanelBg,
              border: `2px solid ${m.isRed ? accentCol : borderCol}`,
              padding: isVertical ? "10px 11px" : "12px 16px",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 12.5 : 12,
                fontWeight: 800,
                letterSpacing: "0.05em",
                color: mutedText,
                marginBottom: 4,
              }}
            >
              {m.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: isVertical ? 26 : 30,
                fontWeight: 900,
                color: m.isRed ? accentCol : inkText,
                lineHeight: 1.05,
              }}
            >
              {m.value}
            </div>
            {m.sub && (
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: isVertical ? 13.5 : 13,
                  fontWeight: 600,
                  color: mutedText,
                  marginTop: 3,
                  lineHeight: 1.2,
                  textWrap: "balance",
                }}
              >
                {m.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Forensic Footer */}
      {!isVertical && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 12,
            paddingTop: 8,
            borderTop: `1.5px solid ${borderCol}`,
            fontFamily: NBE_FONTS.mono,
            fontSize: 12,
            fontWeight: 700,
            color: mutedText,
          }}
        >
          <span>{footerLeft}</span>
          <span>{footerRight}</span>
        </div>
      )}
    </div>
  );
};
