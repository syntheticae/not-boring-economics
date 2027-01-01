import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface PassThroughRow {
  code: string;
  label: string;
  detail: string;
  barPct: number;
  valuePill: string;
  tagPill: string;
  isHeroRed?: boolean;
}

export interface PassThroughMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface PassThroughLoopStep {
  step: string;
  title: string;
  sub: string;
  isRed?: boolean;
}

export interface CreditPassThroughBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftHeader?: string;
  leftBadge?: string;
  injectionLabel?: string;
  injectionValue?: string;
  bottleneckLabel?: string;
  capturedPct?: number;
  capturedLabel?: string;
  capturedValue?: string;
  remainderLabel?: string;
  remainderValue?: string;
  nuanceNote?: string;
  rightHeader?: string;
  rightBadge?: string;
  auditRows?: PassThroughRow[];
  loopSteps?: PassThroughLoopStep[];
  metrics?: PassThroughMetricTile[];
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

const DEFAULT_ROWS: PassThroughRow[] = [
  {
    code: "SUB",
    label: "1. SUBSIDIZED FEDERAL LOANS",
    detail: "HERA 2007–08 cap hike across 5,560 colleges · zero offsetting grant rise",
    barPct: 92,
    valuePill: "~60¢ / $1",
    tagPill: "STICKER CAPTURE",
    isHeroRed: true,
  },
  {
    code: "UNSUB",
    label: "2. UNSUBSIDIZED FEDERAL LOANS",
    detail: "ECASLA 2008–09 +$2,000 cap · steepest at expensive & private schools",
    barPct: 38,
    valuePill: "~20¢ / $1",
    tagPill: "PASS-THROUGH",
  },
  {
    code: "MACRO",
    label: "3. LONG-RUN CREDIT SHARE",
    detail: "Gordon & Hedlund (KC Fed): borrowing limits share of 1987–2010 surge",
    barPct: 68,
    valuePill: "~40% SHARE",
    tagPill: "MACRO MODEL",
  },
];

const VERTICAL_ROWS: PassThroughRow[] = [
  {
    code: "SUB",
    label: "SUBSIDIZED LOANS",
    detail: "Zero offsetting institutional grant rise",
    barPct: 92,
    valuePill: "~60¢ / $1",
    tagPill: "CAPTURE",
    isHeroRed: true,
  },
  {
    code: "UNSUB",
    label: "UNSUBSIDIZED LOANS",
    detail: "Steepest at expensive & private schools",
    barPct: 38,
    valuePill: "~20¢ / $1",
    tagPill: "PASS-THRU",
  },
  {
    code: "PELL",
    label: "PELL GRANTS (RFS 2019)",
    detail: "Positive point estimate, statistically insig.",
    barPct: 24,
    valuePill: "INSIG.",
    tagPill: "PUBLISHED",
  },
];

const DEFAULT_LOOP: PassThroughLoopStep[] = [
  { step: "01", title: "CREDIT CAP RISES", sub: "Lawmakers expand federal loan limits" },
  { step: "02", title: "STICKER CAPTURES 60¢", sub: "Inelastic supply absorbs fresh credit", isRed: true },
  { step: "03", title: "DEBT CEILING CLIMBS", sub: "Higher tuition triggers next cap hike" },
];

const DEFAULT_METRICS: PassThroughMetricTile[] = [
  { label: "NY FED / RFS SAMPLE", value: "5,560 SCHOOLS", sub: "Title IV panel (Lucca-Nadauld-Shen)" },
  { label: "REAL 4-YR TUITION", value: "3.00× (1980–24)", sub: "$5,999 → $17,996 (2023-24 USD) · NCES", isRed: true },
  { label: "FEDERAL LOAN DEBT", value: "$1.7T / 42.8M", sub: "U.S. FSA Data Center · Sep 30, 2026" },
];

const VERTICAL_METRICS: PassThroughMetricTile[] = [
  { label: "NY FED SAMPLE", value: "5,560 SCHOOLS", sub: "RFS 2019 panel" },
  { label: "REAL TUITION", value: "3.00× REAL", sub: "1980–24 NCES", isRed: true },
  { label: "U.S. DEBT", value: "$1.7T / 42.8M", sub: "FSA Sep 2026" },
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

export const CreditPassThroughBoard: React.FC<CreditPassThroughBoardProps> = ({
  sourceTag = "NY FED SR 733 · RFS 2019 · NCES 330.10",
  modelBadge = "CREDIT PASS-THROUGH AUDIT",
  headline = "Every +$1.00 Subsidized Loan Cap Adds ~60¢ to Sticker Tuition",
  leftHeader = "SUPPLY-CONSTRAINED CREDIT FUNNEL",
  leftBadge = "5,560 TITLE IV COLLEGES",
  injectionLabel = "FEDERAL CREDIT EXPANSION",
  injectionValue = "+$1.00 CAP",
  bottleneckLabel = "FIXED SEATS · INELASTIC SUPPLY",
  capturedPct = 60,
  capturedLabel = "CAPTURED BY STICKER TUITION",
  capturedValue = "~60¢",
  remainderLabel = "NET BORROWER RELIEF",
  remainderValue = "~40¢",
  nuanceNote = "Published RFS 2019: Pell pass-through positive but statistically insignificant.",
  rightHeader = "EMPIRICAL PASS-THROUGH LEDGER",
  rightBadge = "ZERO GRANT OFFSET",
  auditRows,
  loopSteps = DEFAULT_LOOP,
  metrics,
  stampLabel = "LOAN LOOP",
  stampSub = "+60¢ PASS-THROUGH",
  footerLeft = "Source: Lucca, Nadauld & Shen (NY Fed SR 733 / RFS 2019) · KC Fed Q1 2019",
  footerRight = "EMPIRICAL CREDIT-SUPPLY MECHANISM",
  cutoutSrc,
  startFrame = -24,
  stampFrame = 36,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surfaceKey = useNbeSurface();
  const isVertical = compact === "vertical";
  const isCompact = Boolean(compact);

  const boardW = width ?? (isVertical ? 760 : isCompact ? 920 : 1660);
  const rows = auditRows ?? (isVertical ? VERTICAL_ROWS : DEFAULT_ROWS);
  const tiles = metrics ?? (isVertical ? VERTICAL_METRICS : DEFAULT_METRICS);

  const isDark = surfaceKey === "ink";
  const isCrimson = surfaceKey === "crimson";

  const panelBg = isDark ? "#181B22" : isCrimson ? "#8F140E" : "#FAFAF7";
  const subCardBg = isDark ? "#12151B" : isCrimson ? "#7A100B" : "#F3F1EA";
  const inkText = isDark || isCrimson ? "#FAFAF7" : "#111111";
  const mutedText = isDark
    ? "rgba(250,250,247,0.74)"
    : isCrimson
      ? "rgba(250,250,247,0.82)"
      : "rgba(17,17,17,0.68)";
  const borderColor = isDark
    ? "rgba(250,250,247,0.22)"
    : isCrimson
      ? "rgba(250,250,247,0.34)"
      : "rgba(17,17,17,0.18)";
  const redAccent = isDark ? NBE_SURFACES.ink.accentText : isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const redFill = isCrimson ? "#FAFAF7" : NBE_COLORS.red;
  const pillBg = isDark ? "#111318" : isCrimson ? "#630B07" : "#FAFAF7";
  const barTrackBg = isDark
    ? "rgba(250,250,247,0.10)"
    : isCrimson
      ? "rgba(250,250,247,0.16)"
      : "rgba(17,17,17,0.08)";

  const localF = frame - startFrame;
  const reveal = spring({
    frame: Math.max(0, localF),
    fps,
    config: { damping: 18, stiffness: 130, mass: 0.9 },
  });
  const barGrow = interpolate(localF, [6, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampProgress = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.6 },
  });

  // Memoized roughjs schematic geometry (strictly before any early returns)
  const svgW = isVertical ? 684 : 740;
  const svgH = isVertical ? 248 : 284;

  const roughSpecs = useMemo(() => {
    const gen = rough.generator();
    const padX = 20;
    const innerW = svgW - padX * 2;
    const topBarY = 18;
    const topBarH = 44;

    const neckTopY = topBarY + topBarH + 12;
    const neckBotY = neckTopY + 56;
    const neckLeftX = svgW * 0.24;
    const neckRightX = svgW * 0.76;

    const splitY = neckBotY + 18;
    const splitH = 68;
    const clampedPct = Math.max(25, Math.min(80, capturedPct));
    const redW = Math.round((innerW - 10) * (clampedPct / 100));
    const remW = innerW - 10 - redW;

    const strokeInk = isDark || isCrimson ? "#FAFAF7" : "#111111";
    const strokeRed = isDark ? "#FF625B" : isCrimson ? "#FAFAF7" : "#D7261E";

    const topBox = toPaths(
      gen.rectangle(padX, topBarY, innerW, topBarH, {
        stroke: strokeInk,
        strokeWidth: 2.2,
        fill: isDark ? "rgba(250,250,247,0.12)" : isCrimson ? "rgba(250,250,247,0.15)" : "rgba(17,17,17,0.08)",
        fillStyle: "solid",
        roughness: 1.1,
        seed: 3901,
      }),
      strokeInk,
      2.2,
    );

    const funnelOutline = toPaths(
      gen.polygon(
        [
          [padX + 26, neckTopY],
          [padX + innerW - 26, neckTopY],
          [neckRightX, neckBotY],
          [neckLeftX, neckBotY],
        ],
        {
          stroke: strokeInk,
          strokeWidth: 2,
          fill: isDark ? "rgba(250,250,247,0.06)" : "rgba(17,17,17,0.05)",
          fillStyle: "solid",
          roughness: 1.15,
          seed: 3902,
        },
      ),
      strokeInk,
      2,
    );

    const capturedBar = toPaths(
      gen.rectangle(padX, splitY, redW, splitH, {
        stroke: strokeRed,
        strokeWidth: 2.6,
        fill: strokeRed,
        fillStyle: "hachure",
        hachureAngle: -42,
        hachureGap: 7.5,
        fillWeight: 2.2,
        roughness: 1.05,
        seed: 3903,
      }),
      strokeRed,
      2.6,
    );

    const remainderBar = toPaths(
      gen.rectangle(padX + redW + 10, splitY, remW, splitH, {
        stroke: strokeInk,
        strokeWidth: 2,
        fill: isDark ? "rgba(250,250,247,0.22)" : isCrimson ? "rgba(250,250,247,0.24)" : "rgba(17,17,17,0.16)",
        fillStyle: "hachure",
        hachureAngle: 42,
        hachureGap: 9,
        fillWeight: 1.5,
        roughness: 1.05,
        seed: 3904,
      }),
      strokeInk,
      2,
    );

    const arrowLeft = toPaths(
      gen.line(svgW * 0.36, neckBotY + 2, padX + redW * 0.5, splitY - 4, {
        stroke: strokeRed,
        strokeWidth: 2.6,
        roughness: 0.9,
        seed: 3905,
      }),
      strokeRed,
      2.6,
    );

    const arrowRight = toPaths(
      gen.line(svgW * 0.64, neckBotY + 2, padX + redW + 10 + remW * 0.5, splitY - 4, {
        stroke: strokeInk,
        strokeWidth: 2.1,
        roughness: 0.9,
        seed: 3906,
      }),
      strokeInk,
      2.1,
    );

    return {
      padX,
      innerW,
      topBarY,
      topBarH,
      neckTopY,
      neckBotY,
      splitY,
      splitH,
      redW,
      remW,
      topBox,
      funnelOutline,
      capturedBar,
      remainderBar,
      arrowLeft,
      arrowRight,
    };
  }, [svgW, capturedPct, isDark, isCrimson]);

  const pad = isVertical ? 16 : 26;
  const headerFont = isVertical ? 15 : 13;
  const bodyFont = isVertical ? 15 : 14;
  const smallFont = isVertical ? 15 : 12.5;

  return (
    <div
      style={{
        width: boardW,
        background: panelBg,
        border: `2px solid ${borderColor}`,
        borderRadius: 10,
        padding: pad,
        boxSizing: "border-box",
        position: "relative",
        color: inkText,
        fontFamily: NBE_FONTS.body,
        opacity: interpolate(reveal, [0, 1], [0.2, 1]),
        transform: `translateY(${interpolate(reveal, [0, 1], [12, 0])}px)`,
        boxShadow: isDark
          ? "0 18px 44px rgba(0,0,0,0.42)"
          : "0 14px 34px rgba(17,17,17,0.10)",
      }}
    >
      {/* Top Kicker Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: 8,
          borderBottom: `1.5px solid ${borderColor}`,
          paddingBottom: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span
            style={{
              background: redFill,
              color: isCrimson ? "#8F140E" : "#FAFAF7",
              fontFamily: NBE_FONTS.mono,
              fontWeight: 800,
              fontSize: isVertical ? 15 : 13,
              letterSpacing: "0.08em",
              padding: "4px 10px",
              borderRadius: 4,
            }}
          >
            {modelBadge}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: headerFont,
              fontWeight: 700,
              color: mutedText,
              letterSpacing: "0.05em",
            }}
          >
            {sourceTag}
          </span>
        </div>

        {/* Tilted Editorial Stamp anchored cleanly in top-right (zero collision with panels) */}
        <div
          style={{
            border: `2.5px solid ${redAccent}`,
            borderRadius: 6,
            padding: isVertical ? "3px 9px" : "5px 14px",
            transform: `rotate(${isVertical ? -1 : -3.5}deg) scale(${interpolate(stampProgress, [0, 1], [1.28, 1])})`,
            opacity: interpolate(stampProgress, [0, 0.35, 1], [0, 1, 1]),
            background: pillBg,
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontWeight: 900,
              fontSize: isVertical ? 15 : 14,
              color: redAccent,
              letterSpacing: "0.08em",
              lineHeight: 1.1,
            }}
          >
            {stampLabel}
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontWeight: 700,
              fontSize: isVertical ? 15 : 11.5,
              color: inkText,
              marginTop: 2,
              lineHeight: 1.1,
            }}
          >
            {stampSub}
          </div>
        </div>
      </div>

      {/* Headline */}
      <div style={{ marginBottom: isVertical ? 8 : 18 }}>
        <EditorialHeadlineReveal
          text={headline}
          startFrame={startFrame + 2}
          fontSize={isVertical ? 30 : 34}
          lineHeight={1.14}
          color={inkText}
          italicColor={redAccent}
        />
      </div>

      {/* Main Content Grid (2 Columns in 16:9, Stacked in Vertical 9:16) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : "1.06fr 0.94fr",
          gap: isVertical ? 14 : 22,
          alignItems: "stretch",
        }}
      >
        {/* LEFT PANEL: Roughjs Credit-Supply Pass-Through Funnel */}
        <div
          style={{
            background: subCardBg,
            border: `1.5px solid ${borderColor}`,
            borderRadius: 8,
            padding: isVertical ? 14 : 16,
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
              marginBottom: 8,
              gap: 8,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontWeight: 800,
                fontSize: headerFont,
                color: inkText,
                letterSpacing: "0.06em",
              }}
            >
              {leftHeader}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontWeight: 700,
                fontSize: isVertical ? 15 : 12,
                color: redAccent,
                background: pillBg,
                border: `1px solid ${borderColor}`,
                padding: "2px 8px",
                borderRadius: 4,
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
            {/* Top Injection Bar */}
            {roughSpecs.topBox.map((p, i) => (
              <path
                key={`tb-${i}`}
                d={p.d}
                stroke={p.stroke}
                strokeWidth={p.strokeWidth}
                fill={p.fill}
              />
            ))}
            <text
              x={roughSpecs.padX + 16}
              y={roughSpecs.topBarY + 27}
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 16 : 15}
              fontWeight={800}
            >
              {injectionLabel}
            </text>
            {/* Solid Pill for +$1.00 CAP */}
            <rect
              x={roughSpecs.padX + roughSpecs.innerW - 154}
              y={roughSpecs.topBarY + 8}
              width={142}
              height={28}
              rx={5}
              fill={redFill}
            />
            <text
              x={roughSpecs.padX + roughSpecs.innerW - 83}
              y={roughSpecs.topBarY + 27}
              textAnchor="middle"
              fill={isCrimson ? "#8F140E" : "#FAFAF7"}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 16 : 15}
              fontWeight={900}
            >
              {injectionValue}
            </text>

            {/* Inelastic Supply Bottleneck */}
            {roughSpecs.funnelOutline.map((p, i) => (
              <path
                key={`fn-${i}`}
                d={p.d}
                stroke={p.stroke}
                strokeWidth={p.strokeWidth}
                fill={p.fill}
              />
            ))}
            <rect
              x={svgW * 0.5 - 178}
              y={roughSpecs.neckTopY + 14}
              width={356}
              height={28}
              rx={5}
              fill={pillBg}
              stroke={borderColor}
              strokeWidth={1.2}
            />
            <text
              x={svgW * 0.5}
              y={roughSpecs.neckTopY + 33}
              textAnchor="middle"
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 15 : 14}
              fontWeight={800}
            >
              {bottleneckLabel}
            </text>

            {/* Connector Arrows */}
            {roughSpecs.arrowLeft.map((p, i) => (
              <path key={`al-${i}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
            ))}
            {roughSpecs.arrowRight.map((p, i) => (
              <path key={`ar-${i}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
            ))}

            {/* Split Capture Bars with Solid Backing Pills (Zero Hachure Collisions!) */}
            <g opacity={interpolate(barGrow, [0, 1], [0.25, 1])}>
              {roughSpecs.capturedBar.map((p, i) => (
                <path
                  key={`cb-${i}`}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  fill={p.fill}
                />
              ))}
              {roughSpecs.remainderBar.map((p, i) => (
                <path
                  key={`rb-${i}`}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  fill={p.fill}
                />
              ))}
            </g>

            {/* Solid Backing Pill — Left Captured Value */}
            <rect
              x={roughSpecs.padX + 14}
              y={roughSpecs.splitY + 14}
              width={106}
              height={40}
              rx={6}
              fill={pillBg}
              stroke={redAccent}
              strokeWidth={2}
            />
            <text
              x={roughSpecs.padX + 67}
              y={roughSpecs.splitY + 41}
              textAnchor="middle"
              fill={redAccent}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 24 : 23}
              fontWeight={900}
            >
              {capturedValue}
            </text>
            <rect
              x={roughSpecs.padX + 130}
              y={roughSpecs.splitY + 18}
              width={Math.max(150, roughSpecs.redW - 144)}
              height={32}
              rx={5}
              fill={pillBg}
            />
            <text
              x={roughSpecs.padX + 140}
              y={roughSpecs.splitY + 39}
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 15 : 13.5}
              fontWeight={800}
            >
              {capturedLabel}
            </text>

            {/* Solid Backing Pill — Right Remainder Value */}
            <rect
              x={roughSpecs.padX + roughSpecs.redW + 22}
              y={roughSpecs.splitY + 14}
              width={94}
              height={40}
              rx={6}
              fill={pillBg}
              stroke={borderColor}
              strokeWidth={1.6}
            />
            <text
              x={roughSpecs.padX + roughSpecs.redW + 69}
              y={roughSpecs.splitY + 41}
              textAnchor="middle"
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 22 : 21}
              fontWeight={900}
            >
              {remainderValue}
            </text>

            {/* Clean Bottom Legend Under Split Bar */}
            <text
              x={roughSpecs.padX}
              y={roughSpecs.splitY + roughSpecs.splitH + 26}
              fill={mutedText}
              fontFamily={NBE_FONTS.mono}
              fontSize={isVertical ? 15 : 13}
              fontWeight={700}
            >
              {`${remainderValue} ${remainderLabel}`}
            </text>
            <text
              x={roughSpecs.padX}
              y={roughSpecs.splitY + roughSpecs.splitH + 49}
              fill={mutedText}
              fontFamily={NBE_FONTS.body}
              fontSize={isVertical ? 15 : 13}
              fontWeight={600}
            >
              {nuanceNote}
            </text>
          </svg>

          {/* 3-Step Feedback Escalation Strip (16:9 only to keep 9:16 crisp & uncrowded) */}
          {!isVertical && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 10,
                marginTop: 10,
                paddingTop: 10,
                borderTop: `1px dashed ${borderColor}`,
              }}
            >
              {loopSteps.map((s) => (
                <div
                  key={s.step}
                  style={{
                    background: pillBg,
                    border: `1.5px solid ${s.isRed ? redAccent : borderColor}`,
                    borderRadius: 6,
                    padding: "8px 10px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 12,
                      fontWeight: 900,
                      color: s.isRed ? redAccent : mutedText,
                    }}
                  >
                    {`LOOP ${s.step} · ${s.title}`}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 13,
                      color: inkText,
                      marginTop: 3,
                      lineHeight: 1.25,
                    }}
                  >
                    {s.sub}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT PANEL: 3-Row Pass-Through & Exposure Audit Ledger */}
        <div
          style={{
            background: subCardBg,
            border: `1.5px solid ${borderColor}`,
            borderRadius: 8,
            padding: isVertical ? 14 : 16,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 10 : 12,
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
                fontWeight: 800,
                fontSize: headerFont,
                color: inkText,
                letterSpacing: "0.06em",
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
                letterSpacing: "0.05em",
              }}
            >
              {rightBadge}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: isVertical ? 6 : 14 }}>
            {rows.map((r, idx) => {
              const rowDelay = startFrame + 8 + idx * 5;
              const rowFill = interpolate(frame - rowDelay, [0, 16], [0, r.barPct], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={r.code}
                  style={{
                    background: pillBg,
                    border: `1.5px solid ${r.isHeroRed ? redAccent : borderColor}`,
                    borderRadius: 7,
                    padding: isVertical ? "7px 11px" : "12px 14px",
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
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontWeight: 800,
                        fontSize: isVertical ? 16 : 14.5,
                        color: inkText,
                      }}
                    >
                      {r.label}
                    </span>
                    <span
                      style={{
                        background: r.isHeroRed ? redFill : barTrackBg,
                        color: r.isHeroRed ? (isCrimson ? "#8F140E" : "#FAFAF7") : inkText,
                        fontFamily: NBE_FONTS.mono,
                        fontWeight: 900,
                        fontSize: isVertical ? 16 : 14.5,
                        padding: "3px 9px",
                        borderRadius: 4,
                        flexShrink: 0,
                      }}
                    >
                      {r.valuePill}
                    </span>
                  </div>

                  {/* Meter Track */}
                  <div
                    style={{
                      height: isVertical ? 10 : 11,
                      width: "100%",
                      background: barTrackBg,
                      borderRadius: 4,
                      overflow: "hidden",
                      marginBottom: 6,
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${Math.max(4, rowFill)}%`,
                        background: r.isHeroRed ? redFill : isDark || isCrimson ? "#FAFAF7" : "#24272E",
                        borderRadius: 4,
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: bodyFont,
                        color: mutedText,
                        lineHeight: 1.25,
                      }}
                    >
                      {r.detail}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: smallFont,
                        fontWeight: 800,
                        color: r.isHeroRed ? redAccent : mutedText,
                        flexShrink: 0,
                      }}
                    >
                      {r.tagPill}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {cutoutSrc && !isVertical && (
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 4 }}>
              <Img
                src={staticFile(cutoutSrc)}
                style={{ width: 64, height: 46, objectFit: "contain" }}
              />
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 12.5,
                  color: mutedText,
                  fontWeight: 700,
                }}
              >
                CREDIT EXPANSION + FIXED SEATS → HIGHER STICKER TUITION
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom 3-Column Metric Grounding Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: isVertical ? 8 : 14,
          marginTop: isVertical ? 8 : 16,
        }}
      >
        {tiles.map((m) => (
          <div
            key={m.label}
            style={{
              background: subCardBg,
              border: `1.5px solid ${m.isRed ? redAccent : borderColor}`,
              borderRadius: 7,
              padding: isVertical ? "7px 9px" : "10px 14px",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 12,
                fontWeight: 800,
                color: mutedText,
                letterSpacing: "0.05em",
              }}
            >
              {m.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 20 : 24,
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
          paddingTop: isVertical ? 5 : 8,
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
