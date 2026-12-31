import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface RailFeeSlice {
  party: string;
  role: string;
  amountLabel: string;
  sharePct: number;
  riskTag: string;
  isNetwork?: boolean;
}

export interface RailScaleRow {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}

export interface RailSummaryMetric {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface PaymentRailFeeSplitBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  swipeTicketLabel?: string;
  swipeTotalFee?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  conduitTop?: string;
  conduitBottom?: string;
  slices?: RailFeeSlice[];
  scaleRows?: RailScaleRow[];
  summaryMetrics?: RailSummaryMetric[];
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

const DEFAULT_SLICES: RailFeeSlice[] = [
  {
    party: "ISSUING BANK (INTERCHANGE)",
    role: "Rewards + unpaid bills",
    amountLabel: "~$1.80",
    sharePct: 78,
    riskTag: "100% CREDIT RISK",
  },
  {
    party: "MERCHANT ACQUIRER",
    role: "Terminals + daily store settlement",
    amountLabel: "~$0.36",
    sharePct: 16,
    riskTag: "PROCESSOR CUT",
  },
  {
    party: "VISA NETWORK TOLL",
    role: "Baseline assessment · routing only",
    amountLabel: "~$0.14",
    sharePct: 6,
    riskTag: "$0 CARD LOANS",
    isNetwork: true,
  },
];

const COMPACT_SLICES: RailFeeSlice[] = [
  { party: "ISSUING BANK", role: "Rewards + defaults", amountLabel: "~$1.80", sharePct: 78, riskTag: "100% RISK" },
  { party: "ACQUIRER", role: "Terminal + deposit", amountLabel: "~$0.36", sharePct: 16, riskTag: "PROCESSOR" },
  { party: "VISA TOLL", role: "Routing rail only", amountLabel: "~$0.14", sharePct: 6, riskTag: "$0 LOANS", isNetwork: true },
];

const DEFAULT_SCALE_ROWS: RailScaleRow[] = [
  {
    label: "PAYMENTS VOLUME (12M)",
    value: "$15.34T",
    sub: "281.3B processed txns · ~8,921 taps/sec",
  },
  {
    label: "VISANET INFRASTRUCTURE OPEX",
    value: "$1.07B",
    sub: "2.3% of net revenue · 0.38¢ per transaction",
  },
  {
    label: "GAAP OPERATING MARGIN (FY26)",
    value: "61.2%",
    sub: "$28.11B / $45.90B · 65.1% ex-litigation",
    accent: true,
  },
];

const COMPACT_SCALE_ROWS: RailScaleRow[] = [
  { label: "VOLUME", value: "$15.34T", sub: "281.3B txns/yr" },
  { label: "SERVER OPEX", value: "$1.07B", sub: "0.38¢ / tap" },
  { label: "GAAP MARGIN", value: "61.2%", sub: "65.1% ex-lit", accent: true },
];

const DEFAULT_METRICS: RailSummaryMetric[] = [
  { label: "AVG NET REV / TXN", value: "16.3¢", sub: "Across 281.3B VisaNet taps" },
  { label: "CONSUMER LOANS", value: "$0", sub: "Zero cardholder default reserves" },
  { label: "PURE NET MARGIN", value: "51.2%", sub: "$23.50B GAAP net income (FY26)", isRed: true },
];

const COMPACT_METRICS: RailSummaryMetric[] = [
  { label: "NET / TXN", value: "16.3¢" },
  { label: "CARD LOANS", value: "$0" },
  { label: "OP MARGIN", value: "61.2%", isRed: true },
];

function roughSvgPaths(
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

export const PaymentRailFeeSplitBoard: React.FC<PaymentRailFeeSplitBoardProps> = ({
  sourceTag = "VISA FY2026 10-K · U.S. GAO-25-107298 · KC FED",
  modelBadge = "4-PARTY PAYMENT RAIL",
  headline = "$100 Card Tap: Where the *$2.30* Fee Lands",
  swipeTicketLabel = "$100.00 CREDIT SALE",
  swipeTotalFee = "-$2.30 MDR (2.3%)",
  leftStageTitle = "1. ONE SWIPE FEE SPLIT",
  rightStageTitle = "2. PENNIES × SCALE = MARGIN",
  conduitTop = "281.3B TAPS/YR",
  conduitBottom = "ZERO LOANS",
  slices,
  scaleRows,
  summaryMetrics,
  stampLabel = "PURE TOLL RAIL",
  stampSub = "$0 CONSUMER LOANS",
  footerLeft = "Issuing bank keeps ~80% of fee & 100% credit risk; Visa takes pennies across 281.3B taps",
  footerRight = "AUDITED FY2026 10-K",
  leftCutoutSrc = "media/ep29/contactless_terminal_cutout.png",
  rightCutoutSrc = "media/nbe/card_cutout.png",
  startFrame = -12,
  stampFrame = 18,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surface = useNbeSurface();
  const isDark = surface === "ink" || surface === "crimson";
  const surfaceSpec = NBE_SURFACES[surface];

  const activeSlices = slices ?? (compact ? COMPACT_SLICES : DEFAULT_SLICES);
  const activeScale = scaleRows ?? (compact ? COMPACT_SCALE_ROWS : DEFAULT_SCALE_ROWS);
  const activeMetrics = summaryMetrics ?? (compact ? COMPACT_METRICS : DEFAULT_METRICS);

  const cardWidth = width ?? (compact ? 920 : 1560);
  const localF = Math.max(0, frame - startFrame);

  const bgCard = isDark ? (surface === "crimson" ? "#8F140E" : "#151922") : "#FFFFFF";
  const bgSub = isDark ? (surface === "crimson" ? "#77100B" : "#1D222E") : "#F5F3EC";
  const ink = isDark ? "#FAFAF7" : NBE_COLORS.ink;
  const muted = isDark ? "rgba(250,250,247,0.74)" : "rgba(17,17,17,0.68)";
  const redAccent = surface === "ink" ? surfaceSpec.accentText : surface === "crimson" ? "#FFFFFF" : NBE_COLORS.red;
  const redSolid = surface === "crimson" ? "#111111" : NBE_COLORS.red;
  const borderCol = isDark ? "rgba(250,250,247,0.22)" : "rgba(17,17,17,0.18)";
  const neutralBar = isDark ? "rgba(250,250,247,0.78)" : "#1E222B";
  const midBar = isDark ? "rgba(250,250,247,0.44)" : "#686E7B";

  const cardEnter = spring({ frame: localF, fps, config: { damping: 18, stiffness: 150 } });
  const stampF = Math.max(0, frame - stampFrame);
  const stampPop = spring({ frame: stampF, fps, config: { damping: 13, stiffness: 190 } });
  const stampScale = interpolate(stampPop, [0, 1], [1.45, 1.0]);
  const stampOp = interpolate(stampPop, [0, 0.25, 1], [0, 1, 1]);

  const conduitPaths = useMemo(
    () =>
      roughSvgPaths((g) =>
        g.rectangle(4, 4, 152, 82, {
          stroke: redAccent,
          strokeWidth: 2.6,
          roughness: 1.4,
          fill: isDark ? "rgba(215,38,30,0.18)" : "rgba(215,38,30,0.08)",
          fillStyle: "hachure",
          hachureGap: 7,
        })
      ),
    [redAccent, isDark]
  );

  const arrowPaths = useMemo(
    () => [
      ...roughSvgPaths((g) => g.line(12, 22, 142, 22, { stroke: redAccent, strokeWidth: 3.2, roughness: 1.1 })),
      ...roughSvgPaths((g) => g.line(124, 10, 144, 22, { stroke: redAccent, strokeWidth: 3.2, roughness: 1.0 })),
      ...roughSvgPaths((g) => g.line(124, 34, 144, 22, { stroke: redAccent, strokeWidth: 3.2, roughness: 1.0 })),
    ],
    [redAccent]
  );

  const stampBorderPaths = useMemo(
    () =>
      roughSvgPaths((g) =>
        g.rectangle(4, 4, compact ? 244 : 292, compact ? 68 : 74, {
          stroke: redAccent,
          strokeWidth: 3.0,
          roughness: 1.45,
        })
      ),
    [redAccent, compact]
  );

  return (
    <div
      style={{
        width: cardWidth,
        backgroundColor: bgCard,
        border: `2.5px solid ${ink}`,
        boxShadow: isDark ? "10px 10px 0 rgba(0,0,0,0.45)" : "10px 10px 0 rgba(17,17,17,0.16)",
        padding: compact ? "22px 24px 20px" : "26px 32px 22px",
        boxSizing: "border-box",
        opacity: interpolate(cardEnter, [0, 1], [0.4, 1]),
        transform: `translateY(${interpolate(cardEnter, [0, 1], [14, 0])}px)`,
        position: "relative",
        fontFamily: NBE_FONTS.body,
        color: ink,
      }}
    >
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1.5px solid ${borderCol}`,
          paddingBottom: compact ? 10 : 12,
          marginBottom: compact ? 12 : 16,
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 15 : 16,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: muted,
          }}
        >
          {sourceTag}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 14 : 15,
            fontWeight: 800,
            letterSpacing: "0.09em",
            padding: "5px 12px",
            backgroundColor: redSolid,
            color: "#FFFFFF",
            flexShrink: 0,
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Headline + Ticket Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: compact ? "flex-start" : "flex-end",
          flexDirection: compact ? "column" : "row",
          gap: compact ? 10 : 20,
          marginBottom: compact ? 14 : 18,
        }}
      >
        <div style={{ maxWidth: compact ? 860 : 960 }}>
          <EditorialHeadlineReveal
            text={headline}
            fontSize={compact ? 36 : 44}
            lineHeight={1.08}
            color={ink}
            italicColor={redAccent}
            startFrame={startFrame}
          />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: bgSub,
            border: `1.5px solid ${borderCol}`,
            padding: compact ? "8px 14px" : "10px 16px",
            flexShrink: 0,
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 15 : 16, fontWeight: 700, color: muted }}>
            {swipeTicketLabel}
          </span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 17 : 19, fontWeight: 800, color: redAccent }}>
            {swipeTotalFee}
          </span>
        </div>
      </div>

      {/* Main 2-Stage Body */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: compact ? "1fr" : "1.15fr 176px 0.95fr",
          gap: compact ? 14 : 18,
          alignItems: "stretch",
        }}
      >
        {/* Stage 1: 3-Party Fee Split Bars */}
        <div
          style={{
            backgroundColor: bgSub,
            border: `1.5px solid ${borderCol}`,
            padding: compact ? "14px 16px" : "18px 20px",
            display: "flex",
            flexDirection: "column",
            gap: compact ? 12 : 15,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 15 : 16, fontWeight: 800, letterSpacing: "0.08em", color: redAccent }}>
              {leftStageTitle}
            </div>
            {leftCutoutSrc && !compact && (
              <Img
                src={staticFile(leftCutoutSrc)}
                style={{ height: 42, width: "auto", objectFit: "contain" }}
              />
            )}
          </div>

          {activeSlices.map((slice, idx) => {
            const rowProg = spring({
              frame: Math.max(0, localF - idx * 5),
              fps,
              config: { damping: 18, stiffness: 145 },
            });
            const barWidthPct = Math.max(10, slice.sharePct) * rowProg;
            const fillCol = slice.isNetwork ? redSolid : idx === 0 ? neutralBar : midBar;
            return (
              <div key={slice.party} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
                  <div>
                    <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 17 : 19, fontWeight: 800, color: slice.isNetwork ? redAccent : ink }}>
                      {slice.party}
                    </span>
                    <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 14 : 15, color: muted, marginLeft: 10 }}>
                      {slice.role}
                    </span>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 20 : 22, fontWeight: 900, color: slice.isNetwork ? redAccent : ink, flexShrink: 0 }}>
                    {slice.amountLabel}
                  </div>
                </div>
                <div
                  style={{
                    height: compact ? 22 : 26,
                    width: "100%",
                    backgroundColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(17,17,17,0.08)",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${barWidthPct}%`,
                      backgroundColor: fillCol,
                      borderRight: slice.isNetwork ? `3px solid ${ink}` : undefined,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: slice.sharePct >= 50 ? 12 : undefined,
                      right: slice.sharePct >= 50 ? undefined : 10,
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 13 : 14,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: slice.sharePct >= 50 ? (isDark ? "#111111" : "#FFFFFF") : slice.isNetwork ? redAccent : ink,
                    }}
                  >
                    {slice.sharePct}% OF FEE · {slice.riskTag}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Roughjs Multiplier Conduit (16:9 only) */}
        {!compact && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <div style={{ position: "relative", width: 160, height: 90, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <svg width={160} height={90} style={{ position: "absolute", inset: 0 }}>
                {conduitPaths.map((p, i) => (
                  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
                ))}
              </svg>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 900, color: redAccent, zIndex: 1 }}>
                {conduitTop}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: ink, zIndex: 1, marginTop: 2 }}>
                {conduitBottom}
              </div>
            </div>
            <svg width={156} height={44}>
              {arrowPaths.map((p, i) => (
                <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
              ))}
            </svg>
          </div>
        )}

        {/* Stage 2: Scale-to-Margin Ledger */}
        <div
          style={{
            backgroundColor: bgSub,
            border: `1.5px solid ${borderCol}`,
            padding: compact ? "14px 16px" : "18px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 10 : 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 15 : 16, fontWeight: 800, letterSpacing: "0.08em", color: redAccent }}>
              {rightStageTitle}
            </div>
            {rightCutoutSrc && !compact && (
              <Img
                src={staticFile(rightCutoutSrc)}
                style={{ height: 38, width: "auto", objectFit: "contain" }}
              />
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 11 }}>
            {activeScale.map((row, idx) => {
              const rowEnter = spring({
                frame: Math.max(0, localF - 8 - idx * 5),
                fps,
                config: { damping: 18, stiffness: 150 },
              });
              return (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: compact ? "8px 10px" : "10px 14px",
                    backgroundColor: row.accent
                      ? isDark
                        ? "rgba(215,38,30,0.22)"
                        : "rgba(215,38,30,0.09)"
                      : bgCard,
                    border: `1.5px solid ${row.accent ? redAccent : borderCol}`,
                    opacity: interpolate(rowEnter, [0, 1], [0.25, 1]),
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, color: row.accent ? redAccent : muted }}>
                      {row.label}
                    </div>
                    {row.sub && (
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13 : 14, color: muted, marginTop: 2 }}>
                        {row.sub}
                      </div>
                    )}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 24 : 30, fontWeight: 900, color: row.accent ? redAccent : ink, flexShrink: 0, marginLeft: 12 }}>
                    {row.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom 3-Col Summary Strip + Above-Border Stamp */}
      <div
        style={{
          marginTop: compact ? 14 : 18,
          paddingTop: compact ? 12 : 16,
          borderTop: `2px solid ${ink}`,
          display: "grid",
          gridTemplateColumns: compact ? "repeat(3, 1fr)" : "repeat(3, 1fr) 308px",
          gap: compact ? 10 : 14,
          alignItems: "center",
        }}
      >
        {activeMetrics.map((m) => (
          <div
            key={m.label}
            style={{
              backgroundColor: bgSub,
              border: `1.5px solid ${m.isRed ? redAccent : borderCol}`,
              padding: compact ? "10px 12px" : "12px 16px",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, letterSpacing: "0.06em", color: m.isRed ? redAccent : muted }}>
              {m.label}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 24 : 30, fontWeight: 900, color: m.isRed ? redAccent : ink, marginTop: 2 }}>
              {m.value}
            </div>
            {m.sub && !compact && (
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 13.5, color: muted, marginTop: 2 }}>
                {m.sub}
              </div>
            )}
          </div>
        ))}

        {/* Roughjs Forensic Stamp */}
        <div
          style={{
            gridColumn: compact ? "1 / -1" : undefined,
            display: "flex",
            justifyContent: compact ? "center" : "flex-end",
            marginTop: compact ? 6 : 0,
          }}
        >
          <div
            style={{
              position: "relative",
              width: compact ? 252 : 300,
              height: compact ? 76 : 82,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${stampScale}) rotate(-2.5deg)`,
              opacity: stampOp,
              backgroundColor: isDark ? "rgba(215,38,30,0.16)" : "rgba(215,38,30,0.06)",
            }}
          >
            <svg width={compact ? 252 : 300} height={compact ? 76 : 82} style={{ position: "absolute", inset: 0 }}>
              {stampBorderPaths.map((p, i) => (
                <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" />
              ))}
            </svg>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 18 : 21, fontWeight: 900, letterSpacing: "0.08em", color: redAccent }}>
              {stampLabel}
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12.5 : 13.5, fontWeight: 800, letterSpacing: "0.07em", color: ink, marginTop: 2 }}>
              {stampSub}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Caption */}
      {!compact && (
        <div
          style={{
            marginTop: 12,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: NBE_FONTS.mono,
            fontSize: 13.5,
            fontWeight: 700,
            color: muted,
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: redAccent }}>{footerRight}</span>
        </div>
      )}
    </div>
  );
};
