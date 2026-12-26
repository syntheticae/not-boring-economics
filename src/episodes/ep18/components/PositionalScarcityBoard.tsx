import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export interface PositionalRationingMechanism {
  code: string;
  currency: string;
  caseNote: string;
  costDisplay: string;
  statusBadge: string;
  isWinner?: boolean;
}

export interface PositionalScarcityBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  elasticLabel?: string;
  elasticDisplay?: string;
  elasticSub?: string;
  fixedLabel?: string;
  fixedDisplay?: string;
  fixedSub?: string;
  fixedRatioPct?: number;
  bottleneckRatio?: string;
  bottleneckCaption?: string;
  bottleneckSub?: string;
  conduitTop?: string;
  conduitBottom?: string;
  mechanisms?: PositionalRationingMechanism[];
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  cutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_MECHANISMS: PositionalRationingMechanism[] = [
  {
    code: "01 · QUEUE (TIME)",
    currency: "Stockholm 894,592 public waitlist",
    caseNote: "Deadweight years burned waiting in line",
    costDisplay: "21.0 YRS",
    statusBadge: "BURNED",
  },
  {
    code: "02 · LOTTERY (LUCK)",
    currency: "BLM Wave 2% draw · POW ration trade",
    caseNote: "Mismatched winners or instant shadow cash",
    costDisplay: "< 24 HRS",
    statusBadge: "SHADOW $",
  },
  {
    code: "03 · RANK (STATUS)",
    currency: "Soviet Nomenklatura Black Sea dachas",
    caseNote: "Zero-ruble villas captured by committee insiders",
    costDisplay: "TOP 1%",
    statusBadge: "CAPTURED",
  },
  {
    code: "04 · COMMONS LEASE",
    currency: "George-Vickrey Equal Dividend Auction",
    caseNote: "Surfer bids credits; 2,999 non-winners get paid",
    costDisplay: "100% BACK",
    statusBadge: "OPTIMAL",
    isWinner: true,
  },
];

/**
 * EP18 Scoped 1-Bet R&D Prototype — `PositionalScarcityBoard`
 * Forensic 2-stage Positional Bottleneck & 4-Currency Rationing Ledger:
 *  - Stage 1 (Zero-Elasticity Positional Funnel): Elastic $0 automated goods vs. fixed 45,000 sandy oceanfront lots across 134M U.S. households (3,000 : 1 excess demand)
 *  - Roughjs Signal Red Rationing Conduit ("KILL $ PRICES? -> RATIONING STAYS")
 *  - Stage 2 (Four Post-Abundance Currencies): Time Queue (21.0 yrs) vs. Lottery (<24h shadow cash) vs. Political Rank (Top 1% dacha capture) vs. Commons Dividend Lease (100% rent recycled)
 * Zero 2D gold; spring-slammed rubber audit stamp cleanly above top border; full 16:9 & compact 9:16 SAFE_9X16 support.
 */
export const PositionalScarcityBoard: React.FC<PositionalScarcityBoardProps> = ({
  sourceTag = "HIRSCH (1976) · U.S. CENSUS (134M HH) · NOAA SHORELINE · BOSTADSFÖRMEDLINGEN (2026)",
  modelBadge = "POSITIONAL RATIONING AUDIT",
  headline = "CRASH FACTORY COSTS TO $0 AND 134M FAMILIES STILL COMPETE FOR 45,000 BEACHFRONT LOTS",
  leftStageTitle = "STAGE 1 · ZERO-ELASTICITY POSITIONAL WALL",
  rightStageTitle = "STAGE 2 · FOUR POST-MONEY RATIONING CURRENCIES",
  elasticLabel = "Robot Material Goods (100% Elastic)",
  elasticDisplay = "$0.00 MC",
  elasticSub = "Chips, groceries, inland homes scale endlessly",
  fixedLabel = "Prime Sandy Oceanfront Lots (0.0% Elastic)",
  fixedDisplay = "45K LOTS",
  fixedSub = "0.034% of 134M U.S. households — supply frozen",
  fixedRatioPct = 5,
  bottleneckRatio = "3,000 : 1",
  bottleneckCaption = "HOUSEHOLDS PER PRIME OCEANFRONT LOT",
  bottleneckSub = "2,999 families excluded on every sunny weekend",
  conduitTop = "BAN $ CASH?",
  conduitBottom = "4 CURRENCIES",
  mechanisms = DEFAULT_MECHANISMS,
  stampLabel = "SCARCITY NEVER DIES",
  footerLeft = "SOURCES: HIRSCH (1976) · BARZEL (1974) · ROTH (2015) · GEORGE (1879) & VICKREY (1961)",
  footerRight = "LAND ELASTICITY: 0.0% · LEASE RECYCLE: 100%",
  cutoutSrc = "media/nbe/beach_house_cutout.png",
  startFrame = -24,
  stampFrame = 6,
  width = 1744,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;

  const enterP = spring({
    frame: Math.max(0, local),
    fps,
    config: { damping: 15, stiffness: 190, mass: 0.8 },
  });

  const barP = interpolate(local, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  const elasticPct = Math.max(8, Math.min(100, 100 * barP));
  const lockedPct = Math.max(4, Math.min(18, fixedRatioPct));
  const overflowPct = Math.max(0, Math.min(100 - lockedPct, (100 - lockedPct) * barP));

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const overflowHatch = gen.rectangle(2, 2, 820, compact ? 26 : 30, {
      fill: NBE_COLORS.redWash,
      fillStyle: "hachure",
      hachureAngle: -45,
      hachureGap: 7,
      fillWeight: 2.3,
      stroke: "none",
      strokeWidth: 0,
      roughness: 1.1,
      seed: 23,
    });
    const arrowShape = gen.polygon(
      compact
        ? [
            [20, 4],
            [36, 4],
            [36, 20],
            [48, 20],
            [28, 38],
            [8, 20],
            [20, 20],
          ]
        : [
            [4, 18],
            [34, 18],
            [34, 6],
            [58, 28],
            [34, 50],
            [34, 38],
            [4, 38],
          ],
      {
        fill: NBE_COLORS.red,
        fillStyle: "solid",
        stroke: NBE_COLORS.ink,
        strokeWidth: 2.4,
        roughness: 1.05,
        seed: 47,
      },
    );
    return {
      hatchPaths: gen.toPaths(overflowHatch),
      arrowPaths: gen.toPaths(arrowShape),
    };
  }, [compact]);

  return (
    <div
      style={{
        position: "relative",
        width,
        paddingTop: compact ? 26 : 34,
        boxSizing: "border-box",
        transform: `translateY(${((1 - enterP) * 22).toFixed(1)}px)`,
        opacity: Math.min(1, enterP * 1.7),
      }}
    >
      {/* Spring-Slammed Rubber Audit Stamp cleanly ABOVE top card border */}
      <div
        style={{
          position: "absolute",
          right: compact ? 14 : 32,
          top: 0,
          backgroundColor: NBE_COLORS.red,
          border: `3px solid ${NBE_COLORS.ink}`,
          padding: compact ? "4px 14px" : "7px 22px",
          boxShadow: "0 12px 24px rgba(17,17,17,0.24)",
          transform: `rotate(-2.0deg) scale(${(1.18 - stampP * 0.18).toFixed(3)})`,
          opacity: Math.min(1, stampP * 1.8),
          zIndex: 12,
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12.5 : 15,
            fontWeight: 800,
            letterSpacing: 1.6,
            color: "#FFFFFF",
            whiteSpace: "nowrap",
          }}
        >
          {stampLabel}
        </span>
      </div>

      {/* Main Outer Forensic Ledger Card */}
      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `11px solid ${NBE_COLORS.red}`,
          padding: compact ? "14px 18px" : "20px 28px",
          boxShadow: "0 24px 52px rgba(17,17,17,0.20)",
        }}
      >
        {/* Top Citation Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
            paddingBottom: compact ? 6 : 9,
            marginBottom: compact ? 8 : 11,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 10 : 13,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: NBE_COLORS.red,
            }}
          >
            {sourceTag}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 10 : 12.5,
              fontWeight: 800,
              color: NBE_COLORS.muted,
              whiteSpace: "nowrap",
            }}
          >
            {modelBadge}
          </span>
        </div>

        {/* Exhibit Headline */}
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: compact ? 24 : 36,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 1.04,
            marginBottom: compact ? 10 : 16,
          }}
        >
          {headline}
        </div>

        {/* Two-Stage Body */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "column" : "row",
            alignItems: "stretch",
            gap: compact ? 10 : 18,
          }}
        >
          {/* ==================== STAGE 1: ZERO-ELASTICITY POSITIONAL WALL ==================== */}
          <div
            style={{
              flex: compact ? undefined : 0.96,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "12px 14px" : "16px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: compact ? 10 : 14,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 11.5 : 13.5,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.ink,
                  borderBottom: `1.5px solid ${NBE_COLORS.rule}`,
                  paddingBottom: 6,
                  marginBottom: compact ? 8 : 12,
                }}
              >
                {leftStageTitle}
              </div>

              {/* Bar 1: Elastic Automated Supply */}
              <div style={{ marginBottom: compact ? 8 : 13 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                  <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13.5 : 15.5, fontWeight: 700, color: NBE_COLORS.ink }}>
                    {elasticLabel}
                  </span>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 14 : 17, fontWeight: 800, color: NBE_COLORS.ink }}>
                    {elasticDisplay}
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: compact ? 22 : 26,
                    backgroundColor: "rgba(17,17,17,0.07)",
                    border: `2px solid ${NBE_COLORS.ink}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${elasticPct.toFixed(1)}%`,
                      height: "100%",
                      backgroundColor: NBE_COLORS.barGrey,
                      borderRight: `2px solid ${NBE_COLORS.ink}`,
                    }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 12, color: NBE_COLORS.muted, marginTop: 3 }}>
                  {elasticSub}
                </div>
              </div>

              {/* Bar 2: Fixed Positional Coastline + Red Hachure Excess Demand */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                  <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13.5 : 15.5, fontWeight: 700, color: NBE_COLORS.red }}>
                    {fixedLabel}
                  </span>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 14 : 17, fontWeight: 800, color: NBE_COLORS.red }}>
                    {fixedDisplay}
                  </span>
                </div>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: compact ? 24 : 30,
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${NBE_COLORS.red}`,
                    display: "flex",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${lockedPct}%`,
                      height: "100%",
                      backgroundColor: NBE_COLORS.red,
                      borderRight: `2.5px solid ${NBE_COLORS.ink}`,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ position: "relative", width: `${overflowPct.toFixed(1)}%`, height: "100%", overflow: "hidden" }}>
                    <svg width={820} height={compact ? 26 : 32} style={{ display: "block" }}>
                      {roughAssets.hatchPaths.map((p, idx) => (
                        <path
                          key={idx}
                          d={p.d}
                          fill={p.fill || "none"}
                          stroke={p.stroke || NBE_COLORS.red}
                          strokeWidth={p.strokeWidth || 1.8}
                        />
                      ))}
                    </svg>
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 12, color: NBE_COLORS.red, fontWeight: 700, marginTop: 3 }}>
                  {fixedSub}
                </div>
              </div>
            </div>

            {/* Bottom Callout Card: Cutout + Circled 3,000 : 1 Ratio */}
            <div
              style={{
                backgroundColor: NBE_COLORS.paper,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: compact ? "10px 14px" : "14px 18px",
                display: "flex",
                alignItems: "center",
                gap: compact ? 14 : 18,
              }}
            >
              <Img
                src={staticFile(cutoutSrc)}
                style={{
                  width: compact ? 96 : 132,
                  height: compact ? 66 : 92,
                  objectFit: "contain",
                  flexShrink: 0,
                  filter: "drop-shadow(0 10px 16px rgba(17,17,17,0.22))",
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 10.5 : 12,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: NBE_COLORS.muted,
                    marginBottom: compact ? 18 : 26,
                  }}
                >
                  {bottleneckCaption}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: compact ? 40 : 54,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                    lineHeight: 0.96,
                    marginBottom: compact ? 18 : 22,
                  }}
                >
                  <RedPenWrap mode="circle" startFrame={startFrame + 10} padX={12} padY={9} color={NBE_COLORS.red}>
                    <span>{bottleneckRatio}</span>
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: compact ? 22 : 27, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1.0 }}>
                  {bottleneckSub}
                </div>
              </div>
            </div>
          </div>

          {/* ==================== CENTER ROUGHJS CONDUIT ==================== */}
          <div
            style={{
              display: "flex",
              flexDirection: compact ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              gap: compact ? 12 : 8,
              padding: compact ? "2px 0" : "0 2px",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 10.5 : 11.5,
                fontWeight: 800,
                letterSpacing: 1.2,
                padding: "5px 10px",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              {conduitTop}
            </div>
            <svg width={compact ? 56 : 62} height={compact ? 42 : 56} style={{ overflow: "visible" }}>
              {roughAssets.arrowPaths.map((p, idx) => (
                <path
                  key={idx}
                  d={p.d}
                  fill={p.fill || NBE_COLORS.red}
                  stroke={p.stroke || NBE_COLORS.ink}
                  strokeWidth={p.strokeWidth || 2.2}
                />
              ))}
            </svg>
            <div
              style={{
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 10.5 : 11.5,
                fontWeight: 800,
                letterSpacing: 1.2,
                padding: "5px 10px",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              {conduitBottom}
            </div>
          </div>

          {/* ==================== STAGE 2: FOUR POST-MONEY RATIONING CURRENCIES ==================== */}
          <div
            style={{
              flex: compact ? undefined : 1.14,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "12px 14px" : "16px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11.5 : 13.5,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: NBE_COLORS.ink,
                borderBottom: `1.5px solid ${NBE_COLORS.rule}`,
                paddingBottom: 6,
                marginBottom: compact ? 8 : 10,
              }}
            >
              {rightStageTitle}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: compact ? 7 : 10 }}>
              {mechanisms.map((m, idx) => {
                const rowP = interpolate(local, [4 + idx * 4, 16 + idx * 4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                });
                const win = Boolean(m.isWinner);
                return (
                  <div
                    key={m.code}
                    style={{
                      backgroundColor: win ? "rgba(215, 38, 30, 0.08)" : NBE_COLORS.paper,
                      border: `${win ? 2.5 : 1.8}px solid ${win ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      borderLeft: `${win ? 8 : 5}px solid ${win ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: compact ? "7px 11px" : "9px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      opacity: rowP,
                      transform: `translateX(${((1 - rowP) * 14).toFixed(1)}px)`,
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span
                          style={{
                            fontFamily: NBE_FONTS.mono,
                            fontSize: compact ? 11 : 12.5,
                            fontWeight: 800,
                            letterSpacing: 1.0,
                            color: win ? NBE_COLORS.red : NBE_COLORS.ink,
                          }}
                        >
                          {m.code}
                        </span>
                        <span
                          style={{
                            fontFamily: NBE_FONTS.mono,
                            fontSize: compact ? 10 : 11,
                            fontWeight: 800,
                            padding: "1px 7px",
                            backgroundColor: win ? NBE_COLORS.red : NBE_COLORS.ink,
                            color: "#FFFFFF",
                          }}
                        >
                          {m.statusBadge}
                        </span>
                      </div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: compact ? 13 : 14.5,
                          fontWeight: 700,
                          color: NBE_COLORS.ink,
                          marginTop: 2,
                        }}
                      >
                        {m.currency}
                      </div>
                      {!compact && (
                        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11.5, color: NBE_COLORS.muted, marginTop: 1 }}>
                          {m.caseNote}
                        </div>
                      )}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: compact ? 28 : 34,
                        fontWeight: 700,
                        color: win ? NBE_COLORS.red : NBE_COLORS.ink,
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}
                    >
                      {win ? (
                        <RedPenWrap mode="underline" startFrame={startFrame + 16} padX={4} padY={8} color={NBE_COLORS.red}>
                          <span>{m.costDisplay}</span>
                        </RedPenWrap>
                      ) : (
                        m.costDisplay
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Forensic Ledger Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            borderTop: `2px solid ${NBE_COLORS.ruleStrong}`,
            marginTop: compact ? 10 : 14,
            paddingTop: compact ? 7 : 10,
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 9.5 : 12,
            fontWeight: 700,
            letterSpacing: 1.0,
            color: NBE_COLORS.muted,
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: NBE_COLORS.red, fontWeight: 800, whiteSpace: "nowrap" }}>{footerRight}</span>
        </div>
      </div>
    </div>
  );
};
