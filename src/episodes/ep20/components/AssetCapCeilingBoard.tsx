import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export interface PeerAuditRow {
  code: string;
  bank: string;
  growthSub: string;
  metricDisplay: string;
  statusBadge: string;
  isCapped?: boolean;
}

export interface WfcAssetBar {
  year: string;
  assetsT: number;
  display: string;
  isBreakout?: boolean;
}

export interface AssetCapCeilingBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  capLineLabel?: string;
  breakoutStat?: string;
  breakoutSub?: string;
  conduitTop?: string;
  conduitBottom?: string;
  bars?: WfcAssetBar[];
  peers?: PeerAuditRow[];
  stampLabel?: string;
  footerLeft?: string;
  footerRight?: string;
  cutoutSrc?: string;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean;
}

const DEFAULT_BARS: WfcAssetBar[] = [
  { year: "'17", assetsT: 1.95, display: "$1.95T" },
  { year: "'18", assetsT: 1.90, display: "$1.90T" },
  { year: "'20", assetsT: 1.95, display: "$1.95T" },
  { year: "'22", assetsT: 1.88, display: "$1.88T" },
  { year: "'24", assetsT: 1.93, display: "$1.93T" },
  { year: "'25", assetsT: 2.15, display: "$2.15T", isBreakout: true },
  { year: "Q3'26", assetsT: 2.25, display: "$2.25T", isBreakout: true },
];

const DEFAULT_PEERS: PeerAuditRow[] = [
  {
    code: "#1 · JPMORGAN CHASE (10-K)",
    bank: "$2.53T → $4.00T (2017–2024)",
    growthSub: "7-yr cum. net income $292.1B · +$962B deposits",
    metricDisplay: "+58.0%",
    statusBadge: "UNCAPPED",
  },
  {
    code: "#2 · BANK OF AMERICA (10-K)",
    bank: "$2.28T → $3.26T (2017–2024)",
    growthSub: "7-yr cum. net income $186.3B · NII $60.1B ('25)",
    metricDisplay: "+43.0%",
    statusBadge: "UNCAPPED",
  },
  {
    code: "#3 · CITIGROUP (10-K)",
    bank: "$1.84T → $2.35T (2017–2024)",
    growthSub: "Started smaller than WFC — passed it by $423B",
    metricDisplay: "+27.7%",
    statusBadge: "UNCAPPED",
  },
  {
    code: "#4 · WELLS FARGO (FED CAP)",
    bank: "$1.95T → $1.93T (2017–2024)",
    growthSub: "7-yr cum. net income $120.1B (-$172B vs JPM)",
    metricDisplay: "-1.1%",
    statusBadge: "CAPPED",
    isCapped: true,
  },
];

/**
 * EP20 Scoped 1-Bet R&D Prototype — `AssetCapCeilingBoard`
 * Forensic 2-stage Regulatory Balance-Sheet Ceiling & Peer-Compounding Exhibit:
 *  - Stage 1 (WFC Balance-Sheet Cage 2017–Q3 2026): Annual audited SEC 10-K/10-Q asset bars colliding
 *    into a bolted roughjs Signal Red $1.95T Fed Cap ceiling beam with cross-hatched overflow zone,
 *    followed by post-cap June 2025–Q3 2026 breakout bars (+$323B) punching past the cap + DOM-anchored RedPenWrap.
 *  - Roughjs Signal Red Conduit ("7.3 YRS FROZEN / -1.1% WFC", rotates downward in compact 9:16).
 *  - Stage 2 (Peer Compounding Audit 2017–2024): 4-row audited 10-K peer table proving the $66B–$172B
 *    foregone profit gap against uncapped megabanks + spring-slammed rubber audit stamp cleanly above top border.
 * Strict Forensic Receipt palette (zero 2D gold, zero cyanotype blue), full 16:9 and compact 9:16 SAFE_9X16 support.
 */
export const AssetCapCeilingBoard: React.FC<AssetCapCeilingBoardProps> = ({
  sourceTag = "SEC FORM 10-K (WFC, JPM, BAC, C · FY2017–FY2025) · WFC Q3 2026 10-Q · FEDERAL RESERVE",
  modelBadge = "FED ASSET CAP AUDIT",
  headline = "7.3 YEARS PINNED AT $1.95T — WHILE UNCAPPED RIVALS ADDED +$1.0T TO +$1.5T EACH",
  leftStageTitle = "STAGE 1 · WFC TOTAL ASSETS VS. $1.95T FED CEILING",
  rightStageTitle = "STAGE 2 · 2017–2024 UNCAPPED PEER COMPOUNDING GAP",
  capLineLabel = "FED CEILING · $1.95T HARD CAP (FEB 2018 – JUN 2025)",
  breakoutStat = "+$323B",
  breakoutSub = "15-month post-cap breakout ($1.93T → $2.25T by Q3 '26)",
  conduitTop = "7.3 YRS",
  conduitBottom = "FROZEN",
  bars = DEFAULT_BARS,
  peers = DEFAULT_PEERS,
  stampLabel = "CAPPED 2018–2025",
  footerLeft = "SOURCES: AUDITED SEC EDGAR XBRL FILINGS · FEDERAL RESERVE ORDERS (2018 & 2025)",
  footerRight = "2017–2024 WFC: -1.1% · 2025–Q3'26: +$323B",
  cutoutSrc = "media/ep20/vault_clamp_cutout.png",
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

  const barP = interpolate(local, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  const chartW = compact ? width - 76 : 752;
  const chartH = compact ? 202 : 284;
  const plotLeft = 14;
  const plotRight = chartW - 14;
  const plotTop = compact ? 42 : 48;
  const plotBot = chartH - 34;
  const plotH = plotBot - plotTop;
  const maxT = 2.72;
  const toY = (valT: number) => plotBot - (Math.max(0, valT) / maxT) * plotH;
  const capY = toY(1.95);

  const visibleBars = compact ? bars.filter((b) => b.year !== "'18" && b.year !== "'22") : bars;

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const overflowHatch = gen.rectangle(plotLeft, plotTop - 16, (plotRight - plotLeft) * 0.71, Math.max(18, capY - (plotTop - 16)), {
      fill: NBE_COLORS.redWash,
      fillStyle: "hachure",
      hachureAngle: -45,
      hachureGap: 7,
      fillWeight: 2.1,
      stroke: "none",
      strokeWidth: 0,
      roughness: 1.0,
      seed: 201,
    });
    const capBeam = gen.line(plotLeft, capY, plotRight, capY, {
      stroke: NBE_COLORS.red,
      strokeWidth: 4.5,
      roughness: 1.2,
      bowing: 0.7,
      seed: 207,
    });
    const baseLine = gen.line(plotLeft, plotBot, plotRight, plotBot, {
      stroke: NBE_COLORS.ink,
      strokeWidth: 3.0,
      roughness: 1.1,
      seed: 211,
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
        seed: 223,
      },
    );
    return {
      hatchPaths: gen.toPaths(overflowHatch),
      capPaths: gen.toPaths(capBeam),
      basePaths: gen.toPaths(baseLine),
      arrowPaths: gen.toPaths(arrowShape),
    };
  }, [compact, plotLeft, plotRight, plotTop, plotBot, capY]);

  const rowsToShow = compact ? [peers[0], peers[1], peers[peers.length - 1]] : peers;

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
          padding: compact ? "16px 20px 14px 20px" : "22px 30px 20px 30px",
          boxShadow: "0 26px 56px rgba(17,17,17,0.22)",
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
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11 : 13,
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
                fontSize: compact ? 10.5 : 12.5,
                fontWeight: 700,
                letterSpacing: 0.9,
                color: NBE_COLORS.muted,
              }}
            >
              {sourceTag}
            </span>
          </div>
          {!compact && (
            <Img
              src={staticFile(cutoutSrc)}
              style={{
                width: 68,
                height: 68,
                objectFit: "contain",
                flexShrink: 0,
                filter: "drop-shadow(0 6px 12px rgba(17,17,17,0.28))",
              }}
            />
          )}
        </div>

        {/* Bold Editorial Exhibit Headline */}
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: compact ? 27 : 38,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            lineHeight: 1.03,
            letterSpacing: -0.3,
            marginBottom: compact ? 12 : 18,
          }}
        >
          {headline}
        </div>

        {/* 2-Stage Layout (horizontal in 16:9, stacked in compact 9:16) */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "column" : "row",
            alignItems: compact ? "stretch" : "stretch",
            gap: compact ? 10 : 20,
          }}
        >
          {/* STAGE 1: WFC Balance-Sheet Ceiling Bar Chart */}
          <div
            style={{
              flex: compact ? undefined : 1.06,
              backgroundColor: NBE_COLORS.paper,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "12px 14px" : "16px 20px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: compact ? 6 : 10,
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 11.5 : 13.5,
                  fontWeight: 800,
                  letterSpacing: 1.3,
                  color: NBE_COLORS.red,
                }}
              >
                {leftStageTitle}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 10.5 : 12,
                  fontWeight: 700,
                  color: NBE_COLORS.muted,
                }}
              >
                USD TRILLIONS
              </span>
            </div>

            <svg width={chartW} height={chartH} viewBox={`0 0 ${chartW} ${chartH}`} style={{ display: "block", overflow: "visible" }}>
              {/* Cross-hatched forbidden zone above $1.95T cap during 2018-2024 */}
              {roughAssets.hatchPaths.map((pt, i) => (
                <path key={`h-${i}`} d={pt.d} fill="none" stroke={pt.stroke} strokeWidth={pt.strokeWidth} opacity={0.78} />
              ))}

              {/* Cap ceiling label strip cleanly above all bar value labels with generous right padding */}
              <rect x={plotLeft + 6} y={4} width={compact ? 292 : 464} height={24} fill={NBE_COLORS.red} />
              <text
                x={plotLeft + 16}
                y={20}
                fontFamily={NBE_FONTS.mono}
                fontSize={compact ? 10.5 : 11.5}
                fontWeight={800}
                fill="#FFFFFF"
                letterSpacing={0.7}
              >
                {compact ? "FED $1.95T CAP (2018–2025)" : capLineLabel}
              </text>

              {/* Annual asset bars */}
              {visibleBars.map((b, idx) => {
                const slotW = (plotRight - plotLeft) / visibleBars.length;
                const barW = Math.min(compact ? 68 : 74, slotW * 0.68);
                const bx = plotLeft + idx * slotW + (slotW - barW) / 2;
                const delayP = interpolate(barP, [idx * 0.08, Math.min(1, 0.45 + idx * 0.08)], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const fullH = Math.max(8, plotBot - toY(b.assetsT));
                const curH = fullH * delayP;
                const by = plotBot - curH;
                const fill = b.isBreakout ? NBE_COLORS.red : NBE_COLORS.ink;
                const labelInsideBar = !b.isBreakout;
                return (
                  <g key={b.year}>
                    <rect
                      x={bx}
                      y={by}
                      width={barW}
                      height={curH}
                      fill={fill}
                      stroke={NBE_COLORS.ink}
                      strokeWidth={2}
                      opacity={b.isBreakout ? 1 : 0.92}
                    />
                    <text
                      x={bx + barW / 2}
                      y={labelInsideBar ? by + (compact ? 20 : 24) : by - 10}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={compact ? 12 : 13.5}
                      fontWeight={800}
                      fill={labelInsideBar ? "#FFFFFF" : NBE_COLORS.red}
                      opacity={delayP}
                    >
                      {b.display}
                    </text>
                    <text
                      x={bx + barW / 2}
                      y={plotBot + 22}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={compact ? 12.5 : 14}
                      fontWeight={700}
                      fill={b.isBreakout ? NBE_COLORS.red : NBE_COLORS.muted}
                    >
                      {b.year}
                    </text>
                  </g>
                );
              })}

              {/* Roughjs $1.95T Red Cap Beam & Ink Baseline */}
              {roughAssets.capPaths.map((pt, i) => (
                <path key={`cap-${i}`} d={pt.d} fill="none" stroke={NBE_COLORS.red} strokeWidth={4.4} strokeDasharray="10 5" />
              ))}
              {roughAssets.basePaths.map((pt, i) => (
                <path key={`base-${i}`} d={pt.d} fill="none" stroke={NBE_COLORS.ink} strokeWidth={3.0} />
              ))}
            </svg>

            {/* Bottom Breakout Callout Strip with DOM-anchored RedPenWrap */}
            <div
              style={{
                marginTop: compact ? 8 : 14,
                paddingTop: compact ? 8 : 12,
                borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: compact ? 22 : 28 }}>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: compact ? 38 : 50, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1, paddingLeft: 6 }}>
                  <RedPenWrap mode="circle" startFrame={Math.max(0, stampFrame)} padX={12} padY={8} color={NBE_COLORS.red}>
                    <span>{breakoutStat}</span>
                  </RedPenWrap>
                </span>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 11.5 : 13, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 1.0 }}>
                    POST-CAP SPRING UNCOILED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: compact ? 13 : 15, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 2 }}>
                    {breakoutSub}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER CONDUIT ARROW */}
          <div
            style={{
              display: "flex",
              flexDirection: compact ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              gap: compact ? 14 : 8,
              padding: compact ? "2px 0" : "0 4px",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11.5 : 13,
                fontWeight: 800,
                letterSpacing: 1.4,
                padding: "4px 10px",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              {conduitTop}
            </div>
            <svg width={compact ? 56 : 64} height={compact ? 42 : 56} viewBox={compact ? "0 0 56 42" : "0 0 64 56"} style={{ overflow: "visible" }}>
              {roughAssets.arrowPaths.map((pt, i) => (
                <path key={i} d={pt.d} fill={pt.fill ?? NBE_COLORS.red} stroke={pt.stroke} strokeWidth={pt.strokeWidth} />
              ))}
            </svg>
            <div
              style={{
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 11.5 : 13,
                fontWeight: 800,
                letterSpacing: 1.4,
                padding: "4px 10px",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              {conduitBottom}
            </div>
          </div>

          {/* STAGE 2: Peer Compounding Ledger */}
          <div
            style={{
              flex: compact ? undefined : 1.0,
              backgroundColor: NBE_COLORS.paper,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "12px 14px" : "16px 20px",
              boxSizing: "border-box",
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
                letterSpacing: 1.3,
                color: NBE_COLORS.ink,
                marginBottom: compact ? 8 : 12,
              }}
            >
              {rightStageTitle}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 11 }}>
              {rowsToShow.map((row) => {
                const red = Boolean(row.isCapped);
                return (
                  <div
                    key={row.code}
                    style={{
                      backgroundColor: red ? NBE_COLORS.red : NBE_COLORS.receipt,
                      border: `2.5px solid ${NBE_COLORS.ink}`,
                      padding: compact ? "9px 12px" : "12px 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 10.5 : 12,
                          fontWeight: 800,
                          letterSpacing: 1.2,
                          color: red ? "rgba(255,255,255,0.88)" : NBE_COLORS.red,
                        }}
                      >
                        {row.code}
                      </div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: compact ? 14.5 : 17,
                          fontWeight: 800,
                          color: red ? "#FFFFFF" : NBE_COLORS.ink,
                          marginTop: 2,
                        }}
                      >
                        {row.bank}
                      </div>
                      {!compact && (
                        <div
                          style={{
                            fontFamily: NBE_FONTS.body,
                            fontSize: 13.5,
                            fontWeight: 500,
                            color: red ? "rgba(255,255,255,0.9)" : NBE_COLORS.muted,
                            marginTop: 2,
                          }}
                        >
                          {row.growthSub}
                        </div>
                      )}
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: compact ? 32 : 40,
                          fontWeight: 700,
                          color: red ? "#FFFFFF" : NBE_COLORS.ink,
                          lineHeight: 0.96,
                        }}
                      >
                        {row.metricDisplay}
                      </div>
                      <div
                        style={{
                          display: "inline-block",
                          marginTop: 4,
                          backgroundColor: red ? NBE_COLORS.ink : "rgba(17,17,17,0.10)",
                          color: red ? "#FFFFFF" : NBE_COLORS.ink,
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 10 : 11,
                          fontWeight: 800,
                          letterSpacing: 1.1,
                          padding: "2px 8px",
                        }}
                      >
                        {row.statusBadge}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Audit Footer Strip */}
        <div
          style={{
            marginTop: compact ? 10 : 14,
            paddingTop: compact ? 8 : 10,
            borderTop: "1.5px solid rgba(17,17,17,0.22)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10 : 12, fontWeight: 700, color: NBE_COLORS.muted }}>
            {footerLeft}
          </span>
          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: compact ? 10.5 : 12.5, fontWeight: 800, color: NBE_COLORS.red }}>
            {footerRight}
          </span>
        </div>
      </div>
    </div>
  );
};
