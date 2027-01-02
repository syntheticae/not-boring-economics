import React, { useMemo } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface CapexCashPeriod {
  period: string;
  ocfB: number;
  capexB: number;
  fcfLabel: string;
  isNegative?: boolean;
}

export interface LeverageLedgerRow {
  label: string;
  value: string;
  sub: string;
  isRed?: boolean;
}

export interface CapexBridgeKpi {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface CapexBacklogBridgeBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  periods?: CapexCashPeriod[];
  bridgeLeftTop?: string;
  bridgeLeftVal?: string;
  bridgeLeftSub?: string;
  bridgeCenterLabel?: string;
  bridgeCenterSub?: string;
  bridgeRightTop?: string;
  bridgeRightVal?: string;
  bridgeRightSub?: string;
  ledgerTitle?: string;
  ledgerRows?: LeverageLedgerRow[];
  kpis?: CapexBridgeKpi[];
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean | "vertical";
}

const DEFAULT_PERIODS: CapexCashPeriod[] = [
  { period: "FY24", ocfB: 18.7, capexB: 6.9, fcfLabel: "+$11.8B", isNegative: false },
  { period: "FY26", ocfB: 32.0, capexB: 55.7, fcfLabel: "-$23.7B", isNegative: true },
  { period: "6M27", ocfB: 29.5, capexB: 59.3, fcfLabel: "-$29.8B", isNegative: true },
];

const DEFAULT_LEDGER_ROWS: LeverageLedgerRow[] = [
  { label: "ON-BS DEBT + LEASES", value: "$187.9B", sub: "$134.9B notes + $53.0B leases", isRed: true },
  { label: "OFF-BS DC LEASES", value: "$263.0B", sub: "15-19 yr unstarted terms", isRed: true },
  { label: "C&S GROSS MARGIN", value: "78.8% -> 61.0%", sub: "-17.8 pts (FY24 to Q2 FY27)", isRed: false },
];

const DEFAULT_KPIS: CapexBridgeKpi[] = [
  { label: "TTM FREE CASH FLOW", value: "-$43.2B", sub: "12m ended Nov 2026", isRed: true },
  { label: "6M CAPEX / REV", value: "143.2%", sub: "$59.3B vs $41.4B rev", isRed: true },
  { label: "SIGNED RPO BACKLOG", value: "$638B", sub: "Only 15% in next 12m", isRed: false },
];

function roughDrawableToPaths(drawable: any): Array<{ d: string; stroke?: string; fill?: string; strokeWidth?: number }> {
  const ops = rough.generator().toPaths(drawable);
  return ops.map((p: any) => ({
    d: p.d,
    stroke: p.stroke && p.stroke !== "none" ? p.stroke : undefined,
    fill: p.fill && p.fill !== "none" ? p.fill : undefined,
    strokeWidth: p.strokeWidth,
  }));
}

/**
 * EP44 Innovation Bet: CapexBacklogBridgeBoard
 * Strict 3-color editorial board (NbeSurfaceContext cream/ink/crimson aware; zero 2D gold, zero cyanotype blue).
 * Visualizes upfront CapEx vs Operating Cash Flow chasm, multi-year backlog-to-lease duration mismatch,
 * and balance-sheet leverage stress ledger in both 16:9 desktop and native unscaled 760px compact="vertical" 9:16.
 * Pre-settles hero cards, bars, and solid opaque pills <= 10f for instant still & playback readability.
 */
export const CapexBacklogBridgeBoard: React.FC<CapexBacklogBridgeBoardProps> = ({
  sourceTag = "SEC FORM 10-K / Q2 FY27 10-Q · ORACLE CORP (ORCL)",
  modelBadge = "CAPEX-TO-BACKLOG BRIDGE",
  headline = "CASH OUT *TODAY* VS. IOUs *LATER*",
  periods = DEFAULT_PERIODS,
  bridgeLeftTop = "CASH OUT (6M FY27)",
  bridgeLeftVal = "$59.3B",
  bridgeLeftSub = "143% rev · 6-yr life",
  bridgeCenterLabel = "DURATION MISMATCH",
  bridgeCenterSub = "15–19 YR LEASES vs 1–5 YR DEALS",
  bridgeRightTop = "BACKLOG PROMISE",
  bridgeRightVal = "$638B",
  bridgeRightSub = "15% in 12m · RPO",
  ledgerTitle = "BALANCE SHEET & MARGIN STRESS",
  ledgerRows = DEFAULT_LEDGER_ROWS,
  kpis = DEFAULT_KPIS,
  stampLabel = "CASH CHASM",
  footerLeft = "ORCL FY24–FY26 10-K & Q2 FY27 10-Q (period ended Nov 30, 2026)",
  footerRight = "Cash CapEx excl. $7.9B finance lease ROU additions",
  startFrame = 0,
  stampFrame = 14,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surface = useNbeSurface();
  const isVertical = compact === "vertical" || compact === true;

  const isDark = surface === "ink";
  const isCrimson = surface === "crimson";

  const boardBg = isDark
    ? "#161920"
    : isCrimson
      ? "#8A140E"
      : "#FAFAF7";
  const panelBg = isDark
    ? "#1D212B"
    : isCrimson
      ? "#76100B"
      : "#F3F1EA";
  const pillBg = isDark
    ? "#14171E"
    : isCrimson
      ? "#6A0E0A"
      : "#FFFFFF";
  const inkText = isDark || isCrimson ? "#FAFAF7" : NBE_COLORS.ink;
  const mutedText = isDark
    ? "rgba(250,250,247,0.72)"
    : isCrimson
      ? "rgba(250,250,247,0.80)"
      : "#4B4B48";
  const borderInk = isDark
    ? "rgba(250,250,247,0.22)"
    : isCrimson
      ? "rgba(250,250,247,0.28)"
      : "rgba(17,17,17,0.22)";
  const redAccent = isDark
    ? NBE_SURFACES.ink.accentText
    : isCrimson
      ? "#FFFFFF"
      : NBE_COLORS.red;
  const redFillSolid = isCrimson ? "#FAFAF7" : NBE_COLORS.red;
  const neutralBarStroke = isDark ? "rgba(250,250,247,0.82)" : isCrimson ? "#FAFAF7" : "#111111";

  const lf = Math.max(0, frame - startFrame);

  // Fast pre-settled springs (settled <= 10f so sampled stills never catch mid-fade states)
  const panelSpring = spring({
    frame: lf + 6,
    fps,
    config: { damping: 18, stiffness: 260, mass: 0.65 },
  });
  const barProgress = interpolate(lf, [0, 9], [0.72, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampP = spring({
    frame: Math.max(0, lf - Math.max(0, stampFrame - 6)),
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.65 },
  });

  // Kinetic pulse along duration bridge (0 -> 1 loop every 48 frames)
  const pulseT = (lf % 48) / 48;
  const pulseT2 = ((lf + 24) % 48) / 48;

  const boardW = width ?? (isVertical ? 760 : 1540);
  const maxVal = Math.max(...periods.flatMap((p) => [p.ocfB, p.capexB]), 60);

  // Memoize roughjs geometries before any render branching
  const rough16x9 = useMemo(() => {
    const gen = rough.generator();
    const chartW = 470;
    const chartH = 215;
    const baseY = 186;
    const padX = 24;
    const colSpan = (chartW - padX * 2) / Math.max(1, periods.length);
    const barW = 40;

    const axisLine = roughDrawableToPaths(
      gen.line(14, baseY, chartW - 14, baseY, { stroke: neutralBarStroke, strokeWidth: 2, roughness: 1.1, seed: 11 })
    );

    const bars = periods.map((p, idx) => {
      const cx = padX + colSpan * idx + colSpan * 0.5;
      const ocfH = Math.max(18, Math.round((p.ocfB / maxVal) * 136));
      const capH = Math.max(18, Math.round((p.capexB / maxVal) * 136));
      const ocfRect = roughDrawableToPaths(
        gen.rectangle(cx - barW - 4, baseY - ocfH, barW, ocfH, {
          stroke: neutralBarStroke,
          fill: isDark ? "rgba(250,250,247,0.22)" : "rgba(17,17,17,0.14)",
          fillStyle: "solid",
          strokeWidth: 2,
          roughness: 1.15,
          seed: 20 + idx * 3,
        })
      );
      const capRect = roughDrawableToPaths(
        gen.rectangle(cx + 4, baseY - capH, barW, capH, {
          stroke: redAccent,
          fill: redFillSolid,
          fillStyle: "hachure",
          hachureAngle: -42,
          hachureGap: 6,
          fillWeight: 2.2,
          strokeWidth: 2.2,
          roughness: 1.2,
          seed: 31 + idx * 3,
        })
      );
      return { cx, ocfH, capH, ocfRect, capRect, period: p };
    });

    const bridgeLine = roughDrawableToPaths(
      gen.line(26, 94, 344, 94, { stroke: redAccent, strokeWidth: 3.2, roughness: 1.25, seed: 77 })
    );
    const bridgeArrow = roughDrawableToPaths(
      gen.linearPath(
        [
          [326, 80],
          [346, 94],
          [326, 108],
        ],
        { stroke: redAccent, strokeWidth: 3.2, roughness: 1.1, seed: 78 }
      )
    );

    return { chartW, chartH, baseY, axisLine, bars, bridgeLine, bridgeArrow };
  }, [periods, maxVal, neutralBarStroke, redAccent, redFillSolid, isDark]);

  const roughVert = useMemo(() => {
    const gen = rough.generator();
    const chartW = 688;
    const baseY = 148;
    const colSpan = chartW / Math.max(1, periods.length);
    const barW = 54;

    const axisLine = roughDrawableToPaths(
      gen.line(16, baseY, chartW - 16, baseY, { stroke: neutralBarStroke, strokeWidth: 2, roughness: 1.1, seed: 101 })
    );

    const bars = periods.map((p, idx) => {
      const cx = 16 + colSpan * idx + colSpan * 0.5;
      const ocfH = Math.max(16, Math.round((p.ocfB / maxVal) * 98));
      const capH = Math.max(16, Math.round((p.capexB / maxVal) * 98));
      const ocfRect = roughDrawableToPaths(
        gen.rectangle(cx - barW - 5, baseY - ocfH, barW, ocfH, {
          stroke: neutralBarStroke,
          fill: isDark ? "rgba(250,250,247,0.22)" : "rgba(17,17,17,0.14)",
          fillStyle: "solid",
          strokeWidth: 2,
          roughness: 1.15,
          seed: 120 + idx * 3,
        })
      );
      const capRect = roughDrawableToPaths(
        gen.rectangle(cx + 5, baseY - capH, barW, capH, {
          stroke: redAccent,
          fill: redFillSolid,
          fillStyle: "hachure",
          hachureAngle: -42,
          hachureGap: 6,
          fillWeight: 2.2,
          strokeWidth: 2.2,
          roughness: 1.2,
          seed: 131 + idx * 3,
        })
      );
      return { cx, ocfH, capH, ocfRect, capRect, period: p };
    });

    const bridgeLine = roughDrawableToPaths(
      gen.line(18, 42, 232, 42, { stroke: redAccent, strokeWidth: 3.2, roughness: 1.2, seed: 155 })
    );
    const bridgeArrow = roughDrawableToPaths(
      gen.linearPath(
        [
          [214, 30],
          [234, 42],
          [214, 54],
        ],
        { stroke: redAccent, strokeWidth: 3.2, roughness: 1.1, seed: 156 }
      )
    );

    return { chartW, baseY, axisLine, bars, bridgeLine, bridgeArrow };
  }, [periods, maxVal, neutralBarStroke, redAccent, redFillSolid, isDark]);

  // NATIVE UNSCALED 760px 9:16 VERTICAL MODE (>= 15px ALL LABELS, ZERO SCALE SHRINKING)
  if (isVertical) {
    return (
      <div
        style={{
          width: boardW,
          backgroundColor: boardBg,
          border: `2.5px solid ${inkText}`,
          boxShadow: isDark ? "0 14px 36px rgba(0,0,0,0.48)" : "10px 10px 0 rgba(17,17,17,0.14)",
          padding: "20px 24px 18px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          opacity: Math.min(1, panelSpring),
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: redAccent,
                textTransform: "uppercase",
              }}
            >
              {modelBadge}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 32,
                fontWeight: 800,
                lineHeight: 1.06,
                color: inkText,
                letterSpacing: "-0.02em",
              }}
            >
              {headline.replace(/\*/g, "")}
            </div>
          </div>
          <div
            style={{
              flexShrink: 0,
              border: `2.5px solid ${redAccent}`,
              backgroundColor: pillBg,
              color: redAccent,
              padding: "5px 12px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.08em",
              transform: `rotate(-1deg) scale(${interpolate(stampP, [0, 1], [1.12, 1])})`,
            }}
          >
            {stampLabel}
          </div>
        </div>

        {/* Stage 1: OCF vs Cash CapEx Chasm */}
        <div
          style={{
            backgroundColor: panelBg,
            border: `1.5px solid ${borderInk}`,
            padding: "12px 12px 10px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: inkText }}>
              OPERATING CASH VS. CASH CAPEX
            </span>
            <div style={{ display: "flex", gap: 14, fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700 }}>
              <span style={{ color: mutedText }}>■ OCF</span>
              <span style={{ color: redAccent }}>▨ CAPEX</span>
            </div>
          </div>
          <svg width={roughVert.chartW} height={184} viewBox={`0 0 ${roughVert.chartW} 184`} style={{ display: "block" }}>
            {roughVert.axisLine.map((p, i) => (
              <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
            ))}
            {roughVert.bars.map((b, idx) => {
              const sc = barProgress;
              const ocfTop = roughVert.baseY - b.ocfH * sc;
              const capTop = roughVert.baseY - b.capH * sc;
              return (
                <g key={idx}>
                  <g transform={`translate(0, ${roughVert.baseY * (1 - sc)}) scale(1, ${sc})`}>
                    {b.ocfRect.map((r, j) => (
                      <path key={`o${j}`} d={r.d} stroke={r.stroke} fill={r.fill ?? "none"} strokeWidth={r.strokeWidth} />
                    ))}
                    {b.capRect.map((r, j) => (
                      <path key={`c${j}`} d={r.d} stroke={r.stroke} fill={r.fill ?? "none"} strokeWidth={r.strokeWidth} />
                    ))}
                  </g>
                  {/* Solid 100%-opaque value pills */}
                  <rect x={b.cx - 60} y={Math.max(4, ocfTop - 28)} width={56} height={24} rx={3} fill={pillBg} stroke={borderInk} strokeWidth={1.2} />
                  <text
                    x={b.cx - 32}
                    y={Math.max(21, ocfTop - 11)}
                    textAnchor="middle"
                    fill={inkText}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={15}
                    fontWeight={700}
                  >
                    ${b.period.ocfB.toFixed(0)}B
                  </text>
                  <rect x={b.cx + 4} y={Math.max(4, capTop - 28)} width={58} height={24} rx={3} fill={pillBg} stroke={redAccent} strokeWidth={1.5} />
                  <text
                    x={b.cx + 33}
                    y={Math.max(21, capTop - 11)}
                    textAnchor="middle"
                    fill={redAccent}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={15}
                    fontWeight={800}
                  >
                    ${b.period.capexB.toFixed(0)}B
                  </text>
                  <text
                    x={b.cx}
                    y={174}
                    textAnchor="middle"
                    fill={inkText}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={16}
                    fontWeight={800}
                  >
                    {b.period.period} ({b.period.fcfLabel})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Stage 2: Cash Out Today -> Backlog Promise Bridge */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 252px 1fr",
            alignItems: "center",
            gap: 10,
            backgroundColor: panelBg,
            border: `1.5px solid ${borderInk}`,
            padding: "12px 14px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: redAccent }}>{bridgeLeftTop}</div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 900, color: redAccent, lineHeight: 1.0 }}>
              {bridgeLeftVal}
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 600, color: mutedText }}>{bridgeLeftSub}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <svg width={250} height={84} viewBox="0 0 250 84" style={{ display: "block" }}>
              {roughVert.bridgeLine.map((p, i) => (
                <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
              ))}
              {roughVert.bridgeArrow.map((p, i) => (
                <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
              ))}
              <circle cx={24 + pulseT * 196} cy={42} r={5.5} fill={redAccent} />
              <circle cx={24 + pulseT2 * 196} cy={42} r={4.5} fill={inkText} />
              <rect x={22} y={4} width={206} height={26} rx={4} fill={pillBg} stroke={redAccent} strokeWidth={1.6} />
              <text
                x={125}
                y={22}
                textAnchor="middle"
                fill={redAccent}
                fontFamily={NBE_FONTS.mono}
                fontSize={15}
                fontWeight={800}
              >
                {bridgeCenterLabel}
              </text>
              <rect x={8} y={54} width={234} height={26} rx={4} fill={pillBg} stroke={borderInk} strokeWidth={1.2} />
              <text
                x={125}
                y={72}
                textAnchor="middle"
                fill={inkText}
                fontFamily={NBE_FONTS.mono}
                fontSize={15}
                fontWeight={700}
              >
                19-YR LEASE vs 5-YR DEAL
              </text>
            </svg>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 3, textAlign: "right" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: mutedText }}>{bridgeRightTop}</div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 900, color: inkText, lineHeight: 1.0 }}>
              {bridgeRightVal}
            </div>
            <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 600, color: mutedText }}>{bridgeRightSub}</div>
          </div>
        </div>

        {/* Stage 3: 3-Metric Settlement Tape */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {kpis.slice(0, 3).map((k, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: pillBg,
                border: `1.5px solid ${k.isRed ? redAccent : borderInk}`,
                padding: "10px 12px",
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, color: mutedText }}>
                {k.label}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 30,
                  fontWeight: 900,
                  color: k.isRed ? redAccent : inkText,
                  lineHeight: 1.05,
                }}
              >
                {k.value}
              </div>
              {k.sub && (
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 600, color: mutedText }}>
                  {k.sub}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // FULL 16:9 DESKTOP EDITORIAL BOARD (width ~1540px)
  return (
    <div
      style={{
        width: boardW,
        backgroundColor: boardBg,
        border: `3px solid ${inkText}`,
        boxShadow: isDark ? "0 18px 44px rgba(0,0,0,0.48)" : "12px 12px 0 rgba(17,17,17,0.12)",
        padding: "24px 30px 20px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        opacity: Math.min(1, panelSpring),
      }}
    >
      {/* Top Editorial Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderBottom: `2px solid ${borderInk}`,
          paddingBottom: 14,
          gap: 20,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                backgroundColor: redFillSolid,
                color: isCrimson ? NBE_COLORS.red : "#FAFAF7",
                fontFamily: NBE_FONTS.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.1em",
                padding: "4px 10px",
              }}
            >
              {modelBadge}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: mutedText }}>
              {sourceTag}
            </span>
          </div>
          <EditorialHeadlineReveal
            text={headline}
            fontSize={44}
            startFrame={Math.max(-8, startFrame - 10)}
            color={inkText}
            italicColor={redAccent}
          />
        </div>

        <div
          style={{
            border: `3px solid ${redAccent}`,
            backgroundColor: pillBg,
            color: redAccent,
            padding: "8px 18px",
            fontFamily: NBE_FONTS.mono,
            fontSize: 18,
            fontWeight: 900,
            letterSpacing: "0.1em",
            transform: `rotate(-1.5deg) scale(${interpolate(stampP, [0, 1], [1.14, 1])})`,
            flexShrink: 0,
          }}
        >
          {stampLabel}
        </div>
      </div>

      {/* Main 3-Column Bridge Architecture */}
      <div style={{ display: "grid", gridTemplateColumns: "510px 410px 1fr", gap: 20, alignItems: "stretch" }}>
        {/* Left: Operating Cash Flow vs Cash CapEx Chasm */}
        <div
          style={{
            backgroundColor: panelBg,
            border: `1.5px solid ${borderInk}`,
            padding: "16px 18px 12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: inkText }}>
              1. CASH IN VS. CAPEX OUT
            </span>
            <div style={{ display: "flex", gap: 12, fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700 }}>
              <span style={{ color: mutedText }}>■ OCF</span>
              <span style={{ color: redAccent }}>▨ CAPEX</span>
            </div>
          </div>

          <svg
            width={rough16x9.chartW}
            height={rough16x9.chartH}
            viewBox={`0 0 ${rough16x9.chartW} ${rough16x9.chartH}`}
            style={{ display: "block", marginTop: 8 }}
          >
            {rough16x9.axisLine.map((p, i) => (
              <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
            ))}
            {rough16x9.bars.map((b, idx) => {
              const sc = barProgress;
              const ocfTop = rough16x9.baseY - b.ocfH * sc;
              const capTop = rough16x9.baseY - b.capH * sc;
              return (
                <g key={idx}>
                  <g transform={`translate(0, ${rough16x9.baseY * (1 - sc)}) scale(1, ${sc})`}>
                    {b.ocfRect.map((r, j) => (
                      <path key={`o${j}`} d={r.d} stroke={r.stroke} fill={r.fill ?? "none"} strokeWidth={r.strokeWidth} />
                    ))}
                    {b.capRect.map((r, j) => (
                      <path key={`c${j}`} d={r.d} stroke={r.stroke} fill={r.fill ?? "none"} strokeWidth={r.strokeWidth} />
                    ))}
                  </g>
                  <rect x={b.cx - 48} y={Math.max(4, ocfTop - 27)} width={46} height={22} rx={3} fill={pillBg} stroke={borderInk} strokeWidth={1.2} />
                  <text
                    x={b.cx - 25}
                    y={Math.max(19, ocfTop - 12)}
                    textAnchor="middle"
                    fill={inkText}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={13}
                    fontWeight={800}
                  >
                    ${b.period.ocfB.toFixed(0)}B
                  </text>
                  <rect x={b.cx + 2} y={Math.max(4, capTop - 27)} width={48} height={22} rx={3} fill={pillBg} stroke={redAccent} strokeWidth={1.5} />
                  <text
                    x={b.cx + 26}
                    y={Math.max(19, capTop - 12)}
                    textAnchor="middle"
                    fill={redAccent}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={13}
                    fontWeight={800}
                  >
                    ${b.period.capexB.toFixed(0)}B
                  </text>
                  <text
                    x={b.cx}
                    y={208}
                    textAnchor="middle"
                    fill={inkText}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={14}
                    fontWeight={800}
                  >
                    {b.period.period} ({b.period.fcfLabel})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Center: The Duration & Conversion Bridge */}
        <div
          style={{
            backgroundColor: panelBg,
            border: `1.5px solid ${borderInk}`,
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: inkText }}>
            2. TIMING & DURATION BRIDGE
          </span>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: 8 }}>
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: redAccent }}>{bridgeLeftTop}</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 900, color: redAccent, lineHeight: 1.02 }}>
                {bridgeLeftVal}
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 14, fontWeight: 600, color: mutedText, marginTop: 2 }}>
                {bridgeLeftSub}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: mutedText }}>{bridgeRightTop}</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 900, color: inkText, lineHeight: 1.02 }}>
                {bridgeRightVal}
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 14, fontWeight: 600, color: mutedText, marginTop: 2 }}>
                {bridgeRightSub}
              </div>
            </div>
          </div>

          <svg width={370} height={138} viewBox="0 0 370 138" style={{ display: "block", margin: "4px auto 0" }}>
            {rough16x9.bridgeLine.map((p, i) => (
              <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
            ))}
            {rough16x9.bridgeArrow.map((p, i) => (
              <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
            ))}
            <circle cx={34 + pulseT * 296} cy={94} r={6.5} fill={redAccent} />
            <circle cx={34 + pulseT2 * 296} cy={94} r={5} fill={inkText} />

            {/* 100%-opaque solid backing pills cleanly above and below bridge line */}
            <rect x={60} y={14} width={250} height={32} rx={4} fill={pillBg} stroke={redAccent} strokeWidth={2} />
            <text
              x={185}
              y={35}
              textAnchor="middle"
              fill={redAccent}
              fontFamily={NBE_FONTS.mono}
              fontSize={15}
              fontWeight={900}
            >
              {bridgeCenterLabel}
            </text>

            <rect x={16} y={108} width={338} height={26} rx={4} fill={pillBg} stroke={borderInk} strokeWidth={1.4} />
            <text
              x={185}
              y={126}
              textAnchor="middle"
              fill={inkText}
              fontFamily={NBE_FONTS.mono}
              fontSize={13.5}
              fontWeight={700}
            >
              {bridgeCenterSub}
            </text>
          </svg>
        </div>

        {/* Right: Leverage & Margin Stress Ledger */}
        <div
          style={{
            backgroundColor: panelBg,
            border: `1.5px solid ${borderInk}`,
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: inkText }}>
            3. {ledgerTitle}
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
            {ledgerRows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: pillBg,
                  border: `1.5px solid ${row.isRed ? redAccent : borderInk}`,
                  padding: "10px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: inkText }}>
                    {row.label}
                  </span>
                  <span style={{ fontFamily: NBE_FONTS.body, fontSize: 13.5, fontWeight: 600, color: mutedText }}>
                    {row.sub}
                  </span>
                </div>
                {idx === 0 ? (
                  <RedPenWrap mode="circle" startFrame={startFrame + 2} durationFrames={10}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 28,
                        fontWeight: 900,
                        color: row.isRed ? redAccent : inkText,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.value}
                    </span>
                  </RedPenWrap>
                ) : (
                  <span
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 26,
                      fontWeight: 900,
                      color: row.isRed ? redAccent : inkText,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.value}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom 3-Metric Settlement Tape */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {kpis.slice(0, 3).map((k, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: pillBg,
              border: `2px solid ${k.isRed ? redAccent : borderInk}`,
              padding: "12px 18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: mutedText }}>
                {k.label}
              </span>
              {k.sub && (
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 14, fontWeight: 600, color: mutedText }}>
                  {k.sub}
                </span>
              )}
            </div>
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 36,
                fontWeight: 900,
                color: k.isRed ? redAccent : inkText,
                whiteSpace: "nowrap",
              }}
            >
              {k.value}
            </span>
          </div>
        ))}
      </div>

      {/* Footer Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1.5px solid ${borderInk}`,
          paddingTop: 10,
          fontFamily: NBE_FONTS.mono,
          fontSize: 13.5,
          fontWeight: 600,
          color: mutedText,
        }}
      >
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>
    </div>
  );
};
