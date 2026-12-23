import React from "react";
import {
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { RedPenWrap } from "../../../components/nbe/RedPen";

export interface StubTeardownRow {
  label: string;
  amount: string;
  note?: string;
  accent?: boolean;
}

export interface PerforatedStubTeardownProps {
  /** Headline printed on the left main ticket body. */
  faceLabel?: string;
  /** Large face value shown before and after tearing (e.g., "$90"). */
  faceValue?: string;
  /** Right stub barcode caption (e.g., "CHECKOUT"). */
  stubTag?: string;
  /** Hidden stacked breakdown exposed inside the torn gap. */
  revealTitle?: string;
  rows: StubTeardownRow[];
  /** Bottom takeaway stamp / footer note. */
  footerNote?: string;
  /** Local frame when the perforation begins ripping apart. */
  tearStartFrame?: number;
  /** Optional width/scale for 16:9 vs 9:16 embedding. */
  width?: number;
  /** Play synchronized paper-snap SFX at tearStartFrame (default true). */
  playSfx?: boolean;
  /** Optional dark-table surface flag (adds deeper cast shadow). */
  onDarkSurface?: boolean;
}

/**
 * Generates an SVG serrated perforated tear polygon path so the left body and
 * right stub interlock visually before tearing and show crisp cotton teeth after.
 */
function buildSerratedEdge(height: number, teeth = 16, amp = 9, side: "right" | "left"): string {
  const step = height / teeth;
  const pts: string[] = [];
  for (let i = 0; i <= teeth; i++) {
    const y = Number((i * step).toFixed(1));
    const offset = i % 2 === 0 ? 0 : side === "right" ? -amp : amp;
    pts.push(`${offset},${y}`);
  }
  return pts.join(" ");
}

/**
 * EP05 Innovation Bet — `PerforatedStubTeardown`
 * Tactile physical concert ticket stub that splits along a serrated vertical
 * perforation seam using Remotion spring physics, unveiling a hidden layered
 * checkout/margin ledger card nested directly beneath with DOM-anchored
 * `<RedPenWrap>` callouts and synchronized paper-tear foley.
 */
export const PerforatedStubTeardown: React.FC<PerforatedStubTeardownProps> = ({
  faceLabel = "ILLUSTRATIVE FACE VALUE",
  faceValue = "$90",
  stubTag = "ADMIT ONE",
  revealTitle = "HIDDEN BEHIND THE BARCODE",
  rows,
  footerNote,
  tearStartFrame = 18,
  width = 1180,
  playSfx = true,
  onDarkSurface = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = width / 1180;
  const cardH = 380;
  const leftW = 340;
  const rightW = 175;
  const centerLedgerW = 430;

  // Crisp entry settle before the rip
  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.85 },
  });

  // Quick micro-tension tug just before tearing, then sharp physical split
  const preTug = interpolate(frame, [Math.max(0, tearStartFrame - 8), tearStartFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  const tear = spring({
    frame: Math.max(0, frame - tearStartFrame),
    fps,
    config: { damping: 14, stiffness: 145, mass: 0.92 },
  });

  // Center ledger spans x=375..805; baseLeft=332.5 -> left body right edge at 672.5, right stub left edge at 670.5
  // Full tear pushes left body to [-10..330] (>=45px clear) and right stub to [843..1018] (>=38px clear)
  const leftSlideX = -tear * 342 - preTug * 6;
  const rightSlideX = tear * 172 + preTug * 6;
  const leftRot = -tear * 2.1 - preTug * 0.5;
  const rightRot = tear * 3.0 + preTug * 0.6;
  const ledgerReveal = interpolate(tear, [0.05, 0.72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ledgerScale = interpolate(tear, [0, 1], [0.9, 1]);
  const shadowColor = onDarkSurface ? "rgba(0,0,0,0.48)" : "rgba(17,17,17,0.22)";

  const rightTeeth = React.useMemo(() => buildSerratedEdge(cardH, 18, 8, "right"), []);
  const leftTeeth = React.useMemo(() => buildSerratedEdge(cardH, 18, 8, "left"), []);

  const baseLeft = (1180 - (leftW + rightW)) / 2;

  return (
    <div
      style={{
        position: "relative",
        width,
        height: Math.round(440 * scale),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      {playSfx && (
        <Sequence from={Math.max(0, tearStartFrame)} durationInFrames={36}>
          <Audio src={staticFile("audio/sfx/paper_snap.wav")} volume={0.62} />
        </Sequence>
      )}

      <div
        style={{
          position: "relative",
          width: 1180,
          height: 440,
          transform: `scale(${scale.toFixed(4)}) translateY(${((1 - enter) * 28).toFixed(1)}px)`,
          transformOrigin: "center center",
          opacity: Math.min(1, enter * 1.4),
        }}
      >
        {/* HIDDEN INNER LEDGER (exposed inside the torn perforation gap) */}
        <div
          style={{
            position: "absolute",
            left: (1180 - centerLedgerW) / 2,
            top: 48,
            width: centerLedgerW,
            minHeight: 332,
            backgroundColor: NBE_COLORS.receipt,
            border: `3.5px solid ${NBE_COLORS.ink}`,
            borderTop: `12px solid ${NBE_COLORS.red}`,
            boxShadow: `0 22px 44px ${shadowColor}`,
            padding: "20px 26px 18px 26px",
            transform: `scale(${ledgerScale.toFixed(3)})`,
            opacity: ledgerReveal,
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 2,
                color: NBE_COLORS.red,
                marginBottom: 12,
              }}
            >
              {revealTitle}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {rows.map((row, idx) => {
                const rowP = spring({
                  frame: Math.max(0, frame - (tearStartFrame + 2 + idx * 3)),
                  fps,
                  config: { damping: 15, stiffness: 230, mass: 0.6 },
                });
                return (
                  <div
                    key={row.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      padding: row.accent ? "10px 12px" : "8px 0",
                      backgroundColor: row.accent ? "rgba(215,38,30,0.09)" : "transparent",
                      borderBottom: row.accent
                        ? `2.5px solid ${NBE_COLORS.red}`
                        : `1.5px dashed rgba(17,17,17,0.22)`,
                      transform: `translateY(${((1 - rowP) * 14).toFixed(1)}px)`,
                      opacity: rowP,
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: 17,
                          fontWeight: row.accent ? 800 : 600,
                          color: NBE_COLORS.ink,
                        }}
                      >
                        {row.label}
                      </span>
                      {row.note && (
                        <span
                          style={{
                            fontFamily: NBE_FONTS.mono,
                            fontSize: 12,
                            fontWeight: 600,
                            color: NBE_COLORS.muted,
                          }}
                        >
                          {row.note}
                        </span>
                      )}
                    </div>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: row.accent ? 26 : 22,
                        fontWeight: 700,
                        color: row.accent ? NBE_COLORS.red : NBE_COLORS.ink,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.accent ? (
                        <RedPenWrap
                          mode="circle"
                          startFrame={tearStartFrame + 10 + idx * 3}
                          durationFrames={12}
                          color={NBE_COLORS.red}
                          strokeWidth={4}
                          padX={10}
                          padY={5}
                        >
                          {row.amount}
                        </RedPenWrap>
                      ) : (
                        row.amount
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {footerNote && (
            <div
              style={{
                marginTop: 14,
                fontFamily: NBE_FONTS.hand,
                fontSize: 30,
                fontWeight: 700,
                color: NBE_COLORS.red,
                lineHeight: 1.0,
                textAlign: "right",
                opacity: Math.max(0, (tear - 0.35) / 0.65),
              }}
            >
              {footerNote}
            </div>
          )}
        </div>

        {/* LEFT MAIN TICKET BODY */}
        <div
          style={{
            position: "absolute",
            left: baseLeft,
            top: 30,
            width: leftW,
            height: cardH,
            transform: `translateX(${leftSlideX.toFixed(1)}px) rotate(${leftRot.toFixed(2)}deg)`,
            transformOrigin: "80% 50%",
            filter: `drop-shadow(0 18px 28px ${shadowColor})`,
            zIndex: 20,
          }}
        >
          <div
            style={{
              position: "relative",
              width: leftW,
              height: cardH,
              backgroundColor: "#F3EFE4",
              borderTop: `4px solid ${NBE_COLORS.ink}`,
              borderBottom: `4px solid ${NBE_COLORS.ink}`,
              borderLeft: `4px solid ${NBE_COLORS.ink}`,
              overflow: "hidden",
              WebkitMaskImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='340' height='380'%3E%3Crect width='340' height='380' fill='white'/%3E%3Ccircle cx='0' cy='64' r='14' fill='black'/%3E%3Ccircle cx='0' cy='190' r='14' fill='black'/%3E%3Ccircle cx='0' cy='316' r='14' fill='black'/%3E%3C/svg%3E\")",
              maskImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='340' height='380'%3E%3Crect width='340' height='380' fill='white'/%3E%3Ccircle cx='0' cy='64' r='14' fill='black'/%3E%3Ccircle cx='0' cy='190' r='14' fill='black'/%3E%3Ccircle cx='0' cy='316' r='14' fill='black'/%3E%3C/svg%3E\")",
            }}
          >
            {/* Inner letterpress frame */}
            <div
              style={{
                position: "absolute",
                left: 20,
                top: 22,
                right: 12,
                bottom: 22,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "22px 16px 20px 18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.muted,
                }}
              >
                {faceLabel}
              </div>

              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 102,
                  fontWeight: 800,
                  lineHeight: 0.92,
                  letterSpacing: -3,
                  color: NBE_COLORS.ink,
                }}
              >
                {faceValue}
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: 1.8,
                    color: NBE_COLORS.ink,
                    whiteSpace: "nowrap",
                  }}
                >
                  {stubTag}
                </span>
              </div>
            </div>

            {/* Right crimson tear edge + cotton teeth */}
            <svg
              width={18}
              height={cardH}
              viewBox={`-12 0 18 ${cardH}`}
              style={{ position: "absolute", right: -1, top: 0, pointerEvents: "none" }}
            >
              <polyline
                points={rightTeeth}
                fill="none"
                stroke={NBE_COLORS.red}
                strokeWidth={5}
                strokeLinejoin="round"
                opacity={0.35 + tear * 0.65}
              />
              <polyline
                points={rightTeeth}
                fill="none"
                stroke={NBE_COLORS.ink}
                strokeWidth={2}
                strokeDasharray="6 6"
                opacity={1 - tear * 0.7}
              />
            </svg>
          </div>
        </div>

        {/* RIGHT TEAR-OFF STUB */}
        <div
          style={{
            position: "absolute",
            left: baseLeft + leftW - 2,
            top: 30,
            width: rightW,
            height: cardH,
            transform: `translateX(${rightSlideX.toFixed(1)}px) rotate(${rightRot.toFixed(2)}deg)`,
            transformOrigin: "20% 50%",
            filter: `drop-shadow(0 18px 28px ${shadowColor})`,
            zIndex: 20,
          }}
        >
          <div
            style={{
              position: "relative",
              width: rightW,
              height: cardH,
              backgroundColor: "#EFEADF",
              borderTop: `4px solid ${NBE_COLORS.ink}`,
              borderBottom: `4px solid ${NBE_COLORS.ink}`,
              borderRight: `4px solid ${NBE_COLORS.ink}`,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              padding: "24px 20px",
              WebkitMaskImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='175' height='380'%3E%3Crect width='175' height='380' fill='white'/%3E%3Ccircle cx='175' cy='64' r='14' fill='black'/%3E%3Ccircle cx='175' cy='190' r='14' fill='black'/%3E%3Ccircle cx='175' cy='316' r='14' fill='black'/%3E%3C/svg%3E\")",
              maskImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='175' height='380'%3E%3Crect width='175' height='380' fill='white'/%3E%3Ccircle cx='175' cy='64' r='14' fill='black'/%3E%3Ccircle cx='175' cy='190' r='14' fill='black'/%3E%3Ccircle cx='175' cy='316' r='14' fill='black'/%3E%3C/svg%3E\")",
            }}
          >
            {/* Barcode bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "68%" }}>
              {[7, 3, 9, 4, 6, 3, 8, 5, 4, 7, 3, 8, 5, 6].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: "100%",
                    height: h,
                    backgroundColor: NBE_COLORS.ink,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 2.0,
                color: NBE_COLORS.ink,
                whiteSpace: "nowrap",
              }}
            >
              NO. 00045
            </div>

            <svg
              width={18}
              height={cardH}
              viewBox={`-6 0 18 ${cardH}`}
              style={{ position: "absolute", left: -1, top: 0, pointerEvents: "none" }}
            >
              <polyline
                points={leftTeeth}
                fill="none"
                stroke={NBE_COLORS.red}
                strokeWidth={5}
                strokeLinejoin="round"
                opacity={0.35 + tear * 0.65}
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
