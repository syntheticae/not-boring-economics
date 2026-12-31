import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface SpiralStageRow {
  label: string;
  lightSharePct: number;
  statusText: string;
  sub?: string;
  isHeroRed?: boolean;
}

export interface FlatFeeMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface FlatFeeAdverseSelectionBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftHeader?: string;
  leftBadge?: string;
  lightTitle?: string;
  lightTag?: string;
  lightDetail?: string;
  lightBarPct?: number;
  heavyTitle?: string;
  heavyTag?: string;
  heavyDetail?: string;
  heavyBarPct?: number;
  ruleLabel?: string;
  ruleValue?: string;
  conduitTopLabel?: string;
  conduitCenterBadge?: string;
  conduitBottomLabel?: string;
  rightHeader?: string;
  rightBadge?: string;
  stages?: SpiralStageRow[];
  metrics?: FlatFeeMetricTile[];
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

const DEFAULT_STAGES: SpiralStageRow[] = [
  {
    label: "1. $12 FLAT TICKET",
    lightSharePct: 68,
    statusText: "MIX BALANCED",
    sub: "Light eaters cover carving-station regulars · room stays solvent",
  },
  {
    label: "2. HIKE TO $19+",
    lightSharePct: 36,
    statusText: "LIGHT EXIT",
    sub: "Modest diners pick a la carte grills · heavy-eater share surges",
  },
  {
    label: "3. MARGIN COLLAPSE",
    lightSharePct: 14,
    statusText: "PLATE LOSS",
    sub: "Pool avg cost beats ticket price · every hike speeds the exit",
    isHeroRed: true,
  },
];

const COMPACT_STAGES: SpiralStageRow[] = [
  { label: "1. $12 TICKET", lightSharePct: 68, statusText: "BALANCED" },
  { label: "2. $19 HIKE", lightSharePct: 36, statusText: "LIGHT EXIT" },
  { label: "3. COLLAPSE", lightSharePct: 14, statusText: "PLATE LOSS", isHeroRed: true },
];

const DEFAULT_METRICS: FlatFeeMetricTile[] = [
  { label: "GROUND BEEF", value: "+77%", sub: "$3.82 → $6.76/lb (BLS Nov '26)" },
  { label: "BUFFET FOOD COST", value: "34–35%", sub: "SEC Form S-4 vs 32% full-service" },
  { label: "GOLDEN CORRAL", value: "-30.4%", sub: "500 → 348 units (2015–2025)", isRed: true },
];

const COMPACT_METRICS: FlatFeeMetricTile[] = [
  { label: "BEEF CPI", value: "+77%" },
  { label: "FOOD COST", value: "35%" },
  { label: "UNIT DROP", value: "-30.4%", isRed: true },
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

export const FlatFeeAdverseSelectionBoard: React.FC<FlatFeeAdverseSelectionBoardProps> = ({
  sourceTag = "ROTHSCHILD & STIGLITZ (1976) · QJE + NAHATA ET AL. (1999) · FLAT-FEE ADVERSE SELECTION",
  modelBadge = "CROSS-SUBSIDY UNRAVELING",
  headline = "Raise the Flat Price. *Light Eaters Quit First.*",
  leftHeader = "1. FLAT-FEE SUBSIDY POOL",
  leftBadge = "UNIFORM TICKET",
  lightTitle = "LIGHT EATER",
  lightTag = "+SURPLUS FUNDER",
  lightDetail = "Salad, roll & modest entree · low food cost subsidizes heavy plates",
  lightBarPct = 34,
  heavyTitle = "HEAVY EATER",
  heavyTag = "-MARGIN DRAINER",
  heavyDetail = "3+ trips to roast beef & shrimp · plate cost exceeds flat door fee",
  heavyBarPct = 94,
  ruleLabel = "SOLVENCY CONDITION",
  ruleValue = "Light Surplus ≥ Heavy Deficit",
  conduitTopLabel = "INFLATION HIKE",
  conduitCenterBadge = "$12 → $19+",
  conduitBottomLabel = "LIGHT EXIT",
  rightHeader = "2. ADVERSE-SELECTION SPIRAL",
  rightBadge = "3-STAGE LOOP",
  stages,
  metrics,
  stampLabel = "DEATH SPIRAL",
  stampSub = "HEAVY POOL REMAINS",
  footerLeft = "Raising a flat ticket drives out low-cost customers first, lifting average kitchen cost per guest",
  footerRight = "ADVERSE SELECTION",
  cutoutSrc = "media/nbe/buffet_plate_cutout.png",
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
  const useSmallType = isCompact && !isVertical;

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

  const activeStages = stages ?? (isCompact ? COMPACT_STAGES : DEFAULT_STAGES);
  const activeMetrics = metrics ?? (isCompact ? COMPACT_METRICS : DEFAULT_METRICS);
  const boardWidth = width ?? (isVertical ? 960 : isCompact ? 920 : 1560);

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

  const roughBarPaths = useMemo(() => {
    const barW = isVertical ? 760 : isCompact ? 310 : 480;
    const barH = isVertical ? 22 : isCompact ? 18 : 22;
    const lightFillW = Math.max(24, Math.round((lightBarPct / 100) * barW));
    const heavyFillW = Math.max(24, Math.round((heavyBarPct / 100) * barW));
    return {
      barW,
      barH,
      lightPaths: toRoughPaths((gen) =>
        gen.rectangle(2, 2, lightFillW - 4, barH - 4, {
          fill: neutralFill,
          fillStyle: "hachure",
          fillWeight: 2.8,
          hachureGap: 5,
          roughness: 1.0,
          stroke: neutralFill,
          strokeWidth: 1.6,
          seed: 3401,
        })
      ),
      heavyPaths: toRoughPaths((gen) =>
        gen.rectangle(2, 2, heavyFillW - 4, barH - 4, {
          fill: redSolid,
          fillStyle: "hachure",
          fillWeight: 3.1,
          hachureGap: 5,
          roughness: 1.1,
          stroke: redSolid,
          strokeWidth: 1.8,
          seed: 3402,
        })
      ),
      stageBars: activeStages.map((st, idx) => {
        const sW = isVertical ? 640 : isCompact ? 280 : 470;
        const sH = isVertical ? 20 : isCompact ? 16 : 20;
        const fillW = Math.max(22, Math.round((st.lightSharePct / 100) * sW));
        const col = st.isHeroRed ? redSolid : neutralFill;
        return {
          sW,
          sH,
          paths: toRoughPaths((gen) =>
            gen.rectangle(2, 2, fillW - 4, sH - 4, {
              fill: col,
              fillStyle: "hachure",
              fillWeight: st.isHeroRed ? 3.2 : 2.6,
              hachureGap: 5,
              roughness: 1.05,
              stroke: col,
              strokeWidth: 1.6,
              seed: 3410 + idx,
            })
          ),
        };
      }),
      conduitArrow: toRoughPaths((gen) =>
        gen.polygon(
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
            roughness: 1.2,
            stroke: redSolid,
            strokeWidth: 2.2,
            seed: 3499,
          }
        )
      ),
    };
  }, [isVertical, isCompact, lightBarPct, heavyBarPct, activeStages, neutralFill, redSolid]);

  return (
    <div
      style={{
        width: boardWidth,
        backgroundColor: cardBg,
        border: `3px solid ${borderCol}`,
        borderTop: `8px solid ${redSolid}`,
        boxShadow: isDark ? "0 18px 42px rgba(0,0,0,0.42)" : "10px 10px 0px rgba(17,17,17,0.14)",
        padding: isVertical ? "20px 24px 18px" : isCompact ? "18px 20px 16px" : "24px 30px 20px",
        boxSizing: "border-box",
        opacity: interpolate(boardEnter, [0, 1], [0.85, 1]),
        transform: `translateY(${interpolate(boardEnter, [0, 1], [10, 0])}px)`,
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
            letterSpacing: 1.1,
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
            letterSpacing: 1.1,
            padding: isCompact ? "4px 10px" : "5px 12px",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Headline */}
      <div style={{ marginTop: isCompact ? 8 : 10, marginBottom: isVertical ? 14 : isCompact ? 12 : 16 }}>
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

      {/* Main 3-zone grid (Left Subsidy Pool | Center Conduit | Right Adverse-Selection Spiral) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : isCompact ? "1fr 1fr" : "1.02fr 154px 1.12fr",
          gap: isVertical ? 16 : isCompact ? 14 : 18,
          alignItems: "stretch",
        }}
      >
        {/* LEFT COLUMN: Subsidy Pool */}
        <div
          style={{
            backgroundColor: innerBg,
            border: `2px solid ${borderCol}`,
            padding: useSmallType ? "12px 14px" : "16px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: useSmallType ? 10 : 12,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: useSmallType ? 12 : 14,
                fontWeight: 800,
                letterSpacing: 1.0,
                color: ink,
              }}
            >
              {leftHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: useSmallType ? 11 : 12,
                fontWeight: 700,
                color: muted,
                border: `1.5px solid ${subtleLine}`,
                padding: "2px 8px",
              }}
            >
              {leftBadge}
            </span>
          </div>

          {/* Light Eater Box */}
          <div style={{ border: `1.5px solid ${subtleLine}`, padding: useSmallType ? "8px 10px" : "10px 14px", backgroundColor: cardBg }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: useSmallType ? 17 : 21, fontWeight: 800, color: ink }}>
                {lightTitle}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: useSmallType ? 11 : 12,
                  fontWeight: 800,
                  color: ink,
                  backgroundColor: trackBg,
                  padding: "2px 8px",
                }}
              >
                {lightTag}
              </span>
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: useSmallType ? 13 : 15, color: muted, marginBottom: 8, lineHeight: 1.28 }}>
              {lightDetail}
            </div>
            <div style={{ backgroundColor: trackBg, height: roughBarPaths.barH, width: "100%", overflow: "hidden" }}>
              <svg width={roughBarPaths.barW} height={roughBarPaths.barH} style={{ display: "block", width: "100%", height: "100%" }} viewBox={`0 0 ${roughBarPaths.barW} ${roughBarPaths.barH}`} preserveAspectRatio="none">
                {roughBarPaths.lightPaths.map((p, i) => (
                  <path key={i} d={p.d} fill={p.fill ?? "none"} stroke={p.stroke ?? "none"} strokeWidth={p.strokeWidth ?? 1.5} />
                ))}
              </svg>
            </div>
          </div>

          {/* Heavy Eater Box */}
          <div style={{ border: `2px solid ${redSolid}`, padding: useSmallType ? "8px 10px" : "10px 14px", backgroundColor: cardBg }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: useSmallType ? 17 : 21, fontWeight: 800, color: redAccent }}>
                {heavyTitle}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: useSmallType ? 11 : 12,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  backgroundColor: redSolid,
                  padding: "2px 8px",
                }}
              >
                {heavyTag}
              </span>
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: useSmallType ? 13 : 15, color: muted, marginBottom: 8, lineHeight: 1.28 }}>
              {heavyDetail}
            </div>
            <div style={{ backgroundColor: trackBg, height: roughBarPaths.barH, width: "100%", overflow: "hidden" }}>
              <svg width={roughBarPaths.barW} height={roughBarPaths.barH} style={{ display: "block", width: "100%", height: "100%" }} viewBox={`0 0 ${roughBarPaths.barW} ${roughBarPaths.barH}`} preserveAspectRatio="none">
                {roughBarPaths.heavyPaths.map((p, i) => (
                  <path key={i} d={p.d} fill={p.fill ?? "none"} stroke={p.stroke ?? "none"} strokeWidth={p.strokeWidth ?? 1.5} />
                ))}
              </svg>
            </div>
          </div>

          {/* Solvency Rule Footer */}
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
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: useSmallType ? 11 : 12, fontWeight: 700, color: muted }}>
              {ruleLabel}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: useSmallType ? 12 : 14, fontWeight: 800, color: ink }}>
              {ruleValue}
            </span>
          </div>
        </div>

        {/* CENTER CONDUIT (16:9 full mode) */}
        {!compact && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              opacity: interpolate(conduitProg, [0, 1], [0.4, 1]),
              transform: `scale(${interpolate(conduitProg, [0, 1], [0.92, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 1.0,
                color: redAccent,
                textAlign: "center",
              }}
            >
              {conduitTopLabel}
            </div>
            <svg width={132} height={104} viewBox="0 0 132 104">
              {roughBarPaths.conduitArrow.map((p, i) => (
                <path key={i} d={p.d} fill={p.fill ?? "none"} stroke={p.stroke ?? "none"} strokeWidth={p.strokeWidth ?? 2} />
              ))}
            </svg>
            <div
              style={{
                backgroundColor: redSolid,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                padding: "5px 12px",
                letterSpacing: 0.6,
                whiteSpace: "nowrap",
              }}
            >
              {conduitCenterBadge}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 0.9,
                color: muted,
                textAlign: "center",
              }}
            >
              {conduitBottomLabel}
            </div>
            {cutoutSrc && (
              <Img
                src={staticFile(cutoutSrc)}
                style={{
                  width: 126,
                  height: 82,
                  objectFit: "contain",
                  marginTop: 4,
                  filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.22))",
                }}
              />
            )}
          </div>
        )}

        {/* RIGHT COLUMN: 3-Stage Adverse-Selection Spiral */}
        <div
          style={{
            backgroundColor: innerBg,
            border: `2px solid ${borderCol}`,
            padding: useSmallType ? "12px 14px" : "16px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: useSmallType ? 8 : 11,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: useSmallType ? 12 : 14,
                fontWeight: 800,
                letterSpacing: 1.0,
                color: ink,
              }}
            >
              {rightHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: useSmallType ? 11 : 12,
                fontWeight: 700,
                color: redAccent,
                border: `1.5px solid ${redSolid}`,
                padding: "2px 8px",
              }}
            >
              {rightBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: useSmallType ? 8 : 10 }}>
            {activeStages.map((st, idx) => {
              const barData = roughBarPaths.stageBars[idx];
              const rowOp = interpolate(localF, [idx * 4 - 2, idx * 4 + 8], [0.25, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={st.label}
                  style={{
                    border: st.isHeroRed ? `2px solid ${redSolid}` : `1.5px solid ${subtleLine}`,
                    backgroundColor: cardBg,
                    padding: useSmallType ? "8px 10px" : "10px 14px",
                    opacity: rowOp,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: useSmallType ? 13 : 15,
                        fontWeight: 800,
                        color: st.isHeroRed ? redAccent : ink,
                      }}
                    >
                      {st.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: useSmallType ? 11 : 12,
                        fontWeight: 800,
                        backgroundColor: st.isHeroRed ? redSolid : trackBg,
                        color: st.isHeroRed ? "#FFFFFF" : ink,
                        padding: "2px 8px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {st.statusText}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ flex: 1, backgroundColor: trackBg, height: barData.sH, overflow: "hidden" }}>
                      <svg
                        width={barData.sW}
                        height={barData.sH}
                        style={{ display: "block", width: "100%", height: "100%" }}
                        viewBox={`0 0 ${barData.sW} ${barData.sH}`}
                        preserveAspectRatio="none"
                      >
                        {barData.paths.map((p, i) => (
                          <path key={i} d={p.d} fill={p.fill ?? "none"} stroke={p.stroke ?? "none"} strokeWidth={p.strokeWidth ?? 1.5} />
                        ))}
                      </svg>
                    </div>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: useSmallType ? 12 : 14,
                        fontWeight: 800,
                        color: st.isHeroRed ? redAccent : muted,
                        minWidth: useSmallType ? 74 : 96,
                        textAlign: "right",
                      }}
                    >
                      {st.lightSharePct}% LIGHT
                    </span>
                  </div>
                  {st.sub && !compact && (
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 14, color: muted, marginTop: 5, lineHeight: 1.25 }}>
                      {st.sub}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Tilted Forensic Verdict Stamp (parked cleanly at lower-right inside container with zero overlap over stage rows) */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              paddingTop: 2,
              opacity: stampOp,
              transform: `scale(${interpolate(stampScale, [0, 1], [1.14, 1])}) rotate(-3deg)`,
              transformOrigin: "right center",
            }}
          >
            <div
              style={{
                border: `3px solid ${redSolid}`,
                backgroundColor: isDark ? "rgba(215,38,30,0.16)" : "rgba(215,38,30,0.08)",
                padding: useSmallType ? "4px 10px" : "5px 14px",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: useSmallType ? 15 : 18,
                  fontWeight: 900,
                  letterSpacing: 1.2,
                  color: redAccent,
                }}
              >
                {stampLabel}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: useSmallType ? 10 : 12,
                  fontWeight: 800,
                  color: ink,
                }}
              >
                · {stampSub}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Col Forensic Settlement Tape */}
      <div
        style={{
          marginTop: useSmallType ? 12 : 16,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: useSmallType ? 10 : 14,
        }}
      >
        {activeMetrics.map((m) => (
          <div
            key={m.label}
            style={{
              backgroundColor: innerBg,
              border: m.isRed ? `2px solid ${redSolid}` : `1.5px solid ${subtleLine}`,
              padding: useSmallType ? "8px 10px" : "10px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: useSmallType ? 11 : 12, fontWeight: 700, color: muted }}>
              {m.label}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: useSmallType ? 24 : 30,
                fontWeight: 900,
                lineHeight: 1.05,
                color: m.isRed ? redAccent : ink,
              }}
            >
              {m.value}
            </span>
            {m.sub && !compact && (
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
          marginTop: useSmallType ? 10 : 12,
          paddingTop: 8,
          borderTop: `1.5px dashed ${subtleLine}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ fontFamily: NBE_FONTS.body, fontSize: useSmallType ? 12 : 14, color: muted }}>
          {footerLeft}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: useSmallType ? 11 : 12,
            fontWeight: 800,
            color: redAccent,
            whiteSpace: "nowrap",
          }}
        >
          {footerRight}
        </span>
      </div>
    </div>
  );
};
