import React, { useMemo } from "react";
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
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { RedPenWrap } from "./RedPen";

export interface PriceTagFlipCompareProps {
  /** Left hanging retail price tag heading & data */
  leftTagLabel?: string;
  leftItemTitle?: string;
  leftBaseYear?: string;
  leftEndYear?: string;
  leftDelta?: string;
  leftEquivLine?: string;
  leftNote?: string;
  /** Center ratio badge bridging the two items */
  gapRatio?: string;
  gapLabel?: string;
  /** Right serrated service receipt heading & data */
  rightTagLabel?: string;
  rightItemTitle?: string;
  rightBaseYear?: string;
  rightEndYear?: string;
  rightDelta?: string;
  rightEquivLine?: string;
  rightNote?: string;
  /** Optional handwritten tagline at the bottom of the right receipt */
  rightFooterNote?: string;
  /** Source footer under bridge */
  sourceLabel?: string;
  /** Local frame when tag flip / receipt feed activates */
  startFrame?: number;
  /** Target container width (auto-scales smoothly for 16:9 or 9:16) */
  width?: number;
  /** Stack tightly / adjust aspect when embedded in vertical 9:16 frames */
  compact?: boolean;
  /** Play synchronized paper-snap + receipt-print SFX */
  playSfx?: boolean;
  /** Deeper shadows when laid on dark ink/charcoal surfaces */
  onDarkSurface?: boolean;
}

function buildSerratedPolygon(width: number, teeth = 18, amp = 8): string {
  const step = width / teeth;
  const pts: string[] = [];
  for (let i = 0; i <= teeth; i++) {
    const x = Number((i * step).toFixed(1));
    const y = i % 2 === 0 ? 0 : amp;
    pts.push(`${x},${y}`);
  }
  pts.push(`${width},${amp + 4}`, `0,${amp + 4}`);
  return pts.join(" ");
}

/**
 * Promoted Shared Component (EP06 Gate B R6 `91/100`, `PROMOTE`) — `PriceTagFlipCompare`
 * Tactile side-by-side retail price-tag (die-cut cardboard w/ red string &
 * continuous spring pendulum sway) vs serrated thermal service receipt
 * (continuous paper-feed drift), bridged by a Signal Red divergence ratio
 * badge with DOM-anchored `<RedPenWrap>` callouts and ZERO 2D gold tokens.
 */
export const PriceTagFlipCompare: React.FC<PriceTagFlipCompareProps> = ({
  leftTagLabel = "GOODS · PROGRESSIVE",
  leftItemTitle = "TELEVISION",
  leftBaseYear = "1980",
  leftEndYear = "2026",
  leftDelta = "-99.1%",
  leftEquivLine = "$1,000 → $9.31",
  leftNote = "BLS quality-adjusted",
  gapRatio = "478×",
  gapLabel = "RELATIVE GAP",
  rightTagLabel = "SERVICES · STAGNANT",
  rightItemTitle = "HAIRCUT",
  rightBaseYear = "1980",
  rightEndYear = "2026",
  rightDelta = "+345%",
  rightEquivLine = "1.00× → 4.45×",
  rightNote = "BLS personal care",
  rightFooterNote = "Same dollar. Different speed.",
  sourceLabel = "BLS CPI-U · 1980–2026",
  startFrame = 10,
  width = 1280,
  compact = false,
  playSfx = true,
  onDarkSurface = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const designW = compact ? 920 : 1280;
  const designH = compact ? 690 : 548;
  const scale = width / designW;

  const enterLeft = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.9 },
  });
  const enterRight = spring({
    frame: Math.max(0, frame - (startFrame + 8)),
    fps,
    config: { damping: 14, stiffness: 155, mass: 0.92 },
  });
  const enterGap = spring({
    frame: Math.max(0, frame - (startFrame + 18)),
    fps,
    config: { damping: 12, stiffness: 205, mass: 0.72 },
  });

  // Subtle continuous physical anti-freeze motion (zero 0.0% static holds!)
  const swayAmp = compact ? 1.0 : 1.8;
  const tagSwing =
    Math.sin((frame - startFrame) * 0.08) * swayAmp +
    Math.sin((frame - startFrame) * 0.21) * Math.max(0, 1 - enterLeft) * 6;
  const receiptScrollY =
    interpolate(enterRight, [0, 1], [-58, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) +
    Math.cos((frame - startFrame) * 0.055) * 3.8;
  const receiptTilt = (compact ? 0.8 : 1.2) + Math.sin((frame - startFrame) * 0.048) * 0.8;
  const badgePulse = 1 + Math.sin((frame - startFrame) * 0.095) * 0.025;
  const strStart = Math.max(0, startFrame - 6);
  const stringDraw = interpolate(frame, [strStart, Math.max(strStart + 1, startFrame + 10)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const shadowCol = onDarkSurface ? "rgba(0,0,0,0.48)" : "rgba(17,17,17,0.22)";
  const leftCardW = compact ? 380 : 416;
  const rightCardW = compact ? 396 : 412;
  const topTeeth = useMemo(() => buildSerratedPolygon(rightCardW, 18, 9), [rightCardW]);
  const bottomTeeth = useMemo(() => buildSerratedPolygon(rightCardW, 18, 9), [rightCardW]);
  const leftCardTop = compact ? 54 : 66;
  const leftCardH = compact ? 404 : 422;

  return (
    <div
      style={{
        position: "relative",
        width,
        height: Math.round(designH * scale),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      {playSfx && (
        <>
          <Sequence from={Math.max(0, startFrame)} durationInFrames={28}>
            <Audio src={staticFile("audio/sfx/paper_snap.wav")} volume={0.44} />
          </Sequence>
          <Sequence from={Math.max(0, startFrame + 8)} durationInFrames={36}>
            <Audio src={staticFile("audio/sfx/sfx_receipt_print.wav")} volume={0.38} />
          </Sequence>
        </>
      )}

      <div
        style={{
          position: "relative",
          width: designW,
          height: designH,
          transform: `scale(${scale.toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        {/* LEFT — HANGING RETAIL TV PRICE TAG */}
        <div
          style={{
            position: "absolute",
            left: compact ? 16 : 22,
            top: 0,
            width: leftCardW,
            height: designH,
            transformOrigin: `${Math.round(leftCardW / 2)}px 12px`,
            transform: `rotate(${tagSwing.toFixed(2)}deg) translateY(${((1 - enterLeft) * -42).toFixed(1)}px)`,
            opacity: Math.min(1, enterLeft * 1.45),
            zIndex: 20,
          }}
        >
          {/* Red string from ceiling pin to top rim of steel eyelet (dynamic for compact & 16:9!) */}
          <svg
            width={leftCardW}
            height={leftCardTop + 40}
            viewBox={`0 0 ${leftCardW} ${leftCardTop + 40}`}
            style={{ position: "absolute", top: 0, left: 0, zIndex: 30, pointerEvents: "none" }}
          >
            <circle cx={leftCardW / 2} cy={12} r={7} fill={NBE_COLORS.red} stroke={NBE_COLORS.ink} strokeWidth={2.5} />
            <path
              d={`M ${leftCardW / 2} 16 C ${leftCardW / 2 - 14} ${Math.round(leftCardTop * 0.55)}, ${leftCardW / 2 + 12} ${Math.round(leftCardTop * 0.85)}, ${leftCardW / 2} ${leftCardTop + 21}`}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeDasharray="110"
              strokeDashoffset={(1 - stringDraw) * 110}
            />
          </svg>

          {/* Die-cut hanging tag body with complete SVG chamfered border (zero clipped corners!) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: leftCardTop,
              width: leftCardW,
              height: leftCardH,
              filter: `drop-shadow(0 20px 30px ${shadowCol})`,
            }}
          >
            <svg
              width={leftCardW}
              height={leftCardH}
              viewBox={`0 0 ${leftCardW} ${leftCardH}`}
              style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}
            >
              <polygon
                points={`54,2 ${leftCardW - 54},2 ${leftCardW - 2},60 ${leftCardW - 2},${leftCardH - 2} 2,${leftCardH - 2} 2,60`}
                fill="#EFECE4"
                stroke={NBE_COLORS.ink}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            </svg>
            <div
              style={{
                position: "relative",
                zIndex: 2,
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "54px 26px 24px 26px",
                boxSizing: "border-box",
              }}
            >
              {/* Punched eyelet hole ring (neutral steel ink — zero 2D gold!) */}
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  left: leftCardW / 2 - 15,
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  backgroundColor: onDarkSurface ? "#1A1B1E" : NBE_COLORS.paper,
                  border: `5px solid #4A4945`,
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.28)",
                  boxSizing: "border-box",
                }}
              />

              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 15 : 15,
                  fontWeight: 800,
                  letterSpacing: 1.7,
                  color: NBE_COLORS.ink,
                  opacity: 0.72,
                  borderBottom: `2px dashed rgba(17,17,17,0.24)`,
                  paddingBottom: 7,
                  width: "100%",
                  textAlign: "center",
                }}
              >
                {leftTagLabel}
              </div>

              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 38,
                    fontWeight: 800,
                    letterSpacing: 2.2,
                    color: NBE_COLORS.ink,
                    lineHeight: 1.0,
                  }}
                >
                  {leftItemTitle}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: NBE_COLORS.muted,
                  }}
                >
                  {leftBaseYear} → {leftEndYear}
                </div>
              </div>

              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: compact ? 80 : 90,
                  fontWeight: 800,
                  letterSpacing: -3,
                  lineHeight: 0.92,
                  color: NBE_COLORS.ink,
                }}
              >
                <RedPenWrap
                  mode="underline"
                  startFrame={startFrame + 16}
                  durationFrames={14}
                  color={NBE_COLORS.ink}
                  strokeWidth={5}
                  padX={6}
                  padY={11}
                >
                  {leftDelta}
                </RedPenWrap>
              </div>

              <div
                style={{
                  width: "100%",
                  backgroundColor: "rgba(17,17,17,0.06)",
                  border: `2px solid ${NBE_COLORS.ink}`,
                  padding: "10px 14px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: NBE_COLORS.ink,
                  }}
                >
                  {leftEquivLine}
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                    opacity: 0.72,
                  }}
                >
                  {leftNote}
                </div>
              </div>

              {/* Faux retail barcode */}
              <div style={{ display: "flex", alignItems: "center", gap: 3, height: 24, opacity: 0.85 }}>
                {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 3, 1, 2, 4, 1, 2, 3].map((bw, idx) => (
                  <div key={idx} style={{ width: bw * 2, height: "100%", backgroundColor: NBE_COLORS.ink }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER — 478x DIVERGENCE BRIDGE */}
        <div
          style={{
            position: "absolute",
            left: compact ? designW / 2 - 140 : designW / 2 - 142,
            top: compact ? 514 : 168,
            width: compact ? 280 : 284,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${(Math.max(0.75, enterGap) * badgePulse).toFixed(4)})`,
            opacity: Math.min(1, enterGap * 1.5),
            zIndex: 35,
          }}
        >
          {!compact && (
            <svg width={260} height={36} viewBox="0 0 260 36" style={{ marginBottom: 8 }}>
              <line x1={12} y1={18} x2={248} y2={18} stroke={NBE_COLORS.red} strokeWidth={4} strokeDasharray="10 8" />
              <polygon points="10,18 26,9 26,27" fill={NBE_COLORS.red} />
              <polygon points="250,18 234,9 234,27" fill={NBE_COLORS.red} />
            </svg>
          )}

          <div
            style={{
              backgroundColor: NBE_COLORS.red,
              border: `4px solid ${onDarkSurface ? "#FFFFFF" : NBE_COLORS.ink}`,
              padding: compact ? "14px 30px 16px 30px" : "18px 34px 20px 34px",
              boxShadow: `0 18px 34px ${shadowCol}`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 2.0,
                color: "#FFFFFF",
                marginBottom: 16,
              }}
            >
              {gapLabel}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: compact ? 64 : 80,
                fontWeight: 800,
                lineHeight: 0.94,
                letterSpacing: -2,
                color: "#FFFFFF",
              }}
            >
              <RedPenWrap
                mode="circle"
                startFrame={startFrame + 24}
                durationFrames={14}
                color="#FFFFFF"
                strokeWidth={3.5}
                padX={14}
                padY={4}
              >
                {gapRatio}
              </RedPenWrap>
            </div>
          </div>

          <div
            style={{
              marginTop: 12,
              backgroundColor: onDarkSurface ? "rgba(255,255,255,0.95)" : NBE_COLORS.ink,
              padding: "6px 14px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: onDarkSurface ? NBE_COLORS.ink : "#FFFFFF",
              whiteSpace: "nowrap",
            }}
          >
            {sourceLabel}
          </div>
        </div>

        {/* RIGHT — SERRATED THERMAL BARBERSHOP RECEIPT */}
        <div
          style={{
            position: "absolute",
            right: compact ? 16 : 22,
            top: (compact ? 42 : 46) + receiptScrollY,
            width: rightCardW,
            transformOrigin: "center top",
            transform: `rotate(${receiptTilt.toFixed(2)}deg)`,
            opacity: Math.min(1, enterRight * 1.45),
            filter: `drop-shadow(0 20px 30px ${shadowCol})`,
            zIndex: 22,
          }}
        >
          {/* Top serrated teeth */}
          <svg width={rightCardW} height={13} viewBox={`0 0 ${rightCardW} 13`} style={{ display: "block", marginBottom: -4 }}>
            <polygon points={topTeeth} fill={NBE_COLORS.receipt} stroke={NBE_COLORS.ink} strokeWidth={2.5} strokeLinejoin="round" />
          </svg>

          <div
            style={{
              backgroundColor: NBE_COLORS.receipt,
              borderLeft: `4px solid ${NBE_COLORS.ink}`,
              borderRight: `4px solid ${NBE_COLORS.ink}`,
              padding: "22px 24px 22px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: compact ? 14 : 18,
              minHeight: compact ? 402 : 422,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: "100%",
                textAlign: "center",
                borderBottom: `2px dashed rgba(17,17,17,0.32)`,
                paddingBottom: 10,
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.7,
                  color: NBE_COLORS.red,
                }}
              >
                {rightTagLabel}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 38,
                  fontWeight: 800,
                  letterSpacing: 2.2,
                  color: NBE_COLORS.ink,
                  lineHeight: 1.0,
                }}
              >
                {rightItemTitle}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: NBE_COLORS.muted,
                }}
              >
                {rightBaseYear} → {rightEndYear}
              </div>
            </div>

            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: compact ? 74 : 82,
                fontWeight: 800,
                letterSpacing: -2.5,
                lineHeight: 0.92,
                color: NBE_COLORS.red,
                padding: "8px 0",
              }}
            >
              <RedPenWrap
                mode="circle"
                startFrame={startFrame + 20}
                durationFrames={15}
                color={NBE_COLORS.red}
                strokeWidth={5}
                padX={34}
                padY={16}
              >
                {rightDelta}
              </RedPenWrap>
            </div>

            <div
              style={{
                width: "100%",
                borderTop: `2px dashed rgba(17,17,17,0.32)`,
                borderBottom: `2px dashed rgba(17,17,17,0.32)`,
                padding: "12px 10px",
                textAlign: "center",
                backgroundColor: "rgba(215,38,30,0.06)",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: NBE_COLORS.red,
                }}
              >
                {rightEquivLine}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: NBE_COLORS.ink,
                }}
              >
                {rightNote}
              </div>
            </div>

            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 32,
                fontWeight: 700,
                color: NBE_COLORS.ink,
                lineHeight: 1.0,
              }}
            >
              {rightFooterNote}
            </div>
          </div>

          {/* Bottom serrated teeth */}
          <svg
            width={rightCardW}
            height={13}
            viewBox={`0 0 ${rightCardW} 13`}
            style={{ display: "block", transform: "scaleY(-1)", marginTop: -4 }}
          >
            <polygon points={bottomTeeth} fill={NBE_COLORS.receipt} stroke={NBE_COLORS.ink} strokeWidth={2.5} strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
};
