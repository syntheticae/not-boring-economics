import React, { useMemo } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { RedPenWrap } from "../../../components/nbe/RedPen";

export interface ReconcilerRow {
  label: string;
  value: string;
  tone?: "ink" | "muted" | "red" | "strike";
  highlight?: boolean;
}

export interface PaperVsCashReconcilerProps {
  filingTag?: string;
  leftTitle?: string;
  leftSubtitle?: string;
  leftRows?: ReconcilerRow[];
  leftTotalLabel?: string;
  leftTotalValue?: string;
  bridgeLabel?: string;
  rightTitle?: string;
  rightSubtitle?: string;
  rightRows?: ReconcilerRow[];
  rightTotalLabel?: string;
  rightTotalValue?: string;
  stampLabel?: string;
  footerCaption?: string;
  startFrame?: number;
  stampFrame?: number;
  compact?: boolean;
}

const DEFAULT_LEFT_ROWS: ReconcilerRow[] = [
  { label: "Operating Income", value: "$121.0B", tone: "ink" },
  { label: "Paper Equity Markups", value: "+$127.3B", tone: "strike" },
  { label: "Taxes & Other Items", value: "-$47.1B", tone: "muted" },
];

const DEFAULT_RIGHT_ROWS: ReconcilerRow[] = [
  { label: "GAAP Net Income", value: "$201.2B", tone: "muted" },
  { label: "Strip Non-Cash Gains", value: "-$126.8B", tone: "red" },
  { label: "Real Operating Cash", value: "$127.1B", tone: "ink", highlight: true },
  { label: "AI CapEx (9M 2026)", value: "-$132.0B", tone: "red", highlight: true },
];

/**
 * EP08 Scoped Innovation Bet: PaperVsCashReconciler.
 * Two-column SEC Form 10-Q forensic ledger clipped by a flat-ink archival binder tab:
 * Left page = Paper GAAP Profit (non-cash markup slashed in red), bridged by an animated
 * roughjs red-ink transfer arrow to Right page = Real Cash Flow, finishing with a spring-slammed
 * Signal Red audit stamp ("CASH NEGATIVE"). Zero 2D gold; supports 16:9 and compact 9:16 layouts.
 */
export const PaperVsCashReconciler: React.FC<PaperVsCashReconcilerProps> = ({
  filingTag = "SEC FORM 10-Q · ALPHABET INC. · 9M ENDED SEP 30, 2026",
  leftTitle = "INCOME STATEMENT",
  leftSubtitle = "PAPER GAAP PROFIT",
  leftRows = DEFAULT_LEFT_ROWS,
  leftTotalLabel = "REPORTED NET INCOME",
  leftTotalValue = "$201.2B",
  bridgeLabel = "REAL CASH",
  rightTitle = "CASH FLOW SHEET",
  rightSubtitle = "REAL SPENDABLE CASH",
  rightRows = DEFAULT_RIGHT_ROWS,
  rightTotalLabel = "FREE CASH FLOW",
  rightTotalValue = "-$4.8B",
  stampLabel = "CASH NEGATIVE",
  footerCaption = "63% of headline profit was non-cash markups; AI CapEx swallowed 103.8% of operating cash.",
  startFrame = 0,
  stampFrame = 42,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, frame - startFrame);

  const leftP = spring({ frame: lf, fps, config: { damping: 16, stiffness: 200, mass: 0.8 } });
  const rightP = spring({ frame: Math.max(0, lf - 12), fps, config: { damping: 16, stiffness: 200, mass: 0.8 } });
  const arrowP = interpolate(lf, [16, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.72 },
  });
  const stampVisible = frame >= stampFrame - 2;
  const driftY = Math.sin(lf * 0.038) * 2.0;

  const arrowPaths = useMemo(() => {
    const gen = rough.generator();
    const shaft = compact
      ? gen.line(44, 6, 44, 58, { roughness: 1.6, bowing: 1.2, seed: 41 })
      : gen.line(8, 38, 126, 38, { roughness: 1.6, bowing: 1.2, seed: 41 });
    const head1 = compact
      ? gen.line(28, 42, 44, 58, { roughness: 1.4, seed: 42 })
      : gen.line(106, 22, 128, 38, { roughness: 1.4, seed: 42 });
    const head2 = compact
      ? gen.line(60, 42, 44, 58, { roughness: 1.4, seed: 43 })
      : gen.line(106, 54, 128, 38, { roughness: 1.4, seed: 43 });
    return [
      ...gen.toPaths(shaft).map((s) => s.d),
      ...gen.toPaths(head1).map((s) => s.d),
      ...gen.toPaths(head2).map((s) => s.d),
    ];
  }, [compact]);

  const cardW = compact ? 748 : 700;
  const pageStyle = (accentRed: boolean, prog: number): React.CSSProperties => ({
    position: "relative",
    width: cardW,
    backgroundColor: NBE_COLORS.receipt,
    border: `3px solid ${accentRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
    borderTop: `10px solid ${accentRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
    boxShadow: "0 20px 40px rgba(17,17,17,0.14), 0 4px 10px rgba(17,17,17,0.06)",
    padding: compact ? "16px 24px 18px 24px" : "24px 30px 26px 30px",
    transform: `translateY(${((1 - prog) * 30).toFixed(1)}px) scale(${(0.95 + prog * 0.05).toFixed(3)})`,
    opacity: Math.min(1, prog * 1.4),
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  });

  return (
    <div
      style={{
        position: "relative",
        width: compact ? 780 : 1620,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translateY(${driftY.toFixed(1)}px)`,
      }}
    >
      {/* Top Archival Filing Ribbon */}
      <div
        style={{
          alignSelf: "flex-start",
          marginLeft: compact ? 16 : 36,
          marginBottom: compact ? 14 : 24,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: NBE_COLORS.ink,
          color: "#FFFFFF",
          padding: compact ? "7px 14px" : "8px 18px",
          borderLeft: `6px solid ${NBE_COLORS.red}`,
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 13 : 14,
          fontWeight: 700,
          letterSpacing: 1.3,
        }}
      >
        <span>{filingTag}</span>
      </div>

      {/* Main Two-Column Ledger + Roughjs Red-Ink Transfer Bridge */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: compact ? 8 : 16,
        }}
      >
        {/* LEFT PAGE: PAPER GAAP */}
        <div style={pageStyle(false, leftP)}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid rgba(17,17,17,0.16)", paddingBottom: compact ? 8 : 12 }}>
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.muted }}>
                01 · {leftSubtitle}
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: compact ? 28 : 34, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 2 }}>
                {leftTitle}
              </div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: NBE_COLORS.muted, border: "1.5px solid rgba(17,17,17,0.28)", padding: "3px 10px" }}>
              PAGE 4
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 14, margin: compact ? "10px 0" : "20px 0" }}>
            {leftRows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: compact ? "5px 8px" : "8px 10px",
                  backgroundColor: row.tone === "strike" ? "rgba(215, 38, 30, 0.06)" : "transparent",
                  borderBottom: "1px dashed rgba(17,17,17,0.15)",
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 18 : 20, fontWeight: 700, color: row.tone === "muted" ? NBE_COLORS.muted : NBE_COLORS.ink }}>
                  {row.label}
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 20 : 23, fontWeight: 800, color: row.tone === "strike" ? NBE_COLORS.red : NBE_COLORS.ink }}>
                  {row.tone === "strike" ? (
                    <RedPenWrap mode="strike" startFrame={startFrame + 14} durationFrames={12} padX={8} padY={10} color={NBE_COLORS.ink} strokeWidth={4.2}>
                      {row.value}
                    </RedPenWrap>
                  ) : (
                    row.value
                  )}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `3px solid ${NBE_COLORS.ink}`, paddingTop: compact ? 10 : 14 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 15 : 16, fontWeight: 800, letterSpacing: 1.2, color: NBE_COLORS.ink }}>
              {leftTotalLabel}
            </span>
            <span style={{ fontFamily: NBE_FONTS.serif, fontSize: compact ? 42 : 52, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1 }}>
              {leftTotalValue}
            </span>
          </div>
        </div>

        {/* CENTER BRIDGE ARROW */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: compact ? 220 : 144,
            height: compact ? 74 : 130,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: NBE_COLORS.red,
              marginBottom: compact ? 2 : 4,
              opacity: arrowP,
            }}
          >
            {bridgeLabel}
          </div>
          <svg
            width={compact ? 88 : 136}
            height={compact ? 64 : 76}
            viewBox={compact ? "0 0 88 64" : "0 0 136 76"}
            style={{
              overflow: "visible",
              clipPath: arrowP < 0.999 ? (compact ? `inset(0 0 ${((1 - arrowP) * 100).toFixed(1)}% 0)` : `inset(0 ${((1 - arrowP) * 100).toFixed(1)}% 0 0)`) : undefined,
            }}
          >
            {arrowPaths.map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={NBE_COLORS.red}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>
        </div>

        {/* RIGHT PAGE: REAL CASH FLOW */}
        <div style={pageStyle(true, rightP)}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid rgba(215,38,30,0.22)", paddingBottom: compact ? 8 : 12 }}>
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 14, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                02 · {rightSubtitle}
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: compact ? 28 : 34, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 2 }}>
                {rightTitle}
              </div>
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: NBE_COLORS.red, border: `1.5px solid ${NBE_COLORS.red}`, padding: "3px 10px" }}>
              PAGE 8
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 6 : 11, margin: compact ? "8px 0" : "16px 0" }}>
            {rightRows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: compact ? "4px 8px" : "7px 10px",
                  backgroundColor: row.highlight ? "rgba(17,17,17,0.045)" : "transparent",
                  borderBottom: "1px dashed rgba(17,17,17,0.15)",
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 17 : 19, fontWeight: row.highlight ? 800 : 700, color: row.tone === "muted" ? NBE_COLORS.muted : NBE_COLORS.ink }}>
                  {row.label}
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 19 : 22, fontWeight: 800, color: row.tone === "red" ? NBE_COLORS.red : row.tone === "muted" ? NBE_COLORS.muted : NBE_COLORS.ink }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `3.5px solid ${NBE_COLORS.red}`, paddingTop: compact ? 10 : 14 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 15 : 16, fontWeight: 800, letterSpacing: 1.2, color: NBE_COLORS.red }}>
              {rightTotalLabel}
            </span>
            <span style={{ fontFamily: NBE_FONTS.serif, fontSize: compact ? 44 : 54, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 1 }}>
              <RedPenWrap mode="circle" startFrame={startFrame + 32} durationFrames={14} padX={18} padY={12} strokeWidth={5}>
                {rightTotalValue}
              </RedPenWrap>
            </span>
          </div>

          {/* Slammed Signal Red Rubber Stamp positioned cleanly left of PAGE badge */}
          {stampVisible && (
            <div
              style={{
                position: "absolute",
                top: compact ? -24 : -30,
                right: compact ? 114 : 126,
                border: `4.5px solid ${NBE_COLORS.red}`,
                backgroundColor: NBE_COLORS.receipt,
                color: NBE_COLORS.red,
                padding: compact ? "5px 14px" : "7px 18px",
                fontFamily: NBE_FONTS.condensed,
                fontSize: compact ? 24 : 28,
                fontWeight: 700,
                letterSpacing: 2.2,
                transform: `rotate(-3.5deg) scale(${(1.55 - stampP * 0.55).toFixed(3)})`,
                opacity: Math.min(1, stampP * 1.4),
                boxShadow: "0 10px 22px rgba(215,38,30,0.22)",
                zIndex: 8,
              }}
            >
              {stampLabel}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Forensic Caption */}
      <div
        style={{
          marginTop: compact ? 14 : 22,
          fontFamily: NBE_FONTS.hand,
          fontSize: compact ? 30 : 38,
          fontWeight: 700,
          color: NBE_COLORS.ink,
          textAlign: "center",
          maxWidth: compact ? 740 : 1420,
          lineHeight: 1.18,
        }}
      >
        {footerCaption}
      </div>
    </div>
  );
};
