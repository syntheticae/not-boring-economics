import React, { useMemo } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "../../../components/nbe/EditorialTextReveal";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";

export interface TollTicketRow {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}

export interface BudgetShareStage {
  period: string;
  sublabel: string;
  pct: number;
  amountLabel: string;
  isRed?: boolean;
}

export interface DigitalTollRegistryBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  leftStageTitle?: string;
  rightStageTitle?: string;
  conduitTop?: string;
  conduitBottom?: string;
  capturePct?: number;
  captureLabel?: string;
  operatorLabel?: string;
  ticketRows?: TollTicketRow[];
  budgetStages?: BudgetShareStage[];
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

const DEFAULT_TICKET_ROWS: TollTicketRow[] = [
  {
    label: "MANDATORY LEASE FLOOR",
    value: "2-YEAR MIN",
    sub: "Applies to every registration, renewal & transfer (vs 1-yr .com)",
  },
  {
    label: "WHOLESALE REGISTRY TOLL",
    value: "$160 / 2 YRS",
    sub: "Hiked +14.3% from $140 on Mar 5, 2026 (retail ~$170–$200)",
    accent: true,
  },
  {
    label: "ACTIVE REGISTERED NAMES",
    value: "1,000,000+",
    sub: "Surged from 144K (2022) -> 354K (2023) -> >1M (Jan 2026)",
  },
];

const COMPACT_TICKET_ROWS: TollTicketRow[] = [
  {
    label: "MANDATORY LEASE",
    value: "2-YR MIN",
    sub: "Every new lease & renewal upfront",
  },
  {
    label: "WHOLESALE TOLL",
    value: "$160 / 2YR",
    sub: "Up from $140 (Mar 2026)",
    accent: true,
  },
  {
    label: "ACTIVE NAMES",
    value: "1,000,000+",
    sub: "Up from 144K in 2022",
  },
];

const DEFAULT_BUDGET_STAGES: BudgetShareStage[] = [
  {
    period: "FY 2023 ACTUAL",
    sublabel: "Post-ChatGPT first surge (IMF May 2024)",
    pct: 21.1,
    amountLabel: "$32.2M · 21.1%",
  },
  {
    period: "FY 2025 ACTUAL",
    sublabel: "EC$230.5M · ECCB current receipts share",
    pct: 40.0,
    amountLabel: "$85.4M · 40.0%",
  },
  {
    period: "JAN–JUL 2026 ACTUAL",
    sublabel: "Beat all productive-sector island taxes",
    pct: 47.5,
    amountLabel: "$80.4M · 47.5%",
  },
  {
    period: "FY 2027 PASSED BUDGET",
    sublabel: "EC$361.9M of EC$702.5M (ECCB Nov 2026)",
    pct: 51.5,
    amountLabel: "$134.0M · 51.5%",
    isRed: true,
  },
];

const COMPACT_BUDGET_STAGES: BudgetShareStage[] = [
  {
    period: "2023 ACTUAL",
    sublabel: "IMF May 2024",
    pct: 21.1,
    amountLabel: "$32M · 21%",
  },
  {
    period: "2025 ACTUAL",
    sublabel: "ECCB June 2026",
    pct: 40.0,
    amountLabel: "$85M · 40%",
  },
  {
    period: "7M 2026 ACTUAL",
    sublabel: "Beat all island taxes",
    pct: 47.5,
    amountLabel: "$80M · 47.5%",
  },
  {
    period: "2027 BUDGET",
    sublabel: "ECCB Nov 2026",
    pct: 51.5,
    amountLabel: "$134M · 51.5%",
    isRed: true,
  },
];

/**
 * EP25 Autonomous 1-Bet R&D Prototype — `DigitalTollRegistryBoard`
 * Reusable sovereign digital-toll / platform take-rate / royalty ledger (16:9 + compact 9:16 SAFE_9X16):
 *  - Stage 1 (Tactile DNS Registration Ticket + Roughjs Revenue-Split Bar):
 *    Shows mandatory 2-year wholesale toll mechanics and ~90% Treasury vs ~10% Operator capture split.
 *  - Roughjs Signal Red Toll-Capture Conduit (horizontal on 16:9, rotates downward in compact 9:16).
 *  - Stage 2 (Escalating National Budget Share Ladder + Obsidian Verdict Slab):
 *    Animated roughjs hachure bars tracking 21.1% -> 40.0% -> 47.5% -> 51.5% budget capture,
 *    anchored by a DOM-anchored RedPenWrap hero figure and slamming ForensicStamp.
 * Strict Forensic Receipt palette (zero 2D gold, zero cyanotype blue, zero CSS blur).
 */
export const DigitalTollRegistryBoard: React.FC<DigitalTollRegistryBoardProps> = ({
  sourceTag = "IMF COUNTRY FOCUS (2024) · ECCB NOV 2026 · GOA ESTIMATES",
  modelBadge = "SOVEREIGN DIGITAL TOLL",
  headline = "HOW TWO *LETTERS* PAY HALF AN ISLAND'S BUDGET",
  leftStageTitle = "STAGE 1 · MANDATORY 2-YEAR TOLL TICKET",
  rightStageTitle = "STAGE 2 · SHARE OF TOTAL GOVERNMENT REVENUE",
  conduitTop = "~90% TOLL",
  conduitBottom = "CAPTURE",
  capturePct = 90,
  captureLabel = "~90% ANGUILLA TREASURY (TRADE EST.)",
  operatorLabel = "~10% OPS",
  ticketRows,
  budgetStages,
  outcomeLabel = "ANNUAL PUBLIC REVENUE PER RESIDENT (~15,750 POP.)",
  outcomeSub = "Passed 2027 budget: $134M (.ai) of $260M total — >$8,500 per islander",
  outcomeHero = "51.5%",
  stampLabel = "HALF THE BUDGET",
  footerLeft = "SOURCE: ECCB NOV 2026 BUDGET SUMMARY · EC$2.70 = US$1.00",
  footerRight = "IDENTITY DIGITAL 5-YR REV-SHARE DEAL (OCT 2024)",
  leftCutoutSrc = "media/nbe/ai_keycap_cutout.png",
  rightCutoutSrc = "media/nbe/coral_island_cutout.png",
  startFrame = -24,
  stampFrame = 14,
  width = 1744,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  const resolvedTicket = ticketRows ?? (compact ? COMPACT_TICKET_ROWS : DEFAULT_TICKET_ROWS);
  const resolvedStages = budgetStages ?? (compact ? COMPACT_BUDGET_STAGES : DEFAULT_BUDGET_STAGES);

  const enterP = spring({
    frame: Math.max(0, local),
    fps,
    config: { damping: 16, stiffness: 195, mass: 0.78 },
  });

  const splitFillP = interpolate(local, [4, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stampLocal = frame - stampFrame;
  const stampP = spring({
    frame: Math.max(0, stampLocal),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.65 },
  });

  const roughGen = useMemo(() => rough.generator(), []);

  const conduitPaths = useMemo(() => {
    const paths: Array<{ d: string; stroke: string; strokeWidth: number; fill: string }> = [];
    if (compact) {
      const shaft = roughGen.line(60, 4, 60, 48, { stroke: NBE_COLORS.red, strokeWidth: 4.4, roughness: 1.35, seed: 251 });
      const h1 = roughGen.line(44, 34, 60, 50, { stroke: NBE_COLORS.red, strokeWidth: 4.4, roughness: 1.2, seed: 252 });
      const h2 = roughGen.line(76, 34, 60, 50, { stroke: NBE_COLORS.red, strokeWidth: 4.4, roughness: 1.2, seed: 253 });
      for (const d of [shaft, h1, h2]) {
        for (const p of roughGen.toPaths(d)) {
          paths.push({ d: p.d, stroke: p.stroke || NBE_COLORS.red, strokeWidth: p.strokeWidth || 4.4, fill: "none" });
        }
      }
    } else {
      const shaft = roughGen.line(8, 56, 128, 56, { stroke: NBE_COLORS.red, strokeWidth: 5.0, roughness: 1.35, seed: 254 });
      const h1 = roughGen.line(108, 40, 130, 56, { stroke: NBE_COLORS.red, strokeWidth: 5.0, roughness: 1.2, seed: 255 });
      const h2 = roughGen.line(108, 72, 130, 56, { stroke: NBE_COLORS.red, strokeWidth: 5.0, roughness: 1.2, seed: 256 });
      for (const d of [shaft, h1, h2]) {
        for (const p of roughGen.toPaths(d)) {
          paths.push({ d: p.d, stroke: p.stroke || NBE_COLORS.red, strokeWidth: p.strokeWidth || 5.0, fill: "none" });
        }
      }
    }
    return paths;
  }, [roughGen, compact]);

  const splitBarSvg = useMemo(() => {
    const w = compact ? 740 : 660;
    const h = compact ? 30 : 34;
    const capW = Math.max(40, Math.round((w * Math.min(95, Math.max(10, capturePct))) / 100));
    const capRect = roughGen.rectangle(2, 2, capW - 4, h - 4, {
      fill: NBE_COLORS.red,
      fillStyle: "hachure",
      fillWeight: 2.6,
      hachureGap: 5.5,
      hachureAngle: -38,
      stroke: NBE_COLORS.ink,
      strokeWidth: 2.2,
      roughness: 1.0,
      seed: 257,
    });
    const opRect = roughGen.rectangle(capW + 2, 2, Math.max(18, w - capW - 4), h - 4, {
      fill: NBE_COLORS.ink,
      fillStyle: "solid",
      stroke: NBE_COLORS.ink,
      strokeWidth: 2.2,
      roughness: 0.9,
      seed: 258,
    });
    return {
      w,
      h,
      capW,
      capPaths: roughGen.toPaths(capRect),
      opPaths: roughGen.toPaths(opRect),
    };
  }, [roughGen, compact, capturePct]);

  const stageBarPaths = useMemo(() => {
    const maxW = compact ? 720 : 660;
    const barH = compact ? 22 : 28;
    const maxPct = Math.max(55, ...resolvedStages.map((s) => s.pct));
    return resolvedStages.map((st, idx) => {
      const bw = Math.max(38, Math.round((st.pct / maxPct) * maxW));
      const rect = roughGen.rectangle(2, 2, bw - 4, barH - 4, {
        fill: st.isRed ? NBE_COLORS.red : "#2A2B30",
        fillStyle: "hachure",
        fillWeight: st.isRed ? 3.0 : 2.3,
        hachureGap: st.isRed ? 5.0 : 6.0,
        hachureAngle: st.isRed ? -40 : 35,
        stroke: st.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
        strokeWidth: 2.0,
        roughness: 1.0,
        seed: 270 + idx * 7,
      });
      return { bw, maxW, barH, paths: roughGen.toPaths(rect) };
    });
  }, [roughGen, resolvedStages, compact]);

  const outerPad = compact ? "20px 22px 18px 22px" : "24px 30px 20px 30px";
  const panelPad = compact ? "14px 16px" : "18px 22px";

  return (
    <div
      style={{
        width,
        boxSizing: "border-box",
        backgroundColor: "#FDFDFB",
        border: `4px solid ${NBE_COLORS.ink}`,
        borderTop: `10px solid ${NBE_COLORS.red}`,
        padding: outerPad,
        boxShadow: "0 24px 54px rgba(17,17,17,0.22)",
        position: "relative",
        transform: `translateY(${((1 - enterP) * 20).toFixed(1)}px) scale(${(0.97 + enterP * 0.03).toFixed(4)})`,
        opacity: Math.min(1, enterP * 1.9),
      }}
    >
      {/* Top forensic header strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: compact ? 8 : 10,
          borderBottom: `2px solid rgba(17,17,17,0.14)`,
          paddingBottom: compact ? 8 : 10,
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12 : 14,
            fontWeight: 800,
            letterSpacing: 1.5,
            color: NBE_COLORS.muted,
          }}
        >
          {sourceTag}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: compact ? 12 : 13,
            fontWeight: 800,
            letterSpacing: 1.6,
            color: "#FFFFFF",
            backgroundColor: NBE_COLORS.red,
            padding: "4px 12px",
            whiteSpace: "nowrap",
          }}
        >
          {modelBadge}
        </span>
      </div>

      {/* Kinetic editorial serif headline */}
      <div style={{ marginBottom: compact ? 14 : 18 }}>
        <EditorialHeadlineReveal
          text={headline}
          fontSize={compact ? 36 : 44}
          color={NBE_COLORS.ink}
          italicColor={NBE_COLORS.red}
          startFrame={startFrame + 2}
          lineHeight={1.06}
        />
      </div>

      {/* Main 2-Stage Layout */}
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          alignItems: "stretch",
          gap: compact ? 10 : 14,
        }}
      >
        {/* LEFT PANEL: Stage 1 DNS Toll Ticket + Roughjs Split Bar */}
        <div
          style={{
            flex: compact ? undefined : 1.02,
            backgroundColor: "#F7F6F1",
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: panelPad,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 10 : 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: compact ? 12 : 13,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: NBE_COLORS.ink,
              }}
            >
              {leftStageTitle}
            </span>
            <Img
              src={staticFile(leftCutoutSrc)}
              style={{
                width: compact ? 54 : 68,
                height: compact ? 54 : 68,
                objectFit: "contain",
                filter: "drop-shadow(0 6px 10px rgba(17,17,17,0.22))",
              }}
            />
          </div>

          {/* Ticket Rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 10 }}>
            {resolvedTicket.map((row, idx) => {
              const rowP = spring({
                frame: Math.max(0, local - idx * 4),
                fps,
                config: { damping: 16, stiffness: 210 },
              });
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: row.accent ? "#FFF4F3" : "#FFFFFF",
                    border: `2px solid ${row.accent ? NBE_COLORS.red : "rgba(17,17,17,0.22)"}`,
                    borderLeft: `7px solid ${row.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: compact ? "8px 12px" : "11px 15px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    opacity: Math.min(1, rowP * 2),
                    transform: `translateX(${((1 - rowP) * -14).toFixed(1)}px)`,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 11 : 12,
                        fontWeight: 800,
                        letterSpacing: 1.3,
                        color: row.accent ? NBE_COLORS.red : NBE_COLORS.muted,
                      }}
                    >
                      {row.label}
                    </div>
                    {row.sub ? (
                      <div
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: compact ? 13 : 14,
                          fontWeight: 600,
                          color: NBE_COLORS.ink,
                          marginTop: 2,
                          lineHeight: 1.2,
                        }}
                      >
                        {row.sub}
                      </div>
                    ) : null}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: compact ? 28 : 34,
                      fontWeight: 700,
                      color: row.accent ? NBE_COLORS.red : NBE_COLORS.ink,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.value}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sovereign Split Bar */}
          <div style={{ marginTop: 2 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 11 : 12,
                  fontWeight: 800,
                  letterSpacing: 1.1,
                  color: NBE_COLORS.red,
                }}
              >
                {captureLabel}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: compact ? 11 : 12,
                  fontWeight: 800,
                  letterSpacing: 1.1,
                  color: NBE_COLORS.ink,
                }}
              >
                {operatorLabel}
              </span>
            </div>
            <svg width="100%" viewBox={`0 0 ${splitBarSvg.w} ${splitBarSvg.h}`} style={{ display: "block", overflow: "visible" }}>
              <g transform={`scale(${Math.max(0.05, splitFillP)}, 1)`}>
                {splitBarSvg.capPaths.map((p, i) => (
                  <path key={`c${i}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
                ))}
              </g>
              {splitBarSvg.opPaths.map((p, i) => (
                <path key={`o${i}`} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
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
            gap: 6,
            width: compact ? "100%" : 144,
            flexShrink: 0,
            padding: compact ? "2px 0" : "0 2px",
          }}
        >
          <div
            style={{
              backgroundColor: NBE_COLORS.ink,
              color: "#FFFFFF",
              padding: "6px 12px",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 13,
              fontWeight: 800,
              letterSpacing: 1.4,
              textAlign: "center",
              border: `2px solid ${NBE_COLORS.red}`,
              whiteSpace: "nowrap",
            }}
          >
            {conduitTop}
            {!compact ? <br /> : " · "}
            <span style={{ color: "#FF756E" }}>{conduitBottom}</span>
          </div>
          <svg
            width={compact ? 120 : 138}
            height={compact ? 56 : 108}
            viewBox={compact ? "0 0 120 56" : "0 0 138 108"}
            style={{ display: "block" }}
          >
            {conduitPaths.map((p, i) => (
              <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill="none" strokeLinecap="round" />
            ))}
          </svg>
        </div>

        {/* RIGHT PANEL: Stage 2 National Budget Share Escalation + Verdict */}
        <div
          style={{
            flex: compact ? undefined : 1.06,
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: panelPad,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: compact ? 10 : 12,
            position: "relative",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 13,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: NBE_COLORS.red,
            }}
          >
            {rightStageTitle}
          </div>

          {/* 4-Stage Escalating Budget Bars */}
          <div style={{ display: "flex", flexDirection: "column", gap: compact ? 8 : 11 }}>
            {resolvedStages.map((st, idx) => {
              const barP = interpolate(local - idx * 4, [0, 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const svgSpec = stageBarPaths[idx];
              return (
                <div key={idx}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                    <div>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.mono,
                          fontSize: compact ? 12 : 13,
                          fontWeight: 800,
                          color: st.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                        }}
                      >
                        {st.period}
                      </span>
                      <span
                        style={{
                          fontFamily: NBE_FONTS.body,
                          fontSize: compact ? 12 : 13,
                          color: NBE_COLORS.muted,
                          marginLeft: 8,
                        }}
                      >
                        {st.sublabel}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: compact ? 13 : 15,
                        fontWeight: 800,
                        color: st.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {st.amountLabel}
                    </span>
                  </div>
                  <div style={{ backgroundColor: "#ECEAE2", padding: 2 }}>
                    <svg
                      width="100%"
                      viewBox={`0 0 ${svgSpec.maxW} ${svgSpec.barH}`}
                      style={{ display: "block", overflow: "visible" }}
                    >
                      <g transform={`scale(${Math.max(0.06, barP)}, 1)`}>
                        {svgSpec.paths.map((p, pi) => (
                          <path key={pi} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill || "none"} />
                        ))}
                      </g>
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Obsidian Verdict Strip + DOM-Anchored RedPenWrap */}
          <div
            style={{
              backgroundColor: NBE_COLORS.ink,
              borderLeft: `8px solid ${NBE_COLORS.red}`,
              padding: compact ? "12px 14px" : "14px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              marginTop: 4,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
              <Img
                src={staticFile(rightCutoutSrc)}
                style={{
                  width: compact ? 68 : 88,
                  height: compact ? 48 : 60,
                  objectFit: "contain",
                  flexShrink: 0,
                  filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.45))",
                }}
              />
              <div style={{ paddingRight: compact ? 10 : 26 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: compact ? 11 : 12,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    color: "#FF6E67",
                  }}
                >
                  {outcomeLabel}
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: compact ? 13 : 14,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.9)",
                    marginTop: 3,
                    lineHeight: 1.22,
                  }}
                >
                  {outcomeSub}
                </div>
              </div>
            </div>
            <div style={{ flexShrink: 0, paddingRight: 8 }}>
              <RedPenWrap mode="circle" padX={16} padY={10} startFrame={startFrame + 16} color="#FF524A">
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: compact ? 42 : 52,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 1,
                    whiteSpace: "nowrap",
                  }}
                >
                  {outcomeHero}
                </span>
              </RedPenWrap>
            </div>
          </div>

          {/* Slamming Forensic Stamp */}
          <div
            style={{
              position: "absolute",
              right: compact ? 14 : 20,
              top: compact ? 8 : 12,
              border: `4px solid ${NBE_COLORS.red}`,
              padding: compact ? "4px 10px" : "5px 14px",
              backgroundColor: "rgba(253,253,251,0.95)",
              fontFamily: NBE_FONTS.mono,
              fontSize: compact ? 12 : 14,
              fontWeight: 900,
              letterSpacing: 1.8,
              color: NBE_COLORS.red,
              transform: `rotate(-4deg) scale(${(1.22 - stampP * 0.22).toFixed(3)})`,
              opacity: Math.min(1, stampP * 2),
              boxShadow: "0 8px 18px rgba(215,38,30,0.22)",
            }}
          >
            {stampLabel}
          </div>
        </div>
      </div>

      {/* Bottom forensic footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: compact ? 10 : 14,
          paddingTop: compact ? 7 : 9,
          borderTop: `2px dashed rgba(17,17,17,0.22)`,
          fontFamily: NBE_FONTS.mono,
          fontSize: compact ? 11 : 12,
          fontWeight: 700,
          letterSpacing: 1.2,
          color: NBE_COLORS.muted,
        }}
      >
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>
    </div>
  );
};
