import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { AnimatedNumberRoll } from "./AnimatedNumberRoll";
import { RedPenWrap } from "./RedPen";

export interface LedgerRow {
  label: string;
  value: string;
  /** Optional numeric animation for odometer roll on reveal */
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  pct?: string;
  isSubtotal?: boolean;
  isTotal?: boolean;
  indent?: boolean;
  highlightRed?: boolean;
}

export interface PnLStatementProps {
  filingTag?: string;
  title: string;
  period: string;
  unitNote?: string;
  valueColLabel?: string;
  pctColLabel?: string;
  rows: LedgerRow[];
  startFrame?: number;
  framesPerRow?: number;
  /** Soft-dim non-active rows so viewer eyes snap to the narrated line item */
  activeRowIndex?: number;
  /** Circle this row's value internally via DOM-anchored RedPenWrap */
  circleRowIndex?: number;
  circleStartFrame?: number;
  circleColor?: string;
  animateValues?: boolean;
  x?: number;
  y?: number;
  width?: number;
  rotationDeg?: number;
  footnote?: string;
}

/**
 * 10-K style audited Income Statement / Ledger page with row-by-row reveal.
 */
export const PnLStatement: React.FC<PnLStatementProps> = ({
  filingTag = "FORM 10-K  ·  AUDITED",
  title,
  period,
  unitNote = "(USD in millions)",
  valueColLabel = "AMOUNT",
  pctColLabel = "% REV",
  rows,
  startFrame = 0,
  framesPerRow = 12,
  activeRowIndex = -1,
  circleRowIndex = -1,
  circleStartFrame = 99999,
  circleColor = NBE_COLORS.red,
  animateValues = true,
  x = 140,
  y = 120,
  width = 1040,
  rotationDeg = 0.6,
  footnote,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.9 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        backgroundColor: NBE_COLORS.receipt,
        border: `1.5px solid ${NBE_COLORS.ruleStrong}`,
        padding: "42px 52px 38px 52px",
        transform: `translateY(${(1 - enter) * 56}px) rotate(${rotationDeg}deg)`,
        opacity: Math.min(1, enter * 1.4),
        boxShadow: "0 30px 60px rgba(17,17,17,0.14), 0 4px 10px rgba(17,17,17,0.08)",
      }}
    >
      {/* SEC-style filing header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `2.5px solid ${NBE_COLORS.ink}`,
          paddingBottom: 14,
          marginBottom: 18,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 13.5,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: NBE_COLORS.red,
            }}
          >
            {filingTag}
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 40,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              marginTop: 4,
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 600,
            color: NBE_COLORS.muted,
            textAlign: "right",
          }}
        >
          {period}
          {unitNote && <div style={{ fontSize: 12, marginTop: 4 }}>{unitNote}</div>}
        </div>
      </div>

      {/* Column headers */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 210px 185px",
          columnGap: 22,
          fontFamily: NBE_FONTS.mono,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 1.4,
          color: NBE_COLORS.muted,
          paddingBottom: 10,
          borderBottom: `1px solid ${NBE_COLORS.rule}`,
        }}
      >
        <span>LINE ITEM</span>
        <span style={{ textAlign: "right" }}>{valueColLabel}</span>
        <span style={{ textAlign: "right" }}>{pctColLabel}</span>
      </div>

      {/* Rows */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        {rows.map((row, idx) => {
          const rs = startFrame + 10 + idx * framesPerRow;
          const p = interpolate(frame, [rs, rs + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const isActive = activeRowIndex < 0 || idx === activeRowIndex;
          const dimFactor = activeRowIndex >= 0 ? (isActive ? 1 : 0.42) : 1;
          const renderedValue =
            animateValues && typeof row.numericValue === "number" ? (
              <AnimatedNumberRoll
                from={0}
                to={row.numericValue}
                startFrame={rs}
                durationFrames={14}
                decimals={row.decimals ?? 0}
                prefix={row.prefix ?? ""}
                suffix={row.suffix ?? ""}
              />
            ) : (
              row.value
            );
          return (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 210px 185px",
                columnGap: 22,
                alignItems: "baseline",
                padding: row.isTotal ? "20px 10px" : "18px 10px",
                borderTop: row.isSubtotal || row.isTotal ? `2px solid ${NBE_COLORS.ink}` : `1px solid ${NBE_COLORS.rule}`,
                borderBottom: row.isTotal ? `4px double ${NBE_COLORS.ink}` : "none",
                backgroundColor:
                  row.highlightRed
                    ? `rgba(215, 38, 30, ${0.11 * p})`
                    : activeRowIndex === idx
                      ? `rgba(215, 38, 30, ${0.08 * p})`
                      : "transparent",
                opacity: p * dimFactor,
                transform: `translateX(${(1 - p) * -18}px) scale(${activeRowIndex === idx ? 1.015 : 1})`,
                transformOrigin: "left center",
                fontFamily: row.isTotal ? NBE_FONTS.mono : NBE_FONTS.body,
              }}
            >
              <span
                style={{
                  fontSize: row.isTotal ? 26 : 23,
                  fontWeight: row.isTotal || row.isSubtotal || row.highlightRed || activeRowIndex === idx ? 700 : 500,
                  paddingLeft: row.indent ? 24 : 0,
                  color: row.highlightRed ? NBE_COLORS.red : NBE_COLORS.ink,
                }}
              >
                {row.label}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: row.isTotal ? 29 : 24,
                  fontWeight: row.isTotal || row.isSubtotal || row.highlightRed ? 700 : 500,
                  textAlign: "right",
                  color: row.highlightRed ? NBE_COLORS.red : NBE_COLORS.ink,
                }}
              >
                {idx === circleRowIndex ? (
                  <RedPenWrap
                    mode="circle"
                    startFrame={circleStartFrame}
                    durationFrames={12}
                    color={circleColor}
                    strokeWidth={4.5}
                    padX={16}
                    padY={8}
                  >
                    {renderedValue}
                  </RedPenWrap>
                ) : (
                  renderedValue
                )}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 600,
                  textAlign: "right",
                  color: row.highlightRed ? NBE_COLORS.red : NBE_COLORS.muted,
                }}
              >
                {row.pct ?? ""}
              </span>
            </div>
          );
        })}
      </div>

      {footnote && (
        <div
          style={{
            marginTop: 18,
            fontFamily: NBE_FONTS.mono,
            fontSize: 12.5,
            color: NBE_COLORS.muted,
          }}
        >
          {footnote}
        </div>
      )}
    </div>
  );
};
