import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface SeigniorageRegimeRow {
  code: string;
  regime: string;
  mechanism: string;
  metricDisplay: string;
  statusBadge: string;
  isWinner?: boolean;
}

export interface SeigniorageFloorLedgerProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  peakLabel?: string;
  peakDisplay?: string;
  peakSub?: string;
  floorLabel?: string;
  floorDisplay?: string;
  floorSub?: string;
  floorPct?: number;
  peakBarLabel?: string;
  floorBarChip?: string;
  hatchBarLabel?: string;
  spreadDisplay?: string;
  spreadCaption?: string;
  spreadSub?: string;
  conduitTop?: string;
  conduitBottom?: string;
  regimes?: SeigniorageRegimeRow[];
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  cutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_REGIMES: SeigniorageRegimeRow[] = [
  {
    code: "01 · WEIMAR / ZIMBABWE",
    regime: "State central bank adds extra zeros",
    mechanism: "100T bills cost $0.03 to print — profit never hits zero",
    metricDisplay: "∞ ZEROS",
    statusBadge: "HYPER",
  },
  {
    code: "02 · CROWD CAP (MUBARAK 2002)",
    regime: "Shoppers reject any note > 1,000 SOS",
    mechanism: "Printers forced to copy familiar 1990 face plate only",
    metricDisplay: "1,000 MAX",
    statusBadge: "CAPPED",
  },
  {
    code: "03 · MARGIN COLLAPSE (1991–2008)",
    regime: "~481B clones flood market value down",
    mechanism: "$0.30/note slides straight onto $0.03 paper/ink/freight",
    metricDisplay: "+$0.00",
    statusBadge: "AT FLOOR",
  },
  {
    code: "04 · COMMODITY FLOOR EQUILIBRIUM",
    regime: "Fiat note behaves like gold-mining floor",
    mechanism: "Private presses halt the instant print cost = value",
    metricDisplay: "$0.03 LOCK",
    statusBadge: "STABLE",
    isWinner: true,
  },
];

/**
 * EP19 Scoped 1-Bet R&D Prototype — `SeigniorageFloorLedger`
 * Forensic 2-stage Fiat-to-Commodity Equilibrium Exhibit:
 *  - Stage 1 (Seigniorage Squeeze Bar): Market value ($0.30 in 1991) collapsing onto fixed $0.03
 *    cotton-paper/ink/freight production floor with roughjs Signal Red cross-hachure seigniorage spread
 *    shrinking from +$0.27 (90% margin) -> $0.00 (0% margin) + DOM-anchored RedPenWrap circle.
 *  - Roughjs Signal Red Denomination-Cap Conduit ("CROWD CAP: 1,000 MAX", auto-rotates downward in compact 9:16).
 *  - Stage 2 (Hyperinflation vs. Commodity-Floor Matrix): 4-row forensic ledger proving why unconstrained
 *    zero-adding explodes while crowd-capped private forging stops cold at $0.03 + spring-slammed rubber stamp.
 * Strict Forensic Receipt palette (zero 2D gold), full 16:9 and compact 9:16 SAFE_9X16 support.
 */
export const SeigniorageFloorLedger: React.FC<SeigniorageFloorLedgerProps> = ({
  sourceTag = "LUTHER (2015, PUBLIC CHOICE) · MUBARAK (2002) · SYMES (2006) · IMF (2017)",
  modelBadge = "SEIGNIORAGE FLOOR AUDIT",
  headline = "CROWD-CAPPED COUNTERFEITERS HIT A HARD $0.03 COTTON-PAPER FLOOR — AND STOPPED COLD",
  leftStageTitle = "STAGE 1 · SEIGNIORAGE PROFIT SQUEEZE (1991 -> 2008)",
  rightStageTitle = "STAGE 2 · WHY PRIVATE FORGERS DIDN'T TRIGGER ZIMBABWE",
  peakLabel = "1991 Market Value · 1,000 SOS Note",
  peakDisplay = "$0.30",
  peakSub = "3,470 SOS / USD — early importers earned +$0.27 (90% margin)",
  floorLabel = "Fixed Print + Cotton Paper + Air Freight Cost",
  floorDisplay = "$0.03",
  floorSub = "Hard physical marginal cost (~33,000 SOS / USD floor by 2008)",
  floorPct = 11,
  peakBarLabel = "1991 INITIAL VALUE · 100% BASELINE",
  floorBarChip = "$0.03",
  hatchBarLabel = "+$0.27 SEIGNIORAGE SQUEEZED -> $0.00",
  spreadDisplay = "$0.00",
  spreadCaption = "NET SEIGNIORAGE PROFIT AT $0.03 FLOOR",
  spreadSub = "Print cost ($0.03) = street value ($0.03) · smaller bills vanished",
  conduitTop = "CROWD CAP",
  conduitBottom = "1,000 MAX",
  regimes = DEFAULT_REGIMES,
  stampLabel = "PRINTING HALTED",
  footerLeft = "SOURCES: LUTHER & WHITE (2016) · LUTHER (2015) · MUBARAK (2002) · IMF ARTICLE IV",
  footerRight = "1991 MARGIN: 90% · 2008 MARGIN: 0%",
  cutoutSrc = "media/nbe/shilling_note_cutout.png",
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

  const peakPct = Math.max(12, Math.min(100, 100 * barP));
  const costPct = Math.max(10, Math.min(20, floorPct));
  const profitGapPct = Math.max(0, Math.min(100 - costPct, (100 - costPct) * barP));

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const seigniorageHatch = gen.rectangle(2, 2, 820, compact ? 26 : 30, {
      fill: NBE_COLORS.redWash,
      fillStyle: "hachure",
      hachureAngle: -45,
      hachureGap: 7,
      fillWeight: 2.3,
      stroke: "none",
      strokeWidth: 0,
      roughness: 1.1,
      seed: 31,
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
        seed: 53,
      },
    );
    return {
      hatchPaths: gen.toPaths(seigniorageHatch),
      arrowPaths: gen.toPaths(arrowShape),
    };
  }, [compact]);

  const rowsToShow = compact ? regimes.slice(0, 3) : regimes;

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

      {/* Main Archival Receipt Sheet */}
      <div
        style={{
          position: "relative",
          backgroundColor: NBE_COLORS.receipt,
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: compact ? "18px 20px 16px 20px" : "24px 32px 22px 32px",
          boxShadow: "0 26px 56px rgba(17,17,17,0.20)",
          boxSizing: "border-box",
        }}
      >
        {/* Top Metadata Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14,
            borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
            paddingBottom: compact ? 8 : 12,
            marginBottom: compact ? 10 : 16,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 10.5 : 13.5,
              fontWeight: 800,
              letterSpacing: compact ? 0.8 : 1.4,
              color: NBE_COLORS.red,
              whiteSpace: "nowrap",
            }}
          >
            {compact ? "LUTHER (2015) · MUBARAK (2002) · IMF (2017)" : sourceTag}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 11 : 13,
              fontWeight: 800,
              letterSpacing: 1.6,
              color: "#FFFFFF",
              backgroundColor: NBE_COLORS.ink,
              padding: compact ? "3px 9px" : "4px 12px",
              flexShrink: 0,
            }}
          >
            {modelBadge}
          </span>
        </div>

        {/* Headline Row */}
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: compact ? 30 : 42,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 1.02,
            letterSpacing: -0.3,
            marginBottom: compact ? 12 : 18,
          }}
        >
          {headline}
        </div>

        {/* 2-Stage Split Architecture (Row on 16:9, Stacked on 9:16) */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "column" : "row",
            alignItems: "stretch",
            gap: compact ? 12 : 20,
          }}
        >
          {/* STAGE 1: Seigniorage Squeeze Bar + Physical Floor */}
          <div
            style={{
              flex: compact ? undefined : 0.96,
              backgroundColor: NBE_COLORS.paper,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "14px 16px" : "18px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: compact ? 10 : 14,
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 12 : 13.5,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.ink,
                }}
              >
                {leftStageTitle}
              </span>
              {cutoutSrc && (
                <Img
                  src={staticFile(cutoutSrc)}
                  style={{
                    width: compact ? 64 : 88,
                    height: compact ? 38 : 50,
                    objectFit: "contain",
                    filter: "drop-shadow(0 6px 10px rgba(17,17,17,0.22))",
                  }}
                />
              )}
            </div>

            {/* Bar A: 1991 Market Value ($0.30) */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 14 : 17, fontWeight: 700, color: NBE_COLORS.ink }}>
                  {peakLabel}
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 16 : 20, fontWeight: 800, color: NBE_COLORS.ink }}>
                  {peakDisplay}
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: compact ? 26 : 32,
                  backgroundColor: "rgba(17,17,17,0.08)",
                  border: `2px solid ${NBE_COLORS.ink}`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${peakPct.toFixed(1)}%`,
                    backgroundColor: NBE_COLORS.ink,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 10,
                  }}
                >
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12.5, fontWeight: 700, color: "#FFFFFF", whiteSpace: "nowrap" }}>
                    {peakBarLabel}
                  </span>
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12.5, color: NBE_COLORS.muted, marginTop: 4 }}>
                {peakSub}
              </div>
            </div>

            {/* Bar B: Fixed Physical Print/Mint Cost + Squeezed Seigniorage Hatch */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 14 : 17, fontWeight: 700, color: NBE_COLORS.red }}>
                  {floorLabel}
                </span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 16 : 20, fontWeight: 800, color: NBE_COLORS.red }}>
                  {floorDisplay}
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: compact ? 30 : 34,
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${NBE_COLORS.red}`,
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                }}
              >
                {/* Solid Physical Cost Block */}
                <div
                  style={{
                    width: `${costPct}%`,
                    height: "100%",
                    backgroundColor: NBE_COLORS.red,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12.5, fontWeight: 800, color: "#FFFFFF" }}>
                    {floorBarChip}
                  </span>
                </div>
                {/* Roughjs Signal Red Cross-Hachure = Squeezed Seigniorage Margin */}
                <div style={{ position: "relative", width: `${profitGapPct.toFixed(1)}%`, height: "100%", overflow: "hidden" }}>
                  <svg
                    width={824}
                    height={compact ? 30 : 34}
                    viewBox={`0 0 824 ${compact ? 30 : 34}`}
                    style={{ position: "absolute", left: 0, top: 0 }}
                  >
                    {roughAssets.hatchPaths.map((p, idx) => (
                      <path
                        key={idx}
                        d={p.d}
                        fill="none"
                        stroke={NBE_COLORS.red}
                        strokeWidth={p.strokeWidth || 2.1}
                        opacity={0.78}
                      />
                    ))}
                  </svg>
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "0 8px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 11 : 12.5,
                        fontWeight: 800,
                        color: NBE_COLORS.ink,
                        backgroundColor: "rgba(253,253,251,0.92)",
                        padding: "2px 8px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {hatchBarLabel}
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12.5, color: NBE_COLORS.muted, marginTop: 4 }}>
                {floorSub}
              </div>
            </div>

            {/* Bottom Stage-1 Equilibrium Callout w/ DOM-anchored RedPenWrap circle */}
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `7px solid ${NBE_COLORS.red}`,
                padding: compact ? "10px 14px" : "12px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11 : 12.5, fontWeight: 800, letterSpacing: 1.4, color: "rgba(255,255,255,0.84)" }}>
                  {spreadCaption}
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 12.5 : 14.5, fontWeight: 600, color: "rgba(255,255,255,0.92)", marginTop: 3 }}>
                  {spreadSub}
                </div>
              </div>
              <div style={{ flexShrink: 0, padding: "4px 6px" }}>
                <RedPenWrap mode="circle" startFrame={Math.max(0, startFrame + 16)} padX={12} padY={10} color={NBE_COLORS.red} strokeWidth={4.5}>
                  <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 38 : 48, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95 }}>
                    {spreadDisplay}
                  </span>
                </RedPenWrap>
              </div>
            </div>
          </div>

          {/* CENTER CONDUIT: Roughjs Signal Red Denomination-Cap Arrow */}
          <div
            style={{
              width: compact ? "100%" : 114,
              flexShrink: 0,
              display: "flex",
              flexDirection: compact ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              gap: compact ? 12 : 8,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11.5 : 12.5,
                fontWeight: 800,
                letterSpacing: 1.2,
                color: "#FFFFFF",
                backgroundColor: NBE_COLORS.ink,
                padding: "4px 10px",
                textAlign: "center",
              }}
            >
              {conduitTop}
            </div>
            <svg width={compact ? 56 : 62} height={compact ? 42 : 56} viewBox={compact ? "0 0 56 42" : "0 0 62 56"}>
              {roughAssets.arrowPaths.map((p, idx) => (
                <path
                  key={idx}
                  d={p.d}
                  fill={p.fill === "none" ? "none" : p.fill}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth || 2.4}
                  strokeLinejoin="round"
                />
              ))}
            </svg>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11.5 : 12.5,
                fontWeight: 800,
                letterSpacing: 1.1,
                color: NBE_COLORS.red,
                textAlign: "center",
              }}
            >
              {conduitBottom}
            </div>
          </div>

          {/* STAGE 2: Hyperinflation vs. Commodity-Floor Matrix */}
          <div
            style={{
              flex: compact ? undefined : 1.16,
              backgroundColor: "#FFFFFF",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "12px 14px" : "16px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: compact ? 8 : 10,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 13.5,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: NBE_COLORS.ink,
                borderBottom: `1.5px dashed ${NBE_COLORS.ruleStrong}`,
                paddingBottom: 6,
              }}
            >
              {rightStageTitle}
            </div>

            {rowsToShow.map((row, idx) => {
              const rowP = interpolate(local, [4 + idx * 4, 16 + idx * 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              });
              const win = Boolean(row.isWinner);
              return (
                <div
                  key={row.code}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    backgroundColor: win ? "rgba(215, 38, 30, 0.08)" : idx % 2 === 0 ? NBE_COLORS.paper : "#FFFFFF",
                    border: win ? `2.5px solid ${NBE_COLORS.red}` : "1.5px solid rgba(17,17,17,0.16)",
                    borderLeft: `7px solid ${win ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: compact ? "8px 12px" : "10px 14px",
                    opacity: Math.min(1, rowP * 1.4),
                    transform: `translateX(${((1 - rowP) * 18).toFixed(1)}px)`,
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 11 : 12.5,
                          fontWeight: 800,
                          letterSpacing: 1.2,
                          color: win ? NBE_COLORS.red : NBE_COLORS.ink,
                        }}
                      >
                        {row.code}
                      </span>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: 10.5,
                          fontWeight: 800,
                          padding: "1px 7px",
                          backgroundColor: win ? NBE_COLORS.red : NBE_COLORS.ink,
                          color: "#FFFFFF",
                          letterSpacing: 1.1,
                        }}
                      >
                        {row.statusBadge}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: compact ? 13 : 15.5,
                        fontWeight: 700,
                        color: NBE_COLORS.ink,
                        marginTop: 2,
                        lineHeight: 1.15,
                      }}
                    >
                      {win ? (
                        <RedPenWrap mode="underline" startFrame={Math.max(0, startFrame + 18)} padX={4} padY={8} color={NBE_COLORS.red} strokeWidth={3.5}>
                          <span>{row.regime}</span>
                        </RedPenWrap>
                      ) : (
                        row.regime
                      )}
                    </div>
                    {!compact && (
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, color: NBE_COLORS.muted, marginTop: win ? 12 : 4 }}>
                        {row.mechanism}
                      </div>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: compact ? 26 : 34,
                      fontWeight: 700,
                      color: win ? NBE_COLORS.red : NBE_COLORS.ink,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {row.metricDisplay}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Rule */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1.5px solid rgba(17,17,17,0.20)",
            marginTop: compact ? 10 : 14,
            paddingTop: compact ? 7 : 10,
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 10.5 : 12.5,
            fontWeight: 700,
            letterSpacing: 1.1,
            color: NBE_COLORS.muted,
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: NBE_COLORS.red, fontWeight: 800 }}>{footerRight}</span>
        </div>
      </div>
    </div>
  );
};
