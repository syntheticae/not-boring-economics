import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "../../components/nbe/EditorialTextReveal";
import { RedPenWrap } from "../../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface BottleneckPhaseRow {
  phaseNum: string;
  label: string;
  actorTag: string;
  detail: string;
  metric: string;
  isShortFlip?: boolean;
}

export interface PriceTapeRow {
  label: string;
  sublabel: string;
  pct: number;
  displayValue: string;
  isRed?: boolean;
}

export interface DeliveryBottleneckTrapBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  conduitTop?: string;
  conduitBottom?: string;
  lockedPct?: number;
  lockedLabel?: string;
  freeLabel?: string;
  phases?: BottleneckPhaseRow[];
  priceRows?: PriceTapeRow[];
  outcomeLabel?: string;
  outcomeSub?: string;
  outcomeHero?: string;
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  leftCutoutSrc?: string;
  rightCutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_PHASES: BottleneckPhaseRow[] = [
  {
    phaseNum: "01",
    label: "STAGE 1 · LONG SQUEEZE (FALL 1955)",
    actorTag: "98% HUB LOCK",
    detail: "Accumulate ~1,000 carloads (30M lbs) in Chicago cold storage; defend $2.75 peak & sell 287 cars to growers",
    metric: "$2.75 PEAK",
  },
  {
    phaseNum: "02",
    label: "STAGE 2 · SHORT REVERSAL (FEB 1956)",
    actorTag: "1,161 SHORT CARS",
    detail: "Flip to >44% of March open interest; loop cleaned Iowa boxcars back into Chicago & dump before expiry",
    metric: "-91% CRASH",
    isShortFlip: true,
  },
];

const COMPACT_PHASES: BottleneckPhaseRow[] = [
  {
    phaseNum: "01",
    label: "FALL 1955 · LONG CORNER",
    actorTag: "98% LOCK",
    detail: "1,000 carloads locked in Chicago · 287 sold to growers",
    metric: "$2.75",
  },
  {
    phaseNum: "02",
    label: "FEB 1956 · SHORT FLIP",
    actorTag: "1,161 SHORTS",
    detail: ">44% of March contracts · Iowa repack flood hits pit",
    metric: "-91%",
    isShortFlip: true,
  },
];

const DEFAULT_PRICE_ROWS: PriceTapeRow[] = [
  {
    label: "AUGUST 1955 WHOLESALE PEAK",
    sublabel: "50-lb yellow globe sack (pre-corner high)",
    pct: 100,
    displayValue: "$2.75",
  },
  {
    label: "FEB 15, 1956 MARCH FUTURES",
    sublabel: "Pair holds 1,161 short carloads (>44% OI)",
    pct: 42.2,
    displayValue: "$1.16",
  },
  {
    label: "EMPTY 50-LB BURLAP SACK COST",
    sublabel: "Empty mesh packaging floor (no onions)",
    pct: 12.0,
    displayValue: "$0.20",
  },
  {
    label: "MAR 15, 1956 INTRADAY LOW",
    sublabel: "Full 50-lb onion bag — half the empty sack!",
    pct: 6.5,
    displayValue: "$0.10",
    isRed: true,
  },
];

/**
 * EP24 Autonomous 1-Bet R&D Prototype — `DeliveryBottleneckTrapBoard`
 * Reusable two-stage physical-delivery corner & reversal ledger:
 *  - Stage 1 (Deliverable Hub Vault Gauge + 2-Phase Squeeze/Flip Cards):
 *    Shows 98% locked deliverable stock vs 2% free float, then contrasts Stage 1 Long Squeeze
 *    against Stage 2 Short Flood.
 *  - Roughjs Signal Red Reversal Conduit ("FLIP TO SHORT", auto-rotates downward in compact 9:16).
 *  - Stage 2 (Negative-Value Receipt Bars + Obsidian Verdict Strip):
 *    Animated roughjs hachure bars comparing peak price, pre-crash futures, empty sack cost,
 *    and the $0.10 crash low, ending with a DOM-anchored RedPenWrap negative net value callout.
 * Strict Forensic Receipt palette (zero 2D gold, zero cyanotype blue, zero CSS blur).
 */
export const DeliveryBottleneckTrapBoard: React.FC<DeliveryBottleneckTrapBoardProps> = ({
  sourceTag = "USDA CEA DOCKET 72 (19 AGRIC. DEC. 603) · WORKING (1960)",
  modelBadge = "DELIVERY BOTTLENECK TRAP",
  headline = "HOW ONE *LOCKED* WAREHOUSE BROKE THE ONION PIT",
  leftStageTitle = "STAGE 1 · CHICAGO DELIVERABLE VAULT LOCK",
  rightStageTitle = "STAGE 2 · MARCH 1956 NEGATIVE-BAG COLLAPSE",
  conduitTop = "FLIP TO",
  conduitBottom = "SHORT",
  lockedPct = 98,
  lockedLabel = "98% LOCKED (1,000 CARS · 30M LBS)",
  freeLabel = "2% FREE",
  phases,
  priceRows = DEFAULT_PRICE_ROWS,
  outcomeLabel = "NET ONION VALUE INSIDE THE 50-LB SACK (MAR 15, 1956)",
  outcomeSub = "Full bag hit $0.10 intraday vs ~$0.20 empty burlap sack — packaging cost 2x the crop",
  outcomeHero = "-$0.10",
  stampLabel = "98% LOCK -> -91% CRASH",
  footerLeft = "SOURCE: USDA CEA DOCKET 72 · 7 U.S.C. § 13-1",
  footerRight = "CHICAGO COLD STORAGE CHOKEPOINT · MARCH 1956 DELIVERY",
  leftCutoutSrc = "media/nbe/onion_sack_cutout.png",
  rightCutoutSrc = "media/nbe/silver_dime_cutout.png",
  startFrame = -24,
  stampFrame = 12,
  width = 1744,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  const resolvedPhases = phases ?? (compact ? COMPACT_PHASES : DEFAULT_PHASES);

  const enterP = spring({
    frame: Math.max(0, local),
    fps,
    config: { damping: 15, stiffness: 195, mass: 0.8 },
  });

  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  const gaugeTotalW = compact ? 680 : 700;
  const lockedW = Math.max(40, Math.round((Math.min(99, Math.max(5, lockedPct)) / 100) * gaugeTotalW));
  const freeW = Math.max(14, gaugeTotalW - lockedW);
  const barMaxPx = compact ? 470 : 480;
  const barH = compact ? 22 : 28;

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const hArrow = gen.line(8, 34, 96, 34, { stroke: NBE_COLORS.red, strokeWidth: 4.5, roughness: 1.3, seed: 801 });
    const hHeadA = gen.line(74, 18, 96, 34, { stroke: NBE_COLORS.red, strokeWidth: 4.5, roughness: 1.2, seed: 802 });
    const hHeadB = gen.line(74, 50, 96, 34, { stroke: NBE_COLORS.red, strokeWidth: 4.5, roughness: 1.2, seed: 803 });
    const vArrow = gen.line(34, 6, 34, 52, { stroke: NBE_COLORS.red, strokeWidth: 4.2, roughness: 1.3, seed: 804 });
    const vHeadA = gen.line(18, 34, 34, 52, { stroke: NBE_COLORS.red, strokeWidth: 4.2, roughness: 1.2, seed: 805 });
    const vHeadB = gen.line(50, 34, 34, 52, { stroke: NBE_COLORS.red, strokeWidth: 4.2, roughness: 1.2, seed: 806 });

    const lockRect = gen.rectangle(2, 2, lockedW - 4, 26, {
      fill: NBE_COLORS.red,
      fillStyle: "hachure",
      hachureAngle: -40,
      hachureGap: 5.5,
      fillWeight: 3.4,
      stroke: NBE_COLORS.red,
      strokeWidth: 2.5,
      roughness: 1.2,
      seed: 810,
    });
    const freeRect = gen.rectangle(lockedW + 2, 2, freeW - 4, 26, {
      fill: NBE_COLORS.ink,
      fillStyle: "solid",
      stroke: NBE_COLORS.ink,
      strokeWidth: 2.0,
      roughness: 1.0,
      seed: 811,
    });

    const bars = priceRows.map((row, idx) => {
      const bw = Math.max(26, Math.round((Math.min(100, row.pct) / 100) * barMaxPx));
      const rect = gen.rectangle(2, 2, bw, barH, {
        fill: row.isRed ? NBE_COLORS.red : NBE_COLORS.inkSoft,
        fillStyle: "hachure",
        hachureAngle: -42,
        hachureGap: row.isRed ? 5.0 : 8.0,
        fillWeight: row.isRed ? 3.5 : 2.4,
        stroke: row.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
        strokeWidth: row.isRed ? 2.8 : 2.0,
        roughness: 1.3,
        seed: 820 + idx * 19,
      });
      return { bw, paths: gen.toPaths(rect) };
    });

    return {
      hArrow: [...gen.toPaths(hArrow), ...gen.toPaths(hHeadA), ...gen.toPaths(hHeadB)],
      vArrow: [...gen.toPaths(vArrow), ...gen.toPaths(vHeadA), ...gen.toPaths(vHeadB)],
      lockPaths: gen.toPaths(lockRect),
      freePaths: gen.toPaths(freeRect),
      bars,
    };
  }, [lockedW, freeW, priceRows, barMaxPx, barH]);

  const pulseScale = 1 + Math.sin(frame * 0.055) * 0.006;

  return (
    <div
      data-delivery-bottleneck-trap="true"
      style={{
        width,
        boxSizing: "border-box",
        backgroundColor: NBE_COLORS.receipt,
        border: `4px solid ${NBE_COLORS.ink}`,
        borderTop: `10px solid ${NBE_COLORS.red}`,
        padding: compact ? "18px 20px 16px 20px" : "24px 32px 22px 32px",
        boxShadow: "0 24px 56px rgba(17,17,17,0.22)",
        position: "relative",
        transform: `translateY(${((1 - enterP) * 20).toFixed(1)}px) scale(${(0.97 + enterP * 0.03).toFixed(4)})`,
        opacity: Math.min(1, enterP * 1.9),
      }}
    >
      {/* Top-right spring-slammed forensic stamp */}
      <div
        style={{
          position: "absolute",
          top: compact ? 10 : 18,
          right: compact ? 18 : 30,
          border: `3.5px solid ${NBE_COLORS.red}`,
          backgroundColor: "rgba(253,253,251,0.97)",
          padding: compact ? "4px 10px" : "6px 16px",
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 11 : 14,
          fontWeight: 800,
          letterSpacing: 1.6,
          color: NBE_COLORS.red,
          transform: `rotate(${compact ? "-2.0deg" : "-3.2deg"}) scale(${(1.24 - stampP * 0.24).toFixed(3)})`,
          opacity: Math.min(1, stampP * 1.8),
          boxShadow: "0 8px 20px rgba(215,38,30,0.16)",
          zIndex: 12,
        }}
      >
        {stampLabel}
      </div>

      {/* Header metadata + Kinetic serif headline */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: compact ? 20 : 8 }}>
        <span
          style={{
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 11 : 13,
            fontWeight: 800,
            letterSpacing: 1.6,
            padding: "4px 10px",
          }}
        >
          {modelBadge}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 11 : 13,
            fontWeight: 700,
            letterSpacing: 1.1,
            color: NBE_COLORS.muted,
          }}
        >
          {sourceTag}
        </span>
      </div>

      <div style={{ maxWidth: compact ? width - 48 : width - 370, marginBottom: compact ? 12 : 18 }}>
        <EditorialHeadlineReveal
          text={headline}
          startFrame={Math.max(-24, startFrame + 2)}
          fontSize={compact ? 29 : 42}
          color={NBE_COLORS.ink}
          italicColor={NBE_COLORS.red}
          lineHeight={1.06}
        />
      </div>

      {/* Main 2-Stage Split Grid (Horizontal on 16:9, Stacked on compact 9:16) */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 10 : 18,
        }}
      >
        {/* ==================== STAGE 1: DELIVERABLE HUB VAULT LOCK ==================== */}
        <div
          style={{
            flex: compact ? undefined : 1.06,
            backgroundColor: "#FAFAF7",
            border: `2.5px solid ${NBE_COLORS.ink}`,
            padding: compact ? "12px 14px" : "16px 20px",
            display: "flex",
            flexDirection: "column",
            gap: compact ? 8 : 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11 : 13,
                fontWeight: 800,
                letterSpacing: 1.5,
                color: NBE_COLORS.ink,
              }}
            >
              {leftStageTitle}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11 : 12,
                fontWeight: 800,
                color: NBE_COLORS.red,
              }}
            >
              DELIVERY HUB ONLY
            </span>
          </div>

          {/* Deliverable Vault 98% vs 2% Roughjs Gauge */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: `2px solid ${NBE_COLORS.ink}`,
              padding: compact ? "8px 10px" : "10px 14px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 13, fontWeight: 800, color: NBE_COLORS.red }}>
                {lockedLabel}
              </span>
              <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 13, fontWeight: 800, color: NBE_COLORS.ink }}>
                {freeLabel}
              </span>
            </div>
            <svg width="100%" height={30} viewBox={`0 0 ${gaugeTotalW + 4} 30`} preserveAspectRatio="none">
              {roughAssets.lockPaths.map((p, pi) => (
                <path
                  key={`lk-${pi}`}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  fill={p.fill === "none" ? "none" : p.fill}
                />
              ))}
              {roughAssets.freePaths.map((p, pi) => (
                <path
                  key={`fr-${pi}`}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  fill={p.fill === "none" ? "none" : p.fill}
                />
              ))}
            </svg>
          </div>

          {/* 2-Phase Corner -> Short Reversal Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 11 }}>
            {resolvedPhases.map((ph, idx) => {
              const rowP = spring({
                frame: Math.max(0, local - idx * 10),
                fps,
                config: { damping: 15, stiffness: 210, mass: 0.78 },
              });
              const isFlip = Boolean(ph.isShortFlip);
              return (
                <div
                  key={ph.phaseNum}
                  style={{
                    backgroundColor: isFlip ? NBE_COLORS.ink : "#FFFFFF",
                    border: `2.5px solid ${isFlip ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    borderLeft: `8px solid ${isFlip ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: compact ? "10px 12px" : "13px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: compact ? 10 : 14,
                    transform: `translateX(${((1 - rowP) * -18).toFixed(1)}px)`,
                    opacity: Math.min(1, rowP * 1.9),
                  }}
                >
                  {idx === 0 ? (
                    <Img
                      src={staticFile(leftCutoutSrc)}
                      style={{
                        width: compact ? 52 : 68,
                        height: compact ? 52 : 68,
                        objectFit: "contain",
                        flexShrink: 0,
                        filter: "drop-shadow(0 6px 10px rgba(17,17,17,0.22))",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: compact ? 52 : 68,
                        height: compact ? 52 : 68,
                        backgroundColor: NBE_COLORS.red,
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: compact ? 26 : 34,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {ph.phaseNum}
                    </div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 11 : 13,
                          fontWeight: 800,
                          color: isFlip ? "#FFFFFF" : NBE_COLORS.ink,
                          letterSpacing: 0.8,
                        }}
                      >
                        {ph.label}
                      </span>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 10 : 11,
                          fontWeight: 800,
                          color: "#FFFFFF",
                          backgroundColor: isFlip ? NBE_COLORS.red : NBE_COLORS.ink,
                          padding: "2px 7px",
                        }}
                      >
                        {ph.actorTag}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: compact ? 13 : 15,
                        fontWeight: 600,
                        color: isFlip ? "rgba(255,255,255,0.86)" : NBE_COLORS.inkSoft,
                        lineHeight: 1.24,
                        marginTop: 4,
                      }}
                    >
                      {ph.detail}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: compact ? 26 : 34,
                      fontWeight: 700,
                      color: isFlip ? "#FFFFFF" : NBE_COLORS.red,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {ph.metric}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== CENTER SIGNAL-RED REVERSAL CONDUIT ==================== */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "row" : "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
            minWidth: compact ? undefined : 108,
            padding: compact ? "2px 0" : "0 2px",
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 11 : 12,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: NBE_COLORS.red,
              textAlign: "center",
            }}
          >
            {conduitTop}
          </span>
          <svg
            width={compact ? 68 : 104}
            height={compact ? 58 : 68}
            viewBox={compact ? "0 0 68 58" : "0 0 104 68"}
          >
            {(compact ? roughAssets.vArrow : roughAssets.hArrow).map((p, idx) => (
              <path
                key={`ar-${idx}`}
                d={p.d}
                stroke={p.stroke}
                strokeWidth={p.strokeWidth}
                fill="none"
                strokeLinecap="round"
              />
            ))}
          </svg>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 11 : 12,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: NBE_COLORS.ink,
              textAlign: "center",
            }}
          >
            {conduitBottom}
          </span>
        </div>

        {/* ==================== STAGE 2: NEGATIVE-VALUE RECEIPT BARS ==================== */}
        <div
          style={{
            flex: compact ? undefined : 1.0,
            backgroundColor: "#FAFAF7",
            border: `2.5px solid ${NBE_COLORS.ink}`,
            padding: compact ? "12px 14px" : "16px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 8 : 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11 : 13,
                fontWeight: 800,
                letterSpacing: 1.5,
                color: NBE_COLORS.ink,
              }}
            >
              {rightStageTitle}
            </span>
            <Img
              src={staticFile(rightCutoutSrc)}
              style={{
                width: compact ? 42 : 52,
                height: compact ? 42 : 52,
                objectFit: "contain",
                filter: "drop-shadow(0 5px 10px rgba(17,17,17,0.25))",
              }}
            />
          </div>

          {/* Animated Roughjs Hachure Price Collapse Bars */}
          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 7 : 10 }}>
            {priceRows.map((row, idx) => {
              const barGrow = interpolate(local, [idx * 7, idx * 7 + 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const asset = roughAssets.bars[idx];
              return (
                <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 11 : 12.5,
                        fontWeight: 800,
                        color: row.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                        letterSpacing: 0.7,
                      }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: compact ? 22 : 28,
                        fontWeight: 700,
                        color: row.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                        lineHeight: 0.95,
                      }}
                    >
                      {row.displayValue}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div
                      style={{
                        width: Math.max(8, Math.round((asset.bw + 6) * barGrow)),
                        overflow: "hidden",
                        flexShrink: 0,
                      }}
                    >
                      <svg width={asset.bw + 6} height={barH + 6} viewBox={`0 0 ${asset.bw + 6} ${barH + 6}`}>
                        {asset.paths.map((p, pi) => (
                          <path
                            key={`b-${idx}-${pi}`}
                            d={p.d}
                            stroke={p.stroke}
                            strokeWidth={p.strokeWidth}
                            fill={p.fill === "none" ? "none" : p.fill}
                          />
                        ))}
                      </svg>
                    </div>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: compact ? 11.5 : 13,
                        fontWeight: 600,
                        color: NBE_COLORS.muted,
                        lineHeight: 1.15,
                      }}
                    >
                      {row.sublabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Obsidian Verdict Strip with DOM-anchored RedPenWrap */}
          <div
            style={{
              backgroundColor: NBE_COLORS.ink,
              borderLeft: `8px solid ${NBE_COLORS.red}`,
              padding: compact ? "10px 14px" : "13px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              transform: `scale(${pulseScale.toFixed(4)})`,
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 10 : 12,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.red,
                }}
              >
                {outcomeLabel}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.body,
                  fontSize: compact ? 12.5 : 14.5,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.92)",
                  lineHeight: 1.22,
                  marginTop: 3,
                }}
              >
                {outcomeSub}
              </div>
            </div>
            <div style={{ flexShrink: 0, paddingRight: 6 }}>
              <RedPenWrap mode="underline" padX={10} padY={8} startFrame={Math.max(0, startFrame + 16)}>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: compact ? 42 : 56,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 0.94,
                  }}
                >
                  {outcomeHero}
                </span>
              </RedPenWrap>
            </div>
          </div>
        </div>
      </div>

      {/* Footer citation bar */}
      <div
        style={{
          marginTop: compact ? 10 : 14,
          paddingTop: compact ? 7 : 9,
          borderTop: `2px dashed rgba(17,17,17,0.28)`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 10.5 : 12,
          fontWeight: 700,
          color: NBE_COLORS.muted,
        }}
      >
        <span>{footerLeft}</span>
        <span style={{ color: NBE_COLORS.ink }}>{footerRight}</span>
      </div>
    </div>
  );
};
