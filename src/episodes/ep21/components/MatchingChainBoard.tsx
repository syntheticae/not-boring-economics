import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export interface DeadlockPair {
  id: string;
  label: string;
  hasLabel: string;
  needsLabel: string;
  statusTag: string;
}

export interface ChainStepNode {
  step: string;
  actor: string;
  gives: string;
  receives: string;
  isSpark?: boolean;
  isFinal?: boolean;
}

export interface MatchingChainBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  deadlockBadge?: string;
  deadlockCaption?: string;
  conduitTop?: string;
  conduitBottom?: string;
  pairs?: DeadlockPair[];
  chainNodes?: ChainStepNode[];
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

const DEFAULT_PAIRS: DeadlockPair[] = [
  {
    id: "pair-a",
    label: "PAIR A · FAMILY 1",
    hasLabel: "DONOR: TYPE A",
    needsLabel: "PATIENT NEEDS: TYPE O",
    statusTag: "BLOCKED",
  },
  {
    id: "pair-b",
    label: "PAIR B · FAMILY 2",
    hasLabel: "DONOR: TYPE B",
    needsLabel: "PATIENT NEEDS: TYPE A",
    statusTag: "BLOCKED",
  },
];

const DEFAULT_CHAIN: ChainStepNode[] = [
  {
    step: "01",
    actor: "ALTRUISTIC STRANGER",
    gives: "GIVES TYPE O FIRST",
    receives: "$0 CASH · NO PARTNER",
    isSpark: true,
  },
  {
    step: "02",
    actor: "PAIR A · BRIDGE DONOR",
    gives: "PASSES TYPE A NEXT",
    receives: "RECEIVES TYPE O FIRST",
  },
  {
    step: "03",
    actor: "PAIR B · BRIDGE DONOR",
    gives: "PASSES TYPE B NEXT",
    receives: "RECEIVES TYPE A FIRST",
  },
  {
    step: "04",
    actor: "WAITLIST RECIPIENT",
    gives: "CLOSES CHAIN CLEANLY",
    receives: "RECEIVES TYPE B",
    isFinal: true,
  },
];

const COMPACT_CHAIN: ChainStepNode[] = [
  {
    step: "01",
    actor: "ALTRUISTIC STRANGER",
    gives: "GIVES TYPE O FIRST",
    receives: "$0 CASH · NO PARTNER",
    isSpark: true,
  },
  {
    step: "02",
    actor: "PAIR A · BRIDGE DONOR",
    gives: "PASSES TYPE A NEXT",
    receives: "RECEIVES TYPE O FIRST",
  },
  {
    step: "03",
    actor: "PAIR B · CHAIN LINK",
    gives: "PASSES TYPE B → NEXT",
    receives: "RECEIVES TYPE A FIRST",
    isFinal: true,
  },
];

/**
 * EP21 Scoped 1-Bet R&D Prototype — `MatchingChainBoard`
 * Forensic 2-stage Price-Free Market-Design Exhibit:
 *  - Stage 1 (Barter Deadlock under $0 Price Ban): Incompatible donor-recipient pairs locked by double
 *    coincidence of wants (Pair A needs Type O; Pair B only holds Type B — 2-way swap fails), stamped with
 *    roughjs Signal Red crossed-out direct paths + hero cutout anchor.
 *  - Roughjs Signal Red Altruistic-Spark Conduit ("1 SPARK / 30-WAY CHAIN", auto-rotates downward in compact 9:16).
 *  - Stage 2 (Unlocked Sequential NEAD Domino Chain): Progressive matching chain lighting up step-by-step
 *    ("RECEIVE FIRST -> GIVE NEXT"), dark-ink outcome bar with DOM-anchored RedPenWrap circle KPI,
 *    and spring-slammed rubber audit stamp cleanly ABOVE top card border.
 * Strict Forensic Receipt palette (zero 2D gold, zero cyanotype blue), full 16:9 and compact 9:16 SAFE_9X16 support.
 */
export const MatchingChainBoard: React.FC<MatchingChainBoardProps> = ({
  sourceTag = "ROTH, SONMEZ & UNVER (QJE '04 · AER '07) · REES ET AL. (NEJM '09) · NKR (2024)",
  modelBadge = "ZERO-CASH MARKET DESIGN",
  headline = "HOW 1 STRANGER BREAKS THE BARTER WALL INTO A 30-TRANSPLANT DOMINO CHAIN",
  leftStageTitle = "STAGE 1 · DOUBLE COINCIDENCE DEADLOCK ($0 BAN)",
  rightStageTitle = "STAGE 2 · OPEN-ENDED DOMINO CHAIN (RECEIVE FIRST)",
  deadlockBadge = "2-WAY SWAP FAILS · CASH ILLEGAL (NOTA 1984)",
  deadlockCaption = "Pair A needs Type O while Pair B only holds Type B — even a direct 2-way swap stalls.",
  conduitTop = "1 SPARK",
  conduitBottom = "30-WAY",
  pairs = DEFAULT_PAIRS,
  chainNodes = DEFAULT_CHAIN,
  outcomeLabel = "CUMULATIVE NKR MATCHED TRANSPLANTS (SINCE 2007)",
  outcomeSub = "Zero cash · No OR ceiling · Chain 124 linked 30 lives across 17 hospitals",
  outcomeHero = "10,000+",
  stampLabel = "ZERO CASH · MATCHED",
  footerLeft = "SOURCES: NOBEL PRIZE IN ECONOMICS (2012) · OPTN / NATIONAL KIDNEY REGISTRY",
  footerRight = "2-WAY: 4 ORs · 3-WAY: 6 ORs · DOMINO CHAIN: NO CEILING",
  cutoutSrc = "media/ep21/swap_chain_links_cutout.png",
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
    config: { damping: 15, stiffness: 190, mass: 0.8 },
  });

  const stampP = spring({
    frame: Math.max(0, frame - stampFrame),
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  const roughAssets = useMemo(() => {
    const gen = rough.generator();
    const xLineA = gen.line(6, 6, 38, 38, {
      stroke: NBE_COLORS.red,
      strokeWidth: 4.2,
      roughness: 1.2,
      seed: 311,
    });
    const xLineB = gen.line(38, 6, 6, 38, {
      stroke: NBE_COLORS.red,
      strokeWidth: 4.2,
      roughness: 1.2,
      seed: 313,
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
        seed: 317,
      },
    );
    const hatchBg = gen.rectangle(2, 2, 260, 44, {
      fill: NBE_COLORS.redWash,
      fillStyle: "hachure",
      hachureAngle: -45,
      hachureGap: 7,
      fillWeight: 1.8,
      stroke: NBE_COLORS.red,
      strokeWidth: 2.0,
      roughness: 1.0,
      seed: 331,
    });
    return {
      xPaths: [...gen.toPaths(xLineA), ...gen.toPaths(xLineB)],
      arrowPaths: gen.toPaths(arrowShape),
      hatchPaths: gen.toPaths(hatchBg),
    };
  }, [compact]);

  const visibleNodes = compact ? COMPACT_CHAIN : chainNodes;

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
            fontSize: compact ? 12.5 : 15,
            fontWeight: 800,
            letterSpacing: 1.8,
            color: "#FFFFFF",
            whiteSpace: "nowrap",
          }}
        >
          {stampLabel}
        </span>
      </div>

      {/* Main Archival Forensic Board */}
      <div
        style={{
          backgroundColor: NBE_COLORS.receipt,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `10px solid ${NBE_COLORS.ink}`,
          boxShadow: compact
            ? "0 16px 32px rgba(17,17,17,0.14), 4px 4px 0px #111111"
            : "0 22px 48px rgba(17,17,17,0.16), 8px 8px 0px #111111",
          padding: compact ? "15px 16px 13px 16px" : "24px 30px 20px 30px",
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
            marginBottom: compact ? 10 : 14,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 11.5 : 14,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: NBE_COLORS.red,
              backgroundColor: "rgba(215,38,30,0.09)",
              border: `1.5px solid ${NBE_COLORS.red}`,
              padding: compact ? "3px 8px" : "4px 12px",
              whiteSpace: "nowrap",
            }}
          >
            {modelBadge}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 10.5 : 13,
              fontWeight: 700,
              color: NBE_COLORS.muted,
              textAlign: "right",
            }}
          >
            {compact ? "ROTH-SONMEZ-UNVER · REES '09 · NKR" : sourceTag}
          </span>
        </div>

        {/* Bold Editorial Headline */}
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: compact ? 28 : 44,
            fontWeight: 700,
            color: NBE_COLORS.ink,
            letterSpacing: 0.4,
            lineHeight: 1.04,
            marginBottom: compact ? 11 : 18,
          }}
        >
          {headline}
        </div>

        {/* 2-Stage Body Grid (Side-by-Side 16:9 / Stacked 9:16) */}
        <div
          style={{
            display: "flex",
            flexDirection: compact ? "column" : "row",
            alignItems: "stretch",
            gap: compact ? 10 : 18,
          }}
        >
          {/* STAGE 1: BARTER DEADLOCK */}
          <div
            style={{
              flex: compact ? "none" : "0 0 43%",
              backgroundColor: NBE_COLORS.paper,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "11px 13px" : "18px 20px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: compact ? 8 : 14,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 12 : 14,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: NBE_COLORS.ink,
                  borderBottom: `1.5px solid ${NBE_COLORS.rule}`,
                  paddingBottom: 6,
                }}
              >
                {leftStageTitle}
              </div>
              {!compact && (
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 16,
                    fontWeight: 600,
                    color: NBE_COLORS.inkSoft,
                    lineHeight: 1.32,
                    marginTop: 12,
                  }}
                >
                  Neither couple matches internally — and Pair B&apos;s Type B donor still cannot rescue Pair A&apos;s Type O patient.
                </div>
              )}
            </div>

            {/* Incompatible Pair Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 14 }}>
              {pairs.map((p, idx) => {
                const pEnter = interpolate(local, [4 + idx * 8, 16 + idx * 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                });
                return (
                  <div
                    key={p.id}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: `2px solid ${NBE_COLORS.ink}`,
                      borderLeft: `7px solid ${NBE_COLORS.red}`,
                      padding: compact ? "8px 11px" : "14px 16px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                      opacity: pEnter,
                      transform: `translateX(${((1 - pEnter) * -14).toFixed(1)}px)`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 11.5 : 13.5,
                          fontWeight: 800,
                          color: NBE_COLORS.muted,
                          letterSpacing: 1.2,
                        }}
                      >
                        {p.label}
                      </div>
                      <div
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: compact ? 22 : 28,
                          fontWeight: 700,
                          color: NBE_COLORS.ink,
                          lineHeight: 1.08,
                          marginTop: 2,
                        }}
                      >
                        {p.hasLabel} <span style={{ color: NBE_COLORS.red }}>✗</span> {p.needsLabel}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                      <svg width={compact ? 26 : 36} height={compact ? 26 : 36} viewBox="0 0 44 44">
                        {roughAssets.xPaths.map((rp, i) => (
                          <path key={i} d={rp.d} stroke={rp.stroke} strokeWidth={rp.strokeWidth} fill="none" />
                        ))}
                      </svg>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 11 : 12.5,
                          fontWeight: 800,
                          color: "#FFFFFF",
                          backgroundColor: NBE_COLORS.red,
                          padding: compact ? "3px 7px" : "4px 10px",
                          letterSpacing: 1.0,
                        }}
                      >
                        {p.statusTag}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Deadlock Stamp + Cutout Anchor */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                backgroundColor: "#F2EFE8",
                border: `1.5px dashed ${NBE_COLORS.red}`,
                padding: compact ? "7px 10px" : "10px 14px",
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 11 : 13,
                    fontWeight: 800,
                    color: NBE_COLORS.red,
                    letterSpacing: 0.9,
                  }}
                >
                  {deadlockBadge}
                </div>
                {!compact && (
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 15.5,
                      fontWeight: 600,
                      color: NBE_COLORS.ink,
                      marginTop: 4,
                      lineHeight: 1.25,
                    }}
                  >
                    {deadlockCaption}
                  </div>
                )}
              </div>
              {cutoutSrc && (
                <Img
                  src={staticFile(cutoutSrc)}
                  style={{
                    width: compact ? 114 : 168,
                    height: "auto",
                    objectFit: "contain",
                    flexShrink: 0,
                  }}
                />
              )}
            </div>
          </div>

          {/* ROUGHJS SIGNAL RED CONDUIT */}
          <div
            style={{
              display: "flex",
              flexDirection: compact ? "row" : "column",
              alignItems: "center",
              justifyContent: "center",
              gap: compact ? 12 : 8,
              padding: compact ? "2px 0" : "0 4px",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 13.5,
                fontWeight: 800,
                letterSpacing: 1.3,
                padding: compact ? "4px 10px" : "6px 10px",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              {conduitTop}
            </div>
            <svg width={compact ? 56 : 64} height={compact ? 42 : 56} viewBox={compact ? "0 0 56 42" : "0 0 64 56"}>
              {roughAssets.arrowPaths.map((rp, i) => (
                <path
                  key={i}
                  d={rp.d}
                  fill={rp.fill || "none"}
                  stroke={rp.stroke || "none"}
                  strokeWidth={rp.strokeWidth || 2}
                />
              ))}
            </svg>
            <div
              style={{
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 13.5,
                fontWeight: 800,
                letterSpacing: 1.3,
                padding: compact ? "4px 10px" : "6px 10px",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              {conduitBottom}
            </div>
          </div>

          {/* STAGE 2: UNLOCKED DOMINO CHAIN */}
          <div
            style={{
              flex: 1,
              backgroundColor: NBE_COLORS.paper,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: compact ? "11px 13px" : "18px 20px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: compact ? 8 : 11,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 14,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: NBE_COLORS.red,
                borderBottom: `1.5px solid ${NBE_COLORS.rule}`,
                paddingBottom: 6,
              }}
            >
              {rightStageTitle}
            </div>

            {/* Sequential Domino Chain Steps */}
            <div style={{ display: "flex", flexDirection: "column", gap: compact ? 6 : 9 }}>
              {visibleNodes.map((node, idx) => {
                const stepStart = 12 + idx * 8;
                const stepP = interpolate(local, [stepStart, stepStart + 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                });
                const isRedNode = Boolean(node.isSpark || node.isFinal);
                return (
                  <div
                    key={node.step}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      backgroundColor: node.isSpark ? "rgba(215,38,30,0.08)" : "#FFFFFF",
                      border: `2px solid ${isRedNode ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: compact ? "7px 11px" : "10px 14px",
                      opacity: stepP,
                      transform: `translateY(${((1 - stepP) * 10).toFixed(1)}px)`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 13 : 16,
                          fontWeight: 800,
                          color: "#FFFFFF",
                          backgroundColor: isRedNode ? NBE_COLORS.red : NBE_COLORS.ink,
                          padding: compact ? "3px 7px" : "4px 9px",
                          minWidth: compact ? 28 : 34,
                          textAlign: "center",
                        }}
                      >
                        {node.step}
                      </span>
                      <div>
                        <div
                          style={{
                            fontFamily: NBE_FONTS.condensed,
                            fontSize: compact ? 20 : 25,
                            fontWeight: 700,
                            color: NBE_COLORS.ink,
                            lineHeight: 1.04,
                          }}
                        >
                          {node.actor}
                        </div>
                        <div
                          style={{
                            fontFamily: NBE_FONTS.mono,
                            fontSize: compact ? 11 : 13,
                            fontWeight: 700,
                            color: NBE_COLORS.muted,
                            marginTop: 2,
                          }}
                        >
                          {node.receives}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 11 : 13,
                        fontWeight: 800,
                        color: isRedNode ? NBE_COLORS.red : NBE_COLORS.ink,
                        backgroundColor: isRedNode ? "rgba(215,38,30,0.10)" : "#F2EFE8",
                        padding: compact ? "4px 8px" : "5px 10px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      → {node.gives}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Obsidian Outcome Strip w/ Generous DOM-Anchored RedPenWrap Circle Clearance */}
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: compact ? "10px 26px 10px 14px" : "14px 32px 14px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: compact ? 24 : 44,
              }}
            >
              <div style={{ flex: 1, minWidth: 0, paddingRight: compact ? 12 : 20 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 11 : 13,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: NBE_COLORS.red,
                  }}
                >
                  {compact ? "NKR CUMULATIVE MATCHES (SINCE 2007)" : outcomeLabel}
                </div>
                {!compact && (
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#E8E6DF",
                      marginTop: 4,
                      lineHeight: 1.3,
                    }}
                  >
                    {outcomeSub}
                  </div>
                )}
              </div>
              <div style={{ flexShrink: 0, paddingRight: compact ? 10 : 14 }}>
                <RedPenWrap mode="circle" startFrame={Math.max(0, startFrame + 18)} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: compact ? 36 : 48,
                      fontWeight: 700,
                      color: "#FFFFFF",
                      whiteSpace: "nowrap",
                      display: "inline-block",
                      padding: "2px 6px",
                    }}
                  >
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
            marginTop: compact ? 9 : 14,
            paddingTop: compact ? 6 : 10,
            borderTop: `1.5px solid ${NBE_COLORS.rule}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 10.5 : 13,
            fontWeight: 700,
            color: NBE_COLORS.muted,
          }}
        >
          <span>{compact ? "OPTN · NOBEL 2012 · NKR" : footerLeft}</span>
          <span style={{ color: NBE_COLORS.ink }}>{compact ? "DOMINO CHAIN: NO OR LIMIT" : footerRight}</span>
        </div>
      </div>
    </div>
  );
};
