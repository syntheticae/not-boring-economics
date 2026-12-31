import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface ReboundRegimeRow {
  regimeCode: string;
  label: string;
  tag: string;
  detail: string;
  barPct: number;
  valuePill: string;
  isHeroRed?: boolean;
}

export interface ReboundMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface ReboundElasticityBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftHeader?: string;
  leftBadge?: string;
  formulaText?: string;
  naiveLabel?: string;
  actualLabel?: string;
  baselineLabel?: string;
  surplusLabel?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  rightHeader?: string;
  rightBadge?: string;
  regimeRows?: ReboundRegimeRow[];
  metrics?: ReboundMetricTile[];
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

const DEFAULT_REGIMES: ReboundRegimeRow[] = [
  {
    regimeCode: "|Ed| < 1",
    label: "1. INELASTIC · SATIATED TASK",
    tag: "NET SAVINGS",
    detail: "US fridges cut load -75% (1,800 → 450 kWh/yr); household direct rebound stays 5%–30%",
    barPct: 28,
    valuePill: "5%–30% REBOUND",
  },
  {
    regimeCode: "|Ed| = 1",
    label: "2. UNIT ELASTIC · BREAKEVEN",
    tag: "ZERO NET",
    detail: "Lower cost per unit induces proportional extra usage, erasing engineering savings to zero",
    barPct: 58,
    valuePill: "100% OFFSET",
  },
  {
    regimeCode: "|Ed| > 1",
    label: "3. ELASTIC · GENERAL-PURPOSE INPUT",
    tag: "JEVONS BACKFIRE",
    detail: "10× leaner unit cost unlocks new workflows: UK coal +12×, AI data centers 415 → 945 TWh",
    barPct: 96,
    valuePill: ">100% SURGE",
    isHeroRed: true,
  },
];

const COMPACT_REGIMES: ReboundRegimeRow[] = [
  {
    regimeCode: "|Ed| < 1",
    label: "INELASTIC (FRIDGES)",
    tag: "NET SAVINGS",
    detail: "Satiated cold storage: -75% kWh, 5%–30% rebound",
    barPct: 28,
    valuePill: "SAVES POWER",
  },
  {
    regimeCode: "|Ed| = 1",
    label: "UNIT ELASTIC",
    tag: "BREAKEVEN",
    detail: "Extra usage offsets 100% of efficiency gains",
    barPct: 58,
    valuePill: "ZERO NET",
  },
  {
    regimeCode: "|Ed| > 1",
    label: "ELASTIC (STEAM / AI)",
    tag: "BACKFIRE",
    detail: "New uses explode demand: coal 12×, DC 945 TWh",
    barPct: 96,
    valuePill: "BURNS MORE",
    isHeroRed: true,
  },
];

const DEFAULT_METRICS: ReboundMetricTile[] = [
  { label: "SATIATED REBOUND", value: "5%–30%", sub: "Mature appliances, heat & cars (Gillingham / Sorrell)" },
  { label: "BACKFIRE CONDITION", value: "|Ed| > 1.0", sub: "Efficiency elasticity η(E) = |Ed| - 1 > 0", isRed: true },
  { label: "HISTORICAL SURGE", value: "12× → 25,000×", sub: "England coal energy · UK light output · AI grid" },
];

const COMPACT_METRICS: ReboundMetricTile[] = [
  { label: "HOUSEHOLD REBOUND", value: "5%–30%", sub: "Net savings win" },
  { label: "BACKFIRE LINE", value: "|Ed| > 1", sub: "η(E) = |Ed| - 1", isRed: true },
  { label: "COAL / AI SURGE", value: "12× / 2.3×", sub: "1850s · 2030 IEA" },
];

interface RoughPathSpec {
  d: string;
  stroke: string;
  strokeWidth: number;
  fill: string;
  fillOpacity?: number;
}

function drawToPaths(
  drawable: ReturnType<ReturnType<typeof rough.generator>["path"]>,
  fallbackStroke: string,
  fallbackWidth: number,
): RoughPathSpec[] {
  const gen = rough.generator();
  const sets = gen.toPaths(drawable);
  return sets.map((s) => ({
    d: s.d,
    stroke: s.stroke === "none" ? "none" : s.stroke || fallbackStroke,
    strokeWidth: s.strokeWidth || fallbackWidth,
    fill: s.fill === "none" ? "none" : s.fill || "none",
  }));
}

export const ReboundElasticityBoard: React.FC<ReboundElasticityBoardProps> = ({
  sourceTag = "SORRELL (2009) · GILLINGHAM ET AL. (2013/16) · JEVONS (1865)",
  modelBadge = "ELASTICITY AUDIT",
  headline = "Why Efficiency Shrinks Some Bills — and Blows Up Others",
  leftHeader = "NAIVE FORECAST VS. JEVONS BACKFIRE CURVE",
  leftBadge = "η(E) = |Ed| - 1",
  formulaText = "EFFICIENCY = PRICE CUT: Ps = Pe / ε",
  naiveLabel = "NAIVE (-90%)",
  actualLabel = "ACTUAL (|Ed| > 1)",
  baselineLabel = "100% BASELINE",
  surplusLabel = "REBOUND SURPLUS",
  xAxisLabel = "ENGINEERING EFFICIENCY (1× → 10×)",
  yAxisLabel = "TOTAL DEMAND",
  rightHeader = "3-REGIME ELASTICITY LEDGER",
  rightBadge = "EMPIRICAL SPLIT",
  regimeRows,
  metrics,
  stampLabel = "BACKFIRE > 100%",
  stampSub = "WHEN |Ed| > 1",
  footerLeft = "Efficiency cuts unit cost; price elasticity decides total consumption.",
  footerRight = "TRACK 3 · FORMAL MECHANISM",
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
  const boardW = width ?? (isVertical ? 776 : isCompact ? 1160 : 1620);

  const localFrame = frame - startFrame;
  const rows = regimeRows ?? (isVertical ? COMPACT_REGIMES : DEFAULT_REGIMES);
  const tiles = metrics ?? (isVertical ? COMPACT_METRICS : DEFAULT_METRICS);

  // Strict 3-color Ink / Cream / Red palette tokens (ZERO green, ZERO blue, ZERO 2D gold)
  const bgCard = isInk ? "#181B22" : isCrimson ? "#8F140E" : NBE_COLORS.paper;
  const bgInner = isInk ? "#13161C" : isCrimson ? "#7A100B" : "#F3F1EA";
  const borderInk = isInk ? "rgba(250,250,247,0.82)" : isCrimson ? "rgba(250,250,247,0.85)" : NBE_COLORS.ink;
  const inkText = isInk || isCrimson ? NBE_COLORS.paper : NBE_COLORS.ink;
  const mutedText = isInk ? "rgba(250,250,247,0.68)" : isCrimson ? "rgba(250,250,247,0.78)" : NBE_COLORS.muted;
  const redAccent = isInk ? NBE_SURFACES.ink.accentText : isCrimson ? "#FAFAF7" : NBE_COLORS.red;
  const redSolidFill = isCrimson ? "#111111" : NBE_COLORS.red;
  const redInkOnSolid = NBE_COLORS.paper;
  const subtleGrid = isInk ? "rgba(250,250,247,0.12)" : isCrimson ? "rgba(250,250,247,0.16)" : "rgba(17,17,17,0.11)";

  // Chart SVG dimensions
  const svgW = isVertical ? 710 : 690;
  const svgH = isVertical ? 248 : 386;
  const padL = isVertical ? 64 : 72;
  const padR = 28;
  const padT = isVertical ? 44 : 52;
  const padB = isVertical ? 44 : 56;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const toX = (t: number) => padL + t * plotW;
  const toY = (v: number) => padT + (1 - v) * plotH; // v in [0..1], baseline at 0.44

  const baseYVal = 0.44;
  const baseY = toY(baseYVal);

  // Sample points for Naive (-90%) and Actual Backfire (|E| > 1) curves
  const { naivePts, actualPts, polyStr, hachurePaths, axisPaths, actualStrokePaths, naiveStrokePaths } = useMemo(() => {
    const steps = 16;
    const nPts: [number, number][] = [];
    const aPts: [number, number][] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      // Naive curve decays smoothly from 0.44 -> 0.08
      const nv = baseYVal * Math.pow(0.18, Math.pow(t, 0.82));
      // Backfire curve surges smoothly from 0.44 -> 0.92
      const av = baseYVal + 0.48 * Math.pow(t, 1.32);
      nPts.push([toX(t), toY(nv)]);
      aPts.push([toX(t), toY(av)]);
    }

    const gen = rough.generator();
    const closedPoly: [number, number][] = [...aPts, ...[...nPts].reverse()];
    const hachure = gen.polygon(closedPoly, {
      stroke: "none",
      fill: redAccent,
      fillStyle: "hachure",
      hachureAngle: -42,
      hachureGap: 11,
      fillWeight: 1.6,
      roughness: 1.1,
      seed: 371,
    });

    const xAxis = gen.line(padL, padT + plotH, padL + plotW, padT + plotH, {
      stroke: borderInk,
      strokeWidth: 2.4,
      roughness: 0.9,
      seed: 372,
    });
    const yAxis = gen.line(padL, padT, padL, padT + plotH, {
      stroke: borderInk,
      strokeWidth: 2.4,
      roughness: 0.9,
      seed: 373,
    });

    const actualCurve = gen.curve(aPts, {
      stroke: redAccent,
      strokeWidth: 4.5,
      roughness: 0.85,
      seed: 374,
    });
    const naiveCurve = gen.curve(nPts, {
      stroke: borderInk,
      strokeWidth: 2.8,
      roughness: 0.75,
      strokeLineDash: [9, 7],
      seed: 375,
    });

    const dPoly =
      "M " +
      closedPoly.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ") +
      " Z";

    return {
      naivePts: nPts,
      actualPts: aPts,
      polyStr: dPoly,
      hachurePaths: drawToPaths(hachure, redAccent, 1.5),
      axisPaths: [...drawToPaths(xAxis, borderInk, 2.4), ...drawToPaths(yAxis, borderInk, 2.4)],
      actualStrokePaths: drawToPaths(actualCurve, redAccent, 4.5),
      naiveStrokePaths: drawToPaths(naiveCurve, borderInk, 2.8),
    };
  }, [svgW, svgH, padL, padT, plotW, plotH, borderInk, redAccent]);

  // Pre-compute roughjs bar rects for the 3 regimes
  const barW = isVertical ? 660 : 650;
  const barH = isVertical ? 18 : 30;
  const barGeoms = useMemo(() => {
    const gen = rough.generator();
    return rows.map((row, idx) => {
      const fillW = Math.max(24, Math.round((row.barPct / 100) * barW));
      const strokeColor = row.isHeroRed ? redAccent : borderInk;
      const rect = gen.rectangle(2, 2, fillW - 4, barH - 4, {
        stroke: strokeColor,
        strokeWidth: 2,
        fill: strokeColor,
        fillStyle: row.isHeroRed ? "cross-hatch" : "hachure",
        hachureGap: row.isHeroRed ? 6 : 8,
        hachureAngle: -45,
        fillWeight: row.isHeroRed ? 1.8 : 1.3,
        roughness: 0.9,
        seed: 380 + idx * 7,
      });
      return {
        fillW,
        paths: drawToPaths(rect, strokeColor, 2),
      };
    });
  }, [rows, barW, barH, redAccent, borderInk]);

  // Smooth spring animations (pre-settled when startFrame < 0)
  const curveReveal = interpolate(localFrame, [4, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hachureOpacity = interpolate(localFrame, [16, 32], [0, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampProg = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const stampScale = interpolate(stampProg, [0, 1], [1.45, 1]);
  const stampOpacity = interpolate(frame - stampFrame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clipW = padL + curveReveal * (plotW + padR);
  const actualEnd = actualPts[actualPts.length - 1];
  const naiveEnd = naivePts[naivePts.length - 1];
  const midX = toX(0.58);
  const midY = (toY(0.71) + toY(0.18)) / 2;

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
          paddingBottom: isVertical ? 10 : 16,
          borderBottom: `2px solid ${borderInk}`,
          marginBottom: isVertical ? 10 : 18,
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
                letterSpacing: "0.03em",
              }}
            >
              {sourceTag}
            </span>
          </div>
          <EditorialHeadlineReveal
            text={headline}
            startFrame={Math.max(0, startFrame)}
            fontSize={isVertical ? 26 : 36}
            color={inkText}
          />
        </div>

        {cutoutSrc && !isVertical && (
          <div
            style={{
              width: 82,
              height: 82,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: bgInner,
              border: `1.5px solid ${borderInk}`,
              padding: 6,
            }}
          >
            <Img
              src={staticFile(cutoutSrc)}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        )}
      </div>

      {/* Main Split: 16:9 Side-by-Side | 9:16 Stacked Vertical */}
      <div
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          gap: isVertical ? 18 : 24,
          alignItems: "stretch",
        }}
      >
        {/* LEFT / TOP PANEL: roughjs Naive vs Backfire Curve */}
        <div
          style={{
            flex: isVertical ? "none" : "0 0 47%",
            backgroundColor: bgInner,
            border: `1.5px solid ${borderInk}`,
            padding: isVertical ? "14px 16px 12px" : "16px 18px 14px",
            boxSizing: "border-box",
            position: "relative",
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
                fontSize: isVertical ? 15 : 14,
                fontWeight: 900,
                letterSpacing: "0.05em",
                color: inkText,
              }}
            >
              {leftHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 14,
                fontWeight: 900,
                color: redAccent,
                backgroundColor: bgCard,
                border: `1.5px solid ${redAccent}`,
                padding: "3px 9px",
                whiteSpace: "nowrap",
              }}
            >
              {leftBadge}
            </span>
          </div>

          <svg
            width="100%"
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ display: "block", overflow: "visible" }}
          >
            <defs>
              <clipPath id="rebound-curve-reveal">
                <rect x={0} y={0} width={clipW} height={svgH} />
              </clipPath>
            </defs>

            {/* Horizontal subtle reference ticks */}
            {[0.2, 0.68, 0.92].map((lvl, idx) => (
              <line
                key={idx}
                x1={padL}
                y1={toY(lvl)}
                x2={padL + plotW}
                y2={toY(lvl)}
                stroke={subtleGrid}
                strokeWidth={1.2}
                strokeDasharray="4 5"
              />
            ))}

            {/* 100% Baseline */}
            <line
              x1={padL}
              y1={baseY}
              x2={padL + plotW}
              y2={baseY}
              stroke={mutedText}
              strokeWidth={1.8}
              strokeDasharray="8 6"
            />

            {/* Formula pill tucked cleanly top-left inside plot */}
            <rect
              x={padL + 10}
              y={padT - 34}
              width={298}
              height={24}
              fill={bgCard}
              stroke={borderInk}
              strokeWidth={1.2}
            />
            <text
              x={padL + 20}
              y={padT - 17}
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={13}
              fontWeight={800}
            >
              {formulaText}
            </text>

            {/* Rebound Surplus Fill + roughjs hachure */}
            <g clipPath="url(#rebound-curve-reveal)">
              <path d={polyStr} fill={redAccent} fillOpacity={hachureOpacity * 0.42} />
              {hachurePaths.map((p, i) => (
                <path
                  key={`h-${i}`}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  strokeOpacity={Math.min(0.65, hachureOpacity * 2.4)}
                  fill="none"
                />
              ))}

              {/* Naive Forecast Curve */}
              {naiveStrokePaths.map((p, i) => (
                <path
                  key={`n-${i}`}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  strokeDasharray="9 7"
                  fill="none"
                />
              ))}

              {/* Actual Backfire Curve */}
              {actualStrokePaths.map((p, i) => (
                <path
                  key={`a-${i}`}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  fill="none"
                />
              ))}
            </g>

            {/* Axes */}
            {axisPaths.map((p, i) => (
              <path key={`ax-${i}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
            ))}

            {/* 100% Baseline solid backing pill (rendered in foreground at open right-middle channel — zero curve overlap) */}
            <rect
              x={padL + plotW - 144}
              y={baseY - 11}
              width={136}
              height={22}
              fill={bgCard}
              stroke={mutedText}
              strokeWidth={1.2}
            />
            <text
              x={padL + plotW - 76}
              y={baseY + 4}
              textAnchor="middle"
              fill={mutedText}
              fontFamily={NBE_FONTS.mono}
              fontSize={13}
              fontWeight={800}
            >
              {baselineLabel}
            </text>

            {/* Solid-backed non-colliding endpoint pills */}
            {curveReveal > 0.72 && (
              <>
                {/* Rebound Surplus center pill */}
                <rect
                  x={midX - 88}
                  y={midY - 14}
                  width={176}
                  height={28}
                  fill={bgCard}
                  stroke={redAccent}
                  strokeWidth={1.6}
                />
                <text
                  x={midX}
                  y={midY + 5}
                  textAnchor="middle"
                  fill={redAccent}
                  fontFamily={NBE_FONTS.mono}
                  fontSize={14}
                  fontWeight={900}
                >
                  {surplusLabel}
                </text>

                {/* Actual Backfire endpoint dot + pill (top-right, cleanly separated) */}
                <circle cx={actualEnd[0]} cy={actualEnd[1]} r={6.5} fill={redAccent} stroke={bgCard} strokeWidth={2} />
                <rect
                  x={actualEnd[0] - 164}
                  y={actualEnd[1] - 36}
                  width={162}
                  height={28}
                  fill={redSolidFill}
                  stroke={borderInk}
                  strokeWidth={1.4}
                />
                <text
                  x={actualEnd[0] - 83}
                  y={actualEnd[1] - 17}
                  textAnchor="middle"
                  fill={redInkOnSolid}
                  fontFamily={NBE_FONTS.mono}
                  fontSize={14}
                  fontWeight={900}
                >
                  {actualLabel}
                </text>

                {/* Naive Forecast endpoint dot + pill (bottom-right, cleanly separated) */}
                <circle cx={naiveEnd[0]} cy={naiveEnd[1]} r={5.5} fill={borderInk} stroke={bgCard} strokeWidth={2} />
                <rect
                  x={naiveEnd[0] - 150}
                  y={naiveEnd[1] - 34}
                  width={148}
                  height={26}
                  fill={bgCard}
                  stroke={borderInk}
                  strokeWidth={1.4}
                />
                <text
                  x={naiveEnd[0] - 76}
                  y={naiveEnd[1] - 16}
                  textAnchor="middle"
                  fill={inkText}
                  fontFamily={NBE_FONTS.mono}
                  fontSize={14}
                  fontWeight={900}
                >
                  {naiveLabel}
                </text>
              </>
            )}

            {/* Axis Labels */}
            <text
              x={padL + plotW / 2}
              y={svgH - 14}
              textAnchor="middle"
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={14}
              fontWeight={800}
              letterSpacing="0.06em"
            >
              {xAxisLabel}
            </text>
            <text
              x={22}
              y={padT + plotH / 2}
              textAnchor="middle"
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={14}
              fontWeight={800}
              letterSpacing="0.06em"
              transform={`rotate(-90 22 ${padT + plotH / 2})`}
            >
              {yAxisLabel}
            </text>
          </svg>
        </div>

        {/* RIGHT / BOTTOM PANEL: 3-Regime Price Elasticity Ledger */}
        <div
          style={{
            flex: 1,
            backgroundColor: bgInner,
            border: `1.5px solid ${borderInk}`,
            padding: isVertical ? "14px 16px 14px" : "16px 20px 16px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 12 : 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 14,
                fontWeight: 900,
                letterSpacing: "0.05em",
                color: inkText,
              }}
            >
              {rightHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 13,
                fontWeight: 800,
                color: mutedText,
              }}
            >
              {rightBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 12 : 14, flex: 1 }}>
            {rows.map((row, idx) => {
              const rowDelay = 6 + idx * 7;
              const barGrow = interpolate(localFrame, [rowDelay, rowDelay + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const geom = barGeoms[idx];
              const isHero = Boolean(row.isHeroRed);
              return (
                <div
                  key={row.regimeCode}
                  style={{
                    backgroundColor: bgCard,
                    border: isHero ? `2px solid ${redAccent}` : `1.5px solid ${borderInk}`,
                    padding: isVertical ? "11px 14px" : "12px 15px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 5,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 9, minWidth: 0 }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: isVertical ? 15 : 14,
                          fontWeight: 900,
                          backgroundColor: isHero ? redSolidFill : inkText,
                          color: isHero ? redInkOnSolid : bgCard,
                          padding: "2px 8px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.regimeCode}
                      </span>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: isVertical ? 15 : 14,
                          fontWeight: 900,
                          color: isHero ? redAccent : inkText,
                          letterSpacing: "0.02em",
                        }}
                      >
                        {row.label}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 14 : 13,
                        fontWeight: 900,
                        color: isHero ? redInkOnSolid : inkText,
                        backgroundColor: isHero ? redSolidFill : bgInner,
                        border: `1.5px solid ${isHero ? redAccent : borderInk}`,
                        padding: "3px 9px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.valuePill}
                    </span>
                  </div>

                  {/* RoughJS Animated Bar Track */}
                  <div
                    style={{
                      width: "100%",
                      height: barH,
                      backgroundColor: bgInner,
                      border: `1px solid ${subtleGrid}`,
                      overflow: "hidden",
                      marginBottom: 6,
                    }}
                  >
                    <svg
                      width="100%"
                      height={barH}
                      viewBox={`0 0 ${barW} ${barH}`}
                      preserveAspectRatio="none"
                      style={{ display: "block" }}
                    >
                      <g transform={`scale(${barGrow}, 1)`}>
                        {geom.paths.map((p, pi) => (
                          <path
                            key={pi}
                            d={p.d}
                            stroke={p.stroke}
                            strokeWidth={p.strokeWidth}
                            fill={p.fill}
                          />
                        ))}
                      </g>
                    </svg>
                  </div>

                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: isVertical ? 15 : 14,
                      fontWeight: 600,
                      color: mutedText,
                      lineHeight: 1.25,
                    }}
                  >
                    {row.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom 3-Metric Settlement Tape */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: isVertical ? 10 : 14,
          marginTop: isVertical ? 14 : 16,
        }}
      >
        {tiles.map((t, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: bgInner,
              border: t.isRed ? `2px solid ${redAccent}` : `1.5px solid ${borderInk}`,
              padding: isVertical ? "10px 12px" : "11px 16px",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 14 : 13,
                fontWeight: 800,
                color: mutedText,
                letterSpacing: "0.05em",
              }}
            >
              {t.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: isVertical ? 26 : 30,
                fontWeight: 900,
                color: t.isRed ? redAccent : inkText,
                lineHeight: 1.1,
                marginTop: 2,
              }}
            >
              {t.value}
            </div>
            {t.sub && (
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: isVertical ? 14 : 13,
                  fontWeight: 600,
                  color: mutedText,
                  marginTop: 3,
                  lineHeight: 1.2,
                }}
              >
                {t.sub}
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
          marginTop: 12,
          paddingTop: 10,
          borderTop: `1.5px dashed ${subtleGrid}`,
          fontFamily: NBE_FONTS.mono,
          fontSize: isVertical ? 14 : 13,
          fontWeight: 700,
          color: mutedText,
        }}
      >
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>

      {/* Slamming Editorial Stamp (positioned cleanly bottom-left of right ledger header or top-right above border without colliding) */}
      {stampOpacity > 0.01 && !isVertical && (
        <div
          style={{
            position: "absolute",
            top: 18,
            right: cutoutSrc ? 128 : 34,
            opacity: stampOpacity,
            transform: `rotate(-4deg) scale(${stampScale})`,
            border: `3.5px solid ${redAccent}`,
            backgroundColor: bgCard,
            padding: "6px 14px",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 17,
              fontWeight: 900,
              color: redAccent,
              letterSpacing: "0.08em",
              lineHeight: 1.05,
            }}
          >
            {stampLabel}
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              color: inkText,
              letterSpacing: "0.06em",
              textAlign: "center",
              marginTop: 2,
            }}
          >
            {stampSub}
          </div>
        </div>
      )}
    </div>
  );
};
