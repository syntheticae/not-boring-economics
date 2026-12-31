import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { RedPenWrap } from "./RedPen";

export interface ReceiptItem {
  label: string;
  price: string;
  sublabel?: string;
  muted?: boolean;
}

export interface ThermalReceiptProps {
  header?: string;
  subHeader?: string;
  items: ReceiptItem[];
  footer?: string;
  highlightIndex?: number;
  highlightStartFrame?: number;
  /** Row index to circle internally via DOM-anchored RedPenWrap (0% miss rate). */
  circleIndex?: number;
  circleStartFrame?: number;
  circleColor?: string;
  /** Row index to strikethrough internally via DOM-anchored RedPenWrap. */
  strikeIndex?: number;
  strikeStartFrame?: number;
  printStartFrame?: number;
  /** Frames between each printed line */
  framesPerLine?: number;
  x?: number;
  y?: number;
  width?: number;
  rotationDeg?: number;
  showBarcode?: boolean;
  /** Additional scale multiplier */
  scale?: number;
}

/**
 * Tactile thermal store receipt that feeds/prints line by line with micro-jitter.
 */
export const ThermalReceipt: React.FC<ThermalReceiptProps> = ({
  header = "FORENSIC LEDGER",
  subHeader = "",
  items,
  footer = "",
  highlightIndex = -1,
  highlightStartFrame = 99999,
  circleIndex = -1,
  circleStartFrame = 99999,
  circleColor = NBE_COLORS.red,
  strikeIndex = -1,
  strikeStartFrame = 99999,
  printStartFrame = -18,
  framesPerLine = 4,
  x = 180,
  y = 140,
  width = 560,
  rotationDeg = -2.4,
  showBarcode = true,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - printStartFrame),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });
  const totalPrintFrames = Math.max(6, items.length * framesPerLine + 2);
  const printProgress = interpolate(
    frame,
    [printStartFrame, printStartFrame + totalPrintFrames],
    [0.08, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) },
  );

  // Subtle feed jitter while lines print
  const isPrinting = frame >= printStartFrame && frame < printStartFrame + totalPrintFrames;
  const feedJitterY = isPrinting ? ((frame % 3 === 0) ? -2.2 : 1.0) : 0;

  // Deterministic fake barcode widths
  const bars = [3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 1, 3, 2, 1, 4, 2, 1, 2, 3, 1, 2, 1, 3, 1, 2, 2, 1, 4, 1, 2, 1, 3, 1];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        transform: `translateY(${(1 - enter) * -120 + feedJitterY}px) rotate(${rotationDeg}deg) scale(${scale})`,
        transformOrigin: "top center",
        filter: "drop-shadow(0 28px 34px rgba(17,17,17,0.18)) drop-shadow(0 4px 8px rgba(17,17,17,0.10))",
      }}
    >
      {/* Top serrated paper tear edge */}
      <svg width={width} height={18} viewBox={`0 0 ${width} 18`} style={{ display: "block" }}>
        <path
          d={`M 0 18 ${Array.from({ length: 28 }, (_, i) => {
            const px = (i + 0.5) * (width / 28);
            const nx = (i + 1) * (width / 28);
            return `L ${px.toFixed(1)} 4 L ${nx.toFixed(1)} 18`;
          }).join(" ")} Z`}
          fill={NBE_COLORS.receipt}
        />
      </svg>

      {/* Receipt body */}
      <div
        style={{
          backgroundColor: NBE_COLORS.receipt,
          backgroundImage:
            "linear-gradient(180deg, rgba(17,17,17,0.03) 0%, rgba(255,255,255,0) 14%, rgba(255,255,255,0) 84%, rgba(17,17,17,0.045) 100%)",
          padding: "28px 38px 34px 38px",
          fontFamily: NBE_FONTS.mono,
          color: NBE_COLORS.ink,
          clipPath: `inset(0 0 ${(1 - printProgress) * 100}% 0)`,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 2.5 }}>{header}</div>
          {subHeader && (
            <div style={{ fontSize: 13, color: NBE_COLORS.muted, letterSpacing: 1.4, marginTop: 6 }}>
              {subHeader}
            </div>
          )}
          <div
            style={{
              borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
              marginTop: 18,
              marginBottom: 8,
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {items.map((item, idx) => {
            const lineStart = printStartFrame + idx * framesPerLine;
            const lineFade = framesPerLine <= 2 ? 3 : 5;
            const op = interpolate(frame, [lineStart, lineStart + lineFade], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const isHighlighted = idx === highlightIndex && frame >= highlightStartFrame;
            const hlOpacity = isHighlighted
              ? interpolate(frame, [highlightStartFrame, highlightStartFrame + 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : 0;

            return (
              <div
                key={idx}
                style={{
                  position: "relative",
                  opacity: op * (item.muted ? 0.58 : 1),
                  padding: "6px 8px",
                  borderRadius: 4,
                  backgroundColor: hlOpacity > 0 ? `rgba(215, 38, 30, ${0.09 * hlOpacity})` : "transparent",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 12,
                    fontSize: 24,
                    fontWeight: idx === highlightIndex ? 700 : 600,
                    letterSpacing: 0.4,
                    color: hlOpacity > 0.5 ? NBE_COLORS.red : NBE_COLORS.ink,
                  }}
                >
                  <span>{item.label}</span>
                  <span>
                    {idx === circleIndex ? (
                      <RedPenWrap
                        mode="circle"
                        startFrame={circleStartFrame}
                        durationFrames={12}
                        color={circleColor}
                        strokeWidth={4.5}
                        padX={16}
                        padY={8}
                      >
                        {item.price}
                      </RedPenWrap>
                    ) : idx === strikeIndex ? (
                      <RedPenWrap
                        mode="strike"
                        startFrame={strikeStartFrame}
                        durationFrames={9}
                        color={NBE_COLORS.red}
                        strokeWidth={4.5}
                        padX={6}
                        padY={8}
                      >
                        {item.price}
                      </RedPenWrap>
                    ) : (
                      item.price
                    )}
                  </span>
                </div>
                {item.sublabel && (
                  <div style={{ fontSize: 13.5, color: NBE_COLORS.muted, marginTop: 3 }}>
                    {item.sublabel}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
            marginTop: 22,
            paddingTop: 18,
            textAlign: "center",
          }}
        >
          {footer && (
            <div style={{ fontSize: 13, color: NBE_COLORS.muted, letterSpacing: 1.6 }}>{footer}</div>
          )}
          {showBarcode && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "stretch",
                gap: 3,
                height: 44,
                marginTop: 16,
                opacity: 0.85,
              }}
            >
              {bars.map((bw, i) => (
                <div
                  key={i}
                  style={{
                    width: bw * 2.2,
                    backgroundColor: i % 2 === 0 ? NBE_COLORS.ink : "transparent",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom serrated paper edge */}
      <svg width={width} height={18} viewBox={`0 0 ${width} 18`} style={{ display: "block", opacity: printProgress > 0.92 ? 1 : 0 }}>
        <path
          d={`M 0 0 ${Array.from({ length: 28 }, (_, i) => {
            const px = (i + 0.5) * (width / 28);
            const nx = (i + 1) * (width / 28);
            return `L ${px.toFixed(1)} 14 L ${nx.toFixed(1)} 0`;
          }).join(" ")} Z`}
          fill={NBE_COLORS.receipt}
        />
      </svg>
    </div>
  );
};
