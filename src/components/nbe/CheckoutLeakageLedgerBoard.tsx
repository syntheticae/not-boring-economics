import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface LaborOffsetRow {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}

export interface LeakageRateBar {
  label: string;
  sublabel?: string;
  ratePct: number;
  rateLabel: string;
  annualImpactLabel: string;
  isBaseline?: boolean;
  isRed?: boolean;
}

export interface BreakEvenMetric {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface CheckoutLeakageLedgerBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  conduitTop?: string;
  conduitBottom?: string;
  laborRows?: LaborOffsetRow[];
  leakageBars?: LeakageRateBar[];
  settlementMetrics?: BreakEvenMetric[];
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

const DEFAULT_LABOR_ROWS: LaborOffsetRow[] = [
  {
    label: "MEDIAN CASHIER WAGE (BLS)",
    value: "$15.81 / HR",
    sub: "$32,880/yr · 3.11M US jobs (May 2025)",
  },
  {
    label: "4 CASHIERS → 1 ATTENDANT (3 CUT)",
    value: "+$98,640 / YR",
    sub: "1 attendant monitoring 4–6 kiosks (base wages)",
    accent: true,
  },
  {
    label: "4-KIOSK POD UPFRONT CAPEX",
    value: "~$125,000",
    sub: "vs. ~$1,500 standard POS lane (ex-AI cameras)",
  },
];

const COMPACT_LABOR_ROWS: LaborOffsetRow[] = [
  { label: "CASHIER WAGE", value: "$15.81/HR", sub: "BLS May 2025 median" },
  { label: "4->1 ATTENDANT", value: "+$98.6K/YR", sub: "3 FTE wages cut/pod", accent: true },
  { label: "4-KIOSK CAPEX", value: "~$125K", sub: "vs. $1.5K POS lane" },
];

const DEFAULT_LEAKAGE_BARS: LeakageRateBar[] = [
  {
    label: "US RETAIL SHRINK BASELINE",
    sublabel: "NRF NRSS industry average",
    ratePct: 1.6,
    rateLabel: "1.6%",
    annualImpactLabel: "$128K / YR",
    isBaseline: true,
  },
  {
    label: "GROCERY NET PROFIT MARGIN",
    sublabel: "FMI Food Retailing Speaks (2023–25)",
    ratePct: 2.1,
    rateLabel: "1.6–2.1%",
    annualImpactLabel: "THIN BUFFER",
  },
  {
    label: "HIGH-SCO FORMAT LOSS RATE",
    sublabel: "ECR / Univ. of Leicester (+33%–147%)",
    ratePct: 4.0,
    rateLabel: "~4.0%",
    annualImpactLabel: "$320K / YR",
    isRed: true,
  },
];

const COMPACT_LEAKAGE_BARS: LeakageRateBar[] = [
  { label: "US SHRINK AVG", ratePct: 1.6, rateLabel: "1.6%", annualImpactLabel: "BASELINE", isBaseline: true },
  { label: "GROCERY MARGIN", ratePct: 2.1, rateLabel: "1.6–2.1%", annualImpactLabel: "FMI NET" },
  { label: "HIGH-SCO LOSS", ratePct: 4.0, rateLabel: "~4.0%", annualImpactLabel: "2X+ LEAK", isRed: true },
];

const DEFAULT_METRICS: BreakEvenMetric[] = [
  { label: "BASE WAGE SAVING", value: "+$98,640", sub: "3 cashiers cut per 4-lane pod" },
  { label: "EXTRA SHRINK (+1.5%)", value: "-$120,000", sub: "On $8M/yr pod volume (ECR)", isRed: true },
  { label: "NET POD VERDICT", value: "WIPED OUT", sub: "Before CapEx, IT & AI vision", isRed: true },
];

const COMPACT_METRICS: BreakEvenMetric[] = [
  { label: "WAGE SAVED", value: "+$98.6K" },
  { label: "EXTRA LEAK", value: "-$120K+", isRed: true },
  { label: "NET LANE", value: "NEGATIVE", isRed: true },
];

function roughSvgPath(
  drawFn: (gen: ReturnType<typeof rough.generator>) => ReturnType<ReturnType<typeof rough.generator>["rectangle"]>
): Array<{ d: string; stroke?: string; strokeWidth?: number; fill?: string }> {
  const gen = rough.generator();
  const drawable = drawFn(gen);
  return gen.toPaths(drawable).map((p) => ({
    d: p.d,
    stroke: p.stroke && p.stroke !== "none" ? p.stroke : undefined,
    strokeWidth: p.strokeWidth,
    fill: p.fill && p.fill !== "none" ? p.fill : undefined,
  }));
}

export const CheckoutLeakageLedgerBoard: React.FC<CheckoutLeakageLedgerBoardProps> = ({
  sourceTag = "ECR RETAIL LOSS (BECK) · BLS MAY 2025 · FMI SPEAKS",
  modelBadge = "4-KIOSK POD BREAK-EVEN",
  headline = "Wage Savings vs. *2x Shrink* Leakage",
  leftStageTitle = "1. SPREADSHEET PAYROLL PITCH",
  rightStageTitle = "2. MARGIN VS. SHRINK REALITY",
  conduitTop = "2X SHRINK LEAK",
  conduitBottom = "+33% TO +147%",
  laborRows,
  leakageBars,
  settlementMetrics,
  stampLabel = "SAVINGS WIPED",
  stampSub = "NET NEGATIVE POD",
  footerLeft = "4-lane SCO pod (~$8M/yr vol): +$98.6K base wage cut vs -$120K+ extra shrink",
  footerRight = "VERIFIED TRACK 2 AUDIT",
  leftCutoutSrc = "media/ep28/cutouts/barcode_scanner_cutout.png",
  rightCutoutSrc = "media/ep28/cutouts/banana_bunch_cutout.png",
  startFrame = -12,
  stampFrame = 18,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surface = useNbeSurface();
  const isDark = surface === "ink";
  const isCrimson = surface === "crimson";

  const rows = laborRows ?? (compact ? COMPACT_LABOR_ROWS : DEFAULT_LABOR_ROWS);
  const bars = leakageBars ?? (compact ? COMPACT_LEAKAGE_BARS : DEFAULT_LEAKAGE_BARS);
  const metrics = settlementMetrics ?? (compact ? COMPACT_METRICS : DEFAULT_METRICS);

  const boardW = width ?? (compact ? 948 : 1620);
  const cardBg = isDark ? "#181B22" : isCrimson ? "#8F140E" : "#FAFAF7";
  const subPanelBg = isDark ? "#11141B" : isCrimson ? "#75100B" : "#F3F1EA";
  const inkText = isDark || isCrimson ? "#FAFAF7" : NBE_COLORS.ink;
  const mutedText = isDark ? "rgba(250,250,247,0.72)" : isCrimson ? "rgba(250,250,247,0.82)" : NBE_COLORS.muted;
  const redAccent = isDark ? NBE_SURFACES.ink.accentText : isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const borderColor = isDark ? "rgba(250,250,247,0.22)" : isCrimson ? "rgba(250,250,247,0.34)" : "rgba(17,17,17,0.18)";
  const trackBg = isDark ? "rgba(250,250,247,0.12)" : isCrimson ? "rgba(250,250,247,0.16)" : "rgba(17,17,17,0.09)";

  const maxRate = useMemo(() => Math.max(4.2, ...bars.map((b) => b.ratePct * 1.1)), [bars]);
  const conduitPaths = useMemo(
    () =>
      roughSvgPath((gen) =>
        gen.polygon(
          [
            [6, 22],
            [110, 22],
            [110, 8],
            [154, 40],
            [110, 72],
            [110, 58],
            [6, 58],
          ],
          {
            stroke: redAccent,
            strokeWidth: 2.6,
            fill: redAccent,
            fillStyle: "hachure",
            fillWeight: 1.4,
            hachureGap: 6,
            roughness: 1.15,
            seed: 2801,
          }
        )
      ),
    [redAccent]
  );

  const local = frame - startFrame;
  const enterProgress = spring({ frame: Math.max(0, local), fps, config: { damping: 18, stiffness: 140 } });
  const stampProgress = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 14, stiffness: 210 },
  });
  const stampScale = interpolate(stampProgress, [0, 1], [1.45, 1.0]);
  const stampOpacity = interpolate(stampProgress, [0, 0.25, 1], [0, 1, 1]);

  return (
    <div
      style={{
        width: boardW,
        background: cardBg,
        border: `2px solid ${borderColor}`,
        borderTop: `6px solid ${redAccent}`,
        padding: compact ? "18px 20px 16px" : "24px 30px 22px",
        boxSizing: "border-box",
        color: inkText,
        position: "relative",
        transform: `translateY(${interpolate(enterProgress, [0, 1], [18, 0])}px)`,
        opacity: interpolate(enterProgress, [0, 0.35, 1], [0.2, 1, 1]),
      }}
    >
      {/* Top Header Strip + Above-Border Stamp */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          marginBottom: compact ? 12 : 18,
          borderBottom: `1.5px solid ${borderColor}`,
          paddingBottom: compact ? 10 : 14,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 6,
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 14,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: mutedText,
            }}
          >
            <span
              style={{
                background: redAccent,
                color: isCrimson ? "#8F140E" : "#FAFAF7",
                padding: "2px 8px",
                fontWeight: 800,
              }}
            >
              {modelBadge}
            </span>
            <span>{sourceTag}</span>
          </div>
          <EditorialHeadlineReveal
            text={headline}
            fontSize={compact ? 30 : 40}
            color={inkText}
            italicColor={redAccent}
            startFrame={startFrame}
          />
        </div>

        {/* Clean non-overlapping status stamp */}
        <div
          style={{
            flexShrink: 0,
            border: `3px solid ${redAccent}`,
            padding: compact ? "6px 12px" : "8px 16px",
            textAlign: "center",
            transform: `scale(${stampScale}) rotate(-3deg)`,
            opacity: stampOpacity,
            background: isDark ? "rgba(255,98,91,0.12)" : isCrimson ? "rgba(255,255,255,0.12)" : "rgba(215,38,30,0.06)",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: compact ? 20 : 26,
              fontWeight: 900,
              letterSpacing: "0.04em",
              color: redAccent,
              lineHeight: 1.05,
            }}
          >
            {stampLabel}
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 11 : 12,
              fontWeight: 700,
              color: inkText,
              marginTop: 2,
              letterSpacing: "0.06em",
            }}
          >
            {stampSub}
          </div>
        </div>
      </div>

      {/* Main 2-Stage Body (Horizontal on 16:9, Stacked on 9:16 Compact) */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 12 : 18,
        }}
      >
        {/* Left Stage: Payroll Savings Pitch */}
        <div
          style={{
            flex: compact ? "none" : "0 0 40%",
            background: subPanelBg,
            border: `1.5px solid ${borderColor}`,
            padding: compact ? "12px 14px" : "16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: compact ? 8 : 12,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 14,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: mutedText,
            }}
          >
            <span>{leftStageTitle}</span>
            {leftCutoutSrc && !compact && (
              <Img
                src={staticFile(leftCutoutSrc)}
                style={{ width: 44, height: 44, objectFit: "contain" }}
              />
            )}
          </div>
          {rows.map((row, idx) => {
            const p = spring({
              frame: Math.max(0, local - idx * 5),
              fps,
              config: { damping: 18, stiffness: 150 },
            });
            return (
              <div
                key={row.label}
                style={{
                  borderLeft: `4px solid ${row.accent ? redAccent : borderColor}`,
                  paddingLeft: 12,
                  paddingTop: 2,
                  paddingBottom: 2,
                  opacity: interpolate(p, [0, 1], [0.25, 1]),
                  transform: `translateX(${interpolate(p, [0, 1], [-10, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 11 : 13,
                    fontWeight: 700,
                    color: mutedText,
                    letterSpacing: "0.05em",
                  }}
                >
                  {row.label}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: compact ? 24 : 30,
                    fontWeight: 900,
                    color: row.accent ? redAccent : inkText,
                    lineHeight: 1.1,
                    marginTop: 2,
                  }}
                >
                  {row.value}
                </div>
                {row.sub && (
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: compact ? 12 : 14,
                      color: mutedText,
                      marginTop: 2,
                    }}
                  >
                    {row.sub}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Center RoughJS Leakage Conduit (16:9 only; compact gets crisp red ribbon divider) */}
        {!compact ? (
          <div
            style={{
              flex: "0 0 168px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: redAccent,
                letterSpacing: "0.07em",
                textAlign: "center",
              }}
            >
              {conduitTop}
            </div>
            <svg width={160} height={80} viewBox="0 0 160 80">
              {conduitPaths.map((p, i) => (
                <path
                  key={i}
                  d={p.d}
                  stroke={p.stroke ?? "none"}
                  strokeWidth={p.strokeWidth ?? 2}
                  fill={p.fill ?? "none"}
                />
              ))}
            </svg>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 18,
                fontWeight: 900,
                color: inkText,
                textAlign: "center",
              }}
            >
              {conduitBottom}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: redAccent,
              color: isCrimson ? "#8F140E" : "#FAFAF7",
              padding: "6px 12px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.06em",
            }}
          >
            <span>▼ {conduitTop}</span>
            <span>{conduitBottom}</span>
          </div>
        )}

        {/* Right Stage: Margin vs Shrink Reality Bars */}
        <div
          style={{
            flex: 1,
            background: subPanelBg,
            border: `1.5px solid ${borderColor}`,
            padding: compact ? "12px 14px" : "16px 20px",
            display: "flex",
            flexDirection: "column",
            gap: compact ? 10 : 14,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 14,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: mutedText,
            }}
          >
            <span>{rightStageTitle}</span>
            {rightCutoutSrc && !compact && (
              <Img
                src={staticFile(rightCutoutSrc)}
                style={{ width: 46, height: 46, objectFit: "contain" }}
              />
            )}
          </div>
          {bars.map((bar, idx) => {
            const fillProg = spring({
              frame: Math.max(0, local - 6 - idx * 6),
              fps,
              config: { damping: 18, stiffness: 135 },
            });
            const pctWidth = Math.max(12, Math.min(100, (bar.ratePct / maxRate) * 100)) * fillProg;
            const barColor = bar.isRed
              ? redAccent
              : bar.isBaseline
              ? isDark
                ? "rgba(250,250,247,0.52)"
                : "rgba(17,17,17,0.45)"
              : isDark
              ? "#FAFAF7"
              : NBE_COLORS.ink;
            return (
              <div key={bar.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: compact ? 14 : 16,
                      fontWeight: 800,
                      color: bar.isRed ? redAccent : inkText,
                    }}
                  >
                    {bar.label}
                  </span>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 13 : 15,
                      fontWeight: 800,
                      color: bar.isRed ? redAccent : inkText,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {bar.rateLabel} · {bar.annualImpactLabel}
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: compact ? 20 : 26,
                    background: trackBg,
                    position: "relative",
                    overflow: "hidden",
                    border: `1px solid ${borderColor}`,
                  }}
                >
                  <div
                    style={{
                      width: `${pctWidth}%`,
                      height: "100%",
                      background: barColor,
                    }}
                  />
                </div>
                {bar.sublabel && !compact && (
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 13, color: mutedText }}>
                    {bar.sublabel}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 3-Column Settlement Tape */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${metrics.length}, minmax(0, 1fr))`,
          gap: compact ? 8 : 14,
          marginTop: compact ? 12 : 16,
          paddingTop: compact ? 10 : 14,
          borderTop: `1.5px solid ${borderColor}`,
        }}
      >
        {metrics.map((m) => (
          <div
            key={m.label}
            style={{
              background: subPanelBg,
              border: `1.5px solid ${m.isRed ? redAccent : borderColor}`,
              padding: compact ? "8px 10px" : "10px 14px",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 10 : 12,
                fontWeight: 700,
                color: mutedText,
                letterSpacing: "0.06em",
              }}
            >
              {m.label}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: compact ? 22 : 28,
                fontWeight: 900,
                color: m.isRed ? redAccent : inkText,
                marginTop: 2,
              }}
            >
              {m.value}
            </div>
            {m.sub && !compact && (
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 13, color: mutedText, marginTop: 2 }}>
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
          marginTop: compact ? 8 : 12,
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 11 : 13,
          fontWeight: 700,
          color: mutedText,
        }}
      >
        <span>{footerLeft}</span>
        <span style={{ color: redAccent }}>{footerRight}</span>
      </div>
    </div>
  );
};
