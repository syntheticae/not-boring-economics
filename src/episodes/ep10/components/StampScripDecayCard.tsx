import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { RedPenWrap } from "../../../components/nbe/RedPen";

const MONTHS_12 = [
  "JAN", "FEB", "MAR", "APR",
  "MAY", "JUN", "JUL", "AUG",
  "SEP", "OCT", "NOV", "DEC",
] as const;

export interface StampScripDecayCardProps {
  /** Issuing authority / exhibit header */
  issuer?: string;
  /** Certificate serial / year tag */
  serialTag?: string;
  /** Face value denomination (e.g. "100" or "10 S") */
  denomination?: string;
  /** Currency unit label (e.g. "SCHILLINGS" or "DOLLARS") */
  unitLabel?: string;
  /** Monthly decay rate in percent (default 1 = 1%/mo = 12%/yr) */
  monthlyDecayPct?: number;
  /** Frame when the first monthly stamp begins landing */
  startFrame?: number;
  /** Frames between consecutive monthly stamps */
  stampIntervalFrames?: number;
  /** Number of stamps to animate in (1..12) */
  maxStamps?: number;
  /** Comparison metrics shown on the bottom forensic bar */
  hoardNote?: string;
  spendNote?: string;
  /** Footer attribution line */
  sourceLabel?: string;
  /** Width override */
  width?: number;
  /** Compact 9:16 vertical mode */
  compact?: boolean;
}

/**
 * StampScripDecayCard (EP10 Scoped Innovation Bet)
 *
 * Tactile 1932-style archival demurrage banknote exhibit featuring a perforated
 * 12-month right-margin stamp grid where monthly "-1%" Signal Red relief stamps
 * physically slam onto the note frame-by-frame while the real purchasing-power
 * meter decays (100 -> 88). Contrasts Hoarding (-12%/yr) vs Spending velocity.
 * Strictly zero 2D gold; uses DOM-anchored RedPenWrap and supports 16:9 + 9:16.
 */
export const StampScripDecayCard: React.FC<StampScripDecayCardProps> = ({
  issuer = "MUNICIPALITY OF WÖRGL · LABOR CERTIFICATE",
  serialTag = "SERIES 1932 · DEMURRAGE EXHIBIT",
  denomination = "100",
  unitLabel = "SCHILLINGS",
  monthlyDecayPct = 1,
  startFrame = 6,
  stampIntervalFrames = 8,
  maxStamps = 12,
  hoardNote = "HOLD 12 MO: -12% LOST",
  spendNote = "PASS IT ON: 9–10× FASTER",
  sourceLabel = "UNTERGUGGENBERGER ARCHIVE · 1%/MO RELIEF STAMP",
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardWidth = width ?? (compact ? 816 : 1240);
  const enter = spring({
    frame: Math.max(0, frame - Math.max(0, startFrame - 6)),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.85 },
  });

  const elapsed = Math.max(0, frame - startFrame);
  const stampedCount = Math.min(
    maxStamps,
    Math.max(1, Math.floor(elapsed / Math.max(1, stampIntervalFrames)) + 1),
  );
  const remainingValue = Math.max(0, 100 - stampedCount * monthlyDecayPct);
  const totalLostPct = stampedCount * monthlyDecayPct;
  const barFillPct = interpolate(remainingValue, [0, 100], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle physical paper recoil whenever the latest stamp slams down
  const latestLocalFrame = elapsed - (stampedCount - 1) * stampIntervalFrames;
  const jolt =
    latestLocalFrame >= 0 && latestLocalFrame < 8
      ? Math.sin(latestLocalFrame * 1.4) * (1 - latestLocalFrame / 8) * 1.4
      : 0;

  return (
    <div
      style={{
        width: cardWidth,
        backgroundColor: "#F5F1E6",
        border: `3.5px solid ${NBE_COLORS.ink}`,
        boxShadow: "0 24px 52px rgba(17,17,17,0.22)",
        transform: `translateY(${((1 - enter) * 28 + jolt).toFixed(1)}px) scale(${(0.96 + enter * 0.04).toFixed(4)})`,
        opacity: Math.min(1, enter * 1.6),
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top Archival Band */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: NBE_COLORS.ink,
          color: "#FFFFFF",
          padding: compact ? "10px 18px" : "12px 26px",
          borderBottom: `4px solid ${NBE_COLORS.red}`,
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 13 : 15,
            fontWeight: 800,
            letterSpacing: 1.6,
            whiteSpace: "nowrap",
          }}
        >
          {issuer}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12 : 14,
            fontWeight: 700,
            letterSpacing: 1.4,
            color: "#F3D3CF",
            whiteSpace: "nowrap",
          }}
        >
          {serialTag}
        </span>
      </div>

      {/* Main Banknote Body + Perforated 12-Month Stamp Grid (stacked in compact 9:16 mode) */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
        }}
      >
        {/* Engraved Certificate Panel */}
        <div
          style={{
            flex: compact ? "0 0 auto" : "0 0 57%",
            padding: compact ? "18px 20px" : "28px 34px",
            position: "relative",
            backgroundImage:
              "radial-gradient(circle at 20% 25%, rgba(46,79,56,0.06), transparent 62%), " +
              "repeating-linear-gradient(0deg, rgba(17,17,17,0.025) 0px, rgba(17,17,17,0.025) 1px, transparent 1px, transparent 10px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Inner double-engraved banknote border */}
          <div
            style={{
              border: "2.5px solid #2D4A36",
              outline: "1px solid rgba(45,74,54,0.35)",
              outlineOffset: 4,
              padding: compact ? "16px 18px" : "22px 26px",
              backgroundColor: "rgba(253,253,251,0.88)",
              display: "flex",
              flexDirection: "column",
              gap: compact ? 12 : 16,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 13 : 15,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  color: "#2D4A36",
                }}
              >
                FACE VALUE · VALID ONLY WITH STAMP
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 14 : 16,
                  fontWeight: 800,
                  color: NBE_COLORS.red,
                }}
              >
                -{monthlyDecayPct}% / MO
              </span>
            </div>

            {/* Massive Denomination + Live Real Value */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: 16,
                borderTop: "1.5px solid rgba(45,74,54,0.28)",
                borderBottom: "1.5px solid rgba(45,74,54,0.28)",
                padding: compact ? "12px 0" : "16px 0",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: compact ? 74 : 92,
                    fontWeight: 900,
                    lineHeight: 0.92,
                    color: "#233C2B",
                    letterSpacing: -2,
                  }}
                >
                  {denomination}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 13 : 15,
                    fontWeight: 800,
                    letterSpacing: 2.2,
                    color: "#2D4A36",
                    marginTop: 6,
                  }}
                >
                  {unitLabel}
                </div>
              </div>

              {/* Live Decaying Value Readout */}
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 12 : 14,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_COLORS.muted,
                    marginBottom: 6,
                  }}
                >
                  MONTH {String(stampedCount).padStart(2, "0")} REAL VALUE
                </div>
                <RedPenWrap
                  mode="underline"
                  startFrame={startFrame + 4}
                  durationFrames={14}
                  padX={6}
                  padY={8}
                  strokeWidth={4}
                >
                  <span
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: compact ? 64 : 80,
                      fontWeight: 700,
                      lineHeight: 0.95,
                      color: NBE_COLORS.red,
                    }}
                  >
                    {remainingValue}
                  </span>
                </RedPenWrap>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: compact ? 28 : 34,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    marginTop: 4,
                  }}
                >
                  -{totalLostPct}% if hoarded
                </div>
              </div>
            </div>

            {/* Real Purchasing Power Decay Bar */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 12 : 13,
                  fontWeight: 800,
                  color: NBE_COLORS.ink,
                  marginBottom: 7,
                }}
              >
                <span>UNSTAMPED VALUE METER</span>
                <span style={{ color: NBE_COLORS.red }}>
                  {remainingValue}% LEFT ({totalLostPct}% ROT)
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: compact ? 16 : 20,
                  backgroundColor: "rgba(215,38,30,0.16)",
                  border: `2px solid ${NBE_COLORS.ink}`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${barFillPct.toFixed(1)}%`,
                    height: "100%",
                    backgroundColor: "#2D4A36",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: 0,
                    bottom: 0,
                    width: `${(100 - barFillPct).toFixed(1)}%`,
                    backgroundColor: NBE_COLORS.red,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Rule Callout inside Left Panel */}
          <div
            style={{
              marginTop: compact ? 12 : 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 13,
              fontWeight: 700,
              color: NBE_COLORS.ink,
            }}
          >
            <span
              style={{
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                padding: compact ? "5px 10px" : "6px 14px",
                letterSpacing: 1.1,
              }}
            >
              {hoardNote}
            </span>
            <span
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                padding: compact ? "5px 10px" : "6px 14px",
                letterSpacing: 1.1,
              }}
            >
              {spendNote}
            </span>
          </div>
        </div>

        {/* Perforated Tear-Line Divider */}
        <div
          style={
            compact
              ? {
                  height: 0,
                  borderTop: "3.5px dashed rgba(17,17,17,0.42)",
                  margin: "0 14px",
                }
              : {
                  width: 0,
                  borderLeft: "3.5px dashed rgba(17,17,17,0.42)",
                  margin: "12px 0",
                }
          }
        />

        {/* 12-Month Relief Stamp Margin (3x4 desktop, 4x3 compact 9:16) */}
        <div
          style={{
            flex: 1,
            padding: compact ? "16px 20px 18px 20px" : "22px 26px",
            backgroundColor: "#EFEADF",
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
              marginBottom: compact ? 10 : 12,
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 14,
                fontWeight: 800,
                letterSpacing: 1.6,
                color: NBE_COLORS.ink,
              }}
            >
              12-MONTH STAMP GRID
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 13,
                fontWeight: 800,
                color: NBE_COLORS.red,
              }}
            >
              {stampedCount}/12 STAMPED
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: compact ? "repeat(4, 1fr)" : "repeat(3, 1fr)",
              gap: compact ? 8 : 11,
              flex: 1,
            }}
          >
            {MONTHS_12.map((m, idx) => {
              const stampFrame = startFrame + idx * stampIntervalFrames;
              const isStamped = idx < stampedCount && frame >= stampFrame;
              const sp = isStamped
                ? spring({
                    frame: Math.max(0, frame - stampFrame),
                    fps,
                    config: { damping: 12, stiffness: 280, mass: 0.65 },
                  })
                : 0;
              const tilt = ((idx % 3) - 1) * 3.2;

              return (
                <div
                  key={m}
                  style={{
                    border: `2px dashed ${isStamped ? NBE_COLORS.red : "rgba(17,17,17,0.34)"}`,
                    backgroundColor: isStamped ? "#FDFDFB" : "rgba(253,253,251,0.52)",
                    minHeight: compact ? 64 : 82,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    padding: "4px 6px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 11 : 12,
                      fontWeight: 800,
                      letterSpacing: 1.2,
                      color: isStamped ? NBE_COLORS.muted : "rgba(17,17,17,0.45)",
                      position: "absolute",
                      top: 5,
                      left: 7,
                    }}
                  >
                    {m}
                  </span>

                  {isStamped ? (
                    <div
                      style={{
                        marginTop: 10,
                        border: `2.5px solid ${NBE_COLORS.red}`,
                        backgroundColor: "rgba(215,38,30,0.10)",
                        padding: compact ? "3px 8px" : "4px 11px",
                        transform: `rotate(${tilt.toFixed(1)}deg) scale(${(1.24 - sp * 0.24).toFixed(3)})`,
                        opacity: Math.max(0.45, Math.min(1, sp * 1.8)),
                      }}
                    >
                      <span
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: compact ? 22 : 28,
                          fontWeight: 800,
                          color: NBE_COLORS.red,
                          letterSpacing: 0.6,
                          lineHeight: 1,
                        }}
                      >
                        -{monthlyDecayPct}%
                      </span>
                    </div>
                  ) : (
                    <span
                      style={{
                        marginTop: 10,
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 11 : 12,
                        fontWeight: 700,
                        color: "rgba(17,17,17,0.28)",
                      }}
                    >
                      STAMP
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Forensic Source Strip */}
      <div
        style={{
          borderTop: `2px solid rgba(17,17,17,0.22)`,
          backgroundColor: "#FDFDFB",
          padding: compact ? "8px 18px" : "10px 26px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 11 : 13,
          fontWeight: 700,
          letterSpacing: 1.2,
          color: NBE_COLORS.muted,
        }}
      >
        <span>{sourceLabel}</span>
        <span style={{ color: NBE_COLORS.ink }}>2% SCHILLING REDEMPTION FEE</span>
      </div>
    </div>
  );
};
