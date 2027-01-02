import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface ArbitrageStation {
  step: string;
  title: string;
  valueTag: string;
  detail: string;
  isHighlight?: boolean;
}

export interface SubsidyLeakBar {
  label: string;
  amountLabel: string;
  valueNumeric: number;
  side: "private" | "public";
  tag?: string;
}

export interface ArbitrageMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface ArbitrageLoopLedgerBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftTitle?: string;
  leftBadge?: string;
  stations?: ArbitrageStation[];
  rightTitle?: string;
  rightBadge?: string;
  leakBars?: SubsidyLeakBar[];
  metrics?: ArbitrageMetricTile[];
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

const DEFAULT_STATIONS: ArbitrageStation[] = [
  {
    step: "01",
    title: "ORDER AT PAR",
    valueTag: "$1,000 ON CARD",
    detail: "4 boxes (17.86 lbs) · $0 std shipping",
    isHighlight: false,
  },
  {
    step: "02",
    title: "EARN REWARDS",
    valueTag: "+$20 MILES",
    detail: "2% card rebate credited immediately",
    isHighlight: true,
  },
  {
    step: "03",
    title: "BANK DEPOSIT",
    valueTag: "$1,000 CASH",
    detail: "Sealed rolls dropped straight at teller",
    isHighlight: false,
  },
  {
    step: "04",
    title: "PAY CARD BILL",
    valueTag: "$0 NET SPEND",
    detail: "Loop resets before card interest hits",
    isHighlight: true,
  },
];

const VERTICAL_STATIONS: ArbitrageStation[] = [
  {
    step: "01",
    title: "ORDER PAR",
    valueTag: "$1,000 CARD",
    detail: "$0 Mint shipping",
  },
  {
    step: "02",
    title: "KEEP MILES",
    valueTag: "+$20 GAIN",
    detail: "2% travel points",
    isHighlight: true,
  },
  {
    step: "03",
    title: "BANK DROP",
    valueTag: "$1,000 CASH",
    detail: "Full face value",
  },
  {
    step: "04",
    title: "CLEAR BILL",
    valueTag: "$0 SPENT",
    detail: "Repeat next cycle",
    isHighlight: true,
  },
];

const DEFAULT_LEAK_BARS: SubsidyLeakBar[] = [
  {
    label: "CARDHOLDER REWARD (2%)",
    amountLabel: "+$20",
    valueNumeric: 20,
    side: "private",
    tag: "PRIVATE GAIN",
  },
  {
    label: "TREASURY CARD FEE (1.9%)",
    amountLabel: "-$19",
    valueNumeric: 19,
    side: "public",
    tag: "GEN. FUND",
  },
  {
    label: "PARCEL POSTAGE (4 BOXES)",
    amountLabel: "-$50*",
    valueNumeric: 50,
    side: "public",
    tag: "NOV '11 FEE",
  },
  {
    label: "VARIABLE MINTING (15¢/COIN)",
    amountLabel: "-$150",
    valueNumeric: 150,
    side: "public",
    tag: "ZERO CIRC.",
  },
];

const VERTICAL_LEAK_BARS: SubsidyLeakBar[] = [
  {
    label: "CARDHOLDER (2%)",
    amountLabel: "+$20",
    valueNumeric: 20,
    side: "private",
    tag: "GAIN",
  },
  {
    label: "TREASURY FEE (1.9%)",
    amountLabel: "-$19",
    valueNumeric: 19,
    side: "public",
    tag: "GEN. FUND",
  },
  {
    label: "BOX SHIPPING*",
    amountLabel: "-$50*",
    valueNumeric: 50,
    side: "public",
    tag: "4 BOXES",
  },
  {
    label: "MINTING (15¢)",
    amountLabel: "-$150",
    valueNumeric: 150,
    side: "public",
    tag: "1,000 COINS",
  },
];

const DEFAULT_METRICS: ArbitrageMetricTile[] = [
  {
    label: "DIRECT SHIP VOLUME (TO JUL 2011)",
    value: "$284M",
    sub: "260,794 orders · 32,150 buyers",
    isRed: true,
  },
  {
    label: "AVG ORDER PER BUYER",
    value: "$8,834",
    sub: "Far above casual pocket change",
  },
  {
    label: "IMPLIED TREASURY CARD FEES",
    value: "~$5.4M",
    sub: "At 1.9% FY09 federal avg (S. Hrg. 111-845)",
    isRed: true,
  },
];

const VERTICAL_METRICS: ArbitrageMetricTile[] = [
  { label: "COINS SHIPPED", value: "$284M", sub: "32,150 buyers", isRed: true },
  { label: "FED CARD FEE", value: "1.9%", sub: "Gen. Fund paid" },
  { label: "IMPLIED FEES", value: "~$5.4M", sub: "Before postage", isRed: true },
];

function roughDrawableToPaths(
  drawable: ReturnType<ReturnType<typeof rough.generator>["rectangle"]>,
): string[] {
  const gen = rough.generator();
  return gen.toPaths(drawable).map((s) => s.d);
}

/**
 * EP42 Scoped Innovation Bet: ArbitrageLoopLedgerBoard.
 * Visualizes a 4-station closed-loop arbitrage cycle with an animated traveling loop pulse
 * paired with a two-sided Private Gain vs. Public/Issuer Subsidy Leak roughjs ledger,
 * DOM-anchored RedPenWrap emphasis, strict 3-color NbeSurfaceContext support (cream / ink / crimson),
 * and native unscaled 760px portrait mode (compact="vertical", >=15px labels).
 */
export const ArbitrageLoopLedgerBoard: React.FC<ArbitrageLoopLedgerBoardProps> = ({
  sourceTag = "U.S. MINT DIRECT SHIP (2008–2011) · SENATE HEARING S. HRG. 111-845 · GAO-11-281",
  modelBadge = "CLOSED-LOOP ARBITRAGE ENGINE",
  headline = "HOW A $1,000 PAR-VALUE LOOP TRANSFERS PUBLIC COSTS INTO PRIVATE MILES",
  leftTitle = "1. THE 4-STATION ZERO-SPEND CYCLE",
  leftBadge = "$1,000 PER ROTATION",
  stations,
  rightTitle = "2. WHO ACTUALLY PAID FOR 'FREE' MILES",
  rightBadge = "PRIVATE VS. PUBLIC LEDGER",
  leakBars,
  metrics,
  stampLabel = "SPLIT-BUDGET LEAK",
  stampSub = "ZERO REAL SPEND",
  footerLeft = "*Postage benchmark: Mint later set $12.50/box ($50 per $1,000) on Nov 15, 2011",
  footerRight = "Source: S. Hrg. 111-845, GAO-11-281, Numismatic News (Mint data)",
  cutoutSrc = "media/ep42/coin_box_cutout.png",
  startFrame = 0,
  stampFrame = 40,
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

  const activeStations = stations ?? (isVertical ? VERTICAL_STATIONS : DEFAULT_STATIONS);
  const activeBars = leakBars ?? (isVertical ? VERTICAL_LEAK_BARS : DEFAULT_LEAK_BARS);
  const activeMetrics = metrics ?? (isVertical ? VERTICAL_METRICS : DEFAULT_METRICS);

  // Strict 3-color surface tokens (zero #D7261E text on dark ink; zero blue; zero 2D gold)
  const isDark = surface === "ink";
  const isCrimson = surface === "crimson";
  const surfCfg = NBE_SURFACES[surface];
  const cardBg = isDark ? "#181B22" : isCrimson ? "#8F140E" : NBE_COLORS.paper;
  const subPanelBg = isDark ? "#111318" : isCrimson ? "#75100B" : "#F3F1EA";
  const inkText = isDark || isCrimson ? NBE_COLORS.paper : NBE_COLORS.ink;
  const mutedText = isDark
    ? "rgba(250,250,247,0.74)"
    : isCrimson
      ? "rgba(250,250,247,0.84)"
      : NBE_COLORS.muted;
  const borderCol = isDark
    ? "rgba(250,250,247,0.28)"
    : isCrimson
      ? "rgba(250,250,247,0.45)"
      : NBE_COLORS.ink;
  const accentCol = surfCfg.accentText; // #D7261E on cream, #FF625B on ink, #FFFFFF on crimson
  const accentFill = isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const neutralFill = isDark
    ? "rgba(250,250,247,0.36)"
    : isCrimson
      ? "rgba(250,250,247,0.34)"
      : "#23252A";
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

  // Kinetic closed-loop pulse moving continuously around the 4 stations
  const loopCycleProgress = ((localFrame * 0.016) % 1 + 1) % 1;
  const activeStationIndex = Math.min(3, Math.floor(loopCycleProgress * 4));
  const completedCycles = Math.min(20, 1 + Math.floor(localFrame / 18));

  // Chart dimensions for memoized roughjs leakage bars
  const barTrackMaxW = isVertical ? 410 : isCompact ? 230 : 410;
  const barH = isVertical ? 28 : 32;
  const maxBarVal = useMemo(
    () => Math.max(150, ...activeBars.map((b) => b.valueNumeric)),
    [activeBars],
  );

  // Memoize roughjs paths strictly before any conditional returns
  const roughBarPaths = useMemo(() => {
    const gen = rough.generator();
    return activeBars.map((b, idx) => {
      const w = Math.max(44, (b.valueNumeric / maxBarVal) * barTrackMaxW);
      const isPublic = b.side === "public";
      const drawable = gen.rectangle(2, 2, w, barH - 4, {
        roughness: 1.3,
        strokeWidth: isPublic ? 2.1 : 1.8,
        fill: isPublic ? accentFill : neutralFill,
        fillStyle: isPublic ? "hachure" : "cross-hatch",
        hachureAngle: isPublic ? -40 : 45,
        hachureGap: isPublic ? 5.5 : 8.0,
        seed: 420 + idx * 19,
      });
      return {
        ...b,
        w,
        paths: roughDrawableToPaths(drawable),
      };
    });
  }, [activeBars, maxBarVal, barTrackMaxW, barH, accentFill, neutralFill]);

  // Memoize roughjs perimeter loop conduit frame
  const loopSvgW = isVertical ? 684 : 716;
  const loopSvgH = isVertical ? 54 : 60;
  const roughConduitPaths = useMemo(() => {
    const gen = rough.generator();
    const line1 = gen.line(22, loopSvgH / 2, loopSvgW - 22, loopSvgH / 2, {
      roughness: 1.2,
      strokeWidth: 2.4,
      stroke: accentFill,
      seed: 4209,
    });
    return roughDrawableToPaths(line1);
  }, [loopSvgW, loopSvgH, accentFill]);

  const pulseX = interpolate(loopCycleProgress, [0, 1], [28, loopSvgW - 28]);

  return (
    <div
      style={{
        width: boardW,
        background: cardBg,
        border: `2.5px solid ${borderCol}`,
        boxShadow: isDark ? "0 18px 48px rgba(0,0,0,0.48)" : "6px 6px 0px rgba(17,17,17,0.14)",
        padding: isVertical ? "18px 20px 16px" : "22px 26px 20px",
        boxSizing: "border-box",
        color: inkText,
        transform: `translateY(${interpolate(entrySpring, [0, 1], [18, 0])}px)`,
        opacity: interpolate(entrySpring, [0, 1], [0.25, 1]),
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top forensic audit strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1.5px solid ${borderCol}`,
          paddingBottom: isVertical ? 8 : 10,
          marginBottom: isVertical ? 10 : 12,
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 15 : 14,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: mutedText,
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {sourceTag}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 15 : 14,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: isCrimson ? "#111111" : NBE_COLORS.paper,
            background: isCrimson ? NBE_COLORS.paper : NBE_COLORS.red,
            padding: "4px 10px",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Editorial headline */}
      <div style={{ marginBottom: isVertical ? 12 : 16 }}>
        <EditorialHeadlineReveal
          text={headline}
          startFrame={startFrame + 2}
          fontSize={isVertical ? 27 : 31}
          color={inkText}
          textAlign="left"
          lineHeight={1.12}
        />
      </div>

      {/* Main body: 2-column (16:9) or stacked (compact="vertical") */}
      <div
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          gap: isVertical ? 14 : 22,
          alignItems: "stretch",
        }}
      >
        {/* PANEL 1: 4-Station Closed-Loop Arbitrage Cycle */}
        <div
          style={{
            flex: isVertical ? "none" : "1 1 50%",
            background: subPanelBg,
            border: `1.5px solid ${borderCol}`,
            padding: isVertical ? "14px 14px 12px" : "16px 18px 14px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: isVertical ? 10 : 12,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 15,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: inkText,
              }}
            >
              {leftTitle}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 14,
                fontWeight: 700,
                color: accentCol,
                border: `1.5px solid ${accentCol}`,
                padding: "2px 8px",
              }}
            >
              {leftBadge}
            </span>
          </div>

          {/* 2x2 station grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: isVertical ? 10 : 12,
            }}
          >
            {activeStations.map((st, idx) => {
              const reveal = spring({
                frame: Math.max(0, localFrame - (6 + idx * 5)),
                fps,
                config: { damping: 16, stiffness: 170 },
              });
              const isActive = idx === activeStationIndex;
              return (
                <div
                  key={st.step}
                  style={{
                    background: cardBg,
                    border: isActive
                      ? `2.5px solid ${accentFill}`
                      : `1.5px solid ${borderCol}`,
                    padding: isVertical ? "10px 12px" : "12px 14px",
                    opacity: interpolate(reveal, [0, 1], [0.15, 1]),
                    transform: `translateY(${interpolate(reveal, [0, 1], [10, 0])}px)`,
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 15 : 14,
                        fontWeight: 800,
                        color: st.isHighlight ? accentCol : mutedText,
                      }}
                    >
                      STEP {st.step}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 15 : 14,
                        fontWeight: 800,
                        color: st.isHighlight ? accentCol : inkText,
                      }}
                    >
                      {st.valueTag}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: isVertical ? 20 : 21,
                      fontWeight: 800,
                      letterSpacing: "0.02em",
                      color: inkText,
                      lineHeight: 1.1,
                      marginBottom: 4,
                    }}
                  >
                    {st.title}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: isVertical ? 15 : 15,
                      color: mutedText,
                      lineHeight: 1.25,
                    }}
                  >
                    {st.detail}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Animated roughjs closed-loop return conduit + live cycle counter */}
          <div
            style={{
              marginTop: isVertical ? 10 : 12,
              background: cardBg,
              border: `1.5px solid ${borderCol}`,
              padding: "6px 12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ flex: 1, position: "relative", height: isVertical ? 36 : 42 }}>
              <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${loopSvgW} ${loopSvgH}`}
                preserveAspectRatio="none"
              >
                {roughConduitPaths.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke={accentFill}
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                ))}
                {/* 4 station nodes along conduit */}
                {[0.08, 0.36, 0.64, 0.92].map((pos, i) => (
                  <circle
                    key={i}
                    cx={loopSvgW * pos}
                    cy={loopSvgH / 2}
                    r={i === activeStationIndex ? 9 : 6}
                    fill={i === activeStationIndex ? accentFill : cardBg}
                    stroke={borderCol}
                    strokeWidth={2.5}
                  />
                ))}
                {/* Traveling arbitrage pulse */}
                <circle
                  cx={pulseX}
                  cy={loopSvgH / 2}
                  r={10}
                  fill={accentFill}
                  stroke={cardBg}
                  strokeWidth={2.5}
                />
              </svg>
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 15,
                fontWeight: 800,
                color: accentCol,
                whiteSpace: "nowrap",
              }}
            >
              CYCLE ×{completedCycles} · +${completedCycles * 20}
            </div>
          </div>
        </div>

        {/* PANEL 2: Two-Sided Private Gain vs Public Subsidy Leakage Ledger */}
        <div
          style={{
            flex: isVertical ? "none" : "1 1 50%",
            background: subPanelBg,
            border: `1.5px solid ${borderCol}`,
            padding: isVertical ? "14px 14px 12px" : "16px 18px 14px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: isVertical ? 10 : 12,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 15,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: inkText,
              }}
            >
              {rightTitle}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 14,
                fontWeight: 700,
                color: mutedText,
              }}
            >
              {rightBadge}
            </span>
          </div>

          {/* Horizontal roughjs hachure leakage bars with solid backing pills */}
          <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 10 : 12 }}>
            {roughBarPaths.map((bar, idx) => {
              const barProg = interpolate(localFrame, [10 + idx * 6, 24 + idx * 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const isPublic = bar.side === "public";
              return (
                <div key={bar.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 15 : 15,
                        fontWeight: 800,
                        color: inkText,
                      }}
                    >
                      {bar.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 15 : 14,
                        fontWeight: 700,
                        color: isPublic ? accentCol : mutedText,
                      }}
                    >
                      {bar.tag}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        width: barTrackMaxW,
                        height: barH,
                        background: cardBg,
                        border: `1px solid ${borderCol}`,
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          width: `${barProg * 100}%`,
                          height: "100%",
                          overflow: "hidden",
                        }}
                      >
                        <svg width={bar.w + 8} height={barH}>
                          {bar.paths.map((d, pIdx) => (
                            <path
                              key={pIdx}
                              d={d}
                              fill="none"
                              stroke={isPublic ? accentFill : neutralFill}
                              strokeWidth={pIdx === 0 ? 2 : 1.7}
                              strokeLinecap="round"
                            />
                          ))}
                        </svg>
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 18 : 20,
                        fontWeight: 900,
                        color: isPublic ? accentCol : inkText,
                        background: pillBg,
                        border: `1.5px solid ${isPublic ? accentCol : borderCol}`,
                        padding: "2px 10px",
                        minWidth: isVertical ? 84 : 92,
                        textAlign: "right",
                      }}
                    >
                      {bar.amountLabel}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom cutout specimen + DOM-anchored RedPenWrap stamp callout (non-overlapping) */}
          <div
            style={{
              marginTop: isVertical ? 10 : 12,
              paddingTop: 8,
              borderTop: `1.5px dashed ${borderCol}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {cutoutSrc && !isVertical && (
                <Img
                  src={staticFile(cutoutSrc)}
                  style={{
                    width: 68,
                    height: 58,
                    objectFit: "contain",
                    flexShrink: 0,
                  }}
                />
              )}
              <div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: isVertical ? 15 : 14,
                    fontWeight: 700,
                    color: mutedText,
                  }}
                >
                  NET PUBLIC BURDEN PER $1,000 LOOP
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: isVertical ? 22 : 24,
                    fontWeight: 900,
                    color: inkText,
                  }}
                >
                  <RedPenWrap mode="underline" startFrame={startFrame + 30}>
                    <span style={{ color: accentCol }}>TAXPAYERS ABSORBED EVERY CENT</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>

            {/* Slammed audit stamp */}
            <div
              style={{
                border: `2.5px solid ${accentFill}`,
                padding: "4px 10px",
                textAlign: "center",
                transform: `rotate(-3deg) scale(${interpolate(stampSpring, [0, 1], [1.4, 1])})`,
                opacity: interpolate(stampSpring, [0, 1], [0, 1]),
                background: cardBg,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: isVertical ? 15 : 14,
                  fontWeight: 900,
                  color: accentCol,
                  letterSpacing: "0.06em",
                }}
              >
                {stampLabel}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: isVertical ? 14 : 12,
                  fontWeight: 700,
                  color: mutedText,
                }}
              >
                {stampSub}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-metric settlement tape */}
      <div
        style={{
          marginTop: isVertical ? 12 : 14,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: isVertical ? 8 : 14,
        }}
      >
        {activeMetrics.map((m) => (
          <div
            key={m.label}
            style={{
              background: subPanelBg,
              border: `1.5px solid ${m.isRed ? accentCol : borderCol}`,
              padding: isVertical ? "8px 10px" : "10px 14px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 13,
                fontWeight: 700,
                color: mutedText,
                letterSpacing: "0.05em",
                marginBottom: 2,
              }}
            >
              {m.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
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
                  fontSize: isVertical ? 14 : 14,
                  color: mutedText,
                  marginTop: 2,
                }}
              >
                {m.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div
        style={{
          marginTop: isVertical ? 8 : 10,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: NBE_FONTS.mono,
          fontSize: isVertical ? 13 : 12,
          color: mutedText,
          gap: 12,
        }}
      >
        <span>{footerLeft}</span>
        {!isVertical && <span>{footerRight}</span>}
      </div>
    </div>
  );
};
