import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface TerritoryZone {
  id: string;
  name: string;
  regime: "perimeter" | "nucleated" | "open";
  trapCap: string;
  outcomeTag: string;
  points: Array<[number, number]>;
  labelPos: [number, number];
}

export interface SanctionRung {
  step: string;
  title: string;
  detail: string;
  costTag: string;
  severity: "warn" | "escalate" | "cut";
}

export interface CommonsMetric {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface CommonsTerritoryBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  zones?: TerritoryZone[];
  sanctionSteps?: SanctionRung[];
  settlementMetrics?: CommonsMetric[];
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
}

const DEFAULT_ZONES: TerritoryZone[] = [
  {
    id: "monhegan",
    name: "MONHEGAN ZONE",
    regime: "perimeter",
    trapCap: "400 TRAPS",
    outcomeTag: "+40% INCOME",
    points: [
      [34, 48],
      [252, 42],
      [268, 174],
      [44, 184],
    ],
    labelPos: [148, 108],
  },
  {
    id: "matinicus",
    name: "ISLAND PERIMETER",
    regime: "perimeter",
    trapCap: "600 TRAPS",
    outcomeTag: "2x CATCH RATE",
    points: [
      [288, 52],
      [518, 46],
      [524, 182],
      [294, 176],
    ],
    labelPos: [406, 110],
  },
  {
    id: "nucleated",
    name: "MAINLAND OPEN FRINGE",
    regime: "nucleated",
    trapCap: "800 CAP · BLURRED LINE",
    outcomeTag: "BASELINE YIELD",
    points: [
      [42, 210],
      [522, 206],
      [514, 312],
      [36, 318],
    ],
    labelPos: [280, 264],
  },
];

const DEFAULT_SANCTIONS: SanctionRung[] = [
  {
    step: "01",
    title: "HALF-HITCH BUOY WARNING",
    detail: "Unlatched trap door or knotted spindle",
    costTag: "$0 · HINT",
    severity: "warn",
  },
  {
    step: "02",
    title: "TWO HALF-HITCHES + TANGLED WARPS",
    detail: "Traps hauled and dumped together off-line",
    costTag: "LOST DAY",
    severity: "escalate",
  },
  {
    step: "03",
    title: "CUT ROPE BELOW BUOY",
    detail: "Trap & gear sunk clean without police",
    costTag: "-$150–$200",
    severity: "cut",
  },
];

const COMPACT_SANCTIONS: SanctionRung[] = [
  {
    step: "01",
    title: "HALF-HITCH WARNING",
    detail: "Knotted buoy spindle",
    costTag: "$0 HINT",
    severity: "warn",
  },
  {
    step: "02",
    title: "TANGLED WARPS",
    detail: "Moved off island line",
    costTag: "LOST DAY",
    severity: "escalate",
  },
  {
    step: "03",
    title: "CUT TRAP LINE",
    detail: "Sunk clean off buoy",
    costTag: "-$200",
    severity: "cut",
  },
];

const DEFAULT_METRICS: CommonsMetric[] = [
  {
    label: "PERIMETER INCOME",
    value: "+40%",
    sub: "Acheson island vs. mainland data",
    isRed: true,
  },
  {
    label: "FISHING PRODUCTIVITY",
    value: "2.0x",
    sub: "Heavier catch per trap haul",
  },
  {
    label: "LICENSE EXIT RATIO",
    value: "5 : 1",
    sub: "5 retirements per 1 new slot (D–G)",
    isRed: true,
  },
];

const COMPACT_METRICS: CommonsMetric[] = [
  {
    label: "ISLAND INCOME",
    value: "+40%",
    isRed: true,
  },
  {
    label: "PRODUCTIVITY",
    value: "2.0x",
  },
  {
    label: "EXIT RATIO",
    value: "5 : 1",
    isRed: true,
  },
];

export const CommonsTerritoryBoard: React.FC<CommonsTerritoryBoardProps> = ({
  sourceTag = "ACHESON (1975/1993) · OSTROM (1990) · ME TITLE 12",
  modelBadge = "SELF-GOVERNING COMMONS LEDGER",
  headline = "HOW *INVISIBLE* HARBOR BORDERS ENFORCE SCARCITY",
  leftStageTitle = "01 · INFORMAL HARBOR PARCEL MAP",
  rightStageTitle = "02 · GRADUATED SANCTION LADDER",
  zones = DEFAULT_ZONES,
  sanctionSteps,
  settlementMetrics,
  stampLabel = "SELF-POLICED",
  stampSub = "ZERO WARDEN PATROLS",
  footerLeft = "OSTROM DESIGN PRINCIPLES #1 (BOUNDARIES) + #5 (GRADUATED SANCTIONS)",
  footerRight = "MAINE DMR · 7 ZONES (A–G)",
  leftCutoutSrc = "media/ep27/lobster_buoy_cutout.png",
  rightCutoutSrc = "media/ep27/lobster_trap_cutout.png",
  startFrame = -18,
  stampFrame = 34,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surface = useNbeSurface();

  const isInk = surface === "ink";
  const isCrimson = surface === "crimson";
  const surfaceTokens = NBE_SURFACES[surface];

  const cardBg = isInk ? "#181B22" : isCrimson ? "#8F140E" : "#FAFAF7";
  const panelBg = isInk ? "#11141B" : isCrimson ? "#7A100B" : "#F3F2EC";
  const ink = isInk || isCrimson ? "#FAFAF7" : NBE_COLORS.ink;
  const mutedInk = isInk ? "rgba(250,250,247,0.72)" : isCrimson ? "rgba(250,250,247,0.82)" : NBE_COLORS.muted;
  const borderCol = isInk ? "rgba(250,250,247,0.22)" : isCrimson ? "rgba(250,250,247,0.34)" : "rgba(17,17,17,0.22)";
  const redAccent = surfaceTokens.accentText;
  const redStroke = isInk ? "#FF625B" : isCrimson ? "#FAFAF7" : NBE_COLORS.red;

  const activeSanctions = sanctionSteps ?? (compact ? COMPACT_SANCTIONS : DEFAULT_SANCTIONS);
  const activeMetrics = settlementMetrics ?? (compact ? COMPACT_METRICS : DEFAULT_METRICS);
  const resolvedWidth = width ?? (compact ? 948 : 1640);

  const mapW = compact ? 896 : 560;
  const mapH = compact ? 236 : 344;

  // Memoize roughjs schematic parcel map paths BEFORE any dynamic logic
  const mapDrawables = useMemo(() => {
    const gen = rough.generator();
    const scaleX = mapW / 560;
    const scaleY = mapH / 344;

    const polyItems = zones.map((z, idx) => {
      const scaledPts: [number, number][] = z.points.map(([x, y]) => [x * scaleX, y * scaleY]);
      const isPerimeter = z.regime === "perimeter";
      const drawable = gen.polygon(scaledPts, {
        roughness: 1.35,
        stroke: isPerimeter ? redStroke : ink,
        strokeWidth: isPerimeter ? 2.6 : 1.7,
        fill: isPerimeter
          ? isInk
            ? "rgba(255,98,91,0.16)"
            : isCrimson
              ? "rgba(250,250,247,0.16)"
              : "rgba(215,38,30,0.10)"
          : isInk
            ? "rgba(250,250,247,0.06)"
            : "rgba(17,17,17,0.05)",
        fillStyle: isPerimeter ? "hachure" : "dots",
        hachureAngle: idx % 2 === 0 ? -38 : 42,
        hachureGap: isPerimeter ? 9 : 12,
        seed: 2701 + idx * 19,
      });
      return { zone: z, scaledPts, paths: gen.toPaths(drawable) };
    });

    const dividerLine = gen.line(
      24 * scaleX,
      194 * scaleY,
      536 * scaleX,
      192 * scaleY,
      {
        roughness: 1.2,
        stroke: redStroke,
        strokeWidth: 2.2,
        strokeLineDash: [10, 8],
        seed: 2799,
      }
    );

    const frameRect = gen.rectangle(8, 8, mapW - 16, mapH - 16, {
      roughness: 1.05,
      stroke: borderCol,
      strokeWidth: 1.4,
      seed: 2750,
    });

    return {
      polyItems,
      dividerPaths: gen.toPaths(dividerLine),
      framePaths: gen.toPaths(frameRect),
      scaleX,
      scaleY,
    };
  }, [zones, mapW, mapH, redStroke, ink, borderCol, isInk, isCrimson]);

  const localF = Math.max(0, frame - startFrame);
  const boardPop = spring({
    frame: localF,
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.75 },
  });

  const stampLocal = Math.max(0, frame - stampFrame);
  const stampPop = spring({
    frame: stampLocal,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });

  const buoyBob = Math.sin(frame * 0.08) * 3.5;

  return (
    <div
      style={{
        width: resolvedWidth,
        background: cardBg,
        border: `2.5px solid ${ink}`,
        boxShadow: isInk
          ? "10px 10px 0px rgba(0,0,0,0.55)"
          : "10px 10px 0px rgba(17,17,17,0.12)",
        padding: compact ? "22px 24px 28px" : "26px 32px 24px",
        boxSizing: "border-box",
        position: "relative",
        transform: `translateY(${interpolate(boardPop, [0, 1], [16, 0])}px)`,
        opacity: interpolate(boardPop, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      {/* Top archival header bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1.5px solid ${borderCol}`,
          paddingBottom: compact ? 10 : 12,
          marginBottom: compact ? 14 : 16,
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 14 : 15,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: redAccent,
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 10,
              height: 10,
              background: redStroke,
            }}
          />
          <span>{modelBadge}</span>
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12 : 13,
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: mutedInk,
          }}
        >
          {sourceTag}
        </div>
      </div>

      {/* Headline */}
      <div style={{ marginBottom: compact ? 14 : 18 }}>
        <EditorialHeadlineReveal
          text={headline}
          fontSize={compact ? 31 : 40}
          startFrame={Math.max(0, startFrame + 4)}
          color={ink}
          italicColor={redAccent}
        />
      </div>

      {/* Main 2-column (16:9) or 2-row (compact 9:16) grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: compact ? "1fr" : "1.02fr 1fr",
          gap: compact ? 14 : 24,
          alignItems: "stretch",
        }}
      >
        {/* Stage 01: RoughJS Schematic Harbor Territory Map */}
        <div
          style={{
            background: panelBg,
            border: `1.5px solid ${borderCol}`,
            padding: compact ? "12px 14px" : "16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 13 : 14,
              fontWeight: 800,
              letterSpacing: "0.07em",
              color: ink,
            }}
          >
            <span>{leftStageTitle}</span>
            <span style={{ color: redAccent }}>PERIMETER VS. OPEN</span>
          </div>

          <div style={{ position: "relative", width: "100%", height: mapH }}>
            <svg width={mapW} height={mapH} viewBox={`0 0 ${mapW} ${mapH}`} style={{ display: "block", width: "100%", height: "100%" }}>
              {/* Archival chart grid hairlines */}
              {[0.25, 0.5, 0.75].map((r, i) => (
                <line
                  key={`h-${i}`}
                  x1={10}
                  y1={mapH * r}
                  x2={mapW - 10}
                  y2={mapH * r}
                  stroke={borderCol}
                  strokeWidth={1}
                  strokeDasharray="3 6"
                />
              ))}
              {[0.25, 0.5, 0.75].map((r, i) => (
                <line
                  key={`v-${i}`}
                  x1={mapW * r}
                  y1={10}
                  x2={mapW * r}
                  y2={mapH - 10}
                  stroke={borderCol}
                  strokeWidth={1}
                  strokeDasharray="3 6"
                />
              ))}

              {/* Frame */}
              {mapDrawables.framePaths.map((p, i) => (
                <path key={`fr-${i}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
              ))}

              {/* Territory Zones */}
              {mapDrawables.polyItems.map((item, zIdx) => {
                const zReveal = interpolate(localF, [6 + zIdx * 7, 18 + zIdx * 7], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const lx = item.zone.labelPos[0] * mapDrawables.scaleX;
                const ly = item.zone.labelPos[1] * mapDrawables.scaleY;
                const isPerimeter = item.zone.regime === "perimeter";
                return (
                  <g key={item.zone.id} opacity={zReveal}>
                    {item.paths.map((p, pi) => (
                      <path
                        key={pi}
                        d={p.d}
                        stroke={p.stroke}
                        strokeWidth={p.strokeWidth}
                        fill={p.fill ?? "none"}
                      />
                    ))}
                    <rect
                      x={lx - (compact ? 112 : 96)}
                      y={ly - (compact ? 30 : 34)}
                      width={compact ? 224 : 192}
                      height={compact ? 60 : 68}
                      fill={cardBg}
                      stroke={isPerimeter ? redStroke : ink}
                      strokeWidth={isPerimeter ? 2 : 1.5}
                    />
                    <text
                      x={lx}
                      y={ly - 10}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={compact ? 13 : 12.5}
                      fontWeight={800}
                      fill={ink}
                    >
                      {item.zone.name}
                    </text>
                    <text
                      x={lx}
                      y={ly + 8}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={compact ? 12 : 11.5}
                      fontWeight={700}
                      fill={mutedInk}
                    >
                      {item.zone.trapCap}
                    </text>
                    <text
                      x={lx}
                      y={ly + 24}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={compact ? 12.5 : 12}
                      fontWeight={800}
                      fill={isPerimeter ? redAccent : mutedInk}
                    >
                      {item.zone.outcomeTag}
                    </text>
                  </g>
                );
              })}

              {/* Enforcement dashed divider + bobbing buoy markers */}
              {mapDrawables.dividerPaths.map((p, i) => (
                <path key={`div-${i}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} strokeDasharray="10 7" fill="none" />
              ))}
              {[0.18, 0.5, 0.82].map((r, i) => (
                <g key={`buoy-${i}`} transform={`translate(${mapW * r}, ${193 * mapDrawables.scaleY + buoyBob * (i % 2 === 0 ? 1 : -1)})`}>
                  <circle r={7} fill={redStroke} stroke={cardBg} strokeWidth={2} />
                </g>
              ))}
            </svg>

            {/* Optional subtle cutout specimen pinned cleanly at top-right inside map */}
            {leftCutoutSrc && !compact && (
              <Img
                src={staticFile(leftCutoutSrc)}
                style={{
                  position: "absolute",
                  right: 10,
                  bottom: 10,
                  height: 76,
                  width: "auto",
                  objectFit: "contain",
                  transform: `rotate(${6 + buoyBob * 0.4}deg)`,
                  filter: "drop-shadow(3px 5px 0px rgba(17,17,17,0.2))",
                  pointerEvents: "none",
                }}
              />
            )}
          </div>
        </div>

        {/* Stage 02: Graduated Sanction Ladder */}
        <div
          style={{
            background: panelBg,
            border: `1.5px solid ${borderCol}`,
            padding: compact ? "12px 14px" : "16px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 10 : 12,
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 13 : 14,
              fontWeight: 800,
              letterSpacing: "0.07em",
              color: ink,
            }}
          >
            <span>{rightStageTitle}</span>
            <span style={{ color: redAccent }}>ESCALATION</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 9 : 12, flex: 1, justifyContent: "center" }}>
            {activeSanctions.map((rung, idx) => {
              const rungReveal = spring({
                frame: Math.max(0, localF - (10 + idx * 8)),
                fps,
                config: { damping: 18, stiffness: 190, mass: 0.7 },
              });
              const isCut = rung.severity === "cut";
              const isEsc = rung.severity === "escalate";
              return (
                <div
                  key={rung.step}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    background: isCut
                      ? isInk
                        ? "rgba(255,98,91,0.16)"
                        : isCrimson
                          ? "rgba(250,250,247,0.14)"
                          : "rgba(215,38,30,0.09)"
                      : cardBg,
                    border: `2px solid ${isCut ? redStroke : borderCol}`,
                    padding: compact ? "10px 14px" : "13px 16px",
                    transform: `translateX(${interpolate(rungReveal, [0, 1], [18, 0])}px)`,
                    opacity: interpolate(rungReveal, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                    <div
                      style={{
                        width: compact ? 36 : 42,
                        height: compact ? 36 : 42,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: isCut ? redStroke : isEsc ? ink : "transparent",
                        border: `2px solid ${isCut ? redStroke : ink}`,
                        color: isCut ? "#FAFAF7" : isEsc ? cardBg : ink,
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 15 : 17,
                        fontWeight: 800,
                      }}
                    >
                      {rung.step}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: compact ? 17 : 19,
                          fontWeight: 800,
                          color: isCut ? redAccent : ink,
                          lineHeight: 1.15,
                        }}
                      >
                        {rung.title}
                      </div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 12.5 : 13.5,
                          color: mutedInk,
                          marginTop: 2,
                        }}
                      >
                        {rung.detail}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      flexShrink: 0,
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 14 : 15,
                      fontWeight: 800,
                      padding: "5px 10px",
                      border: `1.5px solid ${isCut ? redStroke : borderCol}`,
                      color: isCut ? redAccent : ink,
                      background: cardBg,
                    }}
                  >
                    {rung.costTag}
                  </div>
                </div>
              );
            })}
          </div>

          {rightCutoutSrc && !compact && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 4 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12.5, color: mutedInk }}>
                TITLE 12 §6434: GEAR TAMPERING = 3-YR LICENSE LOSS (KEEPS DEFENSE COVERT)
              </div>
              <Img
                src={staticFile(rightCutoutSrc)}
                style={{
                  height: 54,
                  width: "auto",
                  objectFit: "contain",
                  filter: "drop-shadow(2px 4px 0px rgba(17,17,17,0.18))",
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom 3-metric settlement tape */}
      <div
        style={{
          marginTop: compact ? 14 : 18,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: compact ? 10 : 16,
          borderTop: `2px solid ${ink}`,
          paddingTop: compact ? 12 : 14,
        }}
      >
        {activeMetrics.map((m, idx) => (
          <div
            key={idx}
            style={{
              background: panelBg,
              border: `1.5px solid ${m.isRed ? redStroke : borderCol}`,
              padding: compact ? "10px 12px" : "12px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 13,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: mutedInk,
              }}
            >
              {m.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: compact ? 30 : 38,
                fontWeight: 900,
                lineHeight: 1.05,
                color: m.isRed ? redAccent : ink,
              }}
            >
              {m.value}
            </div>
            {m.sub && !compact && (
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12.5, color: mutedInk }}>
                {m.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer + slamming editorial stamp */}
      <div
        style={{
          marginTop: compact ? 12 : 12,
          paddingBottom: compact ? 4 : 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 11.5 : 12.5,
          color: mutedInk,
        }}
      >
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>

      {/* Slamming stamp cleanly docked top-right below header (zero bottom collision on 9:16) */}
      <div
        style={{
          position: "absolute",
          top: compact ? 52 : 58,
          right: compact ? 24 : 34,
          transform: `scale(${interpolate(stampPop, [0, 1], [1.45, 1])}) rotate(-4deg)`,
          opacity: interpolate(stampPop, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
          pointerEvents: "none",
          background: cardBg,
          border: `2.5px solid ${redStroke}`,
          padding: compact ? "5px 12px" : "7px 16px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 16 : 20,
            fontWeight: 900,
            letterSpacing: "0.08em",
            color: redAccent,
            lineHeight: 1.05,
            borderBottom: !compact && stampSub ? `2px solid ${redStroke}` : "none",
            paddingBottom: !compact && stampSub ? 4 : 0,
            marginBottom: !compact && stampSub ? 5 : 0,
          }}
        >
          {stampLabel}
        </div>
        {!compact && stampSub && (
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 11,
              fontWeight: 700,
              color: mutedInk,
            }}
          >
            {stampSub}
          </div>
        )}
      </div>
    </div>
  );
};
