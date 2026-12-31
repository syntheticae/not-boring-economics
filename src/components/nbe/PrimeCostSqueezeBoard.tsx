import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface SqueezeDrainRow {
  label: string;
  amountLabel: string;
  pct: number;
  sub?: string;
  isRed?: boolean;
}

export interface SettlementMetricTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface PrimeCostSqueezeBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  ticketHeader?: string;
  ticketBadge?: string;
  menuPriceLabel?: string;
  menuPriceSub?: string;
  directCostLabel?: string;
  directCostSub?: string;
  grossMarginValue?: string;
  grossMarginPctLabel?: string;
  chuteTopLabel?: string;
  chuteBottomLabel?: string;
  drainRows?: SqueezeDrainRow[];
  netProfitLabel?: string;
  netProfitValue?: string;
  netProfitPct?: string;
  metrics?: SettlementMetricTile[];
  stampLabel?: string;
  stampSub?: string;
  footerLeft?: string;
  footerRight?: string;
  cutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_DRAIN_ROWS: SqueezeDrainRow[] = [
  { label: "SHRINKAGE & OVER-POUR", amountLabel: "-$0.64 (4%)", pct: 16, sub: "20–25% bottle bleed → 24% eff. COGS" },
  { label: "TOTAL LABOR (PRIME 57%)", amountLabel: "-$5.28 (33%)", pct: 86, sub: "Wages +41% since 2019 (NRA)", isRed: true },
  { label: "RENT & OCCUPANCY", amountLabel: "-$1.92 (12%)", pct: 42, sub: "168 hrs/wk fixed corridor lease" },
  { label: "SWIPE · INS · OPEX · DEBT", amountLabel: "-$4.00 (25%)", pct: 68, sub: "3% card + 6% ins + 9% util + 7% debt", isRed: true },
];

const COMPACT_DRAIN_ROWS: SqueezeDrainRow[] = [
  { label: "SHRINK / OVER-POUR", amountLabel: "-$0.64", pct: 16 },
  { label: "LABOR (PRIME 57%)", amountLabel: "-$5.28", pct: 86, isRed: true },
  { label: "RENT (168H LEASE)", amountLabel: "-$1.92", pct: 42 },
  { label: "SWIPE·INS·OPEX·DEBT", amountLabel: "-$4.00", pct: 68, isRed: true },
];

const DEFAULT_METRICS: SettlementMetricTile[] = [
  { label: "PRIME COST", value: "57.0%", sub: "$9.12 COGS + Labor (55–65% band)" },
  { label: "MON–WED BURN", value: "-$548/day", sub: "-$1,644 midweek operating hole" },
  { label: "10-YR CLOSURE", value: "57.1%", sub: "BLS BED NAICS 72 (Mar 2026)", isRed: true },
];

const COMPACT_METRICS: SettlementMetricTile[] = [
  { label: "PRIME COST", value: "57%" },
  { label: "MON–WED", value: "-$548/d" },
  { label: "10-YR EXIT", value: "57.1%", isRed: true },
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

export const PrimeCostSqueezeBoard: React.FC<PrimeCostSqueezeBoardProps> = ({
  sourceTag = "TOAST POS · NRA JUL 2026 · SCULPTURE HOSPITALITY · BLS BED",
  modelBadge = "UNIT MARGIN VS. FIXED OVERHEAD",
  headline = "80% Gross Margin. *Under $1 Net Profit.*",
  ticketHeader = "1. GROSS UNIT TICKET",
  ticketBadge = "400% MARKUP",
  menuPriceLabel = "$16.00",
  menuPriceSub = "Menu cocktail price (100%)",
  directCostLabel = "-$3.20",
  directCostSub = "20% theoretical liquid COGS",
  grossMarginValue = "$12.80",
  grossMarginPctLabel = "80.0% GROSS",
  chuteTopLabel = "-74% DRAIN",
  chuteBottomLabel = "FIXED + LABOR",
  drainRows,
  netProfitLabel = "PRE-TAX NET KEPT",
  netProfitValue = "$0.96",
  netProfitPct = "6.0% NET",
  metrics,
  stampLabel = "<$1 KEPT",
  stampSub = "6% SURVIVING NET",
  footerLeft = "High unit markup masks crushing prime cost + 168-hour fixed overhead across empty Mon–Wed shifts",
  footerRight = "TRACK 2 BENCHMARK",
  cutoutSrc = "media/nbe/cocktail_glass_cutout.png",
  startFrame = -12,
  stampFrame = 12,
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
  const trackBg = isDark ? "rgba(250,250,247,0.10)" : isCrimson ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.08)";

  const activeRows = drainRows ?? (compact ? COMPACT_DRAIN_ROWS : DEFAULT_DRAIN_ROWS);
  const activeMetrics = metrics ?? (compact ? COMPACT_METRICS : DEFAULT_METRICS);
  const boardWidth = width ?? (compact ? 920 : 1560);

  const localF = Math.max(0, frame - startFrame);
  const cardIn = spring({ frame: localF, fps, config: { damping: 18, stiffness: 150 } });
  const barProg = interpolate(localF, [3, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stampProg = spring({
    frame: Math.max(0, localF - stampFrame),
    fps,
    config: { damping: 13, stiffness: 210 },
  });

  const roughDeco = useMemo(() => {
    const strokeMain = isDark || isCrimson ? "#FAFAF7" : "#111111";
    const strokeRed = isDark ? "#FF7A73" : isCrimson ? "#FFFFFF" : "#D7261E";
    return {
      funnelTop: roughPaths((g) => g.line(8, 12, 118, 34, { stroke: strokeRed, strokeWidth: 3.2, roughness: 1.2, seed: 311 })),
      funnelBot: roughPaths((g) => g.line(8, 76, 118, 54, { stroke: strokeRed, strokeWidth: 3.2, roughness: 1.2, seed: 312 })),
      arrowShaft: roughPaths((g) => g.line(18, 44, 118, 44, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.1, seed: 313 })),
      arrowHeadA: roughPaths((g) => g.line(102, 32, 120, 44, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.0, seed: 314 })),
      arrowHeadB: roughPaths((g) => g.line(102, 56, 120, 44, { stroke: strokeRed, strokeWidth: 3.6, roughness: 1.0, seed: 315 })),
      downArrowShaft: roughPaths((g) => g.line(44, 6, 44, 52, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.1, seed: 316 })),
      downHeadA: roughPaths((g) => g.line(32, 38, 44, 54, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.0, seed: 317 })),
      downHeadB: roughPaths((g) => g.line(56, 38, 44, 54, { stroke: strokeRed, strokeWidth: 3.4, roughness: 1.0, seed: 318 })),
      hachureRed: roughPaths((g) =>
        g.rectangle(2, 2, 296, 18, {
          stroke: strokeRed,
          strokeWidth: 1.6,
          fill: strokeRed,
          fillStyle: "hachure",
          fillWeight: 2.2,
          hachureGap: 6,
          roughness: 0.9,
          seed: 319,
        })
      ),
      hachureInk: roughPaths((g) =>
        g.rectangle(2, 2, 296, 18, {
          stroke: strokeMain,
          strokeWidth: 1.5,
          fill: isDark ? "#A9B0BC" : isCrimson ? "#F7D3D0" : "#3A3E48",
          fillStyle: "hachure",
          fillWeight: 2.0,
          hachureGap: 7,
          roughness: 0.9,
          seed: 320,
        })
      ),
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

  const renderTicketPanel = () => (
    <div
      style={{
        flex: compact ? "0 0 auto" : "0 0 36%",
        background: innerBg,
        border: `2px solid ${borderCol}`,
        padding: compact ? "14px 16px" : "20px 22px",
        display: "flex",
        flexDirection: "column",
        gap: compact ? 8 : 12,
        position: "relative",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, letterSpacing: 1, color: muted }}>
          {ticketHeader}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12 : 13,
            fontWeight: 800,
            padding: "3px 8px",
            background: isDark ? "#252B37" : isCrimson ? "#B81D16" : "#EAE6DC",
            color: ink,
            border: `1.5px solid ${borderCol}`,
          }}
        >
          {ticketBadge}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `1.5px dashed ${subtleLine}`, paddingBottom: 6 }}>
            <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 16 : 18, fontWeight: 700, color: ink }}>Menu Tab</span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 28 : 34, fontWeight: 900, color: ink }}>{menuPriceLabel}</span>
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13 : 14, color: muted }}>{menuPriceSub}</div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: `1.5px dashed ${subtleLine}`, paddingBottom: 6, marginTop: 2 }}>
            <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 15 : 17, fontWeight: 600, color: muted }}>Liquid Pour</span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 21 : 24, fontWeight: 800, color: redAccent }}>{directCostLabel}</span>
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13 : 14, color: muted }}>{directCostSub}</div>
        </div>

        {cutoutSrc && !compact && (
          <div style={{ width: 108, height: 122, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Img
              src={staticFile(cutoutSrc)}
              style={{ width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.16))" }}
            />
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: "auto",
          background: isDark ? "#202531" : isCrimson ? "#6C0E0A" : "#EFECE3",
          border: `2px solid ${borderCol}`,
          padding: compact ? "8px 12px" : "11px 14px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, color: muted, letterSpacing: 0.8 }}>
            ILLUSORY GROSS MARGIN
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 24 : 30, fontWeight: 900, color: ink }}>
            {grossMarginValue}
          </div>
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 14 : 16,
            fontWeight: 900,
            padding: "5px 10px",
            background: isDark ? "#11141B" : "#FFFFFF",
            color: NBE_COLORS.ink,
            border: `2px solid ${NBE_COLORS.ink}`,
          }}
        >
          {grossMarginPctLabel}
        </div>
      </div>
    </div>
  );

  const renderSqueezePanel = () => (
    <div
      style={{
        flex: 1,
        background: innerBg,
        border: `2px solid ${redAccent}`,
        padding: compact ? "14px 16px" : "20px 24px",
        display: "flex",
        flexDirection: "column",
        gap: compact ? 8 : 11,
        position: "relative",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, letterSpacing: 1, color: redAccent }}>
          2. FIXED OVERHEAD & PRIME-COST SQUEEZE
        </span>
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, color: muted }}>
          PER $16 DRINK
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: compact ? 7 : 10 }}>
        {activeRows.map((row, idx) => {
          const rowDelay = idx * 3;
          const rowW = interpolate(localF - rowDelay, [2, 18], [0, row.pct], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }) * (barProg > 0 ? 1 : 0);
          const barW = Math.max(8, Math.min(100, rowW));
          return (
            <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, color: row.isRed ? redAccent : ink }}>
                  {row.label}
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 14 : 16, fontWeight: 900, color: row.isRed ? redAccent : ink }}>
                  {row.amountLabel}
                </span>
              </div>
              <div style={{ width: "100%", height: compact ? 16 : 20, background: trackBg, position: "relative", overflow: "hidden" }}>
                <div style={{ width: `${barW}%`, height: "100%", overflow: "hidden" }}>
                  <svg width="300" height="22" viewBox="0 0 300 22" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
                    {renderPaths(row.isRed ? roughDeco.hachureRed : roughDeco.hachureInk, `bar_${idx}`)}
                  </svg>
                </div>
              </div>
              {row.sub && !compact && (
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 13, color: muted }}>{row.sub}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom surviving net sliver */}
      <div
        style={{
          marginTop: "auto",
          background: isDark ? "#B81D16" : NBE_COLORS.red,
          color: "#FFFFFF",
          padding: compact ? "8px 12px" : "11px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: `2px solid ${NBE_COLORS.ink}`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, letterSpacing: 1, opacity: 0.92 }}>
            {netProfitLabel}
          </span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 700, opacity: 0.9 }}>
            {stampSub}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 26 : 34, fontWeight: 900 }}>{netProfitValue}</span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 13 : 15,
              fontWeight: 900,
              padding: "3px 8px",
              background: "#111111",
              color: "#FFFFFF",
            }}
          >
            {netProfitPct}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        width: boardWidth,
        background: cardBg,
        border: `3px solid ${borderCol}`,
        boxShadow: isDark ? "0 18px 40px rgba(0,0,0,0.45)" : "8px 8px 0 rgba(17,17,17,0.12)",
        padding: compact ? "18px 20px 16px" : "24px 30px 20px",
        display: "flex",
        flexDirection: "column",
        gap: compact ? 12 : 16,
        position: "relative",
        transform: `translateY(${interpolate(cardIn, [0, 1], [18, 0])}px)`,
        opacity: interpolate(cardIn, [0, 1], [0.25, 1]),
      }}
    >
      {/* Top Meta Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `2px solid ${subtleLine}`,
          paddingBottom: compact ? 8 : 10,
          gap: 12,
        }}
      >
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 14, fontWeight: 800, letterSpacing: 1.1, color: muted }}>
          {sourceTag}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12 : 13,
            fontWeight: 800,
            letterSpacing: 1,
            padding: "3px 10px",
            background: isDark ? "#B81D16" : NBE_COLORS.red,
            color: "#FFFFFF",
          }}
        >
          {modelBadge}
        </span>
      </div>

      {/* Editorial Headline + Corner Stamp */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <EditorialHeadlineReveal
          text={headline}
          fontSize={compact ? 34 : 44}
          color={ink}
          italicColor={redAccent}
          startFrame={startFrame}
          lineHeight={1.08}
        />
        <div
          style={{
            transform: `rotate(-3deg) scale(${interpolate(stampProg, [0, 1], [1.22, 1])})`,
            opacity: interpolate(stampProg, [0, 1], [0, 1]),
            border: `3px solid ${redAccent}`,
            padding: compact ? "5px 10px" : "7px 14px",
            background: isDark ? "rgba(184,29,22,0.18)" : "rgba(215,38,30,0.08)",
            flexShrink: 0,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 16 : 20, fontWeight: 900, color: redAccent, letterSpacing: 1.2 }}>
            {stampLabel}
          </div>
        </div>
      </div>

      {/* 2-Stage Body + RoughJS Squeeze Chute */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 8 : 14,
        }}
      >
        {renderTicketPanel()}

        {/* RoughJS Compression Conduit */}
        {compact ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "2px 0" }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 900, color: redAccent }}>{chuteTopLabel}</span>
            <svg width="88" height="58" viewBox="0 0 88 58">
              {renderPaths(roughDeco.downArrowShaft, "ds")}
              {renderPaths(roughDeco.downHeadA, "da")}
              {renderPaths(roughDeco.downHeadB, "db")}
            </svg>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: muted }}>{chuteBottomLabel}</span>
          </div>
        ) : (
          <div
            style={{
              width: 132,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              flexShrink: 0,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 900, color: redAccent, letterSpacing: 0.6 }}>
              {chuteTopLabel}
            </span>
            <svg width="128" height="88" viewBox="0 0 128 88">
              {renderPaths(roughDeco.funnelTop, "ft")}
              {renderPaths(roughDeco.funnelBot, "fb")}
              {renderPaths(roughDeco.arrowShaft, "as")}
              {renderPaths(roughDeco.arrowHeadA, "aa")}
              {renderPaths(roughDeco.arrowHeadB, "ab")}
            </svg>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: muted, textAlign: "center" }}>
              {chuteBottomLabel}
            </span>
          </div>
        )}

        {renderSqueezePanel()}
      </div>

      {/* Stage 3: 3-Column Settlement Tape */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: compact ? 8 : 14 }}>
        {activeMetrics.map((m) => (
          <div
            key={m.label}
            style={{
              background: innerBg,
              border: `2px solid ${m.isRed ? redAccent : borderCol}`,
              padding: compact ? "8px 10px" : "11px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 13, fontWeight: 800, color: m.isRed ? redAccent : muted, letterSpacing: 0.8 }}>
              {m.label}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 22 : 28, fontWeight: 900, color: m.isRed ? redAccent : ink }}>
              {m.value}
            </span>
            {m.sub && !compact && (
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 13, color: muted }}>{m.sub}</span>
            )}
          </div>
        ))}
      </div>

      {/* Footer Line */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1.5px solid ${subtleLine}`,
          paddingTop: compact ? 6 : 8,
          gap: 12,
        }}
      >
        <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 12 : 14, color: muted }}>{footerLeft}</span>
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, color: redAccent, flexShrink: 0 }}>
          {footerRight}
        </span>
      </div>
    </div>
  );
};
