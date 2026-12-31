import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface CapacityCompareRow {
  label: string;
  tag: string;
  detail: string;
  barPct: number;
  isHeroRed?: boolean;
}

export interface CapacityMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface OversoldCapacityGridBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  gridHeader?: string;
  gridBadge?: string;
  /** Number of highlighted active-capacity dots out of 100 (e.g. 4 = ~4.2% floor capacity). */
  activeDots?: number;
  activeLegend?: string;
  sleepingLegend?: string;
  densityFormulaLabel?: string;
  densityFormulaValue?: string;
  conduitTopLabel?: string;
  conduitCenterBadge?: string;
  conduitBottomLabel?: string;
  rightHeader?: string;
  rightBadge?: string;
  compareRows?: CapacityCompareRow[];
  metrics?: CapacityMetricTile[];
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

const DEFAULT_COMPARE_ROWS: CapacityCompareRow[] = [
  {
    label: "100% ACTIVE FLOOR (TRADITIONAL)",
    tag: "CROWDED · HIGH WEAR",
    detail: "Treadmill waitlists, high maintenance & heavy staffing crush unit margins",
    barPct: 92,
  },
  {
    label: "LOW-USE OVERSELL MODEL (PLNT)",
    tag: "POSITIVE SELECTION",
    detail: "~7,182 avg members share 20,000 sq ft · near-zero wear + 87% ACH bank debit",
    barPct: 87,
    isHeroRed: true,
  },
];

const COMPACT_COMPARE_ROWS: CapacityCompareRow[] = [
  {
    label: "100% ACTIVE FLOOR",
    tag: "HIGH WEAR",
    detail: "Waitlists & maintenance squeeze unit margins",
    barPct: 92,
  },
  {
    label: "OVERSELL MODEL",
    tag: "POSITIVE SELECTION",
    detail: "Near-zero marginal wear + 87% ACH auto-draft",
    barPct: 87,
    isHeroRed: true,
  },
];

const DEFAULT_METRICS: CapacityMetricTile[] = [
  { label: "AVG MEMBERS / CLUB", value: "7,182", sub: "20.8M members ÷ 2,896 clubs (FY25 10-K)" },
  { label: "IF ALL SHOWED UP", value: "2.78 sq ft", sub: "20,000 sq ft box — smaller than a bath mat", isRed: true },
  { label: "DIRECT ACH DEBIT", value: "~87%", sub: "Drafts checking around 17th (92% corp clubs)" },
];

const COMPACT_METRICS: CapacityMetricTile[] = [
  { label: "AVG / CLUB", value: "7,182" },
  { label: "PER MEMBER", value: "2.78 sq ft", isRed: true },
  { label: "ACH DEBIT", value: "~87%" },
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
 * Reusable NbeSurfaceContext-aware Subscription Overselling & Utilization Breakage Board.
 * Visualizes a 10x10 physical floor-capacity dot matrix (active capacity vs sleeping-payer float),
 * a roughjs oversell-ratio conduit, and the unit-economics inversion comparison.
 * Supports 16:9 full mode, compact landscape, and stacked compact="vertical" 9:16 portrait mode.
 */
export const OversoldCapacityGridBoard: React.FC<OversoldCapacityGridBoardProps> = ({
  sourceTag = "PLNT FY2025 SEC FORM 10-K + NPR PLANET MONEY (2014) · CAPACITY OVERSELL MODEL",
  modelBadge = "SUBSCRIPTION OVERSELL",
  headline = "One 20,000 Sq Ft Floor. *7,182 Paying Members.*",
  gridHeader = "1. FLOOR CAPACITY MATRIX (100 BILLED MEMBERS)",
  gridBadge = "~4% FLOOR FIT",
  activeDots = 4,
  activeLegend = "PHYSICAL CAPACITY (~300 EST.)",
  sleepingLegend = "NON-ATTENDING PAYER FLOAT (~96%)",
  densityFormulaLabel = "FULL-ATTENDANCE DENSITY",
  densityFormulaValue = "2.78 SQ FT / MEMBER",
  conduitTopLabel = "OVERSELL RATIO",
  conduitCenterBadge = "~22×–24×",
  conduitBottomLabel = "UTILIZATION FLOAT",
  rightHeader = "2. MARGIN INVERSION MECHANIC",
  rightBadge = "LOW-USE ENGINE",
  compareRows,
  metrics,
  stampLabel = "PAID NOT TO GO",
  stampSub = "EMPTY MACHINES = MARGIN",
  footerLeft = "Selling one physical room 20×+ over works only when most monthly payers stay home",
  footerRight = "POSITIVE SELECTION",
  cutoutSrc = "media/ep35/gym_dumbbell_cutout.png",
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
  const neutralFill = isDark ? "rgba(250,250,247,0.72)" : isCrimson ? "rgba(255,255,255,0.82)" : "#1E2128";
  const dotIdleStroke = isDark ? "rgba(250,250,247,0.34)" : isCrimson ? "rgba(255,255,255,0.46)" : "rgba(17,17,17,0.34)";
  const dotIdleFill = isDark ? "rgba(250,250,247,0.10)" : isCrimson ? "rgba(255,255,255,0.14)" : "rgba(17,17,17,0.08)";

  const activeRows = compareRows ?? (isCompact ? COMPACT_COMPARE_ROWS : DEFAULT_COMPARE_ROWS);
  const activeMetrics = metrics ?? (isCompact ? COMPACT_METRICS : DEFAULT_METRICS);
  const boardWidth = width ?? (isVertical ? 940 : isCompact ? 920 : 1560);
  const clampedActive = Math.max(1, Math.min(30, Math.round(activeDots)));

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
    const barW = isVertical ? 760 : isCompact ? 320 : 500;
    const barH = isVertical ? 22 : isCompact ? 18 : 22;

    // 10x10 roughjs capacity dot matrix (100 cells = 100% of billed members)
    const cols = 10;
    const rows = isVertical ? 5 : 10;
    const totalCells = cols * rows;
    const scaledActive = isVertical ? Math.max(1, Math.round((clampedActive / 100) * totalCells)) : clampedActive;
    const cellW = isVertical ? 68 : isCompact ? 28 : 44;
    const cellH = isVertical ? 20 : isCompact ? 18 : 24;
    const gapX = isVertical ? 10 : isCompact ? 6 : 8;
    const gapY = isVertical ? 6 : isCompact ? 5 : 7;
    const svgW = cols * cellW + (cols - 1) * gapX + 8;
    const svgH = rows * cellH + (rows - 1) * gapY + 8;

    const gen = rough.generator();
    const cells: Array<{ key: number; isActive: boolean; paths: RoughPath[] }> = [];
    for (let idx = 0; idx < totalCells; idx++) {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const x = 4 + c * (cellW + gapX);
      const y = 4 + r * (cellH + gapY);
      const isActive = idx < scaledActive;
      const draw = gen.rectangle(x, y, cellW, cellH, {
        fill: isActive ? redSolid : dotIdleFill,
        fillStyle: isActive ? "solid" : "hachure",
        fillWeight: isActive ? 2.4 : 1.1,
        hachureGap: 6,
        roughness: isActive ? 1.1 : 0.75,
        stroke: isActive ? ink : dotIdleStroke,
        strokeWidth: isActive ? 2.0 : 1.15,
        seed: 3500 + idx,
      });
      cells.push({
        key: idx,
        isActive,
        paths: gen.toPaths(draw).map((p) => ({
          d: p.d,
          stroke: p.stroke && p.stroke !== "none" ? p.stroke : undefined,
          strokeWidth: p.strokeWidth,
          fill: p.fill && p.fill !== "none" ? p.fill : undefined,
        })),
      });
    }

    const rowBars = activeRows.map((row, idx) => {
      const fillW = Math.max(24, Math.round((row.barPct / 100) * barW));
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
            seed: 3610 + idx,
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

    return { svgW, svgH, cells, rowBars, conduitArrow };
  }, [isVertical, isCompact, clampedActive, activeRows, redSolid, dotIdleFill, dotIdleStroke, ink, neutralFill]);

  return (
    <div
      style={{
        width: boardWidth,
        backgroundColor: cardBg,
        border: `3px solid ${borderCol}`,
        borderTop: `8px solid ${redSolid}`,
        boxShadow: isDark ? "0 18px 42px rgba(0,0,0,0.42)" : "10px 10px 0px rgba(17,17,17,0.14)",
        padding: isVertical ? "14px 20px 12px" : isCompact ? "16px 20px 14px" : "22px 28px 18px",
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
            fontSize: isVertical ? 14 : isCompact ? 12 : 14,
            fontWeight: 700,
            letterSpacing: 1.0,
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
            fontSize: isVertical ? 14 : isCompact ? 12 : 13,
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
      <div style={{ marginTop: 8, marginBottom: isVertical ? 14 : isCompact ? 12 : 16 }}>
        <EditorialHeadlineReveal
          text={headline}
          startFrame={startFrame}
          durationFrames={12}
          fontSize={isVertical ? 40 : isCompact ? 32 : 42}
          fontWeight={800}
          lineHeight={1.06}
          color={ink}
          italicColor={redAccent}
        />
      </div>

      {/* Main Content Grid (stacked in vertical portrait mode, 3-column in 16:9) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : isCompact ? "1.02fr 1fr" : "1.06fr 154px 1.08fr",
          gap: isVertical ? 16 : isCompact ? 14 : 18,
          alignItems: "stretch",
        }}
      >
        {/* ZONE 1: Physical Capacity Dot-Matrix Grid */}
        <div
          style={{
            backgroundColor: innerBg,
            border: `2px solid ${borderCol}`,
            padding: isVertical ? "16px 18px" : isCompact ? "12px 14px" : "15px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 12 : 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : isCompact ? 12 : 14,
                fontWeight: 800,
                letterSpacing: 0.9,
                color: ink,
              }}
            >
              {gridHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 13 : isCompact ? 11 : 12,
                fontWeight: 800,
                color: "#FFFFFF",
                backgroundColor: redSolid,
                padding: "3px 9px",
                whiteSpace: "nowrap",
              }}
            >
              {gridBadge}
            </span>
          </div>

          <div
            style={{
              backgroundColor: cardBg,
              border: `1.5px solid ${subtleLine}`,
              padding: isVertical ? "12px 14px" : "10px 12px",
            }}
          >
            <svg
              width={roughAssets.svgW}
              height={roughAssets.svgH}
              viewBox={`0 0 ${roughAssets.svgW} ${roughAssets.svgH}`}
              style={{ display: "block", width: "100%", height: "auto" }}
            >
              {roughAssets.cells.map((cell) => (
                <g key={cell.key}>
                  {cell.paths.map((p, i) => (
                    <path
                      key={i}
                      d={p.d}
                      fill={p.fill ?? "none"}
                      stroke={p.stroke ?? "none"}
                      strokeWidth={p.strokeWidth ?? 1.2}
                    />
                  ))}
                </g>
              ))}
            </svg>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
                marginTop: 8,
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span style={{ width: 14, height: 14, backgroundColor: redSolid, border: `1.5px solid ${ink}`, display: "inline-block" }} />
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 13 : 11.5, fontWeight: 800, color: redAccent }}>
                  {activeLegend}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span style={{ width: 14, height: 14, backgroundColor: dotIdleFill, border: `1.5px solid ${dotIdleStroke}`, display: "inline-block" }} />
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 13 : 11.5, fontWeight: 700, color: muted }}>
                  {sleepingLegend}
                </span>
              </div>
            </div>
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
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 14 : 12, fontWeight: 700, color: muted }}>
              {densityFormulaLabel}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 16 : 14, fontWeight: 900, color: redAccent }}>
              {densityFormulaValue}
            </span>
          </div>
        </div>

        {/* CENTER CONDUIT (full 16:9 mode) */}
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
                fontSize: 16,
                fontWeight: 900,
                padding: "5px 12px",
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
                  width: 128,
                  height: 76,
                  objectFit: "contain",
                  marginTop: 4,
                  filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.22))",
                }}
              />
            )}
          </div>
        )}

        {/* ZONE 2: Margin Inversion Mechanic */}
        <div
          style={{
            backgroundColor: innerBg,
            border: `2px solid ${borderCol}`,
            padding: isVertical ? "16px 18px" : isCompact ? "12px 14px" : "15px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 12 : 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 15 : isCompact ? 12 : 14, fontWeight: 800, letterSpacing: 0.9, color: ink }}>
              {rightHeader}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 13 : isCompact ? 11 : 12, fontWeight: 700, color: redAccent, border: `1.5px solid ${redSolid}`, padding: "2px 8px" }}>
              {rightBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 12 : 10 }}>
            {activeRows.map((row, idx) => {
              const barData = roughAssets.rowBars[idx];
              return (
                <div
                  key={row.label}
                  style={{
                    border: row.isHeroRed ? `2px solid ${redSolid}` : `1.5px solid ${subtleLine}`,
                    backgroundColor: cardBg,
                    padding: isVertical ? "12px 14px" : isCompact ? "9px 11px" : "11px 14px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: isVertical ? 23 : isCompact ? 17 : 21,
                        fontWeight: 800,
                        color: row.isHeroRed ? redAccent : ink,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: isVertical ? 13 : 11.5,
                        fontWeight: 800,
                        backgroundColor: row.isHeroRed ? redSolid : trackBg,
                        color: row.isHeroRed ? "#FFFFFF" : ink,
                        padding: "3px 8px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.tag}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: isVertical ? 17 : isCompact ? 13 : 15,
                      color: muted,
                      marginBottom: 8,
                      lineHeight: 1.28,
                    }}
                  >
                    {row.detail}
                  </div>
                  <div style={{ backgroundColor: trackBg, height: barData.barH, width: "100%", overflow: "hidden" }}>
                    <svg
                      width={barData.barW}
                      height={barData.barH}
                      viewBox={`0 0 ${barData.barW} ${barData.barH}`}
                      preserveAspectRatio="none"
                      style={{ display: "block", width: "100%", height: "100%" }}
                    >
                      {barData.paths.map((p, i) => (
                        <path key={i} d={p.d} fill={p.fill ?? "none"} stroke={p.stroke ?? "none"} strokeWidth={p.strokeWidth ?? 1.5} />
                      ))}
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tilted Editorial Stamp parked cleanly at lower-right */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              paddingTop: 2,
              opacity: stampOp,
              transform: `scale(${interpolate(stampScale, [0, 1], [1.14, 1])}) rotate(-2.5deg)`,
              transformOrigin: "right center",
            }}
          >
            <div
              style={{
                border: `3px solid ${redSolid}`,
                backgroundColor: isDark ? "rgba(215,38,30,0.18)" : "rgba(215,38,30,0.08)",
                padding: isVertical ? "6px 14px" : "5px 14px",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: isVertical ? 20 : 18, fontWeight: 900, letterSpacing: 1.2, color: redAccent }}>
                {stampLabel}
              </span>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 13 : 12, fontWeight: 800, color: ink }}>
                · {stampSub}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Col Forensic Settlement Tape */}
      <div
        style={{
          marginTop: isVertical ? 14 : isCompact ? 12 : 16,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: isVertical ? 12 : isCompact ? 10 : 14,
        }}
      >
        {activeMetrics.map((m) => (
          <div
            key={m.label}
            style={{
              backgroundColor: innerBg,
              border: m.isRed ? `2px solid ${redSolid}` : `1.5px solid ${subtleLine}`,
              padding: isVertical ? "12px 14px" : isCompact ? "8px 10px" : "10px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 13 : 12, fontWeight: 700, color: muted }}>
              {m.label}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: isVertical ? 32 : isCompact ? 24 : 30,
                fontWeight: 900,
                lineHeight: 1.05,
                color: m.isRed ? redAccent : ink,
              }}
            >
              {m.value}
            </span>
            {m.sub && !isCompact && (
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 13.5, color: muted, marginTop: 2 }}>
                {m.sub}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Source Rule */}
      <div
        style={{
          marginTop: isVertical ? 12 : 12,
          paddingTop: 8,
          borderTop: `1.5px dashed ${subtleLine}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ fontFamily: NBE_FONTS.body, fontSize: isVertical ? 15 : isCompact ? 12 : 14, color: muted }}>
          {footerLeft}
        </span>
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: isVertical ? 13 : 12, fontWeight: 800, color: redAccent, whiteSpace: "nowrap" }}>
          {footerRight}
        </span>
      </div>
    </div>
  );
};
