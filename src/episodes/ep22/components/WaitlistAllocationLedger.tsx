import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export interface BarrierMetricRow {
  label: string;
  value: string;
  status: string;
  isRed?: boolean;
}

export interface AllocationTierStep {
  tier: string;
  buyerAction: string;
  dealerMargin: string;
  outcome: string;
  isBlocked?: boolean;
  isAllocated?: boolean;
}

export interface WaitlistAllocationLedgerProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  barrierBadge?: string;
  barrierCaption?: string;
  conduitTop?: string;
  conduitBottom?: string;
  barrierRows?: BarrierMetricRow[];
  tiers?: AllocationTierStep[];
  outcomeLabel?: string;
  outcomeSub?: string;
  outcomeHero?: string;
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  cutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_BARRIER_ROWS: BarrierMetricRow[] = [
  { label: "WALK-IN CASH OFFER", value: "$10,050", status: "REFUSED", isRed: true },
  { label: "WOSG GROSS / OP MARGIN", value: "35.6% → 8.5%", status: "THIN NET" },
  { label: "INDEPENDENT DEALER SHARE", value: "90%+ STORES", status: "NON-DIRECT" },
];

const DEFAULT_TIERS: AllocationTierStep[] = [
  {
    tier: "01",
    buyerAction: "WALK-IN INTEREST CARD",
    dealerMargin: "ZERO PRIOR SPEND · FLIPPER RISK",
    outcome: "NO CALL",
    isBlocked: true,
  },
  {
    tier: "02",
    buyerAction: "DIAMOND JEWELRY & ACCESSORIES",
    dealerMargin: "HIGH-MARGIN STORE REVENUE",
    outcome: "LISTED",
  },
  {
    tier: "03",
    buyerAction: "SOLID GOLD / SLOW DRESS MODELS",
    dealerMargin: "CLEARS DEAD DISPLAY INVENTORY",
    outcome: "VIP TIER",
  },
  {
    tier: "04",
    buyerAction: "STEEL SUBMARINER / DAYTONA SAFE",
    dealerMargin: "+$5K–$15K RESALE SPREAD REWARD",
    outcome: "ALLOCATED",
    isAllocated: true,
  },
];

const COMPACT_TIERS: AllocationTierStep[] = [
  {
    tier: "01",
    buyerAction: "WALK-IN CASH ($10,050)",
    dealerMargin: "ZERO HISTORY · FLIPPER RISK",
    outcome: "EXHIBITION ONLY",
    isBlocked: true,
  },
  {
    tier: "02",
    buyerAction: "DIAMOND JEWELRY + GOLD",
    dealerMargin: "BOOSTS 8.5% DEALER MARGIN",
    outcome: "VIP TIER",
  },
  {
    tier: "03",
    buyerAction: "STEEL SPORT ALLOCATION",
    dealerMargin: "UNLOCKED FROM BACK SAFE",
    outcome: "ALLOCATED",
    isAllocated: true,
  },
];

/**
 * EP22 Scoped 1-Bet R&D Prototype — `WaitlistAllocationLedger`
 * Forensic 2-stage Luxury Scarcity Allocation Exhibit:
 *  - Stage 1 (Walk-In Cash Barrier): "$10,050 Exhibition Only" rejection stamped with roughjs Signal Red
 *    X-strike + hero cutout specimen + public dealer margin reality (WOSG 35.6% gross -> 8.5% operating).
 *  - Roughjs Signal Red Sorting Conduit ("SORTING FILTER / SPEND LADDER", auto-rotates downward in compact 9:16).
 *  - Stage 2 (Purchase-History Allocation Ladder): Progressive tier reveal showing how independent ADs convert
 *    scarce steel allocations into relationship rewards, capped by an obsidian outcome strip with DOM-anchored
 *    RedPenWrap circle KPI and a spring-slammed rubber stamp cleanly ABOVE the top card border.
 * Strict Forensic Receipt palette (zero 2D gold, zero cyanotype blue), 16:9 and compact 9:16 SAFE_9X16 support.
 */
export const WaitlistAllocationLedger: React.FC<WaitlistAllocationLedgerProps> = ({
  sourceTag = "WATCHES OF SWITZERLAND FY26 · MORGAN STANLEY (2026) · CAVALLERI V. HERMÈS (2025)",
  modelBadge = "ALLOCATION ECONOMICS",
  headline = "HOW AN 'EXHIBITION ONLY' WAITLIST WORKS AS A DEALER SPEND FILTER",
  leftStageTitle = "STAGE 1 · WALK-IN CASH BARRIER ($10,050)",
  rightStageTitle = "STAGE 2 · DEALER PURCHASE-HISTORY LADDER",
  barrierBadge = "EXHIBITION ONLY · NO FIRST-COME QUEUE",
  barrierCaption = "90%+ of ~1,360 stores are independent dealers keeping ~8.5% operating profit — they reserve upside for repeat clients.",
  conduitTop = "SORTING",
  conduitBottom = "FILTER",
  barrierRows = DEFAULT_BARRIER_ROWS,
  tiers = DEFAULT_TIERS,
  outcomeLabel = "INSTANT SECONDARY-MARKET SPREAD ON SCARCE STEEL",
  outcomeSub = "Dealers monetize the gap via jewelry & gold bundling — cleared in Cavalleri v. Hermès",
  outcomeHero = "VIP ONLY",
  stampLabel = "SPEND FILTER",
  footerLeft = "SOURCES: WOSG PLC FY26 RESULTS (£1.83B) · N.D. CAL. SEPT 2025 DISMISSAL",
  footerRight = "90%+ INDEPENDENT AUTHORIZED DEALERS · ZERO GENEVA QUEUE TICKET",
  cutoutSrc = "media/ep22/steel_watch_cutout.png",
  startFrame = -24,
  stampFrame = 8,
  width = 1744,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;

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

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const xA = gen.line(6, 6, 36, 36, { stroke: NBE_COLORS.red, strokeWidth: 4.2, roughness: 1.2, seed: 401 });
    const xB = gen.line(36, 6, 6, 36, { stroke: NBE_COLORS.red, strokeWidth: 4.2, roughness: 1.2, seed: 403 });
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
        seed: 409,
      },
    );
    const hatchBg = gen.rectangle(2, 2, 270, 42, {
      fill: NBE_COLORS.redWash,
      fillStyle: "hachure",
      hachureAngle: -45,
      hachureGap: 7,
      fillWeight: 1.8,
      stroke: NBE_COLORS.red,
      strokeWidth: 2.0,
      roughness: 1.0,
      seed: 419,
    });
    return {
      xPaths: [...gen.toPaths(xA), ...gen.toPaths(xB)],
      arrowPaths: gen.toPaths(arrowShape),
      hatchPaths: gen.toPaths(hatchBg),
    };
  }, [compact]);

  const visibleTiers = compact ? COMPACT_TIERS : tiers;

  return (
    <div
      style={{
        position: "relative",
        width,
        paddingTop: compact ? 26 : 34,
        boxSizing: "border-box",
        transform: `translateY(${((1 - enterP) * 20).toFixed(1)}px)`,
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
            fontSize: compact ? 13 : 16,
            fontWeight: 800,
            letterSpacing: 1.8,
            color: "#FFFFFF",
            whiteSpace: "nowrap",
          }}
        >
          {stampLabel}
        </span>
      </div>

      <div
        style={{
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `11px solid ${NBE_COLORS.red}`,
          boxShadow: "0 24px 52px rgba(17,17,17,0.18)",
          padding: compact ? "16px 18px 16px" : "22px 28px 20px",
          boxSizing: "border-box",
        }}
      >
        {/* Top Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            borderBottom: `2px dashed ${NBE_COLORS.ink}`,
            paddingBottom: compact ? 10 : 12,
            marginBottom: compact ? 12 : 16,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <span
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 11 : 13,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  padding: "3px 10px",
                }}
              >
                {modelBadge}
              </span>
              {!compact && (
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12.5, fontWeight: 700, color: NBE_COLORS.muted, letterSpacing: 0.9 }}>
                  {sourceTag}
                </span>
              )}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: compact ? 31 : 40,
                fontWeight: 700,
                color: NBE_COLORS.ink,
                lineHeight: 1.0,
                letterSpacing: -0.4,
              }}
            >
              {headline}
            </div>
          </div>
        </div>

        {/* 2-Stage Split Body */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "column" : "row",
            alignItems: "stretch",
            gap: compact ? 12 : 18,
          }}
        >
          {/* STAGE 1: Walk-In Cash Barrier */}
          <div
            style={{
              flex: compact ? "none" : 0.92,
              backgroundColor: "#F5F3EC",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "12px 14px" : "16px 18px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: compact ? 8 : 12,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 11.5 : 13.5,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.red,
                  marginBottom: compact ? 8 : 10,
                }}
              >
                {leftStageTitle}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: compact ? 12 : 16 }}>
                <div
                  style={{
                    position: "relative",
                    width: compact ? 86 : 128,
                    height: compact ? 104 : 164,
                    backgroundColor: "#FFFFFF",
                    border: `2.5px solid ${NBE_COLORS.ink}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Img
                    src={staticFile(cutoutSrc)}
                    style={{
                      width: compact ? 70 : 104,
                      height: compact ? 88 : 140,
                      objectFit: "contain",
                      filter: "drop-shadow(0 8px 14px rgba(17,17,17,0.22))",
                    }}
                  />
                  <svg
                    width={42}
                    height={42}
                    viewBox="0 0 42 42"
                    style={{ position: "absolute", right: -12, top: -12, overflow: "visible" }}
                  >
                    {roughAssets.xPaths.map((pt, idx) => (
                      <path key={idx} d={pt.d} fill="none" stroke={pt.stroke} strokeWidth={pt.strokeWidth} strokeLinecap="round" />
                    ))}
                  </svg>
                </div>

                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: compact ? 7 : 10 }}>
                  {(compact ? barrierRows.slice(0, 2) : barrierRows).map((row, idx) => {
                    const rowP = interpolate(local, [idx * 6, idx * 6 + 12], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.out(Easing.cubic),
                    });
                    return (
                      <div
                        key={row.label}
                        style={{
                          backgroundColor: "#FFFFFF",
                          border: `2px solid ${row.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                          borderLeft: `7px solid ${row.isRed ? NBE_COLORS.red : NBE_COLORS.ink}`,
                          padding: compact ? "7px 10px" : "10px 14px",
                          opacity: rowP,
                          transform: `translateX(${((1 - rowP) * -14).toFixed(1)}px)`,
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
                          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 12, fontWeight: 700, color: NBE_COLORS.muted }}>
                            {row.label}
                          </span>
                          <span
                            style={{
                              fontFamily: NBE_FONTS.mono,
                              fontSize: compact ? 10 : 11.5,
                              fontWeight: 800,
                              backgroundColor: row.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                              color: "#FFFFFF",
                              padding: "2px 7px",
                            }}
                          >
                            {row.status}
                          </span>
                        </div>
                        <div
                          style={{
                            fontFamily: NBE_FONTS.condensed,
                            fontSize: compact ? 28 : 38,
                            fontWeight: 700,
                            color: row.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                            lineHeight: 1.0,
                            marginTop: 4,
                          }}
                        >
                          {row.value}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Hatched Exhibition-Only Banner */}
            <div>
              <div style={{ position: "relative", height: 42, marginBottom: compact ? 4 : 8 }}>
                <svg width="100%" height={44} viewBox="0 0 274 46" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
                  {roughAssets.hatchPaths.map((pt, idx) => (
                    <path key={idx} d={pt.d} fill="none" stroke={pt.stroke} strokeWidth={pt.strokeWidth} />
                  ))}
                </svg>
                <div
                  style={{
                    position: "relative",
                    height: 42,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 12 : 14,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: NBE_COLORS.red,
                  }}
                >
                  {barrierBadge}
                </div>
              </div>
              {!compact && (
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15.5, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.3 }}>
                  {barrierCaption}
                </div>
              )}
            </div>
          </div>

          {/* CENTER CONDUIT */}
          <div
            style={{
              display: "flex",
              flexDirection: compact ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              gap: compact ? 12 : 8,
              minWidth: compact ? "100%" : 94,
              padding: compact ? "2px 0" : "0 2px",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13.5, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2, textAlign: "center" }}>
              {conduitTop}
            </div>
            <svg width={compact ? 56 : 62} height={compact ? 42 : 56} viewBox={compact ? "0 0 56 42" : "0 0 62 56"} style={{ overflow: "visible" }}>
              {roughAssets.arrowPaths.map((pt, idx) => (
                <path
                  key={idx}
                  d={pt.d}
                  fill={pt.fill && pt.fill !== "none" ? pt.fill : "none"}
                  stroke={pt.stroke}
                  strokeWidth={pt.strokeWidth}
                  strokeLinejoin="round"
                />
              ))}
            </svg>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13.5, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 1.2, textAlign: "center" }}>
              {conduitBottom}
            </div>
          </div>

          {/* STAGE 2: Purchase-History Spend Ladder */}
          <div
            style={{
              flex: compact ? "none" : 1.35,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "12px 14px" : "16px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: compact ? 8 : 10,
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11.5 : 13.5, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.ink }}>
              {rightStageTitle}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: compact ? 7 : 9 }}>
              {visibleTiers.map((t, idx) => {
                const stepP = interpolate(local, [6 + idx * 6, 18 + idx * 6], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                });
                const bg = t.isAllocated ? "#FFF4F3" : t.isBlocked ? "#F3F2EC" : "#FFFFFF";
                const borderCol = t.isAllocated ? NBE_COLORS.red : NBE_COLORS.ink;
                const badgeBg = t.isAllocated ? NBE_COLORS.red : t.isBlocked ? NBE_COLORS.muted : NBE_COLORS.ink;
                return (
                  <div
                    key={t.tier}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      backgroundColor: bg,
                      border: `2px solid ${borderCol}`,
                      borderLeft: `8px solid ${borderCol}`,
                      padding: compact ? "8px 11px" : "10px 14px",
                      opacity: stepP,
                      transform: `translateX(${((1 - stepP) * 18).toFixed(1)}px)`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
                      <div
                        style={{
                          width: compact ? 30 : 36,
                          height: compact ? 30 : 36,
                          backgroundColor: badgeBg,
                          color: "#FFFFFF",
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 13 : 15,
                          fontWeight: 800,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {t.tier}
                      </div>
                      <div>
                        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 22 : 27, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 1.02 }}>
                          {t.buyerAction}
                        </div>
                        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 12, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 2 }}>
                          {t.dealerMargin}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        backgroundColor: badgeBg,
                        color: "#FFFFFF",
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 10.5 : 12.5,
                        fontWeight: 800,
                        letterSpacing: 1.1,
                        padding: compact ? "4px 8px" : "5px 12px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {t.outcome}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dark Ink Outcome Bar with DOM-Anchored RedPenWrap */}
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: compact ? "10px 14px" : "14px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
                marginTop: 2,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 12, fontWeight: 800, letterSpacing: 1.4, color: "rgba(255,255,255,0.78)" }}>
                  {outcomeLabel}
                </div>
                {!compact && (
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 14.5, fontWeight: 600, color: "#FFFFFF", marginTop: 3, lineHeight: 1.25 }}>
                    {outcomeSub}
                  </div>
                )}
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 32 : 44, fontWeight: 700, color: "#FFFFFF", whiteSpace: "nowrap", paddingRight: 8 }}>
                <RedPenWrap mode="circle" startFrame={Math.max(0, stampFrame - 2)} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>{outcomeHero}</span>
                </RedPenWrap>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Strip */}
        {!compact && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 14,
              paddingTop: 10,
              borderTop: `1.5px dashed rgba(17,17,17,0.3)`,
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 700,
              color: NBE_COLORS.muted,
              letterSpacing: 0.9,
            }}
          >
            <span>{footerLeft}</span>
            <span style={{ color: NBE_COLORS.red }}>{footerRight}</span>
          </div>
        )}
      </div>
    </div>
  );
};
