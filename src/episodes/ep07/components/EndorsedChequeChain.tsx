import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { RedPenWrap } from "../../../components/nbe/RedPen";

export interface ChequeEndorsementStep {
  step: string;
  role: string;
  party: string;
  action: string;
}

export interface EndorsedChequeChainProps {
  amount?: string;
  steps?: ChequeEndorsementStep[];
  stampLabel?: string;
  startFrame?: number;
  stampFrame?: number;
  compact?: boolean;
  sourceNote?: string;
  signatures?: [string, string, string];
  footerCaption?: string;
}

const DEFAULT_STEPS: ChequeEndorsementStep[] = [
  { step: "01", role: "PAYER", party: "Local Worker", action: "Writes £45 personal cheque" },
  { step: "02", role: "PUB COUNTER", party: "Local Publican", action: "Flips & endorses back by hand" },
  { step: "03", role: "SUPPLIER", party: "Brewery / Farmer", action: "Re-endorses to pay next bill" },
];

/**
 * EP07 Scoped Innovation Bet: EndorsedChequeChain.
 * Tactile 1970 perforated personal cheque fanning into a 3-endorsement trust chain
 * with spring-slammed Signal Red rubber stamp ("ENDORSED · UNCLEARED").
 * Zero 2D gold; DOM-anchored <RedPenWrap padY={16}>; supports compact 9:16 mode.
 */
export const EndorsedChequeChain: React.FC<EndorsedChequeChainProps> = ({
  amount = "£45",
  steps = DEFAULT_STEPS,
  stampLabel = "ENDORSED · UNCLEARED",
  startFrame = 0,
  stampFrame = 36,
  compact = false,
  sourceNote = "Murphy (1978) · Bank of England Archive",
  signatures = ["T. Byrne", "J. Dempsey", "M. Doyle"],
  footerCaption = "Same £45 cheque. Zero bank vault.",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(0, frame - startFrame);

  const fanP = interpolate(lf, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 12, stiffness: 280, mass: 0.72 },
  });
  const stampVisible = frame >= stampFrame - 2;
  const microDrift = Math.sin(lf * 0.04) * 2.2;

  const cardW = compact ? 740 : 456;
  const cardH = compact ? 168 : 254;

  return (
    <div
      style={{
        position: "relative",
        width: compact ? 780 : 1620,
        height: compact ? 800 : 540,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${microDrift.toFixed(1)}px)`,
      }}
    >
      {/* Explicit Illustrative Mechanism badge */}
      <div
        style={{
          alignSelf: "flex-start",
          marginLeft: compact ? 20 : 18,
          marginBottom: compact ? 22 : 42,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: NBE_COLORS.ink,
          color: "#FFFFFF",
          padding: "7px 16px",
          borderLeft: `6px solid ${NBE_COLORS.red}`,
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 13 : 13,
          fontWeight: 700,
          letterSpacing: 1.4,
        }}
      >
        <span>ILLUSTRATIVE MECHANISM</span>
        <span style={{ opacity: 0.6 }}>·</span>
        <span style={{ opacity: 0.9 }}>{sourceNote}</span>
      </div>

      {/* 3-card fanned endorsement chain */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: compact ? 635 : 320,
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "center",
          justifyContent: compact ? "center" : "center",
          gap: compact ? 10 : 0,
        }}
      >
        {steps.map((item, idx) => {
          const cardDelay = idx * 8;
          const cp = spring({
            frame: Math.max(0, lf - cardDelay),
            fps,
            config: { damping: 16, stiffness: 210, mass: 0.78 },
          });
          const xSpread = compact ? 0 : (idx - 1) * (20 + fanP * 544);
          const rotDeg = compact ? (idx - 1) * 0.8 : (idx - 1) * (1.1 + fanP * 1.2);
          const yLift = compact ? 0 : Math.abs(idx - 1) * 16;
          const isFinal = idx === steps.length - 1;

          return (
            <React.Fragment key={item.step}>
              <div
                style={{
                  position: compact ? "relative" : "absolute",
                  width: cardW,
                  height: cardH,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${isFinal ? NBE_COLORS.red : NBE_COLORS.ink}`,
                  borderLeft: `12px dashed ${isFinal ? NBE_COLORS.red : "#2F5243"}`,
                  boxShadow: "0 20px 38px rgba(17,17,17,0.18), 0 4px 10px rgba(17,17,17,0.08)",
                  padding: compact ? "14px 22px" : "20px 24px",
                  transform: compact
                    ? `rotate(${rotDeg.toFixed(2)}deg) translateY(${((1 - cp) * 24).toFixed(1)}px) scale(${(0.94 + cp * 0.06).toFixed(3)})`
                    : `translate(${xSpread.toFixed(1)}px, ${(yLift + (1 - cp) * 44).toFixed(1)}px) rotate(${rotDeg.toFixed(2)}deg) scale(${(0.9 + cp * 0.1).toFixed(3)})`,
                  opacity: Math.min(1, cp * 1.5),
                  zIndex: idx + 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Top cheque header line */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 14 : 14,
                      fontWeight: 800,
                      letterSpacing: 1.4,
                      color: isFinal ? NBE_COLORS.red : "#1F4F3E",
                    }}
                  >
                    {item.step} · {item.role}
                  </span>
                  <div
                    style={{
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      padding: "2px 12px",
                      backgroundColor: NBE_COLORS.paper,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: compact ? 26 : 30,
                        fontWeight: 700,
                        color: NBE_COLORS.ink,
                        lineHeight: 1.05,
                      }}
                    >
                      {amount}
                    </span>
                  </div>
                </div>

                {/* Middle party + action */}
                <div style={{ borderBottom: "1.5px solid rgba(17,17,17,0.22)", paddingBottom: 8 }}>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: compact ? 28 : 32,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.12,
                    }}
                  >
                    {idx === 1 ? (
                      <RedPenWrap mode="underline" startFrame={startFrame + 22} padX={6} padY={14} color={NBE_COLORS.red}>
                        {item.party}
                      </RedPenWrap>
                    ) : (
                      item.party
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: compact ? 18 : 18,
                      fontWeight: 600,
                      color: NBE_COLORS.muted,
                      marginTop: idx === 1 ? 14 : 8,
                    }}
                  >
                    {item.action}
                  </div>
                </div>

                {/* Bottom signature row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 700, color: NBE_COLORS.muted }}>
                    BACK ENDORSEMENT #{idx + 1}
                  </span>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.hand,
                      fontSize: compact ? 26 : 30,
                      fontWeight: 700,
                      color: "#1B3B66",
                      lineHeight: 0.9,
                    }}
                  >
                    {signatures[idx] ?? ""}
                  </span>
                </div>

                {/* Spring-slammed Signal Red rubber stamp cleanly ABOVE Card 03 top edge (0 overlap!) */}
                {isFinal && stampVisible && (
                  <div
                    style={{
                      position: "absolute",
                      right: compact ? 14 : 18,
                      top: compact ? -22 : -36,
                      border: `3.5px solid ${NBE_COLORS.red}`,
                      boxShadow: "inset 0 0 0 1.5px rgba(215,38,30,0.45)",
                      backgroundColor: "rgba(253,253,251,0.98)",
                      padding: compact ? "4px 10px" : "6px 14px",
                      transform: `rotate(-3deg) scale(${(1.65 - stampP * 0.65).toFixed(3)})`,
                      opacity: Math.min(1, stampP * 2.1),
                      pointerEvents: "none",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: compact ? 15 : 19,
                        fontWeight: 700,
                        letterSpacing: 1.4,
                        color: NBE_COLORS.red,
                        lineHeight: 1,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {stampLabel}
                    </span>
                  </div>
                )}
              </div>

              {/* Compact vertical downward connector arrows between cards */}
              {compact && !isFinal && (
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    lineHeight: 0.72,
                    opacity: Math.min(1, cp * 1.4),
                    zIndex: 10,
                  }}
                >
                  ↓
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Hand-drawn horizontal connector arrows (desktop 16:9 only, centered in 108px gaps) */}
        {!compact &&
          fanP > 0.4 &&
          [-282, 282].map((ax) => (
            <div
              key={ax}
              style={{
                position: "absolute",
                transform: `translate(${ax}px, 8px)`,
                fontFamily: NBE_FONTS.hand,
                fontSize: 44,
                fontWeight: 700,
                color: NBE_COLORS.red,
                opacity: Math.min(1, (fanP - 0.4) * 2),
                zIndex: 10,
              }}
            >
              →
            </div>
          ))}
      </div>

      {/* Bottom explanatory strip — crisp underline clears text completely in 16:9 & 9:16 */}
      <div
        style={{
          marginTop: compact ? 18 : 34,
          fontFamily: NBE_FONTS.hand,
          fontSize: compact ? 34 : 44,
          fontWeight: 700,
          color: NBE_COLORS.ink,
          textAlign: "center",
          lineHeight: 1.05,
        }}
      >
        <RedPenWrap mode="underline" startFrame={stampFrame + 6} padX={12} padY={14} color={NBE_COLORS.red}>
          <span>{footerCaption}</span>
        </RedPenWrap>
      </div>
    </div>
  );
};
