import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface VolumeMarginPoint {
  id: string;
  label: string;
  volumeLabel: string;
  marginLabel: string;
  /** Normalized log-volume X coordinate in [0.06..0.94] */
  xNorm: number;
  /** Normalized operating margin Y coordinate in [0.05..0.92] */
  yNorm: number;
  /** Optional pixel offset for pill label so badges never collide */
  labelDx?: number;
  labelDy?: number;
  isHeroRed?: boolean;
}

export interface UnitProfitRow {
  code: string;
  label: string;
  volumeTag: string;
  detail: string;
  /** Visual fill width % in [8..100] */
  barPct: number;
  valuePill: string;
  ratioPill: string;
  isHeroRed?: boolean;
}

export interface UnitMarginMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface UnitMarginLadderBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftHeader?: string;
  leftBadge?: string;
  capLineXNorm?: number;
  capLabel?: string;
  wedgeLabel?: string;
  curveLabel?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  curvePoints?: VolumeMarginPoint[];
  rightHeader?: string;
  rightBadge?: string;
  ladderRows?: UnitProfitRow[];
  metrics?: UnitMarginMetricTile[];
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

const DEFAULT_POINTS: VolumeMarginPoint[] = [
  {
    id: "race",
    label: "FERRARI",
    volumeLabel: "13.6K",
    marginLabel: "29.5%",
    xNorm: 0.12,
    yNorm: 0.88,
    labelDx: 98,
    labelDy: -6,
    isHeroRed: true,
  },
  {
    id: "porsche",
    label: "PORSCHE",
    volumeLabel: "279K",
    marginLabel: "1.1%",
    xNorm: 0.42,
    yNorm: 0.11,
    labelDx: 0,
    labelDy: -34,
  },
  {
    id: "ford",
    label: "FORD ADJ",
    volumeLabel: "4.4M",
    marginLabel: "3.6%",
    xNorm: 0.72,
    yNorm: 0.2,
    labelDx: 0,
    labelDy: -34,
  },
  {
    id: "toyota",
    label: "TOYOTA",
    volumeLabel: "9.6M",
    marginLabel: "7.4%",
    xNorm: 0.91,
    yNorm: 0.34,
    labelDx: -42,
    labelDy: -34,
  },
];

const COMPACT_POINTS: VolumeMarginPoint[] = [
  {
    id: "race",
    label: "FERRARI",
    volumeLabel: "13.6K",
    marginLabel: "29.5%",
    xNorm: 0.12,
    yNorm: 0.8,
    labelDx: 112,
    labelDy: 0,
    isHeroRed: true,
  },
  {
    id: "porsche",
    label: "PORSCHE",
    volumeLabel: "279K",
    marginLabel: "1.1%",
    xNorm: 0.44,
    yNorm: 0.1,
    labelDx: 0,
    labelDy: -36,
  },
  {
    id: "ford",
    label: "FORD",
    volumeLabel: "4.4M",
    marginLabel: "3.6%",
    xNorm: 0.7,
    yNorm: 0.2,
    labelDx: 0,
    labelDy: -38,
  },
  {
    id: "toyota",
    label: "TOYOTA",
    volumeLabel: "9.6M",
    marginLabel: "7.4%",
    xNorm: 0.91,
    yNorm: 0.36,
    labelDx: -56,
    labelDy: -38,
  },
];

const DEFAULT_ROWS: UnitProfitRow[] = [
  {
    code: "RACE",
    label: "1. FERRARI (CAP 13,640 CARS)",
    volumeTag: "1× BASE",
    detail: "FY25 Form 20-F: €2,110M EBIT (€154,671 / car); 9M 2026 crossed 30.2% margin",
    barPct: 98,
    valuePill: "$174,779 / CAR",
    ratioPill: "BENCHMARK",
    isHeroRed: true,
  },
  {
    code: "TM",
    label: "2. TOYOTA MOTOR (9.60M CARS)",
    volumeTag: "703× VOL",
    detail: "FY26 Form 20-F consolidated EBIT ($2,599 / car; $1,917 auto factories alone)",
    barPct: 22,
    valuePill: "$2,599 / CAR",
    ratioPill: "67 = 1 RACE",
  },
  {
    code: "F",
    label: "3. FORD MOTOR (4.40M WHOLESALES)",
    volumeTag: "322× VOL",
    detail: "FY25 Form 10-K Adj. EBIT ($1,543 / car); GAAP lost -$2,086 / car on EV hits",
    barPct: 16,
    valuePill: "$1,543 / CAR",
    ratioPill: "113 = 1 RACE",
  },
  {
    code: "P911",
    label: "4. PORSCHE AG (279,449 CARS)",
    volumeTag: "20.5× VOL",
    detail: "FY25 Annual Report: margin fell 14.1% → 1.1% as China & EV fixed costs bit",
    barPct: 15,
    valuePill: "€1,478 / CAR",
    ratioPill: "SCALE TRAP",
  },
];

const COMPACT_ROWS: UnitProfitRow[] = [
  {
    code: "RACE",
    label: "FERRARI (13,640 CARS)",
    volumeTag: "29.5% EBIT",
    detail: "Shipped -112 fewer cars yet lifted EBIT +11.8%",
    barPct: 98,
    valuePill: "$174,779",
    ratioPill: "1× BASE",
    isHeroRed: true,
  },
  {
    code: "TM",
    label: "TOYOTA (9.6M CARS)",
    volumeTag: "703× VOL",
    detail: "Consolidated FY26 EBIT ($1,917 auto-only)",
    barPct: 22,
    valuePill: "$2,599",
    ratioPill: "67 = 1",
  },
  {
    code: "F",
    label: "FORD ADJ (4.4M CARS)",
    volumeTag: "322× VOL",
    detail: "FY25 Adj. EBIT (GAAP lost -$2,086 / car)",
    barPct: 16,
    valuePill: "$1,543",
    ratioPill: "113 = 1",
  },
];

const DEFAULT_METRICS: UnitMarginMetricTile[] = [
  { label: "FY25 SHIPMENTS DELTA", value: "-112 CARS", sub: "13,752 → 13,640 (-0.8% vol, +11.8% EBIT)" },
  { label: "OPERATING MARGIN", value: "29.5% → 30.2%", sub: "FY25 Form 20-F · 9M 2026 Form 6-K", isRed: true },
  { label: "REPEAT COLLECTORS", value: "84% SHARE", sub: "Existing owners (56% multi-Ferrari garages)" },
];

const COMPACT_METRICS: UnitMarginMetricTile[] = [
  { label: "SHIPMENTS", value: "-112 CARS", sub: "EBIT +11.8%" },
  { label: "EBIT MARGIN", value: "29.5% → 30.2%", sub: "FY25 · 9M 26", isRed: true },
  { label: "OWNERS", value: "84% REPEAT", sub: "2028 order book" },
];

interface RoughPathSpec {
  d: string;
  stroke: string;
  strokeWidth: number;
  fill: string;
}

function toPaths(
  drawable: ReturnType<ReturnType<typeof rough.generator>["path"]>,
  fallbackStroke: string,
  fallbackWidth: number,
): RoughPathSpec[] {
  const gen = rough.generator();
  return gen.toPaths(drawable).map((s) => ({
    d: s.d,
    stroke: s.stroke === "none" ? "none" : s.stroke || fallbackStroke,
    strokeWidth: s.strokeWidth || fallbackWidth,
    fill: s.fill === "none" ? "none" : s.fill || "none",
  }));
}

export const UnitMarginLadderBoard: React.FC<UnitMarginLadderBoardProps> = ({
  sourceTag = "SEC FORM 20-F (RACE · TM) · FORM 10-K (F) · PORSCHE FY25",
  modelBadge = "UNIT-MARGIN LEDGER",
  headline = "Why Capping Factory Volume Beats Selling 9.6 Million Cars",
  leftHeader = "VOLUME VS. OPERATING MARGIN CURVE",
  leftBadge = "LOG VOLUME SCALE",
  capLineXNorm = 0.16,
  capLabel = "SUPPLY CAP (13.6K)",
  wedgeLabel = "SCARCITY PREMIUM",
  curveLabel = "MASS-OEM TRAP",
  xAxisLabel = "ANNUAL VEHICLES SHIPPED (10K → 10M)",
  yAxisLabel = "EBIT MARGIN %",
  curvePoints,
  rightHeader = "PER-CAR OPERATING PROFIT RECEIPT",
  rightBadge = "1 FERRARI = N CARS",
  ladderRows,
  metrics,
  stampLabel = "1 FERRARI = 67 TOYOTAS",
  stampSub = "113 FORDS (ADJ. EBIT)",
  footerLeft = "Artificial scarcity protects resale value, shifting profit from factory volume to per-unit pricing power.",
  footerRight = "TRACK 1 · SEC FORENSICS",
  cutoutSrc,
  startFrame = -18,
  stampFrame = 36,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surfaceName = useNbeSurface();
  const isInk = surfaceName === "ink";
  const isCrimson = surfaceName === "crimson";

  const isVertical = compact === "vertical";
  const isCompact = Boolean(compact);
  const boardW = width ?? (isVertical ? 760 : isCompact ? 1160 : 1620);

  const localFrame = frame - startFrame;
  const pts = curvePoints ?? (isVertical ? COMPACT_POINTS : DEFAULT_POINTS);
  const rows = ladderRows ?? (isVertical ? COMPACT_ROWS : DEFAULT_ROWS);
  const tiles = metrics ?? (isVertical ? COMPACT_METRICS : DEFAULT_METRICS);

  // Strict 3-color Ink / Cream / Signal Red tokens (zero cyanotype blue, zero 2D gold)
  const bgCard = isInk ? "#181B22" : isCrimson ? "#8F140E" : NBE_COLORS.paper;
  const bgInner = isInk ? "#13161C" : isCrimson ? "#7A100B" : "#F3F1EA";
  const borderInk = isInk ? "rgba(250,250,247,0.82)" : isCrimson ? "rgba(250,250,247,0.86)" : NBE_COLORS.ink;
  const inkText = isInk || isCrimson ? NBE_COLORS.paper : NBE_COLORS.ink;
  const mutedText = isInk ? "rgba(250,250,247,0.72)" : isCrimson ? "rgba(250,250,247,0.8)" : NBE_COLORS.muted;
  const redAccent = isInk ? NBE_SURFACES.ink.accentText : isCrimson ? "#FAFAF7" : NBE_COLORS.red;
  const redSolidFill = isCrimson ? "#111111" : NBE_COLORS.red;
  const redInkOnSolid = NBE_COLORS.paper;
  const subtleGrid = isInk ? "rgba(250,250,247,0.12)" : isCrimson ? "rgba(250,250,247,0.16)" : "rgba(17,17,17,0.11)";

  // Chart SVG dimensions
  const svgW = isVertical ? 700 : 690;
  const svgH = isVertical ? 268 : 396;
  const padL = isVertical ? 64 : 70;
  const padR = 26;
  const padT = isVertical ? 48 : 56;
  const padB = isVertical ? 46 : 54;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const toX = (t: number) => padL + t * plotW;
  const toY = (v: number) => padT + (1 - v) * plotH;

  // Memoize ALL roughjs drawables before render
  const {
    axisPaths,
    capLinePaths,
    wedgePaths,
    massCurvePaths,
    scarcityArcPaths,
    mappedPts,
    massCurveEnd,
  } = useMemo(() => {
    const gen = rough.generator();
    const xAxis = gen.line(padL, padT + plotH, padL + plotW, padT + plotH, {
      stroke: borderInk,
      strokeWidth: 2.4,
      roughness: 0.9,
      seed: 381,
    });
    const yAxis = gen.line(padL, padT, padL, padT + plotH, {
      stroke: borderInk,
      strokeWidth: 2.4,
      roughness: 0.9,
      seed: 382,
    });

    const capX = toX(capLineXNorm);
    const capLine = gen.line(capX, padT + 6, capX, padT + plotH, {
      stroke: redAccent,
      strokeWidth: 2.4,
      roughness: 0.7,
      strokeLineDash: [8, 6],
      seed: 383,
    });

    // Scarcity premium wedge on left side of Supply Cap
    const heroPt = pts.find((p) => p.isHeroRed) ?? pts[0];
    const wedgePoly: [number, number][] = [
      [padL + 4, toY(0.24)],
      [padL + 4, toY(heroPt.yNorm + 0.03)],
      [capX, toY(heroPt.yNorm - 0.05)],
      [capX, toY(0.24)],
    ];
    const wedge = gen.polygon(wedgePoly, {
      stroke: "none",
      fill: redAccent,
      fillStyle: "hachure",
      hachureAngle: -42,
      hachureGap: 10,
      fillWeight: 1.5,
      roughness: 1.0,
      seed: 384,
    });

    // Smooth curve connecting scarcity peak down into mass-OEM trough
    const sorted = [...pts].sort((a, b) => a.xNorm - b.xNorm);
    const mapped = sorted.map((p) => ({
      ...p,
      cx: toX(p.xNorm),
      cy: toY(p.yNorm),
    }));

    const scarcityPts: [number, number][] = [
      [toX(heroPt.xNorm), toY(heroPt.yNorm)],
      [toX(0.22), toY(0.54)],
      [toX(0.32), toY(0.24)],
      [toX(0.42), toY(0.11)],
    ];
    const massPts: [number, number][] = [
      [toX(0.42), toY(0.11)],
      [toX(0.58), toY(0.15)],
      [toX(0.72), toY(0.2)],
      [toX(0.91), toY(0.34)],
    ];

    const scarcityArc = gen.curve(scarcityPts, {
      stroke: redAccent,
      strokeWidth: 4.2,
      roughness: 0.85,
      seed: 385,
    });
    const massCurve = gen.curve(massPts, {
      stroke: borderInk,
      strokeWidth: 2.8,
      roughness: 0.8,
      strokeLineDash: [9, 6],
      seed: 386,
    });

    return {
      axisPaths: [...toPaths(xAxis, borderInk, 2.4), ...toPaths(yAxis, borderInk, 2.4)],
      capLinePaths: toPaths(capLine, redAccent, 2.4),
      wedgePaths: toPaths(wedge, redAccent, 1.5),
      scarcityArcPaths: toPaths(scarcityArc, redAccent, 4.2),
      massCurvePaths: toPaths(massCurve, borderInk, 2.8),
      mappedPts: mapped,
      massCurveEnd: massPts[massPts.length - 1],
    };
  }, [svgW, svgH, padL, padT, plotW, plotH, capLineXNorm, pts, borderInk, redAccent]);

  // Pre-compute roughjs horizontal profit bars
  const barW = isVertical ? 654 : 644;
  const barH = isVertical ? 18 : 26;
  const barGeoms = useMemo(() => {
    const gen = rough.generator();
    return rows.map((row, idx) => {
      const fillW = Math.max(26, Math.round((row.barPct / 100) * barW));
      const strokeColor = row.isHeroRed ? redAccent : borderInk;
      const rect = gen.rectangle(2, 2, fillW - 4, barH - 4, {
        stroke: strokeColor,
        strokeWidth: 2,
        fill: strokeColor,
        fillStyle: row.isHeroRed ? "cross-hatch" : "hachure",
        hachureGap: row.isHeroRed ? 6 : 8,
        hachureAngle: -45,
        fillWeight: row.isHeroRed ? 1.8 : 1.3,
        roughness: 0.88,
        seed: 390 + idx * 11,
      });
      return {
        fillW,
        paths: toPaths(rect, strokeColor, 2),
      };
    });
  }, [rows, barW, barH, redAccent, borderInk]);

  const curveReveal = interpolate(localFrame, [4, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wedgeOpacity = interpolate(localFrame, [14, 30], [0, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampProg = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const stampScale = interpolate(stampProg, [0, 1], [1.4, 1]);
  const stampOpacity = interpolate(frame - stampFrame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clipW = padL + curveReveal * (plotW + padR);
  const capX = toX(capLineXNorm);

  return (
    <div
      style={{
        width: boardW,
        backgroundColor: bgCard,
        border: `2.5px solid ${borderInk}`,
        boxShadow: isInk ? "none" : "10px 10px 0px rgba(17,17,17,0.14)",
        padding: isVertical ? "14px 18px 12px" : "24px 30px 22px",
        boxSizing: "border-box",
        position: "relative",
        color: inkText,
        fontFamily: NBE_FONTS.body,
      }}
    >
      {/* Top Header Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 14,
          paddingBottom: isVertical ? 10 : 14,
          borderBottom: `2px solid ${borderInk}`,
          marginBottom: isVertical ? 10 : 16,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
            <span
              style={{
                backgroundColor: redSolidFill,
                color: redInkOnSolid,
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 13,
                fontWeight: 900,
                letterSpacing: "0.06em",
                padding: isVertical ? "2px 8px" : "4px 10px",
              }}
            >
              {modelBadge}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 13,
                fontWeight: 700,
                color: mutedText,
                letterSpacing: "0.04em",
              }}
            >
              {sourceTag}
            </span>
          </div>
          <EditorialHeadlineReveal
            text={headline}
            startFrame={startFrame + 2}
            fontSize={isVertical ? 26 : 36}
            color={inkText}
            lineHeight={1.08}
          />
        </div>

        {cutoutSrc && !isVertical && (
          <div
            style={{
              width: 126,
              height: 76,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: bgInner,
              border: `1.5px solid ${borderInk}`,
              padding: 4,
            }}
          >
            <Img
              src={staticFile(cutoutSrc)}
              style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
            />
          </div>
        )}
      </div>

      {/* Main Content Grid (2-col 16:9 OR native unscaled stacked 9:16) */}
      <div
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          gap: isVertical ? 12 : 24,
          alignItems: "stretch",
        }}
      >
        {/* Left/Top Panel: Volume vs Margin Curve */}
        <div
          style={{
            flex: isVertical ? "none" : "0 0 47%",
            backgroundColor: bgInner,
            border: `1.5px solid ${borderInk}`,
            padding: isVertical ? "10px 12px 8px" : "14px 16px 12px",
            boxSizing: "border-box",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: isVertical ? 4 : 8,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 13,
                fontWeight: 900,
                letterSpacing: "0.06em",
                color: inkText,
              }}
            >
              {leftHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 12,
                fontWeight: 800,
                color: redAccent,
                border: `1.5px solid ${redAccent}`,
                padding: "2px 8px",
              }}
            >
              {leftBadge}
            </span>
          </div>

          <svg
            width={svgW}
            height={svgH}
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
          >
            <defs>
              <clipPath id="unit-margin-curve-clip">
                <rect x={0} y={0} width={clipW} height={svgH} />
              </clipPath>
            </defs>

            {/* Horizontal editorial margin gridlines (10%, 20%, 30%) */}
            {[
              { label: "30%", v: 0.9 },
              { label: "20%", v: 0.6 },
              { label: "10%", v: 0.3 },
              { label: "0%", v: 0.04 },
            ].map((tick) => {
              const ty = toY(tick.v);
              return (
                <g key={tick.label}>
                  <line
                    x1={padL}
                    y1={ty}
                    x2={padL + plotW}
                    y2={ty}
                    stroke={subtleGrid}
                    strokeWidth={1.2}
                    strokeDasharray="4 5"
                  />
                  <text
                    x={padL - 8}
                    y={ty + 4}
                    textAnchor="end"
                    fill={mutedText}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={isVertical ? 14 : 12}
                    fontWeight={700}
                  >
                    {tick.label}
                  </text>
                </g>
              );
            })}

            {/* Scarcity Premium Hachure Wedge */}
            <g opacity={wedgeOpacity}>
              {wedgePaths.map((p, i) => (
                <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
              ))}
            </g>

            {/* Vertical Supply Cap line */}
            {capLinePaths.map((p, i) => (
              <path
                key={i}
                d={p.d}
                stroke={p.stroke}
                strokeWidth={p.strokeWidth}
                fill="none"
                strokeDasharray="8 6"
              />
            ))}

            {/* Hand-drawn Axes */}
            {axisPaths.map((p, i) => (
              <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
            ))}

            {/* Curves clipped left-to-right */}
            <g clipPath="url(#unit-margin-curve-clip)">
              {scarcityArcPaths.map((p, i) => (
                <path key={`s-${i}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
              ))}
              {massCurvePaths.map((p, i) => (
                <path
                  key={`m-${i}`}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  fill="none"
                  strokeDasharray="9 6"
                />
              ))}
            </g>

            {/* Supply Cap Label Pill (anchored cleanly above the top of the dashed cap line — zero Porsche/Ferrari collision) */}
            <g transform={`translate(${Math.max(padL + 4, capX - (isVertical ? 82 : 76))}, ${padT - (isVertical ? 24 : 26)})`}>
              <rect
                x={0}
                y={-13}
                width={isVertical ? 196 : 168}
                height={isVertical ? 26 : 23}
                fill={bgCard}
                stroke={redAccent}
                strokeWidth={1.6}
              />
              <text
                x={isVertical ? 98 : 84}
                y={isVertical ? 5 : 3}
                textAnchor="middle"
                fill={redAccent}
                fontFamily={NBE_FONTS.mono}
                fontSize={isVertical ? 15 : 12}
                fontWeight={900}
              >
                {capLabel}
              </text>
            </g>

            {/* Scarcity Wedge Tag */}
            {!isVertical && (
              <g transform={`translate(${padL + 12}, ${toY(0.48)})`}>
                <rect x={0} y={-12} width={154} height={22} fill={bgCard} stroke={redAccent} strokeWidth={1.4} />
                <text x={8} y={3} fill={redAccent} fontFamily={NBE_FONTS.mono} fontSize={11.5} fontWeight={900}>
                  {wedgeLabel}
                </text>
              </g>
            )}

            {/* Mass OEM Trap Tag (high clear zone well above Toyota/Ford pills) */}
            <g transform={`translate(${massCurveEnd[0] - (isVertical ? 196 : 164)}, ${toY(0.84)})`}>
              <rect x={0} y={-13} width={isVertical ? 178 : 150} height={isVertical ? 26 : 23} fill={bgCard} stroke={borderInk} strokeWidth={1.5} />
              <text x={isVertical ? 89 : 75} y={isVertical ? 5 : 3} textAnchor="middle" fill={inkText} fontFamily={NBE_FONTS.mono} fontSize={isVertical ? 15 : 12} fontWeight={800}>
                {curveLabel}
              </text>
            </g>

            {/* Data Points + Solid Backing Pills (Zero Collision) */}
            {mappedPts.map((pt, idx) => {
              const dotOp = interpolate(localFrame, [8 + idx * 5, 16 + idx * 5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const lx = pt.cx + (pt.labelDx ?? 0);
              const ly = pt.cy + (pt.labelDy ?? -34);
              const pillW = isVertical ? 168 : 146;
              const pillH = isVertical ? 28 : 24;
              const accent = pt.isHeroRed ? redAccent : borderInk;
              return (
                <g key={pt.id} opacity={dotOp}>
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={pt.isHeroRed ? 8 : 6}
                    fill={pt.isHeroRed ? redSolidFill : bgCard}
                    stroke={accent}
                    strokeWidth={2.5}
                  />
                  <rect
                    x={lx - pillW / 2}
                    y={ly - pillH / 2}
                    width={pillW}
                    height={pillH}
                    fill={pt.isHeroRed ? redSolidFill : bgCard}
                    stroke={accent}
                    strokeWidth={1.6}
                  />
                  <text
                    x={lx}
                    y={ly + (isVertical ? 5.5 : 4.5)}
                    textAnchor="middle"
                    fill={pt.isHeroRed ? redInkOnSolid : inkText}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={isVertical ? 16 : 12.5}
                    fontWeight={900}
                  >
                    {`${pt.label} ${pt.marginLabel}`}
                  </text>
                </g>
              );
            })}

            {/* Axis Titles */}
            <text
              x={padL + plotW / 2}
              y={svgH - 8}
              textAnchor="middle"
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 15 : 12}
              fontWeight={800}
              letterSpacing="0.04em"
            >
              {xAxisLabel}
            </text>
            <text
              x={16}
              y={padT + plotH / 2}
              textAnchor="middle"
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 14 : 12}
              fontWeight={800}
              transform={`rotate(-90 16 ${padT + plotH / 2})`}
            >
              {yAxisLabel}
            </text>
          </svg>
        </div>

        {/* Right/Middle Panel: Per-Car Operating Profit Receipt Ladder */}
        <div
          style={{
            flex: 1,
            backgroundColor: bgInner,
            border: `1.5px solid ${borderInk}`,
            padding: isVertical ? "10px 14px" : "14px 18px",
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
              marginBottom: isVertical ? 8 : 10,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 13,
                fontWeight: 900,
                letterSpacing: "0.06em",
                color: inkText,
              }}
            >
              {rightHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 12,
                fontWeight: 800,
                color: mutedText,
              }}
            >
              {rightBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 10 : 14 }}>
            {rows.map((row, idx) => {
              const rowReveal = interpolate(localFrame, [6 + idx * 6, 18 + idx * 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const geom = barGeoms[idx];
              return (
                <div
                  key={row.code}
                  style={{
                    opacity: rowReveal,
                    padding: isVertical ? "7px 10px" : "9px 12px",
                    backgroundColor: bgCard,
                    border: `1.5px solid ${row.isHeroRed ? redAccent : borderInk}`,
                    borderLeft: `5px solid ${row.isHeroRed ? redSolidFill : borderInk}`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: isVertical ? 14 : 13,
                          fontWeight: 900,
                          color: row.isHeroRed ? redAccent : inkText,
                        }}
                      >
                        {row.label}
                      </span>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: isVertical ? 13 : 11.5,
                          fontWeight: 800,
                          color: mutedText,
                          border: `1px solid ${subtleGrid}`,
                          padding: "1px 6px",
                        }}
                      >
                        {row.volumeTag}
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: isVertical ? 15 : 14,
                          fontWeight: 900,
                          color: row.isHeroRed ? redInkOnSolid : inkText,
                          backgroundColor: row.isHeroRed ? redSolidFill : bgInner,
                          border: `1.5px solid ${row.isHeroRed ? redSolidFill : borderInk}`,
                          padding: "2px 8px",
                        }}
                      >
                        {row.valuePill}
                      </span>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: isVertical ? 14 : 12,
                          fontWeight: 900,
                          color: row.isHeroRed ? redAccent : mutedText,
                        }}
                      >
                        {row.ratioPill}
                      </span>
                    </div>
                  </div>

                  {/* Roughjs proportional profit bar */}
                  <div
                    style={{
                      width: "100%",
                      height: barH,
                      backgroundColor: bgInner,
                      border: `1px solid ${subtleGrid}`,
                      overflow: "hidden",
                      marginBottom: isVertical ? 3 : 4,
                    }}
                  >
                    <svg
                      width={barW}
                      height={barH}
                      viewBox={`0 0 ${barW} ${barH}`}
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        clipPath: `inset(0 ${Math.round((1 - rowReveal) * 100)}% 0 0)`,
                      }}
                    >
                      {geom.paths.map((p, pi) => (
                        <path key={pi} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
                      ))}
                    </svg>
                  </div>

                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: isVertical ? 16 : 13.5,
                      fontWeight: isVertical ? 700 : 600,
                      color: isVertical ? inkText : mutedText,
                      opacity: isVertical ? 0.88 : 1,
                      lineHeight: 1.24,
                    }}
                  >
                    {row.detail}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Slamming Red Verdict Stamp (zero row-text collision in both 16:9 and 9:16) */}
          {stampLabel && (
            isVertical ? (
              <div
                style={{
                  marginTop: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  backgroundColor: bgCard,
                  border: `2.5px solid ${redAccent}`,
                  padding: "6px 12px",
                  opacity: stampOpacity,
                  transform: `scale(${stampScale})`,
                }}
              >
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 900,
                    color: redAccent,
                    letterSpacing: "0.04em",
                  }}
                >
                  {stampLabel}
                </span>
                {stampSub && (
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: inkText,
                    }}
                  >
                    {stampSub}
                  </span>
                )}
              </div>
            ) : (
              <div
                style={{
                  position: "absolute",
                  right: 24,
                  top: 184,
                  transform: `rotate(-3deg) scale(${stampScale})`,
                  opacity: stampOpacity,
                  backgroundColor: bgCard,
                  border: `3px solid ${redAccent}`,
                  padding: "7px 14px",
                  boxShadow: "4px 4px 0px rgba(17,17,17,0.18)",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 900,
                    color: redAccent,
                    letterSpacing: "0.04em",
                    lineHeight: 1.05,
                  }}
                >
                  {stampLabel}
                </div>
                {stampSub && (
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      color: inkText,
                      marginTop: 2,
                    }}
                  >
                    {stampSub}
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>

      {/* Bottom 3-Column Settlement Tape */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: isVertical ? 8 : 14,
          marginTop: isVertical ? 10 : 16,
        }}
      >
        {tiles.map((tile, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: tile.isRed ? redSolidFill : bgInner,
              color: tile.isRed ? redInkOnSolid : inkText,
              border: `1.5px solid ${tile.isRed ? redSolidFill : borderInk}`,
              padding: isVertical ? "8px 10px" : "10px 14px",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 13 : 12,
                fontWeight: 800,
                letterSpacing: "0.05em",
                opacity: tile.isRed ? 0.92 : 0.72,
              }}
            >
              {tile.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: isVertical ? 22 : 28,
                fontWeight: 900,
                lineHeight: 1.1,
                marginTop: 2,
              }}
            >
              {tile.value}
            </div>
            {tile.sub && (
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: isVertical ? 13 : 11.5,
                  fontWeight: 700,
                  marginTop: 3,
                  opacity: tile.isRed ? 0.92 : 0.78,
                }}
              >
                {tile.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Strip */}
      {!isVertical && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 12,
            paddingTop: 10,
            borderTop: `1.5px solid ${subtleGrid}`,
            fontFamily: NBE_FONTS.mono,
            fontSize: 12,
            fontWeight: 700,
            color: mutedText,
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: redAccent, fontWeight: 900 }}>{footerRight}</span>
        </div>
      )}
    </div>
  );
};
