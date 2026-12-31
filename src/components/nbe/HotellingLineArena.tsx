import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface HotellingLineArenaProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  optimalLabel?: string;
  nashLabel?: string;
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  leftStoreCutout?: string;
  rightStoreCutout?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const MILE_TICKS = ["0.00 MI", "0.25 MI", "0.50 MI", "0.75 MI", "1.00 MI"];

/**
 * Promoted Shared Component (EP16 Gate B R2 `96/100`, `PROMOTE`) — `HotellingLineArena`
 * Interactive 2-stage spatial duopoly equilibrium exhibit (Hotelling, March 1929, Economic Journal 39(153):41-57):
 *  - Track A (Socially Optimal Planner Split: 0.25 mi & 0.75 mi -> 50%/50% share, 0.125-mi avg walk)
 *  - Roughjs Signal Red inward-leapfrog conduit ("SELFISH INWARD SLIDE -> +0 EXTRA SALES")
 *  - Track B (Nash Equilibrium Cluster: 0.50 mi & 0.50 mi -> still 50%/50% share, 0.250-mi avg walk = 2.0x wasted travel!)
 * Zero 2D gold; spring-slammed rubber audit stamp cleanly above top border; full 16:9 & compact 9:16 SAFE_9X16 support.
 */
export const HotellingLineArena: React.FC<HotellingLineArenaProps> = ({
  sourceTag = "HAROLD HOTELLING (MARCH 1929) · THE ECONOMIC JOURNAL VOL. 39, PP. 41–57",
  modelBadge = "1.0-MILE LINEAR MARKET",
  headline = "WHY RATIONAL RIVALS ABANDON FAIR SPACING TO CROWD DEAD CENTER",
  optimalLabel = "STAGE A · SOCIALLY OPTIMAL SPLIT (1/4 & 3/4 MILE)",
  nashLabel = "STAGE B · SELFISH NASH CLUSTER (LOCKED AT 1/2 MILE)",
  stampLabel = "2.0× WASTED DRIVE",
  footerLeft = "BOTH LAYOUTS SPLIT MARKET SHARE 50% / 50% — ZERO EXTRA CUPS SOLD",
  footerRight = "MAX EDGE TRIP: 0.25 MI → 0.50 MI",
  leftStoreCutout = "media/nbe/red_storefront_cutout.png",
  rightStoreCutout = "media/nbe/blue_storefront_cutout.png",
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

  const slideP = interpolate(local, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  const redNashPct = interpolate(slideP, [0, 1], [25, 46.5]);
  const blueNashPct = interpolate(slideP, [0, 1], [75, 53.5]);

  const trackW = compact ? width - 56 : width - 410;
  const desertW = Math.round(trackW * 0.24);

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const desertBox = gen.rectangle(2, 2, Math.max(40, desertW - 4), compact ? 38 : 44, {
      fill: NBE_COLORS.redWash,
      fillStyle: "hachure",
      hachureAngle: -45,
      hachureGap: 8,
      fillWeight: 2.2,
      stroke: NBE_COLORS.red,
      strokeWidth: 2.2,
      roughness: 1.15,
      seed: 19,
    });
    const arrowPoly = gen.polygon(
      [
        [18, 4],
        [34, 4],
        [34, 24],
        [46, 24],
        [26, 44],
        [6, 24],
        [18, 24],
      ],
      {
        fill: NBE_COLORS.red,
        fillStyle: "solid",
        stroke: NBE_COLORS.ink,
        strokeWidth: 2.4,
        roughness: 1.05,
        seed: 29,
      },
    );
    return {
      desertPaths: gen.toPaths(desertBox),
      arrowPaths: gen.toPaths(arrowPoly),
    };
  }, [desertW, compact]);

  const renderTrackRow = (
    isNash: boolean,
    label: string,
    leftPosPct: number,
    rightPosPct: number,
    avgWalk: string,
    subMetric: string,
  ) => (
    <div
      style={{
        backgroundColor: isNash ? "#FFF8F7" : "#FFFFFF",
        border: `2.5px solid ${isNash ? NBE_COLORS.red : NBE_COLORS.ink}`,
        padding: compact ? "14px 16px" : "18px 24px",
        display: "flex",
        flexDirection: compact ? "column" : "row",
        alignItems: compact ? "stretch" : "center",
        justifyContent: "space-between",
        gap: compact ? 14 : 26,
      }}
    >
      {/* Left Linear Market Strip */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: compact ? 10 : 14,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 13 : 15,
              fontWeight: 800,
              letterSpacing: 1.3,
              color: isNash ? NBE_COLORS.red : NBE_COLORS.ink,
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 13.5,
              fontWeight: 800,
              backgroundColor: NBE_COLORS.ink,
              color: "#FFFFFF",
              padding: "3px 10px",
            }}
          >
            SHARE: 50% RED · 50% BLUE
          </span>
        </div>

        {/* 1-Mile Boardwalk Bar */}
        <div
          style={{
            position: "relative",
            height: compact ? 64 : 76,
            backgroundColor: "#F4F2EC",
            border: `2.5px solid ${NBE_COLORS.ink}`,
            overflow: "visible",
          }}
        >
          {/* 50% Midline Divider */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              borderLeft: `2.5px dashed ${NBE_COLORS.ink}`,
              zIndex: 2,
            }}
          />

          {/* Stranded Outer Desert Cross-Hatch on Nash Row */}
          {isNash && (
            <>
              <svg
                width={desertW}
                height={compact ? 42 : 48}
                style={{ position: "absolute", left: 6, top: compact ? 10 : 13, zIndex: 1 }}
              >
                {roughAssets.desertPaths.map((p, idx) => (
                  <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
                ))}
              </svg>
              <svg
                width={desertW}
                height={compact ? 42 : 48}
                style={{ position: "absolute", right: 6, top: compact ? 10 : 13, zIndex: 1 }}
              >
                {roughAssets.desertPaths.map((p, idx) => (
                  <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
                ))}
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  top: 4,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 10 : 11,
                  fontWeight: 800,
                  color: NBE_COLORS.red,
                  backgroundColor: "rgba(255,255,255,0.92)",
                  padding: "1px 6px",
                  zIndex: 3,
                }}
              >
                STRANDED EDGE
              </div>
              <div
                style={{
                  position: "absolute",
                  right: 12,
                  top: 4,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 10 : 11,
                  fontWeight: 800,
                  color: NBE_COLORS.red,
                  backgroundColor: "rgba(255,255,255,0.92)",
                  padding: "1px 6px",
                  zIndex: 3,
                }}
              >
                STRANDED EDGE
              </div>
            </>
          )}

          {/* Store A (Signal Red) Pin */}
          <div
            style={{
              position: "absolute",
              left: `${leftPosPct.toFixed(2)}%`,
              top: "50%",
              transform: "translate(-50%, -50%)",
              display: "flex",
              alignItems: "center",
              gap: 6,
              backgroundColor: NBE_COLORS.red,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "4px 9px" : "5px 12px",
              boxShadow: "0 8px 16px rgba(17,17,17,0.22)",
              zIndex: 5,
            }}
          >
            <Img
              src={staticFile(leftStoreCutout)}
              style={{ width: compact ? 24 : 30, height: compact ? 24 : 30, objectFit: "contain" }}
            />
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, color: "#FFFFFF" }}>
              A
            </span>
          </div>

          {/* Store B (Rival Ink/Slate) Pin */}
          <div
            style={{
              position: "absolute",
              left: `${rightPosPct.toFixed(2)}%`,
              top: "50%",
              transform: "translate(-50%, -50%)",
              display: "flex",
              alignItems: "center",
              gap: 6,
              backgroundColor: NBE_COLORS.ink,
              border: "2.5px solid #FFFFFF",
              outline: `2px solid ${NBE_COLORS.ink}`,
              padding: compact ? "4px 9px" : "5px 12px",
              boxShadow: "0 8px 16px rgba(17,17,17,0.22)",
              zIndex: 5,
            }}
          >
            <Img
              src={staticFile(rightStoreCutout)}
              style={{ width: compact ? 24 : 30, height: compact ? 24 : 30, objectFit: "contain" }}
            />
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 12 : 13, fontWeight: 800, color: "#FFFFFF" }}>
              B
            </span>
          </div>
        </div>

        {/* Mile Ruler Ticks */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          {MILE_TICKS.map((t) => (
            <span key={t} style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12, fontWeight: 700, color: NBE_COLORS.muted }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Right Travel Cost KPI Box */}
      <div
        style={{
          width: compact ? "100%" : 316,
          flexShrink: 0,
          backgroundColor: isNash ? NBE_COLORS.ink : "#F5F3EC",
          border: `2.5px solid ${isNash ? NBE_COLORS.red : NBE_COLORS.ink}`,
          padding: compact ? "12px 24px" : "16px 24px",
          display: "flex",
          flexDirection: compact ? "row" : "column",
          alignItems: compact ? "center" : "flex-start",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: compact ? 2 : 0 }}>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 12.5,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: isNash ? "rgba(255,255,255,0.86)" : NBE_COLORS.muted,
              marginBottom: compact ? 0 : 28,
            }}
          >
            AVG CUSTOMER TRIP
          </div>
          {compact && (
            <span
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 25,
                fontWeight: 700,
                color: isNash ? NBE_COLORS.red : NBE_COLORS.muted,
                whiteSpace: "nowrap",
              }}
            >
              {subMetric}
            </span>
          )}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: compact ? "flex-end" : "flex-start",
            paddingRight: compact ? 8 : 0,
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: compact ? 40 : 48,
              fontWeight: 700,
              lineHeight: 0.96,
              color: isNash ? "#FFFFFF" : NBE_COLORS.ink,
              whiteSpace: "nowrap",
            }}
          >
            {isNash ? (
              <RedPenWrap mode="circle" startFrame={startFrame + 14} padX={15} padY={10} color={NBE_COLORS.red}>
                <span style={{ whiteSpace: "nowrap" }}>{avgWalk}</span>
              </RedPenWrap>
            ) : (
              <span style={{ whiteSpace: "nowrap" }}>{avgWalk}</span>
            )}
          </div>
          {!compact && (
            <span
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 26,
                fontWeight: 700,
                color: isNash ? NBE_COLORS.red : NBE_COLORS.muted,
                marginTop: isNash ? 16 : 8,
                whiteSpace: "nowrap",
              }}
            >
              {subMetric}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: "relative",
        width,
        paddingTop: compact ? 26 : 32,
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
          transform: `rotate(-2.2deg) scale(${(1.18 - stampP * 0.18).toFixed(3)})`,
          opacity: Math.min(1, stampP * 1.8),
          zIndex: 12,
        }}
      >
        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 13 : 15, fontWeight: 800, letterSpacing: 1.7, color: "#FFFFFF", whiteSpace: "nowrap" }}>
          {stampLabel}
        </span>
      </div>

      {/* Main Outer Forensic Exhibit Card */}
      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `11px solid ${NBE_COLORS.red}`,
          padding: compact ? "16px 20px" : "22px 32px",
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
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 13.5, fontWeight: 800, letterSpacing: 1.4, color: NBE_COLORS.red }}>
            {sourceTag}
          </span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 13, fontWeight: 800, color: NBE_COLORS.muted, whiteSpace: "nowrap" }}>
            {modelBadge}
          </span>
        </div>

        {/* Exhibit Title */}
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: compact ? 30 : 40,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 1.02,
            marginBottom: compact ? 12 : 16,
          }}
        >
          {headline}
        </div>

        {/* Stage A: Socially Optimal Split */}
        {renderTrackRow(false, optimalLabel, 25, 75, "0.125 MI", "optimal")}

        {/* Mid Transfer Conduit: Selfish Inward Leapfrog */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            margin: compact ? "8px 0" : "10px 0",
          }}
        >
          <svg width={52} height={48}>
            {roughAssets.arrowPaths.map((p, idx) => (
              <path key={idx} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
            ))}
          </svg>
          <div
            style={{
              backgroundColor: NBE_COLORS.ink,
              borderLeft: `6px solid ${NBE_COLORS.red}`,
              padding: compact ? "5px 12px" : "6px 18px",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 11.5 : 13.5,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: "#FFFFFF",
            }}
          >
            EACH VENDOR LEAPFROGS INWARD TO STEAL THE MIDDLE → BOTH LOCK AT 0.50 MI
          </div>
        </div>

        {/* Stage B: Nash Equilibrium Dead-Center Cluster */}
        {renderTrackRow(true, nashLabel, redNashPct, blueNashPct, "0.250 MI", "2.0× walk!")}

        {/* Bottom Audit Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1.5px solid rgba(17,17,17,0.18)",
            marginTop: compact ? 12 : 14,
            paddingTop: compact ? 8 : 10,
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 11 : 13,
            fontWeight: 800,
            color: NBE_COLORS.muted,
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: NBE_COLORS.red }}>{footerRight}</span>
        </div>
      </div>
    </div>
  );
};
