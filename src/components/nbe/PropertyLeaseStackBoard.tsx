import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface LeaseStackTier {
  tierNum: string;
  label: string;
  ownerTag: string;
  detail: string;
  metric: string;
  isLandlord?: boolean;
}

export interface SiphonMarginRow {
  label: string;
  sublabel: string;
  pct: number;
  displayValue: string;
  isRed?: boolean;
}

export interface PropertyLeaseStackBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  conduitTop?: string;
  conduitBottom?: string;
  tiers?: LeaseStackTier[];
  siphonRows?: SiphonMarginRow[];
  floorLabel?: string;
  floorValue?: string;
  variableLabel?: string;
  variableValue?: string;
  outcomeLabel?: string;
  outcomeSub?: string;
  outcomeHero?: string;
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  topCutoutSrc?: string;
  bottomCutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_TIERS: LeaseStackTier[] = [
  {
    tierNum: "01",
    label: "BURGER OPERATIONS",
    ownerTag: "FRANCHISEE RISK",
    detail: "Beef, paper, crew payroll, taxes, insurance & repairs",
    metric: "85.3% COST DRAG",
  },
  {
    tierNum: "02",
    label: "BUILDING SHELL (20-YR LEASE)",
    ownerTag: "80% MCD OWNED",
    detail: "$37.7B buildings at historical cost · iron lease leverage",
    metric: "20-YR LOCK",
    isLandlord: true,
  },
  {
    tierNum: "03",
    label: "PRIME CORNER DIRT",
    ownerTag: "56% OWNED · 44% LEASED",
    detail: "$3.05B fixed floor (29%) + $7.40B sales-linked upside (71%)",
    metric: "$10.44B RENT",
    isLandlord: true,
  },
];

const COMPACT_TIERS: LeaseStackTier[] = [
  {
    tierNum: "01",
    label: "KITCHEN & PAYROLL RISK",
    ownerTag: "FRANCHISEE PAYS",
    detail: "Food, labor, taxes & maintenance",
    metric: "14.7% STORE",
  },
  {
    tierNum: "02",
    label: "BUILDING + CORNER LAND",
    ownerTag: "MCD LANDLORD LAYER",
    detail: "29% fixed floor + 71% gross-sales ratchet",
    metric: "$10.44B RENT",
    isLandlord: true,
  },
];

const DEFAULT_SIPHON_ROWS: SiphonMarginRow[] = [
  {
    label: "FRANCHISED LANDLORD ENGINE",
    sublabel: "$13.93B margin on $16.55B rent + royalties",
    pct: 84.2,
    displayValue: "84.2%",
    isRed: true,
  },
  {
    label: "CONSOLIDATED MCD OP MARGIN",
    sublabel: "$12.39B GAAP operating income",
    pct: 46.1,
    displayValue: "46.1%",
  },
  {
    label: "COMPANY-OWNED BURGER STORES",
    sublabel: "$1.42B margin on $9.69B food sales",
    pct: 14.7,
    displayValue: "14.7%",
  },
];

/**
 * EP23 Scoped 1-Bet R&D Prototype — `PropertyLeaseStackBoard`
 * Reusable 2-stage Architectural Cross-Section & Top-Line Siphon Ledger:
 *  - Stage 1 (3-Tier Property Lease Stack): Separates Franchisee Operating Risk (top) from Landlord Building
 *    Shell & Corner Dirt Foundation (bottom), plus Fixed Floor vs Sales-Linked Ratchet split bar.
 *  - Roughjs Signal Red Siphon Conduit ("TOP-LINE SIPHON", auto-rotates downward in compact 9:16).
 *  - Stage 2 (Gross-Sales Priority & Margin Chasm): Animated roughjs hachure bars comparing Franchised
 *    Landlord Margin (84.2%) vs Consolidated (46.1%) vs Company Burger Kitchens (14.7%), anchored by an
 *    obsidian verdict strip with DOM-anchored RedPenWrap circle KPI and spring-slammed stamp.
 * Strict Forensic Receipt palette (zero 2D gold, zero cyanotype blue, zero CSS blur), 16:9 & compact 9:16.
 */
export const PropertyLeaseStackBoard: React.FC<PropertyLeaseStackBoardProps> = ({
  sourceTag = "MCDONALD'S CORP FY2025 FORM 10-K (PP. 14, 20, 52–53)",
  modelBadge = "LANDLORD LEASE STACK",
  headline = "HOW A 20-YEAR LEASE *SIPHONS* GROSS SALES FIRST",
  leftStageTitle = "STAGE 1 · 3-TIER PROPERTY LEASE STACK",
  rightStageTitle = "STAGE 2 · TOP-LINE MARGIN CHASM (FY2025)",
  conduitTop = "TOP-LINE",
  conduitBottom = "SIPHON",
  tiers,
  siphonRows = DEFAULT_SIPHON_ROWS,
  floorLabel = "FIXED FLOOR (29%)",
  floorValue = "$3.05B",
  variableLabel = "SALES-LINKED UPSIDE (71%)",
  variableValue = "$7.40B",
  outcomeLabel = "FRANCHISED SHARE OF RESTAURANT PROFIT DOLLARS",
  outcomeSub = "$13.93B franchised vs $1.42B company-owned — before beef or payroll",
  outcomeHero = "90.7%",
  stampLabel = "TOP-LINE FIRST",
  footerLeft = "SOURCE: MCD FY2025 10-K (ACC. 0000063908-26-000035)",
  footerRight = "22,570 CONVENTIONAL RENT STORES · ~11.1% RENT + ~4.6% ROYALTY",
  topCutoutSrc = "media/nbe/burger_cutout.png",
  bottomCutoutSrc = "media/nbe/property_deed_cutout.png",
  startFrame = -24,
  stampFrame = 10,
  width = 1744,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  const resolvedTiers = tiers ?? (compact ? COMPACT_TIERS : DEFAULT_TIERS);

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

  const barMaxPx = compact ? 540 : 540;
  const barH = compact ? 26 : 32;

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const hArrow = gen.line(8, 34, 96, 34, { stroke: NBE_COLORS.red, strokeWidth: 4.5, roughness: 1.3, seed: 701 });
    const hHeadA = gen.line(74, 18, 96, 34, { stroke: NBE_COLORS.red, strokeWidth: 4.5, roughness: 1.2, seed: 702 });
    const hHeadB = gen.line(74, 50, 96, 34, { stroke: NBE_COLORS.red, strokeWidth: 4.5, roughness: 1.2, seed: 703 });
    const vArrow = gen.line(34, 6, 34, 54, { stroke: NBE_COLORS.red, strokeWidth: 4.2, roughness: 1.3, seed: 704 });
    const vHeadA = gen.line(18, 36, 34, 54, { stroke: NBE_COLORS.red, strokeWidth: 4.2, roughness: 1.2, seed: 705 });
    const vHeadB = gen.line(50, 36, 34, 54, { stroke: NBE_COLORS.red, strokeWidth: 4.2, roughness: 1.2, seed: 706 });

    const bars = siphonRows.map((row, idx) => {
      const bw = Math.max(36, Math.round((Math.min(100, row.pct) / 100) * barMaxPx));
      const rect = gen.rectangle(2, 2, bw, barH, {
        fill: row.isRed ? NBE_COLORS.red : NBE_COLORS.inkSoft,
        fillStyle: "hachure",
        hachureAngle: -42,
        hachureGap: row.isRed ? 5.5 : 8,
        fillWeight: row.isRed ? 3.4 : 2.4,
        stroke: row.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
        strokeWidth: row.isRed ? 2.8 : 2.0,
        roughness: 1.3,
        seed: 720 + idx * 17,
      });
      return { bw, paths: gen.toPaths(rect) };
    });

    const floorW = compact ? 190 : 210;
    const varW = compact ? 450 : 490;
    const floorRect = gen.rectangle(2, 2, floorW, 24, {
      fill: NBE_COLORS.ink,
      fillStyle: "solid",
      stroke: NBE_COLORS.ink,
      strokeWidth: 2,
      roughness: 1.0,
      seed: 760,
    });
    const varRect = gen.rectangle(floorW + 6, 2, varW, 24, {
      fill: NBE_COLORS.red,
      fillStyle: "hachure",
      hachureAngle: -38,
      hachureGap: 6,
      fillWeight: 3.2,
      stroke: NBE_COLORS.red,
      strokeWidth: 2.4,
      roughness: 1.2,
      seed: 761,
    });

    return {
      hArrow: [...gen.toPaths(hArrow), ...gen.toPaths(hHeadA), ...gen.toPaths(hHeadB)],
      vArrow: [...gen.toPaths(vArrow), ...gen.toPaths(vHeadA), ...gen.toPaths(vHeadB)],
      bars,
      floorPaths: gen.toPaths(floorRect),
      varPaths: gen.toPaths(varRect),
      splitTotalW: floorW + varW + 10,
    };
  }, [siphonRows, barMaxPx, barH, compact]);

  const pulseScale = 1 + Math.sin(frame * 0.06) * 0.006;

  return (
    <div
      data-property-lease-stack="true"
      style={{
        width,
        boxSizing: "border-box",
        backgroundColor: NBE_COLORS.receipt,
        border: `4px solid ${NBE_COLORS.ink}`,
        borderTop: `10px solid ${NBE_COLORS.red}`,
        padding: compact ? "20px 22px 18px 22px" : "24px 32px 22px 32px",
        boxShadow: "0 24px 56px rgba(17,17,17,0.22)",
        position: "relative",
        transform: `translateY(${((1 - enterP) * 20).toFixed(1)}px) scale(${(0.97 + enterP * 0.03).toFixed(4)})`,
        opacity: Math.min(1, enterP * 1.9),
      }}
    >
      {/* Spring-slammed forensic stamp cleanly anchored in top-right header gutter */}
      <div
        style={{
          position: "absolute",
          top: compact ? 14 : 18,
          right: compact ? 20 : 30,
          border: `3.5px solid ${NBE_COLORS.red}`,
          backgroundColor: "rgba(253,253,251,0.96)",
          padding: compact ? "4px 12px" : "6px 16px",
          transform: `rotate(-3.2deg) scale(${(1.18 - stampP * 0.18).toFixed(3)})`,
          opacity: Math.min(1, stampP * 1.9),
          boxShadow: "0 10px 20px rgba(215,38,30,0.16)",
          zIndex: 12,
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: compact ? 20 : 24,
            fontWeight: 700,
            letterSpacing: 1.6,
            color: NBE_COLORS.red,
            whiteSpace: "nowrap",
          }}
        >
          {stampLabel}
        </span>
      </div>

      {/* Top Metadata Strip */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: compact ? 6 : 8, paddingRight: compact ? 160 : 230 }}>
        <span
          style={{
            backgroundColor: NBE_COLORS.ink,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 11 : 12,
            fontWeight: 800,
            letterSpacing: 1.6,
            padding: "4px 10px",
            whiteSpace: "nowrap",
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
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {sourceTag}
        </span>
      </div>

      {/* Kinetic Editorial Headline */}
      <EditorialHeadlineReveal
        text={headline}
        startFrame={startFrame < 0 ? -10 : 0}
        fontSize={compact ? 30 : 38}
        color={NBE_COLORS.ink}
        italicColor={NBE_COLORS.red}
        lineHeight={1.06}
        style={{ paddingRight: compact ? 160 : 230, marginBottom: compact ? 14 : 18 }}
      />

      {/* Main 2-Stage Body */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 12 : 16,
        }}
      >
        {/* STAGE 1 — Architectural Property Lease Stack */}
        <div
          style={{
            flex: compact ? "none" : "1.06",
            backgroundColor: NBE_COLORS.paper,
            border: `2.5px solid ${NBE_COLORS.ink}`,
            padding: compact ? "14px 16px" : "16px 20px",
            display: "flex",
            flexDirection: "column",
            gap: compact ? 10 : 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.ink }}>
              {leftStageTitle}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Img src={staticFile(topCutoutSrc)} style={{ width: compact ? 38 : 46, height: compact ? 34 : 40, objectFit: "contain" }} />
              <Img src={staticFile(bottomCutoutSrc)} style={{ width: compact ? 38 : 46, height: compact ? 34 : 40, objectFit: "contain" }} />
            </div>
          </div>

          {/* 3-Tier Cross-Section Slabs */}
          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 10 }}>
            {resolvedTiers.map((tier, idx) => {
              const tStart = startFrame < 0 ? -40 : 6 + idx * 10;
              const tp = spring({
                frame: Math.max(0, frame - tStart),
                fps,
                config: { damping: 16, stiffness: 210, mass: 0.78 },
              });
              const isRedSlab = idx === resolvedTiers.length - 1;
              const borderCol = isRedSlab ? NBE_COLORS.red : tier.isLandlord ? NBE_COLORS.ink : "#9A9A93";
              const bgCol = isRedSlab ? "rgba(215,38,30,0.08)" : tier.isLandlord ? "#FFFFFF" : "#F3F2EC";

              return (
                <div
                  key={tier.tierNum}
                  style={{
                    backgroundColor: bgCol,
                    border: `2.5px solid ${borderCol}`,
                    borderLeft: `9px solid ${borderCol}`,
                    padding: compact ? "9px 12px" : "11px 15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    transform: `translateX(${((1 - tp) * -18).toFixed(1)}px)`,
                    opacity: Math.min(1, tp * 1.8),
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: 11,
                          fontWeight: 800,
                          color: "#FFFFFF",
                          backgroundColor: isRedSlab ? NBE_COLORS.red : NBE_COLORS.ink,
                          padding: "2px 6px",
                        }}
                      >
                        {tier.tierNum}
                      </span>
                      <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 18 : 21, fontWeight: 700, color: NBE_COLORS.ink, letterSpacing: 0.4 }}>
                        {tier.label}
                      </span>
                      <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 800, color: isRedSlab ? NBE_COLORS.red : NBE_COLORS.muted }}>
                        · {tier.ownerTag}
                      </span>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13 : 14, fontWeight: 600, color: "#3A3A36", marginTop: 4 }}>
                      {tier.detail}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: compact ? 14 : 16,
                      fontWeight: 800,
                      color: isRedSlab ? NBE_COLORS.red : NBE_COLORS.ink,
                      whiteSpace: "nowrap",
                      paddingLeft: 8,
                    }}
                  >
                    {tier.metric}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fixed Floor vs Sales-Linked Ratchet Split Bar */}
          <div style={{ borderTop: "1.5px dashed #C6C6C1", paddingTop: compact ? 8 : 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12, fontWeight: 800, marginBottom: 6 }}>
              <span style={{ color: NBE_COLORS.ink }}>{floorLabel}: {floorValue}</span>
              <span style={{ color: NBE_COLORS.red }}>{variableLabel}: {variableValue}</span>
            </div>
            <svg width="100%" height={30} viewBox={`0 0 ${roughAssets.splitTotalW} 30`} preserveAspectRatio="none">
              {roughAssets.floorPaths.map((p, i) => (
                <path key={`fl-${i}`} d={p.d} fill={p.fill} stroke={p.stroke} strokeWidth={p.strokeWidth} />
              ))}
              {roughAssets.varPaths.map((p, i) => (
                <path key={`vr-${i}`} d={p.d} fill={p.fill} stroke={p.stroke} strokeWidth={p.strokeWidth} />
              ))}
            </svg>
          </div>
        </div>

        {/* CENTER CONDUIT */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "row" : "column",
            alignItems: "center",
            justifyContent: "center",
            gap: compact ? 12 : 6,
            padding: compact ? "2px 0" : "0 4px",
            minWidth: compact ? undefined : 112,
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.red }}>
            {conduitTop}
          </span>
          {compact ? (
            <svg width={68} height={60} viewBox="0 0 68 60">
              {roughAssets.vArrow.map((p, i) => (
                <path key={`va-${i}`} d={p.d} fill="none" stroke={p.stroke} strokeWidth={p.strokeWidth} strokeLinecap="round" />
              ))}
            </svg>
          ) : (
            <svg width={104} height={68} viewBox="0 0 104 68">
              {roughAssets.hArrow.map((p, i) => (
                <path key={`ha-${i}`} d={p.d} fill="none" stroke={p.stroke} strokeWidth={p.strokeWidth} strokeLinecap="round" />
              ))}
            </svg>
          )}
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.ink }}>
            {conduitBottom}
          </span>
        </div>

        {/* STAGE 2 — Top-Line Priority & Margin Chasm */}
        <div
          style={{
            flex: compact ? "none" : "1.0",
            backgroundColor: NBE_COLORS.paper,
            border: `2.5px solid ${NBE_COLORS.ink}`,
            padding: compact ? "14px 16px" : "16px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 12 : 14,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.ink }}>
            {rightStageTitle}
          </div>

          {/* Hachure Margin Bars */}
          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 10 : 14 }}>
            {siphonRows.map((row, idx) => {
              const rStart = startFrame < 0 ? -40 : 12 + idx * 12;
              const bp =
                startFrame < 0
                  ? 1
                  : interpolate(frame, [rStart, rStart + 20], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.out(Easing.cubic),
                    });
              const draw = roughAssets.bars[idx];
              return (
                <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 17 : 20, fontWeight: 700, color: row.isRed ? NBE_COLORS.red : NBE_COLORS.ink, letterSpacing: 0.4 }}>
                      {row.label}
                    </span>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 19 : 22, fontWeight: 800, color: row.isRed ? NBE_COLORS.red : NBE_COLORS.ink }}>
                      {row.displayValue}
                    </span>
                  </div>
                  <div style={{ width: "100%", height: barH + 6, overflow: "hidden", backgroundColor: "#ECEAE2", border: "1.5px solid #D4D2C9" }}>
                    <div style={{ width: `${(bp * 100).toFixed(1)}%`, height: "100%", overflow: "hidden" }}>
                      <svg width={barMaxPx + 10} height={barH + 6} viewBox={`0 0 ${barMaxPx + 10} ${barH + 6}`}>
                        {draw.paths.map((p, pi) => (
                          <path key={`b-${idx}-${pi}`} d={p.d} fill={p.fill} stroke={p.stroke} strokeWidth={p.strokeWidth} />
                        ))}
                      </svg>
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12, fontWeight: 600, color: NBE_COLORS.muted }}>
                    {row.sublabel}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Obsidian Outcome Strip with DOM-anchored RedPenWrap circle */}
          <div
            style={{
              backgroundColor: NBE_COLORS.ink,
              color: "#FFFFFF",
              borderLeft: `8px solid ${NBE_COLORS.red}`,
              padding: compact ? "12px 16px" : "14px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              transform: `scale(${pulseScale.toFixed(4)})`,
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12, fontWeight: 800, letterSpacing: 1.4, color: "rgba(255,255,255,0.78)" }}>
                {outcomeLabel}
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13 : 14, fontWeight: 600, color: "#FFFFFF", marginTop: 4, lineHeight: 1.25 }}>
                {outcomeSub}
              </div>
            </div>
            <div style={{ paddingRight: 10, paddingTop: 4, paddingBottom: 4, flexShrink: 0 }}>
              <RedPenWrap mode="circle" startFrame={startFrame < 0 ? -30 : 28} padX={16} padY={10} seed={790}>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 42 : 52, fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>
                  {outcomeHero}
                </span>
              </RedPenWrap>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div
        style={{
          marginTop: compact ? 10 : 14,
          paddingTop: compact ? 8 : 10,
          borderTop: "2px solid #D4D2C9",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 10 : 12,
          fontWeight: 700,
          letterSpacing: 0.9,
          color: NBE_COLORS.muted,
          gap: 12,
        }}
      >
        <span>{footerLeft}</span>
        <span style={{ color: NBE_COLORS.ink }}>{footerRight}</span>
      </div>
    </div>
  );
};
