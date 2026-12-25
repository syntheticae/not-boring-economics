import React, { useMemo } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { RedPenWrap } from "./RedPen";

export interface VolatilePriceLayer {
  dateLabel: string;
  priceText: string;
  ratioValue: number; // normalized 0..1 for sparkline
  deltaTag?: string;
}

export interface TickerSummaryStat {
  label: string;
  value: string;
  sub: string;
  accent?: "red" | "ink" | "neutral";
}

export interface DualPriceStickerTickerProps {
  filingTag?: string;
  itemBadge?: string;
  headline?: string;
  volatileTitle?: string;
  volatileSub?: string;
  volatileSteps?: VolatilePriceLayer[];
  volatileBadge?: string;
  anchorTitle?: string;
  anchorSub?: string;
  anchorValue?: string;
  anchorUnit?: string;
  anchorBadge?: string;
  anchorFootnote?: string;
  bridgeTopLabel?: string;
  bridgeBottomLabel?: string;
  stampLabel?: string;
  summaryStats?: TickerSummaryStat[];
  footerCaption?: string;
  compactFooterLeft?: string;
  compactFooterRight?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_VOLATILE_STEPS: VolatilePriceLayer[] = [
  { dateLabel: "MAR 01", priceText: "CR$ 647.50", ratioValue: 0.24, deltaTag: "DAY 1" },
  { dateLabel: "APR 01", priceText: "CR$ 931.05", ratioValue: 0.34, deltaTag: "+44%" },
  { dateLabel: "MAY 01", priceText: "CR$ 1,323.92", ratioValue: 0.48, deltaTag: "+104%" },
  { dateLabel: "JUN 01", priceText: "CR$ 1,920.00", ratioValue: 0.7, deltaTag: "+197%" },
  { dateLabel: "JUN 30", priceText: "CR$ 2,750.00", ratioValue: 1.0, deltaTag: "+325%" },
];

const DEFAULT_SUMMARY_STATS: TickerSummaryStat[] = [
  { label: "TRANSITION WINDOW", value: "122 DAYS", sub: "Mar 1 – Jun 30, 1994", accent: "neutral" },
  { label: "CRUZEIRO STICKER JUMP", value: "+324.7%", sub: "CR$ 647.50 → CR$ 2,750", accent: "red" },
  { label: "URV TAG MOVEMENT", value: "0.0%", sub: "Frozen ruler · Zero price controls", accent: "ink" },
];

const LAYER_TILTS = [-2.4, 1.9, -1.5, 2.2, -0.7];

/**
 * EP13 Scoped Innovation Bet: DualPriceStickerTicker.
 * Tactile dual supermarket price-sticker comparison exhibit pairing an animated
 * multi-layer price-gun volatile currency tag (CR$ 647.50 -> CR$ 2,750) beside a
 * dead-still archival anchor-unit tag (1.00 URV), bridged by a hand-drawn roughjs
 * Signal Red daily-parity arrow, DOM-anchored RedPenWrap marks, and spring-slammed
 * rubber audit stamp cleanly above the top card border.
 * Zero 2D gold; supports 16:9 side-by-side and compact 9:16 stacked layouts.
 */
export const DualPriceStickerTicker: React.FC<DualPriceStickerTickerProps> = ({
  filingTag = "BANCO CENTRAL DO BRASIL · LAW 8,880 DUAL-TAG LEDGER",
  itemBadge = "1 LITER MILK · SÃO PAULO GROCER",
  headline = "SAME GROCERY SHELF · TWO COMPLETELY DIFFERENT CLOCKS",
  volatileTitle = "PAPER MEANS OF PAYMENT",
  volatileSub = "RE-STICKERED DAILY BY PRICE GUN",
  volatileSteps = DEFAULT_VOLATILE_STEPS,
  volatileBadge = "+324.7% IN 122 DAYS",
  anchorTitle = "VIRTUAL UNIT OF ACCOUNT",
  anchorSub = "ZERO BILLS · ZERO COINS · 1:1 USD",
  anchorValue = "1.00",
  anchorUnit = "URV",
  anchorBadge = "0.0% CHANGE",
  anchorFootnote = "Never reprinted once across 4 months",
  bridgeTopLabel = "DAILY PARITY",
  bridgeBottomLabel = "BCB RATE",
  stampLabel = "NO PRICE FREEZE",
  summaryStats = DEFAULT_SUMMARY_STATS,
  footerCaption = "Shoppers still paid in dying Cruzeiros at checkout — while their brains synced onto calm 1.00 URV tags.",
  compactFooterLeft = "BCB LAW 8,880 · 122-DAY WINDOW",
  compactFooterRight = "CR$ +325% vs URV 0%",
  startFrame = -24,
  stampFrame = 30,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, frame - startFrame);

  const cardP = spring({ frame: lf, fps, config: { damping: 16, stiffness: 205, mass: 0.78 } });
  const linkP = interpolate(lf, [10, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stampP = spring({
    frame: Math.max(0, lf - stampFrame),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.7 },
  });
  const stampVisible = lf >= stampFrame - 2;
  const driftY = Math.sin(frame * 0.04) * 2.0;

  // Step through price-gun sticker slaps cleanly and settle on the final June 30 sticker
  const activeStepIndex = useMemo(() => {
    const n = volatileSteps.length;
    if (n <= 1) return 0;
    const raw = Math.floor(lf / 9);
    return Math.max(0, Math.min(n - 1, raw));
  }, [lf, volatileSteps.length]);

  const activeLayer = volatileSteps[activeStepIndex] ?? DEFAULT_VOLATILE_STEPS[DEFAULT_VOLATILE_STEPS.length - 1];
  const prevLayers = volatileSteps.slice(Math.max(0, activeStepIndex - 3), activeStepIndex);

  const slapFrame = Math.max(0, lf - activeStepIndex * 9);
  const slapSpring = spring({
    frame: slapFrame,
    fps,
    config: { damping: 13, stiffness: 290, mass: 0.65 },
  });

  // Hand-drawn roughjs bridge arrow
  const arrowPaths = useMemo(() => {
    const gen = rough.generator();
    const arrow = compact
      ? [
          ...gen.toPaths(gen.line(60, 4, 60, 44, { roughness: 1.4, bowing: 0.9, seed: 301 })),
          ...gen.toPaths(gen.line(48, 32, 60, 46, { roughness: 1.2, seed: 302 })),
          ...gen.toPaths(gen.line(72, 32, 60, 46, { roughness: 1.2, seed: 303 })),
        ]
      : [
          ...gen.toPaths(gen.line(8, 30, 114, 30, { roughness: 1.45, bowing: 1.0, seed: 311 })),
          ...gen.toPaths(gen.line(96, 16, 116, 30, { roughness: 1.25, seed: 312 })),
          ...gen.toPaths(gen.line(96, 44, 116, 30, { roughness: 1.25, seed: 313 })),
        ];
    return arrow.map((p) => p.d);
  }, [compact]);

  const cardWidth = width ?? (compact ? 832 : 1560);

  if (compact) {
    return (
      <div
        style={{
          position: "relative",
          width: cardWidth,
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `10px solid ${NBE_COLORS.red}`,
          padding: "24px 24px 20px 24px",
          boxShadow: "0 22px 44px rgba(17,17,17,0.22)",
          transform: `translateY(${(((1 - cardP) * 22) + driftY).toFixed(1)}px)`,
          opacity: Math.min(1, cardP * 1.5),
          boxSizing: "border-box",
        }}
      >
        {/* Spring-slammed rubber audit stamp cleanly ABOVE top card border */}
        {stampVisible && (
          <div
            style={{
              position: "absolute",
              top: -42,
              right: 22,
              padding: "6px 16px",
              border: `3.5px solid ${NBE_COLORS.red}`,
              backgroundColor: "rgba(253,253,251,0.98)",
              transform: `rotate(-3.0deg) scale(${(1.22 - stampP * 0.22).toFixed(3)})`,
              opacity: Math.min(1, stampP * 1.6),
              boxShadow: "0 8px 18px rgba(215,38,30,0.18)",
              zIndex: 25,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 1.5,
                color: NBE_COLORS.red,
                whiteSpace: "nowrap",
              }}
            >
              {stampLabel}
            </span>
          </div>
        )}

        {/* Header Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
            paddingBottom: 10,
            marginBottom: 16,
            gap: 10,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: NBE_COLORS.muted,
            }}
          >
            {filingTag}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              color: "#FFFFFF",
              backgroundColor: NBE_COLORS.ink,
              padding: "4px 10px",
              whiteSpace: "nowrap",
            }}
          >
            {itemBadge}
          </span>
        </div>

        {/* Top Tag: Volatile Cruzeiro Price-Gun Sticker Stack */}
        <div
          style={{
            position: "relative",
            backgroundColor: "rgba(215,38,30,0.06)",
            border: `2.5px dashed ${NBE_COLORS.red}`,
            padding: "16px 18px 18px 18px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.red }}>
              {volatileTitle}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: "#FFFFFF", backgroundColor: NBE_COLORS.red, padding: "3px 10px" }}>
              {volatileBadge}
            </span>
          </div>

          {/* Mini trailing peel stack */}
          <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
            {volatileSteps.map((step, i) => {
              const isCurrent = i === activeStepIndex;
              const isPast = i < activeStepIndex;
              return (
                <div
                  key={step.dateLabel}
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    padding: "4px 8px",
                    border: `2px solid ${isCurrent ? NBE_COLORS.red : "rgba(17,17,17,0.22)"}`,
                    backgroundColor: isCurrent ? NBE_COLORS.red : "#FFFFFF",
                    color: isCurrent ? "#FFFFFF" : NBE_COLORS.muted,
                    textDecoration: isPast ? "line-through" : "none",
                    opacity: i <= activeStepIndex ? 1 : 0.35,
                  }}
                >
                  {step.dateLabel}: {step.priceText.replace("CR$ ", "")}
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 14,
              backgroundColor: "#FFFFFF",
              border: `3.5px solid ${NBE_COLORS.red}`,
              borderLeft: `14px solid ${NBE_COLORS.red}`,
              padding: "14px 20px",
              boxShadow: "0 12px 24px rgba(215,38,30,0.18)",
              transform: `rotate(${LAYER_TILTS[activeStepIndex % LAYER_TILTS.length]}deg) scale(${(1.06 - slapSpring * 0.06).toFixed(3)})`,
            }}
          >
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4, whiteSpace: "nowrap" }}>
                PRICE GUN STAMP · {activeLayer.dateLabel} 1994
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 4, whiteSpace: "nowrap" }}>
                {activeLayer.priceText}
              </div>
            </div>
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                padding: "10px 16px",
                textAlign: "right",
                flexShrink: 0,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 700, letterSpacing: 1.4, color: "rgba(255,255,255,0.78)" }}>
                122-DAY JUMP
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98, marginTop: 2 }}>
                4.25×
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Bridge Arrow */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18, margin: "8px 0" }}>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.ink }}>
            {bridgeTopLabel}
          </span>
          <svg width={120} height={50} viewBox="0 0 120 50" style={{ opacity: linkP }}>
            {arrowPaths.map((d, i) => (
              <path key={i} d={d} fill="none" stroke={NBE_COLORS.red} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </svg>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.red }}>
            {bridgeBottomLabel}
          </span>
        </div>

        {/* Bottom Tag: Dead-Still URV Anchor Tag */}
        <div
          style={{
            backgroundColor: NBE_COLORS.ink,
            border: `3.5px solid ${NBE_COLORS.ink}`,
            borderLeft: `14px solid ${NBE_COLORS.paper}`,
            padding: "18px 24px 22px 24px",
            boxShadow: "0 14px 30px rgba(17,17,17,0.22)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.5, color: "rgba(255,255,255,0.82)" }}>
              {anchorTitle}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.ink, backgroundColor: NBE_COLORS.paper, padding: "3px 10px" }}>
              {anchorBadge}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                <RedPenWrap mode="underline" startFrame={startFrame + 16} padX={6} padY={14} color={NBE_COLORS.red}>
                  <span style={{ display: "inline-block", paddingBottom: 12 }}>{anchorValue}</span>
                </RedPenWrap>
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 700, color: "rgba(255,255,255,0.88)" }}>
                {anchorUnit}
              </span>
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 32, fontWeight: 700, color: NBE_COLORS.paper, textAlign: "right", lineHeight: 1.0 }}>
              {anchorFootnote}
            </div>
          </div>
        </div>

        {/* Compact Footer Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1.5px solid rgba(17,17,17,0.18)",
            marginTop: 16,
            paddingTop: 10,
            fontFamily: NBE_FONTS.mono,
            fontSize: 13,
            fontWeight: 700,
            color: NBE_COLORS.muted,
          }}
        >
          <span>{compactFooterLeft}</span>
          <span style={{ color: NBE_COLORS.red, fontWeight: 800 }}>{compactFooterRight}</span>
        </div>
      </div>
    );
  }

  // ==================== 16:9 FULL ARCHIVAL DESK EXHIBIT ====================
  return (
    <div
      style={{
        position: "relative",
        width: cardWidth,
        backgroundColor: NBE_COLORS.receipt,
        border: `3.5px solid ${NBE_COLORS.ink}`,
        borderTop: `10px solid ${NBE_COLORS.red}`,
        padding: "28px 36px 26px 36px",
        boxShadow: "0 26px 56px rgba(17,17,17,0.20)",
        transform: `translateY(${(((1 - cardP) * 26) + driftY).toFixed(1)}px)`,
        opacity: Math.min(1, cardP * 1.5),
        boxSizing: "border-box",
      }}
    >
      {/* Spring-slammed rubber audit stamp cleanly ABOVE top card border (zero overlap) */}
      {stampVisible && (
        <div
          style={{
            position: "absolute",
            top: -46,
            right: 28,
            padding: "7px 20px",
            border: `4px solid ${NBE_COLORS.red}`,
            backgroundColor: "rgba(253,253,251,0.98)",
            transform: `rotate(-2.8deg) scale(${(1.25 - stampP * 0.25).toFixed(3)})`,
            opacity: Math.min(1, stampP * 1.6),
            boxShadow: "0 10px 22px rgba(215,38,30,0.20)",
            zIndex: 25,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: NBE_COLORS.red,
              whiteSpace: "nowrap",
            }}
          >
            {stampLabel}
          </span>
        </div>
      )}

      {/* Top Filing Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
          paddingBottom: 12,
          marginBottom: 14,
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 1.8,
            color: NBE_COLORS.muted,
          }}
        >
          {filingTag}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 1.4,
            color: "#FFFFFF",
            backgroundColor: NBE_COLORS.ink,
            padding: "5px 14px",
          }}
        >
          {itemBadge}
        </span>
      </div>

      {/* Headline */}
      <div
        style={{
          fontFamily: NBE_FONTS.serif,
          fontSize: 38,
          fontWeight: 800,
          color: NBE_COLORS.ink,
          lineHeight: 1.06,
          marginBottom: 22,
        }}
      >
        {headline}
      </div>

      {/* Side-by-Side Dual Supermarket Price Stickers + Roughjs Parity Bridge */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 146px 1fr",
          gap: 18,
          alignItems: "stretch",
        }}
      >
        {/* LEFT STICKER PANEL: Volatile Paper Cruzeiro Price-Gun Stack */}
        <div
          style={{
            position: "relative",
            backgroundColor: "rgba(215,38,30,0.055)",
            border: `2.5px dashed ${NBE_COLORS.red}`,
            padding: "18px 22px 20px 22px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                {volatileTitle}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 3 }}>
                {volatileSub}
              </div>
            </div>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: "#FFFFFF",
                backgroundColor: NBE_COLORS.red,
                padding: "5px 11px",
                whiteSpace: "nowrap",
              }}
            >
              {volatileBadge}
            </span>
          </div>

          {/* Stacked overlapping price-gun sticker pile */}
          <div style={{ position: "relative", height: 176, marginTop: 18, marginBottom: 12 }}>
            {prevLayers.map((layer, idx) => {
              const offset = (prevLayers.length - idx) * 10;
              const tilt = LAYER_TILTS[idx % LAYER_TILTS.length];
              return (
                <div
                  key={layer.dateLabel}
                  style={{
                    position: "absolute",
                    left: offset * 0.8,
                    right: 16 - offset * 0.4,
                    top: (idx) * 8,
                    backgroundColor: "#F6F5F0",
                    border: "2px solid rgba(17,17,17,0.34)",
                    borderLeft: "10px solid rgba(215,38,30,0.45)",
                    padding: "8px 16px",
                    transform: `rotate(${tilt}deg)`,
                    opacity: 0.72,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: NBE_COLORS.muted }}>
                    {layer.dateLabel}
                  </span>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, color: NBE_COLORS.muted, textDecoration: "line-through" }}>
                    {layer.priceText}
                  </span>
                </div>
              );
            })}

            {/* Top Active Slapped Price-Gun Sticker */}
            <div
              style={{
                position: "absolute",
                left: 6,
                right: 6,
                bottom: 2,
                backgroundColor: "#FFFFFF",
                border: `4px solid ${NBE_COLORS.red}`,
                borderLeft: `16px solid ${NBE_COLORS.red}`,
                padding: "14px 22px 16px 22px",
                boxShadow: "0 16px 32px rgba(215,38,30,0.22)",
                transform: `rotate(${LAYER_TILTS[activeStepIndex % LAYER_TILTS.length]}deg) scale(${(1.06 - slapSpring * 0.06).toFixed(3)})`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.red }}>
                  STICKER #{activeStepIndex + 1} · {activeLayer.dateLabel} 1994
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.ink }}>
                  {activeLayer.deltaTag}
                </span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 6 }}>
                <RedPenWrap mode="underline" startFrame={startFrame + 20} padX={4} padY={10} color={NBE_COLORS.red}>
                  <span>{activeLayer.priceText}</span>
                </RedPenWrap>
              </div>
            </div>
          </div>

          {/* Labeled 5-Step Escalation Trajectory Strip (replaces floating raw stroke) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              backgroundColor: "rgba(255,255,255,0.85)",
              border: "1.5px solid rgba(215,38,30,0.32)",
              padding: "8px 14px",
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 800, color: NBE_COLORS.muted, whiteSpace: "nowrap" }}>
              MAR 1: 648
            </span>
            <svg width={340} height={36} viewBox="0 0 340 36" style={{ flex: 1 }}>
              <line x1={8} y1={30} x2={332} y2={30} stroke="rgba(17,17,17,0.22)" strokeWidth={1.5} strokeDasharray="4 4" />
              <polyline
                fill="none"
                stroke={NBE_COLORS.red}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                points={volatileSteps
                  .map((s, i) => `${(8 + (i / Math.max(1, volatileSteps.length - 1)) * 324).toFixed(1)},${(30 - s.ratioValue * 22).toFixed(1)}`)
                  .join(" ")}
              />
              {volatileSteps.map((s, i) => (
                <circle
                  key={s.dateLabel}
                  cx={8 + (i / Math.max(1, volatileSteps.length - 1)) * 324}
                  cy={30 - s.ratioValue * 22}
                  r={4.2}
                  fill="#FFFFFF"
                  stroke={NBE_COLORS.red}
                  strokeWidth={2.5}
                />
              ))}
            </svg>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.red, whiteSpace: "nowrap" }}>
              JUN 30: 2,750 (4.25×)
            </span>
          </div>
        </div>

        {/* CENTER BRIDGE: Hand-Drawn Roughjs Signal Red Daily Parity Arrow */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            opacity: linkP,
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: NBE_COLORS.ink,
              backgroundColor: NBE_COLORS.paper,
              border: `2px solid ${NBE_COLORS.ink}`,
              padding: "4px 10px",
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            {bridgeTopLabel}
          </div>
          <svg width={124} height={60} viewBox="0 0 124 60" style={{ overflow: "visible" }}>
            {arrowPaths.map((d, i) => (
              <path key={i} d={d} fill="none" stroke={NBE_COLORS.red} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </svg>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: NBE_COLORS.red,
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            {bridgeBottomLabel}
          </div>
        </div>

        {/* RIGHT STICKER PANEL: Dead-Still Archival URV Virtual Tag */}
        <div
          style={{
            position: "relative",
            backgroundColor: NBE_COLORS.ink,
            border: `3.5px solid ${NBE_COLORS.ink}`,
            padding: "18px 24px 20px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.6, color: "#FFFFFF" }}>
                {anchorTitle}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.72)", marginTop: 3 }}>
                {anchorSub}
              </div>
            </div>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: NBE_COLORS.ink,
                backgroundColor: NBE_COLORS.paper,
                padding: "5px 11px",
                whiteSpace: "nowrap",
              }}
            >
              {anchorBadge}
            </span>
          </div>

          {/* Single Unmoving Heavy Archival Tag */}
          <div
            style={{
              backgroundColor: NBE_COLORS.receipt,
              border: `4px solid ${NBE_COLORS.paper}`,
              borderLeft: `16px solid ${NBE_COLORS.ink}`,
              padding: "18px 26px 20px 26px",
              marginTop: 18,
              marginBottom: 12,
              boxShadow: "0 14px 28px rgba(0,0,0,0.34)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.muted, marginBottom: 24 }}>
              FIXED ARCHIVAL RULER · MAR 1 – JUN 30
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 36, marginBottom: 22 }}>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.92 }}>
                <RedPenWrap mode="circle" startFrame={startFrame + 24} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span>{anchorValue}</span>
                </RedPenWrap>
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94 }}>
                {anchorUnit}
              </span>
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 34, fontWeight: 700, color: NBE_COLORS.red }}>
              {anchorFootnote}
            </div>
          </div>

          {/* Labeled Flat Anchor Baseline Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              backgroundColor: "rgba(255,255,255,0.08)",
              border: "1.5px solid rgba(255,255,255,0.24)",
              padding: "8px 14px",
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 800, color: "rgba(255,255,255,0.78)", whiteSpace: "nowrap" }}>
              MAR 1: 1.00
            </span>
            <svg width={340} height={36} viewBox="0 0 340 36" style={{ flex: 1 }}>
              <line x1={8} y1={18} x2={332} y2={18} stroke={NBE_COLORS.paper} strokeWidth={3.5} strokeLinecap="round" />
              {volatileSteps.map((s, i) => (
                <circle
                  key={s.dateLabel}
                  cx={8 + (i / Math.max(1, volatileSteps.length - 1)) * 324}
                  cy={18}
                  r={4.2}
                  fill={NBE_COLORS.ink}
                  stroke={NBE_COLORS.paper}
                  strokeWidth={2.5}
                />
              ))}
            </svg>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.paper, whiteSpace: "nowrap" }}>
              JUN 30: 1.00 (0.0%)
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Audit Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, marginTop: 20 }}>
        {summaryStats.map((st) => {
          const bg =
            st.accent === "red"
              ? NBE_COLORS.red
              : st.accent === "ink"
                ? NBE_COLORS.ink
                : "#F2F1EB";
          const fg = st.accent === "neutral" ? NBE_COLORS.ink : "#FFFFFF";
          const subFg = st.accent === "neutral" ? NBE_COLORS.muted : "rgba(255,255,255,0.86)";
          return (
            <div
              key={st.label}
              style={{
                backgroundColor: bg,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "12px 18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.4, color: subFg }}>
                  {st.label}
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: subFg, marginTop: 3 }}>
                  {st.sub}
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: fg, lineHeight: 0.96, whiteSpace: "nowrap" }}>
                {st.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Note */}
      <div
        style={{
          marginTop: 14,
          fontFamily: NBE_FONTS.hand,
          fontSize: 32,
          fontWeight: 700,
          color: NBE_COLORS.ink,
          lineHeight: 1.05,
        }}
      >
        {footerCaption}
      </div>
    </div>
  );
};
