import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface BubblePathPoint {
  label: string;
  priceText: string;
  /** Normalized X position 0..1 */
  xPct: number;
  /** Normalized Y position 0..1 (0 = bottom, 1 = peak) */
  yPct: number;
  tag?: string;
  tone?: "neutral" | "exit" | "reentry" | "crash";
}

export interface BubbleOutcomeRow {
  label: string;
  tag: string;
  detail: string;
  barPct: number;
  valuePill: string;
  isHeroRed?: boolean;
}

export interface BubbleMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface BubbleReEntryTrapBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftHeader?: string;
  leftBadge?: string;
  curvePoints?: BubblePathPoint[];
  curveFormulaLabel?: string;
  curveFormulaValue?: string;
  conduitTopLabel?: string;
  conduitCenterBadge?: string;
  conduitBottomLabel?: string;
  rightHeader?: string;
  rightBadge?: string;
  outcomeRows?: BubbleOutcomeRow[];
  metrics?: BubbleMetricTile[];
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

const DEFAULT_POINTS: BubblePathPoint[] = [
  { label: "JAN", priceText: "£128", xPct: 0.06, yPct: 0.14, tone: "neutral" },
  { label: "APR–MAY", priceText: "£350", xPct: 0.28, yPct: 0.36, tag: "SMART EXIT", tone: "exit" },
  { label: "JUN 14", priceText: "£700", xPct: 0.49, yPct: 0.68, tag: "2× RE-ENTRY", tone: "reentry" },
  { label: "JUN 25", priceText: "£1,050 PEAK", xPct: 0.67, yPct: 0.96, tone: "reentry" },
  { label: "DEC", priceText: "£124", xPct: 0.84, yPct: 0.12, tag: "-88% CRASH", tone: "crash" },
];

const DEFAULT_OUTCOMES: BubbleOutcomeRow[] = [
  {
    label: "1. SIT STILL (MID-1719 → MID-1723)",
    tag: "ZERO TRADES",
    detail: "Untouched South Sea stock still finished +36% to +50% plus dividends",
    barPct: 68,
    valuePill: "+36%–50%",
  },
  {
    label: "2. APRIL–MAY EXIT & STAY IN BANK BONDS",
    tag: "DISCIPLINED",
    detail: "Sold bulk near £350, booked >£20K gain & parked £26K in Bank annuities",
    barPct: 86,
    valuePill: "+£20K GAIN",
  },
  {
    label: "3. JUNE 14 FOMO RE-ENTRY + ANNUITY LOCK",
    tag: "PEAK BUYER",
    detail: "Bought back near £700–£1,000, zero sales after mid-June through -88% crash",
    barPct: 95,
    valuePill: "-£11K TO £20K+",
    isHeroRed: true,
  },
];

const COMPACT_OUTCOMES: BubbleOutcomeRow[] = [
  {
    label: "SIT STILL (1719–1723)",
    tag: "ZERO TRADES",
    detail: "Untouched shares gained +36% to +50% + dividends",
    barPct: 68,
    valuePill: "+36%–50%",
  },
  {
    label: "SPRING EXIT (~£350)",
    tag: "DISCIPLINED",
    detail: "Banked >£20K profit into safe Bank annuities",
    barPct: 86,
    valuePill: "+£20K GAIN",
  },
  {
    label: "JUNE FOMO RE-ENTRY",
    tag: "PEAK BUYER",
    detail: "Paid ~£700–£1,000; zero sales through -88% crash",
    barPct: 95,
    valuePill: "-£20K TRAP",
    isHeroRed: true,
  },
];

const DEFAULT_METRICS: BubbleMetricTile[] = [
  { label: "DIRECT LEDGER DROP", value: "~£11,000", sub: "£32K start-1720 → £21K mid-1722 (Odlyzko)" },
  { label: "ROUND-TRIP DAMAGE", value: "£20K–£30K", sub: "Forfeited spring profit + locked Long Annuities", isRed: true },
  { label: "MODERN RPI VALUE", value: "£3.06M+", sub: "153× RPI (£42.5M UK average earnings scale)" },
];

const COMPACT_METRICS: BubbleMetricTile[] = [
  { label: "DIRECT DROP", value: "~£11,000", sub: "£32K → £21K ledger" },
  { label: "FULL DAMAGE", value: "£20K–£30K", sub: "Lost gain + lock-in", isRed: true },
  { label: "2020 RPI SCALE", value: "£3.06M+", sub: "153× retail prices" },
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

/**
 * Reusable NbeSurfaceContext-aware Bubble Exit-Regret & FOMO Re-Entry Trap Board.
 * Compares early disciplined exit vs. leveraged peak re-entry and passive buy-and-hold,
 * with a roughjs annotated bubble price path, solid value pills, and >=14px mobile typography.
 * Supports full 16:9 horizontal, compact landscape, and stacked compact="vertical" 9:16 portrait mode.
 */
export const BubbleReEntryTrapBoard: React.FC<BubbleReEntryTrapBoardProps> = ({
  sourceTag = "BANK OF ENGLAND TRANSFER LEDGERS · ODLYZKO (2019, ROYAL SOCIETY)",
  modelBadge = "RE-ENTRY TRAP",
  headline = "He Beat the Bubble Once. *FOMO Sold Him the Top.*",
  leftHeader = "1. 1720 SOUTH SEA TRADE LEDGER",
  leftBadge = "£128 → £1,050 → £124",
  curvePoints = DEFAULT_POINTS,
  curveFormulaLabel = "RE-ENTRY PENALTY",
  curveFormulaValue = "2.0× EXIT PRICE · ZERO SALES",
  conduitTopLabel = "PEER ENVY · LOCK",
  conduitCenterBadge = "£350 → £700",
  conduitBottomLabel = "2× HIGHER RE-BUY",
  rightHeader = "2. STRATEGY OUTCOME AUDIT",
  rightBadge = "LEDGER PROOF",
  outcomeRows,
  metrics,
  stampLabel = "BOUGHT THE TOP",
  stampSub = "ZERO SALES AFTER JUN 14",
  footerLeft = "Exiting early creates social-proof regret that drives bigger bets right before liquidity snaps",
  footerRight = "FOMO RE-ENTRY",
  cutoutSrc = "media/ep36/share_cert_cutout.png",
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
  const isVertical = compact === "vertical";
  const isCompact = Boolean(compact);

  const ink = isDark || isCrimson ? "#FAFAF7" : NBE_COLORS.ink;
  const muted = isDark ? "#D5D2CA" : isCrimson ? "#F8DCD9" : NBE_COLORS.muted;
  const redAccent = isDark ? NBE_SURFACES.ink.accentText : isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const redSolid = isCrimson ? "#111111" : NBE_COLORS.red;
  const cardBg = isDark ? "#181B22" : isCrimson ? "#981610" : "#FFFFFF";
  const innerBg = isDark ? "#11141B" : isCrimson ? "#7E110C" : "#FAF8F2";
  const borderCol = isDark ? "rgba(250,250,247,0.28)" : isCrimson ? "rgba(255,255,255,0.45)" : NBE_COLORS.ink;
  const subtleLine = isDark ? "rgba(250,250,247,0.16)" : isCrimson ? "rgba(255,255,255,0.24)" : "rgba(17,17,17,0.14)";
  const trackBg = isDark ? "rgba(250,250,247,0.10)" : isCrimson ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.08)";
  const neutralFill = isDark ? "rgba(250,250,247,0.76)" : isCrimson ? "rgba(255,255,255,0.84)" : "#1E2128";
  const pillInkText = isDark ? "#11141B" : isCrimson ? "#7E110C" : "#FFFFFF";

  const activeRows = outcomeRows ?? (isCompact ? COMPACT_OUTCOMES : DEFAULT_OUTCOMES);
  const activeMetrics = metrics ?? (isCompact ? COMPACT_METRICS : DEFAULT_METRICS);
  const boardWidth = width ?? (isVertical ? 940 : isCompact ? 920 : 1560);

  const localF = Math.max(0, frame - startFrame);
  const boardEnter = spring({ frame: localF, fps, config: { damping: 18, stiffness: 150 } });
  const conduitProg = interpolate(localF, [4, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampScale = spring({
    frame: Math.max(0, localF - stampFrame),
    fps,
    config: { damping: 13, stiffness: 210 },
  });
  const stampOp = interpolate(localF, [stampFrame - 2, stampFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const roughAssets = useMemo(() => {
    const svgW = isVertical ? 820 : isCompact ? 420 : 620;
    const svgH = isVertical ? 236 : isCompact ? 220 : 300;
    const padL = 36;
    const padR = 36;
    const padT = 36;
    const padB = 42;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;

    const coords = curvePoints.map((pt) => ({
      ...pt,
      px: Math.round(padL + pt.xPct * plotW),
      py: Math.round(padT + (1 - pt.yPct) * plotH),
    }));

    const gen = rough.generator();
    const segmentPaths: Array<{ isRed: boolean; paths: RoughPath[] }> = [];
    for (let i = 0; i < coords.length - 1; i++) {
      const a = coords[i];
      const b = coords[i + 1];
      const isRed = b.tone === "reentry" || b.tone === "crash" || a.tone === "reentry";
      const col = isRed ? redSolid : ink;
      const draw = gen.line(a.px, a.py, b.px, b.py, {
        stroke: col,
        strokeWidth: isRed ? 4.4 : 3.2,
        roughness: 1.15,
        seed: 3600 + i,
      });
      segmentPaths.push({
        isRed,
        paths: gen.toPaths(draw).map((p) => ({
          d: p.d,
          stroke: p.stroke && p.stroke !== "none" ? p.stroke : undefined,
          strokeWidth: p.strokeWidth,
          fill: p.fill && p.fill !== "none" ? p.fill : undefined,
        })),
      });
    }

    const barW = isVertical ? 760 : isCompact ? 340 : 540;
    const barH = isVertical ? 24 : isCompact ? 18 : 22;
    const rowBars = activeRows.map((row, idx) => {
      const fillW = Math.max(28, Math.round((row.barPct / 100) * barW));
      const col = row.isHeroRed ? redSolid : neutralFill;
      return {
        barW,
        barH,
        paths: toRoughPaths((g) =>
          g.rectangle(2, 2, fillW - 4, barH - 4, {
            fill: col,
            fillStyle: "hachure",
            fillWeight: row.isHeroRed ? 3.2 : 2.6,
            hachureGap: 5,
            roughness: 1.05,
            stroke: col,
            strokeWidth: 1.7,
            seed: 3640 + idx,
          })
        ),
      };
    });

    const conduitArrow = toRoughPaths((g) =>
      g.polygon(
        [
          [6, 36],
          [84, 36],
          [84, 18],
          [126, 52],
          [84, 86],
          [84, 68],
          [6, 68],
        ],
        {
          fill: redSolid,
          fillStyle: "hachure",
          fillWeight: 3.2,
          hachureGap: 5,
          roughness: 1.15,
          stroke: redSolid,
          strokeWidth: 2.2,
          seed: 3699,
        }
      )
    );

    return { svgW, svgH, padL, padR, padT, padB, coords, segmentPaths, rowBars, conduitArrow };
  }, [isVertical, isCompact, curvePoints, activeRows, redSolid, ink, neutralFill]);

  return (
    <div
      style={{
        width: boardWidth,
        backgroundColor: cardBg,
        border: `3px solid ${borderCol}`,
        borderTop: `8px solid ${redSolid}`,
        boxShadow: isDark ? "0 18px 42px rgba(0,0,0,0.42)" : "10px 10px 0px rgba(17,17,17,0.14)",
        padding: isVertical ? "16px 20px 14px" : isCompact ? "16px 20px 14px" : "22px 28px 18px",
        boxSizing: "border-box",
        opacity: interpolate(boardEnter, [0, 1], [0.88, 1]),
        transform: `translateY(${interpolate(boardEnter, [0, 1], [8, 0])}px)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top forensic ledger bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          paddingBottom: isCompact ? 8 : 10,
          borderBottom: `1.5px dashed ${subtleLine}`,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 14 : isCompact ? 13 : 14,
            fontWeight: 700,
            letterSpacing: 0.9,
            color: muted,
            textTransform: "uppercase",
          }}
        >
          {sourceTag}
        </div>
        <div
          style={{
            backgroundColor: redSolid,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 14 : isCompact ? 13 : 13,
            fontWeight: 800,
            letterSpacing: 1.0,
            padding: isCompact ? "4px 10px" : "5px 12px",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Headline */}
      <div style={{ marginTop: 8, marginBottom: isVertical ? 12 : isCompact ? 12 : 16 }}>
        <EditorialHeadlineReveal
          text={headline}
          startFrame={startFrame}
          durationFrames={12}
          fontSize={isVertical ? 38 : isCompact ? 32 : 42}
          fontWeight={800}
          lineHeight={1.06}
          color={ink}
          italicColor={redAccent}
        />
      </div>

      {/* Main Content Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : isCompact ? "1.02fr 1fr" : "1.06fr 154px 1.08fr",
          gap: isVertical ? 14 : isCompact ? 14 : 18,
          alignItems: "stretch",
        }}
      >
        {/* ZONE 1: Annotated 1720 Bubble Path Ledger */}
        <div
          style={{
            backgroundColor: innerBg,
            border: `2px solid ${borderCol}`,
            padding: isVertical ? "14px 16px" : isCompact ? "12px 14px" : "15px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 10 : 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : isCompact ? 13 : 14,
                fontWeight: 800,
                letterSpacing: 0.9,
                color: ink,
              }}
            >
              {leftHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : isCompact ? 12 : 12.5,
                fontWeight: 800,
                color: "#FFFFFF",
                backgroundColor: redSolid,
                padding: "3px 9px",
                whiteSpace: "nowrap",
              }}
            >
              {leftBadge}
            </span>
          </div>

          <div
            style={{
              backgroundColor: cardBg,
              border: `1.5px solid ${subtleLine}`,
              padding: isVertical ? "8px 10px" : "10px 10px",
              position: "relative",
            }}
          >
            <svg
              width={roughAssets.svgW}
              height={roughAssets.svgH}
              viewBox={`0 0 ${roughAssets.svgW} ${roughAssets.svgH}`}
              style={{ display: "block", width: "100%", height: "auto" }}
            >
              {/* Subtle horizontal reference grid */}
              {[0.25, 0.5, 0.75, 1.0].map((frac) => {
                const y = Math.round(roughAssets.padT + (1 - frac) * (roughAssets.svgH - roughAssets.padT - roughAssets.padB));
                return (
                  <line
                    key={frac}
                    x1={roughAssets.padL - 8}
                    y1={y}
                    x2={roughAssets.svgW - roughAssets.padR + 8}
                    y2={y}
                    stroke={subtleLine}
                    strokeWidth={1}
                    strokeDasharray="4 4"
                  />
                );
              })}

              {/* Baseline axis */}
              <line
                x1={roughAssets.padL - 8}
                y1={roughAssets.svgH - roughAssets.padB}
                x2={roughAssets.svgW - roughAssets.padR + 8}
                y2={roughAssets.svgH - roughAssets.padB}
                stroke={borderCol}
                strokeWidth={2}
              />

              {/* Roughjs price trajectory segments */}
              {roughAssets.segmentPaths.map((seg, idx) => (
                <g key={idx}>
                  {seg.paths.map((p, j) => (
                    <path
                      key={j}
                      d={p.d}
                      fill={p.fill ?? "none"}
                      stroke={p.stroke ?? "none"}
                      strokeWidth={p.strokeWidth ?? 3}
                      strokeLinecap="round"
                    />
                  ))}
                </g>
              ))}

              {/* Node markers + solid backing value pills (zero-collision geometry, strict 3-color NBE palette) */}
              {roughAssets.coords.map((pt, idx) => {
                const isRed = pt.tone === "reentry" || pt.tone === "crash";
                const isCrash = pt.tone === "crash";
                const isExit = pt.tone === "exit";
                const isPeak = pt.yPct > 0.85;
                const dotFill = isRed ? redSolid : ink;
                const pillFill = isRed ? redSolid : ink;
                const pillFg = isRed ? "#FFFFFF" : pillInkText;
                const pillW = Math.max(58, pt.priceText.length * 9.5 + 18);

                let pillX = Math.max(6, Math.min(roughAssets.svgW - pillW - 6, pt.px - pillW / 2));
                let pillY = Math.max(4, pt.py - 32);
                if (isExit) {
                  pillX = Math.max(6, pt.px - Math.round(pillW * 0.68));
                  pillY = Math.max(4, pt.py - 34);
                } else if (pt.tone === "reentry" && !isPeak) {
                  pillX = Math.max(6, pt.px - Math.round(pillW * 0.74));
                  pillY = Math.max(4, pt.py - 34);
                } else if (isPeak) {
                  pillX = Math.max(6, Math.min(roughAssets.svgW - pillW - 6, pt.px - pillW / 2));
                  pillY = Math.max(4, pt.py - 34);
                } else if (isCrash) {
                  pillX = Math.min(roughAssets.svgW - pillW - 6, pt.px + 14);
                  pillY = Math.max(4, pt.py - 11);
                }

                return (
                  <g key={idx}>
                    <circle cx={pt.px} cy={pt.py} r={7.5} fill={dotFill} stroke={cardBg} strokeWidth={2.5} />
                    <rect
                      x={pillX}
                      y={pillY}
                      width={pillW}
                      height={22}
                      rx={3}
                      fill={pillFill}
                    />
                    <text
                      x={pillX + pillW / 2}
                      y={pillY + 15.5}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={13}
                      fontWeight={800}
                      fill={pillFg}
                    >
                      {pt.priceText}
                    </text>
                    {pt.tag && (() => {
                      const tagW = Math.max(62, pt.tag.length * 7.8 + 16);
                      const plotH = roughAssets.svgH - roughAssets.padT - roughAssets.padB;
                      let tagCx = Math.max(tagW / 2 + 6, Math.min(roughAssets.svgW - tagW / 2 - 6, pt.px));
                      let tagY = pt.py + 15;
                      if (isExit) {
                        tagCx = Math.min(roughAssets.svgW - tagW / 2 - 6, pt.px + 38);
                        tagY = pt.py + 15;
                      } else if (pt.tone === "reentry") {
                        tagCx = Math.min(roughAssets.svgW - tagW / 2 - 6, pt.px + 50);
                        tagY = pt.py + 15;
                      } else if (isCrash) {
                        tagCx = Math.min(roughAssets.svgW - tagW / 2 - 6, pt.px + 14);
                        tagY = Math.round(roughAssets.padT + plotH * 0.42);
                      }
                      return (
                        <g>
                          <rect
                            x={tagCx - tagW / 2}
                            y={tagY}
                            width={tagW}
                            height={19}
                            rx={3}
                            fill={cardBg}
                            fillOpacity={0.96}
                            stroke={isRed ? redSolid : borderCol}
                            strokeWidth={1.3}
                          />
                          <text
                            x={tagCx}
                            y={tagY + 13.2}
                            textAnchor="middle"
                            fontFamily={NBE_FONTS.mono}
                            fontSize={11.5}
                            fontWeight={900}
                            fill={isRed ? redAccent : ink}
                          >
                            {pt.tag}
                          </text>
                        </g>
                      );
                    })()}
                    <text
                      x={pt.px}
                      y={roughAssets.svgH - 14}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={13.5}
                      fontWeight={800}
                      fill={muted}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: 6,
              borderTop: `1.5px dashed ${subtleLine}`,
              gap: 8,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 14 : 12.5, fontWeight: 700, color: muted }}>
              {curveFormulaLabel}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 15 : 14, fontWeight: 900, color: redAccent }}>
              {curveFormulaValue}
            </span>
          </div>
        </div>

        {/* CENTER CONDUIT (16:9 full mode) */}
        {!isCompact && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              opacity: interpolate(conduitProg, [0, 1], [0.45, 1]),
              transform: `scale(${interpolate(conduitProg, [0, 1], [0.92, 1])})`,
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.0, color: redAccent, textAlign: "center" }}>
              {conduitTopLabel}
            </div>
            <svg width={132} height={104} viewBox="0 0 132 104">
              {roughAssets.conduitArrow.map((p, i) => (
                <path key={i} d={p.d} fill={p.fill ?? "none"} stroke={p.stroke ?? "none"} strokeWidth={p.strokeWidth ?? 2} />
              ))}
            </svg>
            <div
              style={{
                backgroundColor: redSolid,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 900,
                padding: "5px 11px",
                letterSpacing: 0.6,
                whiteSpace: "nowrap",
              }}
            >
              {conduitCenterBadge}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11.5, fontWeight: 800, letterSpacing: 0.8, color: muted, textAlign: "center" }}>
              {conduitBottomLabel}
            </div>
            {cutoutSrc && (
              <Img
                src={staticFile(cutoutSrc)}
                style={{
                  width: 124,
                  height: 92,
                  objectFit: "contain",
                  marginTop: 4,
                  filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.22))",
                }}
              />
            )}
          </div>
        )}

        {/* ZONE 2: Strategy Outcome Audit */}
        <div
          style={{
            backgroundColor: innerBg,
            border: `2px solid ${borderCol}`,
            padding: isVertical ? "14px 16px" : isCompact ? "12px 14px" : "15px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 10 : 10,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 15 : isCompact ? 13 : 14, fontWeight: 800, letterSpacing: 0.9, color: ink }}>
              {rightHeader}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 14 : isCompact ? 12 : 12.5, fontWeight: 700, color: redAccent, border: `1.5px solid ${redSolid}`, padding: "2px 8px" }}>
              {rightBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 10 : 10 }}>
            {activeRows.map((row, idx) => {
              const barData = roughAssets.rowBars[idx];
              return (
                <div
                  key={row.label}
                  style={{
                    border: row.isHeroRed ? `2px solid ${redSolid}` : `1.5px solid ${subtleLine}`,
                    backgroundColor: cardBg,
                    padding: isVertical ? "10px 14px" : isCompact ? "9px 11px" : "10px 14px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: isVertical ? 22 : isCompact ? 17 : 20,
                        fontWeight: 900,
                        letterSpacing: 0.4,
                        color: row.isHeroRed ? redAccent : ink,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 14 : 12,
                        fontWeight: 800,
                        color: row.isHeroRed ? "#FFFFFF" : pillInkText,
                        backgroundColor: row.isHeroRed ? redSolid : ink,
                        padding: "2px 8px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.valuePill}
                    </span>
                  </div>

                  <div
                    style={{
                      width: "100%",
                      height: barData.barH,
                      backgroundColor: trackBg,
                      border: `1px solid ${subtleLine}`,
                      overflow: "hidden",
                      marginBottom: 5,
                    }}
                  >
                    <svg
                      width={barData.barW}
                      height={barData.barH}
                      viewBox={`0 0 ${barData.barW} ${barData.barH}`}
                      style={{ display: "block", width: "100%", height: "100%" }}
                    >
                      {barData.paths.map((p, i) => (
                        <path
                          key={i}
                          d={p.d}
                          fill={p.fill ?? "none"}
                          stroke={p.stroke ?? "none"}
                          strokeWidth={p.strokeWidth ?? 1.5}
                        />
                      ))}
                    </svg>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: isVertical ? 14.5 : isCompact ? 13 : 13.5,
                        fontWeight: 600,
                        color: muted,
                        lineHeight: 1.25,
                      }}
                    >
                      {row.detail}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 14 : 11.5,
                        fontWeight: 800,
                        color: row.isHeroRed ? redAccent : muted,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Slammed rubber stamp */}
          <div
            style={{
              alignSelf: "flex-end",
              marginTop: 2,
              opacity: stampOp,
              transform: `rotate(-3.2deg) scale(${interpolate(stampScale, [0, 1], [1.22, 1])})`,
              border: `3px solid ${redSolid}`,
              backgroundColor: cardBg,
              padding: isVertical ? "5px 14px" : "4px 12px",
              boxShadow: "4px 4px 0px rgba(17,17,17,0.16)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: isVertical ? 22 : 20, fontWeight: 900, letterSpacing: 1.1, color: redAccent, lineHeight: 1.0 }}>
              {stampLabel}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 14 : 11.5, fontWeight: 800, color: ink, marginTop: 2 }}>
              {stampSub}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Settlement Tape */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: isVertical ? 10 : 12,
          marginTop: isVertical ? 12 : 14,
        }}
      >
        {activeMetrics.map((tile) => (
          <div
            key={tile.label}
            style={{
              backgroundColor: innerBg,
              border: tile.isRed ? `2px solid ${redSolid}` : `1.5px solid ${subtleLine}`,
              borderLeft: `5px solid ${tile.isRed ? redSolid : borderCol}`,
              padding: isVertical ? "10px 12px" : "10px 14px",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 14 : 12, fontWeight: 800, color: muted, letterSpacing: 0.7 }}>
              {tile.label}
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: isVertical ? 32 : 30, fontWeight: 900, color: tile.isRed ? redAccent : ink, lineHeight: 1.05, marginTop: 2 }}>
              {tile.value}
            </div>
            {tile.sub && (
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: isVertical ? 14 : 12.5, fontWeight: 600, color: muted, marginTop: 3, lineHeight: 1.2 }}>
                {tile.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Grounded Editorial Footer Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginTop: isVertical ? 10 : 12,
          paddingTop: 8,
          borderTop: `1.5px solid ${subtleLine}`,
        }}
      >
        <span style={{ fontFamily: NBE_FONTS.body, fontSize: isVertical ? 14.5 : 13.5, fontWeight: 600, color: muted }}>
          {footerLeft}
        </span>
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 14 : 12.5, fontWeight: 900, color: redAccent, whiteSpace: "nowrap" }}>
          {footerRight}
        </span>
      </div>
    </div>
  );
};
