import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface RouteLegSpec {
  badge: string;
  routeCode: string;
  routeCities: string;
  fareLabel: string;
  fareSub: string;
  marketShareTag: string;
  elasticityLabel: string;
  elasticityPct: number;
  isFortress?: boolean;
  stops: string[];
}

export interface ArbitrageMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface HubFareArbitrageBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftLeg?: RouteLegSpec;
  rightLeg?: RouteLegSpec;
  conduitTop?: string;
  conduitBottom?: string;
  metrics?: ArbitrageMetricTile[];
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

const DEFAULT_LEFT_LEG: RouteLegSpec = {
  badge: "1. FORTRESS HUB NONSTOP",
  routeCode: "GNV → CLT",
  routeCities: "Gainesville to Charlotte",
  fareLabel: "$400+",
  fareSub: "Direct hub monopoly fare",
  marketShareTag: "~89% AA SYSTEM SHARE",
  elasticityLabel: "INELASTIC BUSINESS DEMAND",
  elasticityPct: 90,
  isFortress: true,
  stops: ["GNV", "CLT"],
};

const DEFAULT_RIGHT_LEG: RouteLegSpec = {
  badge: "2. CONTESTED MULTI-HOP",
  routeCode: "GNV → CLT → NYC",
  routeCities: "Same first plane · extra leg",
  fareLabel: "$150",
  fareSub: "Discounted through-fare",
  marketShareTag: "RIVAL HUBS COMPETE",
  elasticityLabel: "ELASTIC LEISURE DEMAND",
  elasticityPct: 36,
  isFortress: false,
  stops: ["GNV", "CLT", "NYC"],
};

const COMPACT_LEFT_LEG: RouteLegSpec = {
  badge: "1. HUB NONSTOP",
  routeCode: "GNV → CLT",
  routeCities: "Fortress hub monopoly",
  fareLabel: "$400+",
  fareSub: "Inelastic business demand",
  marketShareTag: "~89% HUB SHARE",
  elasticityLabel: "PRICING POWER",
  elasticityPct: 90,
  isFortress: true,
  stops: ["GNV", "CLT"],
};

const COMPACT_RIGHT_LEG: RouteLegSpec = {
  badge: "2. EXTRA LEG",
  routeCode: "GNV → CLT → NYC",
  routeCities: "Same seat · contested city",
  fareLabel: "$150",
  fareSub: "Rivals force discount",
  marketShareTag: "CONTESTED ROUTE",
  elasticityLabel: "PRICING POWER",
  elasticityPct: 36,
  isFortress: false,
  stops: ["GNV", "CLT", "NYC"],
};

const DEFAULT_METRICS: ArbitrageMetricTile[] = [
  { label: "LEGACY INVERSIONS", value: "23.8%", sub: "vs 3.8% budget carriers (2023)" },
  { label: "EXTRA-PAX COST", value: "~$20–$50", sub: "Unsold seat earns $0 at door close" },
  { label: "DOMINATED HUB PREMIUM", value: "+41%", sub: "24.7M pax · 2001 DOT audit", isRed: true },
];

const COMPACT_METRICS: ArbitrageMetricTile[] = [
  { label: "LEGACY HCT", value: "23.8%" },
  { label: "EXTRA COST", value: "<$50" },
  { label: "HUB PREMIUM", value: "+41%", isRed: true },
];

type RoughPath = { d: string; stroke?: string; strokeWidth?: number; fill?: string };

function roughPaths(
  drawFn: (gen: ReturnType<typeof rough.generator>) => ReturnType<ReturnType<typeof rough.generator>["rectangle"]>
): RoughPath[] {
  const gen = rough.generator();
  const drawable = drawFn(gen);
  return gen.toPaths(drawable).map((p) => ({
    d: p.d,
    stroke: p.stroke && p.stroke !== "none" ? p.stroke : undefined,
    strokeWidth: p.strokeWidth,
    fill: p.fill && p.fill !== "none" ? p.fill : undefined,
  }));
}

export const HubFareArbitrageBoard: React.FC<HubFareArbitrageBoardProps> = ({
  sourceTag = "U.S. DOT BTS · CBS NEWS JUL 2023 · GAGGERO & LUTTMANN",
  modelBadge = "THIRD-DEGREE PRICE DISCRIMINATION",
  headline = "Same Plane. Same Seat. *$250+ Price Inversion.*",
  leftLeg,
  rightLeg,
  conduitTop = "-$250+ GAP",
  conduitBottom = "SAME FLIGHT #1",
  metrics,
  stampLabel = "O&D POWER",
  stampSub = "NOT MILEAGE",
  footerLeft = "Airlines price city-pair rivalry, not jet fuel — hub monopoly holds $400+ while spoke rivalry cuts to $150",
  footerRight = "TRACK 3 MODEL",
  leftCutoutSrc = "media/ep30/cutouts/boarding_pass_cutout.png",
  rightCutoutSrc = "media/nbe/airplane_card_cutout.png",
  startFrame = -12,
  stampFrame = 14,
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

  const activeLeft = leftLeg ?? (compact ? COMPACT_LEFT_LEG : DEFAULT_LEFT_LEG);
  const activeRight = rightLeg ?? (compact ? COMPACT_RIGHT_LEG : DEFAULT_RIGHT_LEG);
  const activeMetrics = metrics ?? (compact ? COMPACT_METRICS : DEFAULT_METRICS);
  const boardWidth = width ?? (compact ? 920 : 1560);

  const localF = Math.max(0, frame - startFrame);
  const cardIn = spring({ frame: localF, fps, config: { damping: 18, stiffness: 150 } });
  const barProg = interpolate(localF, [4, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stampProg = spring({
    frame: Math.max(0, localF - stampFrame),
    fps,
    config: { damping: 13, stiffness: 210 },
  });

  const roughDeco = useMemo(() => {
    const strokeMain = isDark || isCrimson ? "#FAFAF7" : "#111111";
    const strokeRed = isDark ? "#FF7A73" : isCrimson ? "#FFFFFF" : "#D7261E";
    return {
      conduitArrow: roughPaths((g) => g.line(12, 26, 124, 26, { stroke: strokeRed, strokeWidth: 3.5, roughness: 1.3, seed: 301 })),
      conduitHeadTop: roughPaths((g) => g.line(108, 12, 126, 26, { stroke: strokeRed, strokeWidth: 3.5, roughness: 1.1, seed: 302 })),
      conduitHeadBot: roughPaths((g) => g.line(108, 40, 126, 26, { stroke: strokeRed, strokeWidth: 3.5, roughness: 1.1, seed: 303 })),
      leftRouteLine: roughPaths((g) => g.line(24, 24, 260, 24, { stroke: strokeRed, strokeWidth: 3.2, roughness: 1.2, seed: 304 })),
      rightRouteLeg1: roughPaths((g) => g.line(24, 24, 142, 24, { stroke: strokeMain, strokeWidth: 3.0, roughness: 1.1, seed: 305 })),
      rightRouteLeg2: roughPaths((g) => g.line(148, 24, 264, 24, { stroke: strokeRed, strokeWidth: 3.0, roughness: 1.3, strokeLineDash: [8, 6], seed: 306 })),
    };
  }, [isDark, isCrimson]);

  const renderPaths = (paths: RoughPath[], keyPrefix: string) =>
    paths.map((p, idx) => (
      <path
        key={`${keyPrefix}_${idx}`}
        d={p.d}
        stroke={p.stroke}
        strokeWidth={p.strokeWidth}
        fill={p.fill ?? "none"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ));

  const renderRouteCard = (leg: RouteLegSpec, isRight: boolean) => {
    const legStroke = leg.isFortress ? redAccent : ink;
    const fillPct = Math.round(leg.elasticityPct * barProg);
    return (
      <div
        style={{
          flex: 1,
          background: innerBg,
          border: `2px solid ${leg.isFortress ? redAccent : borderCol}`,
          padding: compact ? "16px 18px" : "22px 26px",
          display: "flex",
          flexDirection: "column",
          gap: compact ? 10 : 14,
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 14 : 15,
              fontWeight: 800,
              letterSpacing: 1.1,
              color: leg.isFortress ? redAccent : muted,
            }}
          >
            {leg.badge}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 13 : 14,
              fontWeight: 800,
              padding: "3px 9px",
              background: leg.isFortress ? (isDark ? "#B81D16" : NBE_COLORS.red) : isDark ? "#252B37" : "#EAE6DC",
              color: leg.isFortress ? "#FFFFFF" : ink,
              border: `1.5px solid ${leg.isFortress ? "transparent" : borderCol}`,
            }}
          >
            {leg.marketShareTag}
          </span>
        </div>

        {/* Route Schematic + Big Fare */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: compact ? 34 : 42,
                fontWeight: 900,
                lineHeight: 1.0,
                color: ink,
                letterSpacing: 0.5,
              }}
            >
              {leg.routeCode}
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 16 : 18, fontWeight: 600, color: muted }}>
              {leg.routeCities}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: compact ? 54 : 68,
                fontWeight: 900,
                lineHeight: 0.92,
                color: legStroke,
              }}
            >
              {leg.fareLabel}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 700, color: muted, marginTop: 4 }}>
              {leg.fareSub}
            </div>
          </div>
        </div>

        {/* Hand-drawn roughjs flight-node line */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width={290} height={44} viewBox="0 0 290 44" style={{ width: "100%", height: 42, overflow: "visible" }}>
            {!isRight ? (
              <>
                {renderPaths(roughDeco.leftRouteLine, "l")}
                <circle cx={24} cy={24} r={7} fill={ink} />
                <circle cx={260} cy={24} r={9} fill={redAccent} stroke={ink} strokeWidth={2} />
                <text x={24} y={11} fontSize={13} fontFamily={NBE_FONTS.mono} fontWeight={800} fill={muted} textAnchor="middle">
                  {leg.stops[0] ?? "A"}
                </text>
                <text x={260} y={11} fontSize={13} fontFamily={NBE_FONTS.mono} fontWeight={800} fill={redAccent} textAnchor="middle">
                  {leg.stops[1] ?? "B"}
                </text>
              </>
            ) : (
              <>
                {renderPaths(roughDeco.rightRouteLeg1, "r1")}
                {renderPaths(roughDeco.rightRouteLeg2, "r2")}
                <circle cx={24} cy={24} r={7} fill={ink} />
                <circle cx={145} cy={24} r={7} fill={ink} />
                <circle cx={264} cy={24} r={9} fill={redAccent} stroke={ink} strokeWidth={2} />
                <text x={24} y={11} fontSize={13} fontFamily={NBE_FONTS.mono} fontWeight={800} fill={muted} textAnchor="middle">
                  {leg.stops[0] ?? "A"}
                </text>
                <text x={145} y={11} fontSize={13} fontFamily={NBE_FONTS.mono} fontWeight={800} fill={ink} textAnchor="middle">
                  {leg.stops[1] ?? "B"}
                </text>
                <text x={264} y={11} fontSize={13} fontFamily={NBE_FONTS.mono} fontWeight={800} fill={redAccent} textAnchor="middle">
                  {leg.stops[2] ?? "C"}
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Elasticity / Pricing-Power Bar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800 }}>
            <span style={{ color: muted }}>{leg.elasticityLabel}</span>
            <span style={{ color: legStroke }}>{leg.isFortress ? "HIGH LEVERAGE" : "RIVAL CAP"}</span>
          </div>
          <div
            style={{
              width: "100%",
              height: compact ? 14 : 16,
              background: subtleLine,
              border: `1.5px solid ${borderCol}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${fillPct}%`,
                height: "100%",
                background: leg.isFortress ? (isDark ? "#FF625B" : NBE_COLORS.red) : isDark ? "#D4D0C8" : "#22252D",
              }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: boardWidth,
        background: cardBg,
        border: `2.5px solid ${borderCol}`,
        boxShadow: isDark ? "0 18px 44px rgba(0,0,0,0.45)" : "8px 10px 0 rgba(17,17,17,0.12)",
        padding: compact ? "20px 22px" : "26px 32px",
        display: "flex",
        flexDirection: "column",
        gap: compact ? 14 : 18,
        position: "relative",
        transform: `translateY(${interpolate(cardIn, [0, 1], [14, 0])}px)`,
        opacity: interpolate(cardIn, [0, 1], [0.2, 1]),
      }}
    >
      {/* Top Archival Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1.5px solid ${subtleLine}`,
          paddingBottom: compact ? 8 : 10,
          gap: 12,
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 14 : 15, fontWeight: 800, color: redAccent, letterSpacing: 1.2 }}>
          {sourceTag}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 13 : 14,
            fontWeight: 800,
            padding: "4px 10px",
            border: `1.5px solid ${borderCol}`,
            color: ink,
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Editorial Headline + Optional Specimen Accent */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18 }}>
        <div style={{ flex: 1 }}>
          <EditorialHeadlineReveal
            text={headline}
            fontSize={compact ? 38 : 48}
            color={ink}
            italicColor={redAccent}
            startFrame={startFrame}
          />
        </div>
        {!compact && leftCutoutSrc && (
          <Img
            src={staticFile(leftCutoutSrc)}
            style={{
              height: 76,
              width: "auto",
              objectFit: "contain",
              transform: "rotate(-3deg)",
              filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.18))",
            }}
          />
        )}
      </div>

      {/* Main Two-Route Comparison Stage */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 12 : 16,
        }}
      >
        {renderRouteCard(activeLeft, false)}

        {/* Center RoughJS Price-Inversion Conduit */}
        {!compact ? (
          <div
            style={{
              width: 158,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 30,
                fontWeight: 900,
                color: redAccent,
                letterSpacing: 0.5,
                textAlign: "center",
              }}
            >
              {conduitTop}
            </div>
            <svg width={138} height={52} viewBox="0 0 138 52">
              {renderPaths(roughDeco.conduitArrow, "ca")}
              {renderPaths(roughDeco.conduitHeadTop, "ct")}
              {renderPaths(roughDeco.conduitHeadBot, "cb")}
            </svg>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: muted,
                textAlign: "center",
              }}
            >
              {conduitBottom}
            </div>
            {rightCutoutSrc && (
              <Img
                src={staticFile(rightCutoutSrc)}
                style={{
                  width: 96,
                  height: "auto",
                  objectFit: "contain",
                  marginTop: 6,
                  filter: "drop-shadow(0 5px 8px rgba(0,0,0,0.16))",
                }}
              />
            )}
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 14,
              padding: "6px 14px",
              background: isDark ? "#23171A" : "#FCECEB",
              border: `1.5px solid ${redAccent}`,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 26, fontWeight: 900, color: redAccent }}>
              {conduitTop}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: ink }}>
              {conduitBottom}
            </span>
          </div>
        )}

        {renderRouteCard(activeRight, true)}
      </div>

      {/* Bottom 3-Column Settlement Tape */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: compact ? 10 : 14,
          borderTop: `2px solid ${borderCol}`,
          paddingTop: compact ? 12 : 16,
        }}
      >
        {activeMetrics.map((m, idx) => (
          <div
            key={idx}
            style={{
              background: innerBg,
              border: `1.5px solid ${m.isRed ? redAccent : subtleLine}`,
              padding: compact ? "10px 12px" : "12px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, color: muted }}>
              {m.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: compact ? 32 : 38,
                fontWeight: 900,
                lineHeight: 1.0,
                color: m.isRed ? redAccent : ink,
              }}
            >
              {m.value}
            </div>
            {m.sub && (
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13 : 15, fontWeight: 600, color: muted }}>
                {m.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Grounded Footer + Corner Stamp (strictly clear of content) */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1px solid ${subtleLine}`,
          paddingTop: 10,
          gap: 12,
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 14 : 16, fontWeight: 600, color: muted }}>
          {footerLeft}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <div
            style={{
              transform: `scale(${interpolate(stampProg, [0, 1], [1.22, 1])}) rotate(-3deg)`,
              opacity: interpolate(stampProg, [0, 1], [0, 1]),
              border: `2.5px solid ${redAccent}`,
              padding: "4px 12px",
              fontFamily: NBE_FONTS.condensed,
              fontSize: compact ? 18 : 20,
              fontWeight: 900,
              color: redAccent,
              letterSpacing: 1,
            }}
          >
            {stampLabel} · {stampSub}
          </div>
          {!compact && (
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: muted }}>
              {footerRight}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
