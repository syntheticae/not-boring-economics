import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface DecoyMenuTier {
  code: string;
  role: "competitor" | "decoy" | "target";
  roleBadge: string;
  name: string;
  price: string;
  spec: string;
  shareBefore?: string;
  shareAfter: string;
}

export interface DecoyShareBarRow {
  id: string;
  label: string;
  subLabel: string;
  entryPct: number;
  decoyPct: number;
  targetPct: number;
  revenuePill: string;
  isAfterDecoy?: boolean;
}

export interface DecoyMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface AsymmetricDecoyMenuBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftHeader?: string;
  leftBadge?: string;
  tiers?: DecoyMenuTier[];
  dominanceCaption?: string;
  rightHeader?: string;
  rightBadge?: string;
  shareRows?: DecoyShareBarRow[];
  mechanismNote?: string;
  metrics?: DecoyMetricTile[];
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

const DEFAULT_TIERS: DecoyMenuTier[] = [
  {
    code: "T1",
    role: "competitor",
    roleBadge: "FRUGAL ENTRY",
    name: "Web Only",
    price: "$59",
    spec: "Digital archive only · 68% without decoy",
    shareBefore: "68%",
    shareAfter: "16% PICK",
  },
  {
    code: "T2",
    role: "decoy",
    roleBadge: "BUILT NOT TO SELL",
    name: "Print Only",
    price: "$125",
    spec: "Dominated by Bundle · identical $125 fee",
    shareBefore: "—",
    shareAfter: "0% SOLD",
  },
  {
    code: "T3",
    role: "target",
    roleBadge: "TARGET UPGRADE",
    name: "Print + Web",
    price: "$125",
    spec: "Feels like 'free' web · jumps 32% → 84%",
    shareBefore: "32%",
    shareAfter: "84% PICK",
  },
];

const VERTICAL_TIERS: DecoyMenuTier[] = [
  {
    code: "T1",
    role: "competitor",
    roleBadge: "ENTRY",
    name: "Web Plan",
    price: "$59",
    spec: "Digital access",
    shareAfter: "16%",
  },
  {
    code: "T2",
    role: "decoy",
    roleBadge: "DECOY TRAP",
    name: "Print Plan",
    price: "$125",
    spec: "0 buyers",
    shareAfter: "0%",
  },
  {
    code: "T3",
    role: "target",
    roleBadge: "TARGET WIN",
    name: "Print + Web",
    price: "$125",
    spec: "32% → 84%",
    shareAfter: "84%",
  },
];

const DEFAULT_SHARE_ROWS: DecoyShareBarRow[] = [
  {
    id: "two_opt",
    label: "A. 2-OPTION MENU (NO DECOY)",
    subLabel: "100 MIT Sloan MBAs · 68% stay cheap on $59 Web",
    entryPct: 68,
    decoyPct: 0,
    targetPct: 32,
    revenuePill: "$8,012 REV",
    isAfterDecoy: false,
  },
  {
    id: "three_opt",
    label: "B. 3-OPTION MENU (+ $125 PRINT DECOY)",
    subLabel: "0% buy Print alone · 84% flip to $125 Bundle",
    entryPct: 16,
    decoyPct: 0,
    targetPct: 84,
    revenuePill: "$11,444 (+42.8%)",
    isAfterDecoy: true,
  },
];

const VERTICAL_SHARE_ROWS: DecoyShareBarRow[] = [
  {
    id: "two_opt",
    label: "2-OPTION (NO DECOY)",
    subLabel: "68% Web · 32% Bundle",
    entryPct: 68,
    decoyPct: 0,
    targetPct: 32,
    revenuePill: "$8,012",
    isAfterDecoy: false,
  },
  {
    id: "three_opt",
    label: "3-OPTION (+ DECOY)",
    subLabel: "0% Decoy · 84% Bundle",
    entryPct: 16,
    decoyPct: 0,
    targetPct: 84,
    revenuePill: "+42.8% REV",
    isAfterDecoy: true,
  },
];

const DEFAULT_METRICS: DecoyMetricTile[] = [
  { label: "REGULARITY VIOLATION", value: "18 OF 24 TESTS", sub: "Huber, Payne & Puto (1982 · N=153)" },
  { label: "BUNDLE SHARE JUMP", value: "32% → 84%", sub: "+52 pp shift from 0-sale decoy", isRed: true },
  { label: "REVENUE LIFT / 100", value: "+$3,432 (+42.8%)", sub: "Ariely MIT Sloan classroom test" },
];

const VERTICAL_METRICS: DecoyMetricTile[] = [
  { label: "DECOY SALES", value: "0 COPIES", sub: "Built to lose" },
  { label: "TOP TIER SHARE", value: "32% → 84%", sub: "+52 pp flip", isRed: true },
  { label: "REVENUE LIFT", value: "+42.8%", sub: "+$3,432 / 100" },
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

export const AsymmetricDecoyMenuBoard: React.FC<AsymmetricDecoyMenuBoardProps> = ({
  sourceTag = "HUBER, PAYNE & PUTO (1982) · ARIELY MIT SLOAN TEST",
  modelBadge = "ASYMMETRIC DOMINANCE AUDIT",
  headline = "A Zero-Sale Decoy Flips 84% of Buyers Into the Top Tier",
  leftHeader = "3-COLUMN CHOICE ARCHITECTURE",
  leftBadge = "DOMINATED MIDDLE ANCHOR",
  tiers,
  dominanceCaption = "ASYMMETRIC DOMINANCE: TIER 3 BEATS TIER 2 OUTRIGHT",
  rightHeader = "CHOICE-SHARE & REVENUE FLIP",
  rightBadge = "REGULARITY BROKEN",
  shareRows,
  mechanismNote = "Removing the 0-sale decoy collapses top-tier demand from 84% back to 32%.",
  metrics,
  stampLabel = "DECOY MENU",
  stampSub = "+42.8% LIFT",
  footerLeft = "Source: Huber, Payne & Puto (JCR 1982) · Ariely (2008 MIT Sloan MBA test)",
  footerRight = "TRACK 3 CHOICE-ARCHITECTURE MECHANISM",
  cutoutSrc,
  startFrame = -20,
  stampFrame = 32,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surfaceKey = useNbeSurface();
  const isVertical = compact === "vertical";
  const isCompact = Boolean(compact);

  const boardW = width ?? (isVertical ? 760 : isCompact ? 920 : 1660);
  const activeTiers = tiers ?? (isVertical ? VERTICAL_TIERS : DEFAULT_TIERS);
  const activeRows = shareRows ?? (isVertical ? VERTICAL_SHARE_ROWS : DEFAULT_SHARE_ROWS);
  const activeMetrics = metrics ?? (isVertical ? VERTICAL_METRICS : DEFAULT_METRICS);

  const isDark = surfaceKey === "ink";
  const isCrimson = surfaceKey === "crimson";

  // Strict 3-color NbeSurfaceContext firewall (Cream / Ink / Signal Red)
  const panelBg = isDark ? "#181B22" : isCrimson ? "#8F140E" : "#FAFAF7";
  const subCardBg = isDark ? "#12151B" : isCrimson ? "#7A100B" : "#F3F1EA";
  const inkText = isDark || isCrimson ? "#FAFAF7" : "#111111";
  const mutedText = isDark
    ? "rgba(250,250,247,0.76)"
    : isCrimson
      ? "rgba(250,250,247,0.84)"
      : "rgba(17,17,17,0.70)";
  const borderColor = isDark
    ? "rgba(250,250,247,0.24)"
    : isCrimson
      ? "rgba(250,250,247,0.36)"
      : "rgba(17,17,17,0.20)";
  const redAccent = isDark ? NBE_SURFACES.ink.accentText : isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const redFill = isCrimson ? "#FAFAF7" : NBE_COLORS.red;
  const pillSolidBg = isDark ? "#111318" : isCrimson ? "#630B07" : "#FAFAF7";
  const trackBg = isDark
    ? "rgba(250,250,247,0.12)"
    : isCrimson
      ? "rgba(250,250,247,0.18)"
      : "rgba(17,17,17,0.09)";

  const localF = frame - startFrame;
  const reveal = spring({
    frame: Math.max(0, localF),
    fps,
    config: { damping: 18, stiffness: 132, mass: 0.9 },
  });
  const barGrow = interpolate(localF, [4, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampProgress = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 13, stiffness: 205, mass: 0.62 },
  });

  // Memoized roughjs SVG geometry strictly before any early returns
  const barSvgW = isVertical ? 668 : 696;
  const barSvgH = 54;

  const roughData = useMemo(() => {
    const gen = rough.generator();
    const strokeInk = isDark || isCrimson ? "#FAFAF7" : "#111111";
    const strokeRed = isDark ? "#FF625B" : isCrimson ? "#FAFAF7" : "#D7261E";

    // Decoy cross-out X (normalized 180x90 box)
    const decoyCross = [
      ...toPaths(
        gen.line(14, 14, 166, 76, {
          stroke: strokeRed,
          strokeWidth: 3.0,
          roughness: 1.15,
          seed: 4001,
        }),
        strokeRed,
        3.0,
      ),
      ...toPaths(
        gen.line(166, 14, 14, 76, {
          stroke: strokeRed,
          strokeWidth: 3.0,
          roughness: 1.15,
          seed: 4002,
        }),
        strokeRed,
        3.0,
      ),
    ];

    // Dominance bridge arrow under 3 columns (640x42 box)
    const arrowCurve = [
      ...toPaths(
        gen.curve(
          [
            [318, 10],
            [412, 34],
            [522, 12],
          ],
          {
            stroke: strokeRed,
            strokeWidth: 2.8,
            roughness: 1.0,
            seed: 4003,
          },
        ),
        strokeRed,
        2.8,
      ),
      ...toPaths(
        gen.polygon(
          [
            [526, 10],
            [511, 6],
            [515, 20],
          ],
          {
            stroke: strokeRed,
            strokeWidth: 2.2,
            fill: strokeRed,
            fillStyle: "solid",
            roughness: 0.8,
            seed: 4004,
          },
        ),
        strokeRed,
        2.2,
      ),
    ];

    // Hand-drawn choice-share bars for each row
    const rowBars = activeRows.map((r, idx) => {
      const pad = 4;
      const innerW = barSvgW - pad * 2;
      const gap = 6;
      const hasDecoySlice = r.decoyPct >= 3;
      const availW = innerW - (hasDecoySlice ? gap * 2 : gap);
      const total = Math.max(1, r.entryPct + r.decoyPct + r.targetPct);
      const wEntry = Math.max(44, Math.round((availW * r.entryPct) / total));
      const wDecoy = hasDecoySlice ? Math.max(32, Math.round((availW * r.decoyPct) / total)) : 0;
      const wTarget = Math.max(54, availW - wEntry - wDecoy);

      const xEntry = pad;
      const xDecoy = xEntry + wEntry + (hasDecoySlice ? gap : 0);
      const xTarget = hasDecoySlice ? xDecoy + wDecoy + gap : xEntry + wEntry + gap;

      const entryPaths = toPaths(
        gen.rectangle(xEntry, 6, wEntry, barSvgH - 12, {
          stroke: strokeInk,
          strokeWidth: 2.0,
          fill: isDark ? "rgba(250,250,247,0.22)" : isCrimson ? "rgba(250,250,247,0.24)" : "rgba(17,17,17,0.14)",
          fillStyle: "solid",
          roughness: 1.0,
          seed: 4010 + idx * 7,
        }),
        strokeInk,
        2.0,
      );

      const decoyPaths = hasDecoySlice
        ? toPaths(
            gen.rectangle(xDecoy, 6, wDecoy, barSvgH - 12, {
              stroke: strokeInk,
              strokeWidth: 1.8,
              fill: trackBg,
              fillStyle: "solid",
              roughness: 1.0,
              seed: 4012 + idx * 7,
            }),
            strokeInk,
            1.8,
          )
        : [];

      const targetPaths = toPaths(
        gen.rectangle(xTarget, 6, wTarget, barSvgH - 12, {
          stroke: r.isAfterDecoy ? strokeRed : strokeInk,
          strokeWidth: r.isAfterDecoy ? 2.6 : 2.0,
          fill: r.isAfterDecoy ? strokeRed : strokeInk,
          fillStyle: "hachure",
          hachureAngle: -42,
          hachureGap: 7.5,
          fillWeight: r.isAfterDecoy ? 2.3 : 1.8,
          roughness: 1.05,
          seed: 4014 + idx * 7,
        }),
        r.isAfterDecoy ? strokeRed : strokeInk,
        r.isAfterDecoy ? 2.6 : 2.0,
      );

      return {
        xEntry,
        wEntry,
        xDecoy,
        wDecoy,
        hasDecoySlice,
        xTarget,
        wTarget,
        entryPaths,
        decoyPaths,
        targetPaths,
      };
    });

    return { decoyCross, arrowCurve, rowBars };
  }, [activeRows, barSvgW, isCrimson, isDark, trackBg]);

  const labelFont = isVertical ? 15.5 : 13;
  const bodyFont = isVertical ? 15.5 : 13.5;

  return (
    <div
      style={{
        width: boardW,
        background: panelBg,
        border: `2px solid ${inkText}`,
        borderRadius: 10,
        padding: isVertical ? "14px 16px" : "20px 26px",
        boxShadow: isDark ? "0 14px 34px rgba(0,0,0,0.42)" : "6px 6px 0px rgba(17,17,17,0.92)",
        opacity: interpolate(reveal, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(reveal, [0, 1], [14, 0])}px)`,
        boxSizing: "border-box",
        position: "relative",
      }}
    >
      {/* Top Kicker + Slammed Stamp Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: isVertical ? 6 : 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span
            style={{
              background: redFill,
              color: isCrimson ? "#8F140E" : "#FAFAF7",
              fontFamily: NBE_FONTS.mono,
              fontWeight: 900,
              fontSize: isVertical ? 15 : 12.5,
              padding: "3px 9px",
              borderRadius: 4,
              letterSpacing: "0.05em",
            }}
          >
            {modelBadge}
          </span>
          {!isVertical && (
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontWeight: 700,
                fontSize: 12.5,
                color: mutedText,
                letterSpacing: "0.04em",
              }}
            >
              {sourceTag}
            </span>
          )}
        </div>

        {/* <= 1deg tilt stamp inside header row (never protrudes above top border) */}
        <div
          style={{
            border: `2.5px solid ${redAccent}`,
            background: pillSolidBg,
            padding: isVertical ? "4px 10px" : "5px 12px",
            borderRadius: 5,
            transform: `rotate(-0.8deg) scale(${interpolate(stampProgress, [0, 1], [1.18, 1])})`,
            opacity: interpolate(stampProgress, [0, 1], [0, 1]),
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontWeight: 900,
              fontSize: isVertical ? 15.5 : 13.5,
              color: redAccent,
              letterSpacing: "0.05em",
            }}
          >
            {stampLabel}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontWeight: 800,
              fontSize: isVertical ? 15 : 12.5,
              color: inkText,
            }}
          >
            {stampSub}
          </span>
        </div>
      </div>

      {/* Headline */}
      <div style={{ marginBottom: isVertical ? 10 : 14 }}>
        <EditorialHeadlineReveal
          text={headline}
          fontSize={isVertical ? 26 : 32}
          color={inkText}
          startFrame={startFrame}
        />
      </div>

      {/* Main Split Grid: 16:9 Side-by-Side | 9:16 Stacked Unscaled 760px */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : "1.06fr 0.94fr",
          gap: isVertical ? 10 : 18,
          alignItems: "stretch",
        }}
      >
        {/* STAGE 1: 3-TIER MENU ARCHITECTURE */}
        <div
          style={{
            background: subCardBg,
            border: `1.5px solid ${borderColor}`,
            borderRadius: 8,
            padding: isVertical ? "10px 12px" : "14px 16px",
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
              marginBottom: isVertical ? 8 : 10,
              gap: 8,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontWeight: 900,
                fontSize: labelFont,
                color: inkText,
                letterSpacing: "0.04em",
              }}
            >
              {leftHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontWeight: 800,
                fontSize: isVertical ? 15 : 12,
                color: redAccent,
              }}
            >
              {leftBadge}
            </span>
          </div>

          {/* 3 Menu Columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: isVertical ? 8 : 10,
              alignItems: "stretch",
            }}
          >
            {activeTiers.map((tier) => {
              const isDecoy = tier.role === "decoy";
              const isTarget = tier.role === "target";
              return (
                <div
                  key={tier.code}
                  style={{
                    position: "relative",
                    background: panelBg,
                    border: `${isTarget ? 2.5 : 1.5}px ${isDecoy ? "dashed" : "solid"} ${
                      isTarget ? redAccent : borderColor
                    }`,
                    borderRadius: 8,
                    padding: isVertical ? "9px 9px" : "12px 12px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: isVertical ? 5 : 7,
                  }}
                >
                  {/* Role Pill */}
                  <div
                    style={{
                      background: isTarget ? redFill : isDecoy ? trackBg : trackBg,
                      color: isTarget ? (isCrimson ? "#8F140E" : "#FAFAF7") : isDecoy ? redAccent : mutedText,
                      fontFamily: NBE_FONTS.mono,
                      fontWeight: 900,
                      fontSize: isVertical ? 15 : 11.5,
                      padding: "3px 7px",
                      borderRadius: 4,
                      textAlign: "center",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {tier.roleBadge}
                  </div>

                  {/* Tier Title + Price */}
                  <div style={{ textAlign: "center", position: "relative" }}>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontWeight: 800,
                        fontSize: isVertical ? 17 : 18,
                        color: inkText,
                        opacity: isDecoy ? 0.78 : 1,
                      }}
                    >
                      {tier.name}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontWeight: 900,
                        fontSize: isVertical ? 25 : 30,
                        color: isTarget ? redAccent : inkText,
                        lineHeight: 1.1,
                        marginTop: 2,
                        opacity: isDecoy ? 0.72 : 1,
                      }}
                    >
                      {tier.price}
                    </div>

                    {/* Roughjs Red X over Decoy price zone */}
                    {isDecoy && (
                      <svg
                        viewBox="0 0 180 90"
                        style={{
                          position: "absolute",
                          inset: "-4px 4px",
                          width: "calc(100% - 8px)",
                          height: "calc(100% + 8px)",
                          pointerEvents: "none",
                          opacity: 0.72,
                        }}
                      >
                        {roughData.decoyCross.map((p, idx) => (
                          <path
                            key={idx}
                            d={p.d}
                            stroke={p.stroke}
                            strokeWidth={p.strokeWidth}
                            fill={p.fill}
                          />
                        ))}
                      </svg>
                    )}
                  </div>

                  {/* Spec Line */}
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: isVertical ? 15 : 12.5,
                      color: mutedText,
                      textAlign: "center",
                      lineHeight: 1.22,
                      textWrap: "balance",
                    }}
                  >
                    {tier.spec}
                  </div>

                  {/* Bottom Share Pill (Solid backing for crisp legibility) */}
                  <div
                    style={{
                      background: isTarget ? redFill : pillSolidBg,
                      border: `1.5px solid ${isTarget ? redAccent : borderColor}`,
                      color: isTarget ? (isCrimson ? "#8F140E" : "#FAFAF7") : isDecoy ? redAccent : inkText,
                      fontFamily: NBE_FONTS.mono,
                      fontWeight: 900,
                      fontSize: isVertical ? 16 : 14,
                      padding: "4px 8px",
                      borderRadius: 5,
                      textAlign: "center",
                    }}
                  >
                    {tier.shareAfter}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dominance Arrow Strip */}
          <div style={{ marginTop: isVertical ? 6 : 8 }}>
            {!isVertical && (
              <svg viewBox="0 0 640 36" style={{ width: "100%", height: 30, display: "block" }}>
                {roughData.arrowCurve.map((p, idx) => (
                  <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
                ))}
              </svg>
            )}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
                paddingTop: 2,
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontWeight: 800,
                  fontSize: isVertical ? 15 : 12.5,
                  color: redAccent,
                }}
              >
                {dominanceCaption}
              </span>
              {cutoutSrc && !isVertical && (
                <Img
                  src={staticFile(cutoutSrc)}
                  style={{ width: 42, height: 42, objectFit: "contain", flexShrink: 0 }}
                />
              )}
            </div>
          </div>
        </div>

        {/* STAGE 2: CHOICE-SHARE & REVENUE FLIP LEDGER */}
        <div
          style={{
            background: subCardBg,
            border: `1.5px solid ${borderColor}`,
            borderRadius: 8,
            padding: isVertical ? "10px 12px" : "14px 16px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 8 : 10,
          }}
        >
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
                fontFamily: NBE_FONTS.mono,
                fontWeight: 900,
                fontSize: labelFont,
                color: inkText,
                letterSpacing: "0.04em",
              }}
            >
              {rightHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontWeight: 800,
                fontSize: isVertical ? 15 : 12,
                color: redAccent,
              }}
            >
              {rightBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 8 : 12 }}>
            {activeRows.map((row, idx) => {
              const barSpec = roughData.rowBars[idx];
              return (
                <div
                  key={row.id}
                  style={{
                    background: panelBg,
                    border: `1.5px solid ${row.isAfterDecoy ? redAccent : borderColor}`,
                    borderRadius: 7,
                    padding: isVertical ? "8px 10px" : "11px 13px",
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
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontWeight: 900,
                        fontSize: isVertical ? 15.5 : 13.5,
                        color: inkText,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        background: row.isAfterDecoy ? redFill : trackBg,
                        color: row.isAfterDecoy ? (isCrimson ? "#8F140E" : "#FAFAF7") : inkText,
                        fontFamily: NBE_FONTS.mono,
                        fontWeight: 900,
                        fontSize: isVertical ? 15.5 : 13.5,
                        padding: "3px 9px",
                        borderRadius: 4,
                        flexShrink: 0,
                      }}
                    >
                      {row.revenuePill}
                    </span>
                  </div>

                  {/* Roughjs Choice-Share Split Bar with Solid Opaque Number Backing Pills */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: isVertical ? 44 : 50,
                      overflow: "hidden",
                    }}
                  >
                    <svg
                      viewBox={`0 0 ${barSvgW} ${barSvgH}`}
                      preserveAspectRatio="none"
                      style={{
                        width: `${Math.max(15, barGrow * 100)}%`,
                        height: "100%",
                        display: "block",
                      }}
                    >
                      {barSpec.entryPaths.map((p, pIdx) => (
                        <path key={`e-${pIdx}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
                      ))}
                      {barSpec.decoyPaths.map((p, pIdx) => (
                        <path key={`d-${pIdx}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
                      ))}
                      {barSpec.targetPaths.map((p, pIdx) => (
                        <path key={`t-${pIdx}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill} />
                      ))}
                    </svg>

                    {/* Solid Backing Pill Overlays — Never Obscured by Hachure */}
                    <div
                      style={{
                        position: "absolute",
                        left: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: pillSolidBg,
                        border: `1.5px solid ${borderColor}`,
                        padding: "2px 8px",
                        borderRadius: 4,
                        fontFamily: NBE_FONTS.mono,
                        fontWeight: 900,
                        fontSize: isVertical ? 15 : 13,
                        color: inkText,
                      }}
                    >
                      ENTRY {row.entryPct}%
                    </div>

                    <div
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: pillSolidBg,
                        border: `1.5px solid ${row.isAfterDecoy ? redAccent : inkText}`,
                        padding: "2px 9px",
                        borderRadius: 4,
                        fontFamily: NBE_FONTS.mono,
                        fontWeight: 900,
                        fontSize: isVertical ? 15.5 : 13.5,
                        color: row.isAfterDecoy ? redAccent : inkText,
                      }}
                    >
                      TARGET {row.targetPct}%
                    </div>
                  </div>

                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: bodyFont,
                      color: mutedText,
                      marginTop: 4,
                      lineHeight: 1.22,
                    }}
                  >
                    {row.subLabel}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              background: panelBg,
              borderLeft: `4px solid ${redAccent}`,
              padding: isVertical ? "6px 10px" : "8px 12px",
              borderRadius: 4,
              fontFamily: NBE_FONTS.body,
              fontSize: bodyFont,
              fontWeight: 700,
              color: inkText,
              lineHeight: 1.25,
            }}
          >
            {mechanismNote}
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Metric Grounding Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: isVertical ? 8 : 14,
          marginTop: isVertical ? 9 : 14,
        }}
      >
        {activeMetrics.map((m) => (
          <div
            key={m.label}
            style={{
              background: subCardBg,
              border: `1.5px solid ${m.isRed ? redAccent : borderColor}`,
              borderRadius: 7,
              padding: isVertical ? "7px 9px" : "9px 14px",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 12,
                fontWeight: 800,
                color: mutedText,
                letterSpacing: "0.04em",
              }}
            >
              {m.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 19 : 23,
                fontWeight: 900,
                color: m.isRed ? redAccent : inkText,
                marginTop: 2,
                lineHeight: 1.15,
              }}
            >
              {m.value}
            </div>
            {m.sub && (
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: isVertical ? 15 : 12.5,
                  color: mutedText,
                  marginTop: 2,
                  lineHeight: 1.2,
                }}
              >
                {m.sub}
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
          marginTop: isVertical ? 6 : 10,
          paddingTop: isVertical ? 5 : 7,
          borderTop: `1px solid ${borderColor}`,
          fontFamily: NBE_FONTS.mono,
          fontSize: isVertical ? 15 : 12,
          color: mutedText,
          gap: 12,
        }}
      >
        <span>{footerLeft}</span>
        {!isVertical && <span style={{ fontWeight: 800, color: redAccent }}>{footerRight}</span>}
      </div>
    </div>
  );
};
