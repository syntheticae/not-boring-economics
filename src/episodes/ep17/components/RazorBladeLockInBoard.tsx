import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export interface RazorBladeLockInBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  baitStageTitle?: string;
  harvestStageTitle?: string;
  hardwareRevLabel?: string;
  hardwareRevValue?: number;
  hardwareRevDisplay?: string;
  hardwareCostLabel?: string;
  hardwareCostValue?: number;
  hardwareCostDisplay?: string;
  netSubsidyDisplay?: string;
  marginBadge?: string;
  cumulativeNote?: string;
  conduitTop?: string;
  conduitBottom?: string;
  streamALabel?: string;
  streamASub?: string;
  streamAGpDisplay?: string;
  streamASharePct?: number;
  streamBLabel?: string;
  streamBSub?: string;
  streamBGpDisplay?: string;
  streamBSharePct?: number;
  totalGpDisplay?: string;
  paybackMultiplier?: string;
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  cutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

/**
 * EP17 Scoped 1-Bet R&D Prototype — `RazorBladeLockInBoard`
 * Forensic 2-stage hardware loss-leader vs. recurring cohort harvest exhibit:
 *  - Stage 1 (Hardware Bait): Revenue ($180M) vs. Delivery Cost ($400M) -> -$220M subsidy (-122.2% GM)
 *  - Roughjs Signal Red Lock-In Conduit ("164K COUNTERS · ~1 IN 5 U.S. RESTAURANTS")
 *  - Stage 2 (Recurring Harvest): Fintech GP ($1,146M) + SaaS GP ($672M) = $1,818M GP (8.3x annual subsidy)
 * Zero 2D gold; spring-slammed rubber audit stamp cleanly above top border; full 16:9 & compact 9:16 SAFE_9X16 support.
 */
export const RazorBladeLockInBoard: React.FC<RazorBladeLockInBoardProps> = ({
  sourceTag = "TOAST, INC. (NYSE: TOST) · FY2025 FORM 10-K + Q3 2026 FORM 10-Q",
  modelBadge = "RAZOR-AND-BLADES COHORT AUDIT",
  headline = "BURN $220M PUTTING SCREENS ON COUNTERS TO HARVEST $1,818M IN ANNUAL GROSS PROFIT",
  baitStageTitle = "STAGE 1 · HARDWARE LOSS-LEADER BAIT",
  harvestStageTitle = "STAGE 2 · RECURRING COHORT HARVEST (FY25)",
  hardwareRevLabel = "Hardware & Install Billed",
  hardwareRevValue = 180,
  hardwareRevDisplay = "$180M",
  hardwareCostLabel = "Hardware & Install Cost",
  hardwareCostValue = 400,
  hardwareCostDisplay = "$400M",
  netSubsidyDisplay = "-$220M / YR",
  marginBadge = "-122.2%",
  cumulativeNote = "-$796M cumulative hardware subsidy (FY23–9M26)",
  conduitTop = "164K LOCKED",
  conduitBottom = "189K BY Q3 '26",
  streamALabel = "FINTECH SWIPE TOLLS (22.8% GM)",
  streamASub = "$5,037M rev across $195.1B GPV",
  streamAGpDisplay = "+$1,146M GP",
  streamASharePct = 63,
  streamBLabel = "SAAS SUBSCRIPTIONS (71.8% GM)",
  streamBSub = "$936M rev · menus, KDS & payroll",
  streamBGpDisplay = "+$672M GP",
  streamBSharePct = 37,
  totalGpDisplay = "$1,818M",
  paybackMultiplier = "8.3× SUBSIDY",
  stampLabel = "8.3× ANNUAL PAYBACK",
  footerLeft = "SWITCHING MOAT: MENUS, PAYROLL & KITCHEN PRINTERS HARD-WIRED IN",
  footerRight = "FY25 FREE CASH FLOW: +$608M",
  cutoutSrc = "media/ep17/pos_tip_screen_cutout.png",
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

  const maxHw = Math.max(1, hardwareRevValue, hardwareCostValue);
  const revPct = Math.max(4, Math.min(100, (hardwareRevValue / maxHw) * 100 * barP));
  const costPct = Math.max(6, Math.min(100, (hardwareCostValue / maxHw) * 100 * barP));
  const hatchFullW = 860;

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const costHatch = gen.rectangle(2, 2, hatchFullW, compact ? 28 : 32, {
      fill: NBE_COLORS.redWash,
      fillStyle: "hachure",
      hachureAngle: -45,
      hachureGap: 7,
      fillWeight: 2.2,
      stroke: "none",
      strokeWidth: 0,
      roughness: 1.1,
      seed: 17,
    });
    const arrowRight = gen.polygon(
      compact
        ? [
            [20, 4],
            [36, 4],
            [36, 22],
            [48, 22],
            [28, 42],
            [8, 22],
            [20, 22],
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
        seed: 31,
      },
    );
    return {
      costPaths: gen.toPaths(costHatch),
      arrowPaths: gen.toPaths(arrowRight),
    };
  }, [compact]);

  return (
    <div
      style={{
        position: "relative",
        width,
        paddingTop: compact ? 28 : 34,
        boxSizing: "border-box",
        transform: `translateY(${((1 - enterP) * 24).toFixed(1)}px)`,
        opacity: Math.min(1, enterP * 1.7),
      }}
    >
      {/* Spring-Slammed Rubber Audit Stamp cleanly ABOVE top card border */}
      <div
        style={{
          position: "absolute",
          right: compact ? 16 : 34,
          top: 0,
          backgroundColor: NBE_COLORS.red,
          border: `3px solid ${NBE_COLORS.ink}`,
          padding: compact ? "5px 15px" : "7px 22px",
          boxShadow: "0 12px 24px rgba(17,17,17,0.24)",
          transform: `rotate(-2.1deg) scale(${(1.18 - stampP * 0.18).toFixed(3)})`,
          opacity: Math.min(1, stampP * 1.8),
          zIndex: 12,
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 13 : 15,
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
          padding: compact ? "16px 20px" : "22px 30px",
          boxShadow: "0 24px 52px rgba(17,17,17,0.20)",
        }}
      >
        {/* Top Citation Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
            paddingBottom: compact ? 8 : 10,
            marginBottom: compact ? 10 : 12,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 10.5 : 13.5,
              fontWeight: 800,
              letterSpacing: 1.3,
              color: NBE_COLORS.red,
            }}
          >
            {sourceTag}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 10.5 : 13,
              fontWeight: 800,
              color: NBE_COLORS.muted,
              whiteSpace: "nowrap",
            }}
          >
            {modelBadge}
          </span>
        </div>

        {/* Exhibit Title */}
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: compact ? 27 : 38,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 1.04,
            marginBottom: compact ? 12 : 18,
          }}
        >
          {headline}
        </div>

        {/* 2-Stage Split Arena */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "column" : "row",
            alignItems: "stretch",
            justifyContent: "space-between",
            gap: compact ? 10 : 18,
          }}
        >
          {/* ==================== STAGE 1: HARDWARE LOSS-LEADER BAIT ==================== */}
          <div
            style={{
              flex: compact ? undefined : 0.96,
              backgroundColor: "#FFF8F7",
              border: `2.5px solid ${NBE_COLORS.red}`,
              padding: compact ? "14px 16px" : "18px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: compact ? 10 : 14 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 14, fontWeight: 800, letterSpacing: 1.3, color: NBE_COLORS.red }}>
                  {baitStageTitle}
                </span>
                <Img
                  src={staticFile(cutoutSrc)}
                  style={{
                    width: compact ? 42 : 54,
                    height: compact ? 42 : 54,
                    objectFit: "contain",
                    filter: "drop-shadow(0 6px 10px rgba(17,17,17,0.22))",
                  }}
                />
              </div>

              {/* Hardware Revenue Row */}
              <div style={{ marginBottom: compact ? 10 : 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13.5, fontWeight: 800, color: NBE_COLORS.ink, marginBottom: 5 }}>
                  <span>{hardwareRevLabel}</span>
                  <span>{hardwareRevDisplay}</span>
                </div>
                <div style={{ width: "100%", height: compact ? 26 : 30, backgroundColor: "#ECE9E0", border: `2px solid ${NBE_COLORS.ink}` }}>
                  <div style={{ width: `${revPct.toFixed(1)}%`, height: "100%", backgroundColor: NBE_COLORS.ink }} />
                </div>
              </div>

              {/* Hardware Cost Row (Roughjs Red Cross-Hatch) */}
              <div style={{ marginBottom: compact ? 12 : 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13.5, fontWeight: 800, color: NBE_COLORS.red, marginBottom: 5 }}>
                  <span>{hardwareCostLabel}</span>
                  <span>{hardwareCostDisplay}</span>
                </div>
                <div style={{ position: "relative", width: "100%", height: compact ? 32 : 36, backgroundColor: "#FFFFFF", border: `2px solid ${NBE_COLORS.red}`, overflow: "hidden" }}>
                  <div style={{ width: `${costPct.toFixed(1)}%`, height: "100%", overflow: "hidden", borderRight: costPct < 99.5 ? `2.5px solid ${NBE_COLORS.red}` : "none" }}>
                    <svg width={hatchFullW} height={compact ? 32 : 36} style={{ display: "block" }}>
                      {roughAssets.costPaths.map((p, idx) => (
                        <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 1 Bottom Loss Box */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: compact ? "10px 14px" : "14px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12, fontWeight: 800, letterSpacing: 1.3, color: NBE_COLORS.muted }}>
                  NET HARDWARE LOSS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 34 : 42, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 3 }}>
                  {netSubsidyDisplay}
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: compact ? 20 : 24, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 3 }}>
                  {cumulativeNote}
                </div>
              </div>
              <div style={{ paddingRight: 6, paddingTop: 4 }}>
                <RedPenWrap mode="circle" startFrame={startFrame + 12} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 34 : 42, fontWeight: 700, color: NBE_COLORS.ink, whiteSpace: "nowrap" }}>
                    {marginBadge}
                  </span>
                </RedPenWrap>
              </div>
            </div>
          </div>

          {/* ==================== CENTER LOCK-IN CONDUIT ==================== */}
          <div
            style={{
              display: "flex",
              flexDirection: compact ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              padding: compact ? "2px 0" : "0 4px",
              flexShrink: 0,
            }}
          >
            <svg width={compact ? 56 : 62} height={compact ? 46 : 56}>
              {roughAssets.arrowPaths.map((p, idx) => (
                <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
              ))}
            </svg>
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                border: `2.5px solid ${NBE_COLORS.red}`,
                padding: compact ? "6px 14px" : "10px 12px",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 12.5, fontWeight: 800, letterSpacing: 1.2, color: "#FFFFFF", whiteSpace: "nowrap" }}>
                {conduitTop}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 11, fontWeight: 800, color: NBE_COLORS.red, marginTop: 2, whiteSpace: "nowrap" }}>
                {conduitBottom}
              </div>
            </div>
          </div>

          {/* ==================== STAGE 2: RECURRING COHORT HARVEST ==================== */}
          <div
            style={{
              flex: compact ? undefined : 1.08,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "14px 16px" : "18px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: compact ? 10 : 14 }}>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 14, fontWeight: 800, letterSpacing: 1.3, color: NBE_COLORS.ink }}>
                  {harvestStageTitle}
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12, fontWeight: 800, backgroundColor: NBE_COLORS.red, color: "#FFFFFF", padding: "3px 9px" }}>
                  ~20% U.S. SHARE
                </span>
              </div>

              {/* Stream A: Fintech Tolls */}
              <div style={{ marginBottom: compact ? 10 : 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11.5 : 13, fontWeight: 800, color: NBE_COLORS.ink }}>
                    {streamALabel}
                  </span>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 15, fontWeight: 800, color: NBE_COLORS.red }}>
                    {streamAGpDisplay}
                  </span>
                </div>
                <div style={{ width: "100%", height: compact ? 22 : 26, backgroundColor: "#F2EFE8", border: `2px solid ${NBE_COLORS.ink}` }}>
                  <div style={{ width: `${Math.round(streamASharePct * barP)}%`, height: "100%", backgroundColor: NBE_COLORS.red }} />
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 11.5, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 3 }}>
                  {streamASub}
                </div>
              </div>

              {/* Stream B: SaaS Subscriptions */}
              <div style={{ marginBottom: compact ? 12 : 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11.5 : 13, fontWeight: 800, color: NBE_COLORS.ink }}>
                    {streamBLabel}
                  </span>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 15, fontWeight: 800, color: NBE_COLORS.ink }}>
                    {streamBGpDisplay}
                  </span>
                </div>
                <div style={{ width: "100%", height: compact ? 22 : 26, backgroundColor: "#F2EFE8", border: `2px solid ${NBE_COLORS.ink}` }}>
                  <div style={{ width: `${Math.round(streamBSharePct * barP)}%`, height: "100%", backgroundColor: NBE_COLORS.ink }} />
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 11.5, fontWeight: 700, color: NBE_COLORS.muted, marginTop: 3 }}>
                  {streamBSub}
                </div>
              </div>
            </div>

            {/* Combined Recurring Gross Profit Verdict Box */}
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                border: `2.5px solid ${NBE_COLORS.red}`,
                padding: compact ? "12px 16px" : "15px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 11.5, fontWeight: 800, letterSpacing: 1.3, color: "rgba(255,255,255,0.84)", marginBottom: 14 }}>
                  RECURRING GROSS PROFIT
                </div>
                <div style={{ paddingLeft: 4 }}>
                  <RedPenWrap mode="circle" startFrame={startFrame + 16} padX={16} padY={10} color={NBE_COLORS.red}>
                    <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 38 : 46, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, whiteSpace: "nowrap" }}>
                      {totalGpDisplay}
                    </span>
                  </RedPenWrap>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  border: "2px solid #FFFFFF",
                  padding: compact ? "6px 12px" : "8px 14px",
                  textAlign: "right",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 10.5, fontWeight: 800, letterSpacing: 1.2, color: "rgba(255,255,255,0.88)" }}>
                  COVERS BAIT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 26 : 30, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 2, whiteSpace: "nowrap" }}>
                  {paybackMultiplier}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Audit Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1.5px solid rgba(17,17,17,0.18)",
            marginTop: compact ? 10 : 14,
            paddingTop: compact ? 8 : 10,
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 10.5 : 13,
            fontWeight: 800,
            color: NBE_COLORS.muted,
            gap: 12,
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: NBE_COLORS.red, whiteSpace: "nowrap" }}>{footerRight}</span>
        </div>
      </div>
    </div>
  );
};
