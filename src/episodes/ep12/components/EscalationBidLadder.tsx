import React, { useMemo } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { RedPenWrap } from "../../../components/nbe/RedPen";

export interface BidLadderRung {
  step: string;
  bidder: "A" | "B";
  bidderTag: string;
  bidLabel: string;
  ifQuitLabel: string;
  ifRaiseLabel: string;
  lossBarRatio: number; // 0..1 visual escalation bar
  isTrapPoint?: boolean;
  isFinal?: boolean;
}

export interface SettlementBox {
  title: string;
  sub: string;
  netLabel: string;
  accent?: "red" | "ink" | "neutral";
  circleNet?: boolean;
}

export interface EscalationBidLadderProps {
  filingTag?: string;
  prizeBadge?: string;
  headline?: string;
  rungs?: BidLadderRung[];
  trapCallout?: string;
  settlements?: SettlementBox[];
  stampLabel?: string;
  footerCaption?: string;
  compactFooterLeft?: string;
  compactFooterRight?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_RUNGS: BidLadderRung[] = [
  {
    step: "R01",
    bidder: "A",
    bidderTag: "PADDLE #42",
    bidLabel: "$0.50",
    ifQuitLabel: "Break-even",
    ifRaiseLabel: "+$0.50 profit",
    lossBarRatio: 0.14,
  },
  {
    step: "R10",
    bidder: "A",
    bidderTag: "PADDLE #42",
    bidLabel: "$0.95",
    ifQuitLabel: "Lose -$0.85",
    ifRaiseLabel: "+$0.05 profit",
    lossBarRatio: 0.28,
  },
  {
    step: "R11",
    bidder: "B",
    bidderTag: "PADDLE #17",
    bidLabel: "$1.00",
    ifQuitLabel: "Lose -$0.90",
    ifRaiseLabel: "$0.00 break-even",
    lossBarRatio: 0.34,
    isTrapPoint: true,
  },
  {
    step: "R12",
    bidder: "A",
    bidderTag: "PADDLE #42",
    bidLabel: "$1.05",
    ifQuitLabel: "Quit: -$0.95",
    ifRaiseLabel: "Win: -$0.05 (save 90¢!)",
    lossBarRatio: 0.44,
    isTrapPoint: true,
  },
  {
    step: "R31",
    bidder: "B",
    bidderTag: "PADDLE #17",
    bidLabel: "$2.00",
    ifQuitLabel: "Quit: -$1.90",
    ifRaiseLabel: "Win: -$1.00 (save 90¢)",
    lossBarRatio: 0.72,
  },
  {
    step: "END",
    bidder: "A",
    bidderTag: "PADDLE #42",
    bidLabel: "$3.40",
    ifQuitLabel: "#17 pays $3.35",
    ifRaiseLabel: "Auctioneer: $6.75!",
    lossBarRatio: 1.0,
    isFinal: true,
  },
];

const DEFAULT_SETTLEMENTS: SettlementBox[] = [
  { title: "WINNER (#42)", sub: "Pays $3.40 · Gets $1.00", netLabel: "-$2.40", accent: "red" },
  { title: "RUNNER-UP (#17)", sub: "Pays $3.35 · Gets $0.00", netLabel: "-$3.35", accent: "red" },
  { title: "AUCTIONEER", sub: "Collects $6.75 − $1.00", netLabel: "+$5.75", accent: "ink", circleNet: true },
];

/**
 * EP12 Scoped Innovation Bet: EscalationBidLadder.
 * Animated 2-player all-pay bidding ladder proving why crossing the $0.95/$1.00
 * break-even line makes every subsequent loss-making bid locally rational.
 * Features roughjs Signal Red lock-in bracket, spring-slammed rubber stamp positioned
 * cleanly above top border, DOM-anchored RedPenWrap marks, zero 2D gold, and full
 * 16:9 + compact 9:16 vertical support.
 */
export const EscalationBidLadder: React.FC<EscalationBidLadderProps> = ({
  filingTag = "SHUBIK (1971) · ALL-PAY ESCALATION LEDGER",
  prizeBadge = "FIXED PRIZE: $1.00",
  headline = "WHY EVERY +5¢ BID CUTS YOUR LOSS BY 90¢",
  rungs = DEFAULT_RUNGS,
  trapCallout = "TRAP LINE: +5¢ SAVES 90¢",
  settlements = DEFAULT_SETTLEMENTS,
  stampLabel = "SUNK-COST TRAP",
  footerCaption = "Every nickel past $1.00 feels locally rational — while exploding combined losses for both players.",
  compactFooterLeft = "ALL-PAY ESCALATION · BOTH BIDDERS PAY",
  compactFooterRight = "SHUBIK 1971",
  startFrame = -24,
  stampFrame = 28,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, frame - startFrame);

  const cardP = spring({ frame: lf, fps, config: { damping: 16, stiffness: 200, mass: 0.78 } });
  const bracketP = interpolate(lf, [12, 34], [0, 1], {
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

  const displayRungs = useMemo(() => {
    if (!compact) return rungs;
    if (rungs.length <= 4) return rungs;
    return [rungs[0], rungs[2], rungs[3], rungs[rungs.length - 1]];
  }, [compact, rungs]);

  const bracketPaths = useMemo(() => {
    const gen = rough.generator();
    const h = compact ? 154 : 134;
    const p1 = gen.line(4, 6, 20, 6, { roughness: 1.35, seed: 121 });
    const p2 = gen.line(20, 6, 20, h - 6, { roughness: 1.45, bowing: 1.0, seed: 122 });
    const p3 = gen.line(20, h - 6, 4, h - 6, { roughness: 1.35, seed: 123 });
    const p4 = gen.line(20, h / 2, 40, h / 2, { roughness: 1.2, seed: 124 });
    return [
      ...gen.toPaths(p1),
      ...gen.toPaths(p2),
      ...gen.toPaths(p3),
      ...gen.toPaths(p4),
    ].map((p) => p.d);
  }, [compact]);

  const cardWidth = width ?? (compact ? 868 : 1480);

  if (compact) {
    return (
      <div
        style={{
          position: "relative",
          width: cardWidth,
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `10px solid ${NBE_COLORS.red}`,
          padding: "24px 26px 20px 26px",
          boxShadow: "0 22px 44px rgba(17,17,17,0.22)",
          transform: `translateY(${(((1 - cardP) * 22) + driftY).toFixed(1)}px)`,
          opacity: Math.min(1, cardP * 1.5),
        }}
      >
        {/* Rubber audit stamp cleanly ABOVE top card border (zero overlap) */}
        {stampVisible && (
          <div
            style={{
              position: "absolute",
              top: -42,
              right: 22,
              padding: "6px 16px",
              border: `3.5px solid ${NBE_COLORS.red}`,
              backgroundColor: "rgba(253,253,251,0.98)",
              transform: `rotate(-3.2deg) scale(${(1.22 - stampP * 0.22).toFixed(3)})`,
              opacity: Math.min(1, stampP * 1.4),
              boxShadow: "0 8px 18px rgba(215,38,30,0.22)",
              zIndex: 25,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 2.0,
                color: NBE_COLORS.red,
                whiteSpace: "nowrap",
              }}
            >
              {stampLabel}
            </span>
          </div>
        )}

        {/* Header */}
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
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: NBE_COLORS.red,
            }}
          >
            {filingTag}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 800,
              backgroundColor: NBE_COLORS.ink,
              color: "#FFFFFF",
              padding: "4px 10px",
              letterSpacing: 1.2,
            }}
          >
            {prizeBadge}
          </span>
        </div>

        {/* Rungs */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {displayRungs.map((r, idx) => {
            const rp = spring({
              frame: Math.max(0, lf - idx * 4),
              fps,
              config: { damping: 16, stiffness: 215, mass: 0.72 },
            });
            const barW = Math.round(r.lossBarRatio * 100 * Math.min(1, rp));
            const isHot = Boolean(r.isTrapPoint || r.isFinal);
            return (
              <div
                key={r.step}
                style={{
                  display: "grid",
                  gridTemplateColumns: "62px 118px 1fr 226px",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 14px",
                  backgroundColor: r.isTrapPoint
                    ? "rgba(215,38,30,0.08)"
                    : r.isFinal
                      ? NBE_COLORS.ink
                      : "#FFFFFF",
                  border: isHot
                    ? `2.5px solid ${r.isFinal ? NBE_COLORS.red : NBE_COLORS.red}`
                    : "1.5px solid rgba(17,17,17,0.18)",
                  transform: `translateX(${((1 - rp) * -14).toFixed(1)}px)`,
                  opacity: Math.min(1, rp * 1.4),
                }}
              >
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    color: r.isFinal ? "#FFFFFF" : NBE_COLORS.muted,
                  }}
                >
                  {r.step}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    padding: "3px 8px",
                    textAlign: "center",
                    backgroundColor: r.bidder === "A" ? NBE_COLORS.red : NBE_COLORS.ink,
                    color: "#FFFFFF",
                  }}
                >
                  {r.bidderTag}
                </span>
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 34,
                        fontWeight: 700,
                        lineHeight: 0.96,
                        color: r.isFinal ? "#FFFFFF" : isHot ? NBE_COLORS.red : NBE_COLORS.ink,
                      }}
                    >
                      {r.bidLabel}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: r.isFinal ? "rgba(255,255,255,0.82)" : NBE_COLORS.muted,
                      }}
                    >
                      {r.ifQuitLabel}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      backgroundColor: r.isFinal ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.10)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${barW}%`,
                        backgroundColor: isHot ? NBE_COLORS.red : NBE_COLORS.ink,
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    textAlign: "right",
                    color: r.isFinal ? "#FFFFFF" : isHot ? NBE_COLORS.red : NBE_COLORS.ink,
                  }}
                >
                  {r.ifRaiseLabel}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trap Banner */}
        <div
          style={{
            marginTop: 14,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "8px 14px",
            backgroundColor: "rgba(215,38,30,0.06)",
            borderLeft: `6px solid ${NBE_COLORS.red}`,
          }}
        >
          <RedPenWrap mode="underline" startFrame={Math.max(0, startFrame + 16)} padY={8}>
            <span
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 34,
                fontWeight: 700,
                color: NBE_COLORS.red,
                lineHeight: 1.0,
              }}
            >
              {trapCallout}
            </span>
          </RedPenWrap>
        </div>

        {/* 3 Settlement Scorecards */}
        <div
          style={{
            marginTop: 14,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 10,
          }}
        >
          {settlements.map((s) => {
            const isInk = s.accent === "ink";
            return (
              <div
                key={s.title}
                style={{
                  backgroundColor: isInk ? NBE_COLORS.ink : "#FFFFFF",
                  border: `2.5px solid ${isInk ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  padding: "12px 12px 14px 12px",
                  textAlign: "center",
                  paddingTop: 14,
                  paddingBottom: 14,
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.2,
                    color: isInk ? "rgba(255,255,255,0.82)" : NBE_COLORS.muted,
                  }}
                >
                  {s.title}
                </div>
                <div style={{ marginTop: 14, marginBottom: 14 }}>
                  {s.circleNet ? (
                    <RedPenWrap mode="circle" startFrame={Math.max(0, startFrame + 22)} padX={12} padY={8}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: 38,
                          fontWeight: 700,
                          lineHeight: 0.96,
                          color: isInk ? "#FFFFFF" : NBE_COLORS.red,
                        }}
                      >
                        {s.netLabel}
                      </span>
                    </RedPenWrap>
                  ) : (
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 42,
                        fontWeight: 700,
                        lineHeight: 0.96,
                        color: s.accent === "red" ? NBE_COLORS.red : NBE_COLORS.ink,
                      }}
                    >
                      {s.netLabel}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 11,
                    fontWeight: 700,
                    color: isInk ? "rgba(255,255,255,0.75)" : NBE_COLORS.muted,
                  }}
                >
                  {s.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Parameterized Compact Footer */}
        <div
          style={{
            marginTop: 14,
            paddingTop: 10,
            borderTop: "1.5px solid rgba(17,17,17,0.18)",
            display: "flex",
            justifyContent: "space-between",
            fontFamily: NBE_FONTS.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 1.2,
            color: NBE_COLORS.muted,
          }}
        >
          <span>{compactFooterLeft}</span>
          <span style={{ color: NBE_COLORS.red }}>{compactFooterRight}</span>
        </div>
      </div>
    );
  }

  // 16:9 FULL EDITORIAL LEDGER LAYOUT
  return (
    <div
      style={{
        position: "relative",
        width: cardWidth,
        backgroundColor: NBE_COLORS.receipt,
        border: `4px solid ${NBE_COLORS.ink}`,
        borderTop: `11px solid ${NBE_COLORS.red}`,
        padding: "26px 34px 22px 34px",
        boxShadow: "0 26px 56px rgba(17,17,17,0.20)",
        transform: `translateY(${(((1 - cardP) * 24) + driftY).toFixed(1)}px)`,
        opacity: Math.min(1, cardP * 1.5),
      }}
    >
      {/* Spring-slammed rubber audit stamp cleanly ABOVE top card border (zero overlap) */}
      {stampVisible && (
        <div
          style={{
            position: "absolute",
            top: -48,
            right: 34,
            padding: "7px 20px",
            border: `4px solid ${NBE_COLORS.red}`,
            backgroundColor: "rgba(253,253,251,0.98)",
            transform: `rotate(-2.8deg) scale(${(1.24 - stampP * 0.24).toFixed(3)})`,
            opacity: Math.min(1, stampP * 1.4),
            boxShadow: "0 10px 22px rgba(215,38,30,0.22)",
            zIndex: 25,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: 2.2,
              color: NBE_COLORS.red,
              whiteSpace: "nowrap",
            }}
          >
            {stampLabel}
          </span>
        </div>
      )}

      {/* Top Metadata Strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `2.5px dashed ${NBE_COLORS.ruleStrong}`,
          paddingBottom: 12,
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: 1.8,
              color: NBE_COLORS.red,
            }}
          >
            {filingTag}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 28,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              letterSpacing: 0.4,
            }}
          >
            {headline}
          </span>
        </div>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 800,
            backgroundColor: NBE_COLORS.ink,
            color: "#FFFFFF",
            padding: "5px 14px",
            letterSpacing: 1.4,
          }}
        >
          {prizeBadge}
        </span>
      </div>

      {/* Main Two-Zone Split: Escalation Ladder (Left) + Trap Bracket & Final Tally (Right) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 410px",
          gap: 28,
          alignItems: "stretch",
        }}
      >
        {/* Left: 6-Rung Escalation Table */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {/* Column headers */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "60px 132px 104px 1fr 164px 214px",
              gap: 10,
              padding: "0 14px 4px 14px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: NBE_COLORS.muted,
            }}
          >
            <span>STEP</span>
            <span>BIDDER</span>
            <span>BID</span>
            <span>LOSS PRESSURE</span>
            <span>IF QUIT NOW</span>
            <span style={{ textAlign: "right" }}>IF RAISE +5¢</span>
          </div>

          {displayRungs.map((r, idx) => {
            const rp = spring({
              frame: Math.max(0, lf - idx * 3),
              fps,
              config: { damping: 16, stiffness: 215, mass: 0.72 },
            });
            const barW = Math.round(r.lossBarRatio * 100 * Math.min(1, rp));
            const isHot = Boolean(r.isTrapPoint || r.isFinal);
            return (
              <div
                key={r.step}
                style={{
                  display: "grid",
                  gridTemplateColumns: "60px 132px 104px 1fr 164px 214px",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 14px",
                  backgroundColor: r.isTrapPoint
                    ? "rgba(215,38,30,0.09)"
                    : r.isFinal
                      ? NBE_COLORS.ink
                      : "#FFFFFF",
                  border: r.isTrapPoint
                    ? `2.5px solid ${NBE_COLORS.red}`
                    : r.isFinal
                      ? `2.5px solid ${NBE_COLORS.red}`
                      : "1.5px solid rgba(17,17,17,0.16)",
                  transform: `translateX(${((1 - rp) * -14).toFixed(1)}px)`,
                  opacity: Math.min(1, rp * 1.4),
                }}
              >
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    color: r.isFinal ? "rgba(255,255,255,0.8)" : NBE_COLORS.muted,
                  }}
                >
                  {r.step}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    padding: "4px 9px",
                    textAlign: "center",
                    backgroundColor: r.bidder === "A" ? NBE_COLORS.red : NBE_COLORS.ink,
                    color: "#FFFFFF",
                    border: r.isFinal ? "1.5px solid rgba(255,255,255,0.45)" : "none",
                  }}
                >
                  {r.bidderTag}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 0.96,
                    color: r.isFinal ? "#FFFFFF" : isHot ? NBE_COLORS.red : NBE_COLORS.ink,
                  }}
                >
                  {r.bidLabel}
                </span>
                <div
                  style={{
                    height: 12,
                    backgroundColor: r.isFinal ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.10)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${barW}%`,
                      backgroundColor: isHot ? NBE_COLORS.red : NBE_COLORS.ink,
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: r.isFinal ? "rgba(255,255,255,0.85)" : NBE_COLORS.muted,
                    whiteSpace: "nowrap",
                  }}
                >
                  {r.ifQuitLabel}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    textAlign: "right",
                    color: r.isFinal ? "#FFFFFF" : isHot ? NBE_COLORS.red : NBE_COLORS.ink,
                    whiteSpace: "nowrap",
                  }}
                >
                  {r.ifRaiseLabel}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right: Animated Roughjs Trap Bracket + 3 Settlement Tally Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 14,
          }}
        >
          {/* Lock-In Zone Callout with Roughjs Signal Red Bracket */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 16px",
              backgroundColor: "rgba(215,38,30,0.07)",
              border: `2.5px solid ${NBE_COLORS.red}`,
            }}
          >
            <svg width={44} height={134} viewBox="0 0 44 134" style={{ flexShrink: 0 }}>
              {bracketPaths.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke={NBE_COLORS.red}
                  strokeWidth={3.2}
                  strokeLinecap="round"
                  strokeDasharray="240"
                  strokeDashoffset={(1 - bracketP) * 240}
                />
              ))}
            </svg>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_COLORS.ink,
                }}
              >
                R11 → R12 LOCK-IN POINT
              </span>
              <RedPenWrap mode="underline" startFrame={Math.max(0, startFrame + 16)} padY={8}>
                <span
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    lineHeight: 0.96,
                  }}
                >
                  {trapCallout}
                </span>
              </RedPenWrap>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: NBE_COLORS.muted,
                  lineHeight: 1.35,
                  marginTop: 10,
                }}
              >
                Paying $1.05 saves 90¢ vs. quitting.
              </span>
            </div>
          </div>

          {/* Final Settlement Stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {settlements.map((s) => {
              const isInk = s.accent === "ink";
              return (
                <div
                  key={s.title}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "13px 18px",
                    backgroundColor: isInk ? NBE_COLORS.ink : "#FFFFFF",
                    border: `2.5px solid ${isInk ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        letterSpacing: 1.3,
                        color: isInk ? "#FFFFFF" : NBE_COLORS.ink,
                      }}
                    >
                      {s.title}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 12,
                        fontWeight: 600,
                        color: isInk ? "rgba(255,255,255,0.76)" : NBE_COLORS.muted,
                        marginTop: 3,
                      }}
                    >
                      {s.sub}
                    </div>
                  </div>
                  <div style={{ paddingRight: s.circleNet ? 10 : 0 }}>
                    {s.circleNet ? (
                      <RedPenWrap mode="circle" startFrame={Math.max(0, startFrame + 24)} padX={14} padY={8}>
                        <span
                          style={{
                            fontFamily: NBE_FONTS.condensed,
                            fontSize: 44,
                            fontWeight: 700,
                            lineHeight: 0.96,
                            color: "#FFFFFF",
                          }}
                        >
                          {s.netLabel}
                        </span>
                      </RedPenWrap>
                    ) : (
                      <span
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: 44,
                          fontWeight: 700,
                          lineHeight: 0.96,
                          color: s.accent === "red" ? NBE_COLORS.red : NBE_COLORS.ink,
                        }}
                      >
                        {s.netLabel}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Caption */}
      <div
        style={{
          marginTop: 16,
          paddingTop: 11,
          borderTop: "1.5px solid rgba(17,17,17,0.18)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: NBE_FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          color: NBE_COLORS.muted,
        }}
      >
        <span>{footerCaption}</span>
        <span style={{ color: NBE_COLORS.red, letterSpacing: 1.4 }}>{compactFooterRight}</span>
      </div>
    </div>
  );
};
