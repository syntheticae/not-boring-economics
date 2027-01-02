import React, { useMemo } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { EditorialHeadlineReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";
import { RedPenWrap } from "./RedPen";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";

export interface NetworkNodeLabels {
  start: string;
  startSub?: string;
  top: string;
  bottom: string;
  end: string;
  endSub?: string;
}

export interface NetworkPanelSpec {
  title: string;
  badge: string;
  /** Top-left edge (Start -> Top), e.g. "T / 100 = 20m" */
  edgeTopLeft: string;
  /** Top-right edge (Top -> End), e.g. "FIXED 45m" */
  edgeTopRight: string;
  /** Bottom-left edge (Start -> Bottom), e.g. "FIXED 45m" */
  edgeBotLeft: string;
  /** Bottom-right edge (Bottom -> End), e.g. "T / 100 = 20m" */
  edgeBotRight: string;
  /** Center vertical shortcut (Top -> Bottom), shown in AFTER panel */
  shortcutLabel?: string;
  resultLabel: string;
  resultValue: string;
  resultSub: string;
}

export interface EquilibriumKpiTile {
  label: string;
  value: string;
  sub?: string;
  isRed?: boolean;
}

export interface NetworkEquilibriumBoardProps {
  sourceTag?: string;
  modelBadge?: string;
  headline?: string;
  nodes?: NetworkNodeLabels;
  beforePanel?: NetworkPanelSpec;
  afterPanel?: NetworkPanelSpec;
  kpis?: EquilibriumKpiTile[];
  stampLabel?: string;
  stampSub?: string;
  footerLeft?: string;
  footerRight?: string;
  /** Relative frame when the A -> B shortcut slams in and Nash flow collapses (default 22). */
  shortcutRevealFrame?: number;
  startFrame?: number;
  stampFrame?: number;
  width?: number;
  compact?: boolean | "vertical";
}

const DEFAULT_NODES: NetworkNodeLabels = {
  start: "START",
  startSub: "4,000 CARS",
  top: "A",
  bottom: "B",
  end: "END",
  endSub: "DEST.",
};

const DEFAULT_BEFORE_16X9: NetworkPanelSpec = {
  title: "1. BASELINE: 2 BALANCED ROUTES",
  badge: "2,000 / 2,000 SPLIT",
  edgeTopLeft: "T / 100 = 20m",
  edgeTopRight: "FIXED 45m",
  edgeBotLeft: "FIXED 45m",
  edgeBotRight: "T / 100 = 20m",
  resultLabel: "NASH EQUILIBRIUM",
  resultValue: "65 MIN",
  resultSub: "20m + 45m per car · 260K total min",
};

const DEFAULT_AFTER_16X9: NetworkPanelSpec = {
  title: "2. EXPANDED: +1 FREE SHORTCUT",
  badge: "ALL 4,000 ON SHORTCUT",
  edgeTopLeft: "T / 100 = 40m",
  edgeTopRight: "45m (UNUSED)",
  edgeBotLeft: "45m (UNUSED)",
  edgeBotRight: "T / 100 = 40m",
  shortcutLabel: "0m SHORTCUT",
  resultLabel: "NEW NASH EQUILIBRIUM",
  resultValue: "80 MIN",
  resultSub: "40m + 0m + 40m · +15m slower each",
};

const DEFAULT_BEFORE_VERTICAL: NetworkPanelSpec = {
  title: "1. BEFORE: 2 BALANCED ROUTES",
  badge: "2,000 / 2,000",
  edgeTopLeft: "20m (T/100)",
  edgeTopRight: "45m FIXED",
  edgeBotLeft: "45m FIXED",
  edgeBotRight: "20m (T/100)",
  resultLabel: "BASELINE TRIP",
  resultValue: "65 MIN",
  resultSub: "20m + 45m · balanced",
};

const DEFAULT_AFTER_VERTICAL: NetworkPanelSpec = {
  title: "2. AFTER: +0m SHORTCUT (A → B)",
  badge: "ALL 4,000 SHIFT",
  edgeTopLeft: "40m (JAM)",
  edgeTopRight: "45m IDLE",
  edgeBotLeft: "45m IDLE",
  edgeBotRight: "40m (JAM)",
  shortcutLabel: "0m LINK",
  resultLabel: "NASH COLLAPSE",
  resultValue: "80 MIN",
  resultSub: "40m + 0m + 40m · +15m",
};

const DEFAULT_KPIS_16X9: EquilibriumKpiTile[] = [
  {
    label: "BASELINE NASH (2 ROUTES)",
    value: "65 MIN",
    sub: "2,000 upper · 2,000 lower · 260K total min",
  },
  {
    label: "POST-SHORTCUT NASH (A → B)",
    value: "80 MIN",
    sub: "+15 min (+23.1%) · dominant 40m < 45m",
    isRed: true,
  },
  {
    label: "PRICE OF ANARCHY · NEW CARS",
    value: "1.23x · 0",
    sub: "Linear bound ≤ 4/3 (Roughgarden & Tardos '02)",
    isRed: true,
  },
];

const DEFAULT_KPIS_VERTICAL: EquilibriumKpiTile[] = [
  { label: "BEFORE", value: "65 MIN", sub: "2,000 / 2,000" },
  { label: "AFTER +1 ROAD", value: "80 MIN", sub: "+15m (+23.1%)", isRed: true },
  { label: "NEW CARS", value: "ZERO", sub: "PoA = 1.23x", isRed: true },
];

function roughDrawableToPaths(
  drawable: ReturnType<ReturnType<typeof rough.generator>["line"]>,
): string[] {
  const gen = rough.generator();
  return gen.toPaths(drawable).map((s) => s.d);
}

interface Point2D {
  x: number;
  y: number;
}

function lerpPt(a: Point2D, b: Point2D, t: number): Point2D {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

function samplePolyline(pts: Point2D[], progress: number): Point2D {
  const clamped = ((progress % 1) + 1) % 1;
  const segCount = pts.length - 1;
  if (segCount <= 0) return pts[0];
  const scaled = clamped * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const segT = scaled - idx;
  return lerpPt(pts[idx], pts[idx + 1], segT);
}

/**
 * EP43 Scoped Innovation Bet: NetworkEquilibriumBoard.
 * Reusable 4-node directed network equilibrium & Price-of-Anarchy forensic board (Braess's Paradox).
 * Renders side-by-side (16:9) or stacked native unscaled 760px (compact="vertical") roughjs diamond
 * graphs with solid paper-backed edge pills, live animated Wardrop/Nash traffic flow pulses,
 * strict 3-color NbeSurfaceContext auto-dark adaptation (cream / ink / crimson), and parameterized
 * 3-KPI footer.
 */
export const NetworkEquilibriumBoard: React.FC<NetworkEquilibriumBoardProps> = ({
  sourceTag = "BRAESS (1968 / 2005 TRANSP. SCI.) · ROUGHGARDEN & TARDOS (2002 JACM)",
  modelBadge = "NASH EQUILIBRIUM AUDIT",
  headline = "HOW ONE FREE SHORTCUT MAKES EVERY DRIVER 15 MINUTES SLOWER",
  nodes = DEFAULT_NODES,
  beforePanel,
  afterPanel,
  kpis,
  stampLabel = "PRICE OF ANARCHY",
  stampSub = "0 NEW CARS ADDED",
  footerLeft = "Dominant strategy: each driver sees 40m < 45m on both congested legs and locks in 80m.",
  footerRight = "Source: Braess, Nagurney & Wakolbinger (2005); Roughgarden & Tardos (2002)",
  shortcutRevealFrame = 10,
  startFrame = 0,
  stampFrame = 12,
  width,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const surface = useNbeSurface();

  const isVertical = compact === "vertical";
  const isCompact = compact === true || isVertical;
  const boardW = width ?? (isVertical ? 760 : isCompact ? 960 : 1540);
  const localFrame = Math.max(0, frame - startFrame);

  const activeBefore = beforePanel ?? (isVertical ? DEFAULT_BEFORE_VERTICAL : DEFAULT_BEFORE_16X9);
  const activeAfter = afterPanel ?? (isVertical ? DEFAULT_AFTER_VERTICAL : DEFAULT_AFTER_16X9);
  const activeKpis = kpis ?? (isVertical ? DEFAULT_KPIS_VERTICAL : DEFAULT_KPIS_16X9);

  // Strict 3-color surface tokens (NEVER #D7261E text on ink; ZERO blue; ZERO 2D gold)
  const isDark = surface === "ink";
  const isCrimson = surface === "crimson";
  const surfCfg = NBE_SURFACES[surface];
  const cardBg = isDark ? "#181B22" : isCrimson ? "#8F140E" : NBE_COLORS.paper;
  const subPanelBg = isDark ? "#111318" : isCrimson ? "#75100B" : "#F3F1EA";
  const inkText = isDark || isCrimson ? NBE_COLORS.paper : NBE_COLORS.ink;
  const mutedText = isDark
    ? "rgba(250,250,247,0.74)"
    : isCrimson
      ? "rgba(250,250,247,0.84)"
      : NBE_COLORS.muted;
  const borderCol = isDark
    ? "rgba(250,250,247,0.28)"
    : isCrimson
      ? "rgba(250,250,247,0.45)"
      : NBE_COLORS.ink;
  const accentCol = surfCfg.accentText; // #D7261E on cream, #FF625B on ink, #FFFFFF on crimson
  const accentFill = isCrimson ? "#FFFFFF" : NBE_COLORS.red;
  const neutralStroke = isDark
    ? "rgba(250,250,247,0.78)"
    : isCrimson
      ? "rgba(250,250,247,0.82)"
      : "#1F2229";
  const idleStroke = isDark
    ? "rgba(250,250,247,0.24)"
    : isCrimson
      ? "rgba(250,250,247,0.28)"
      : "rgba(17,17,17,0.24)";
  const pillBg = isDark ? "#151820" : isCrimson ? "#6B0E09" : NBE_COLORS.paper;
  const redPillBg = isDark ? "#2A1214" : isCrimson ? "#570B07" : "#FDECEB";

  const entrySpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 135, mass: 0.9 },
  });
  const shortcutSpring = spring({
    frame: Math.max(0, localFrame - shortcutRevealFrame),
    fps,
    config: { damping: 14, stiffness: 185, mass: 0.8 },
  });
  const stampSpring = spring({
    frame: Math.max(0, localFrame - stampFrame),
    fps,
    config: { damping: 13, stiffness: 210, mass: 0.7 },
  });

  // Geometry coordinates for 4-node Braess diamond inside each panel SVG
  const svgW = isVertical ? 692 : 684;
  const svgH = isVertical ? 196 : 292;
  const nodeR = isVertical ? 23 : 27;

  const ptStart: Point2D = { x: isVertical ? 66 : 72, y: svgH / 2 };
  const ptTop: Point2D = { x: svgW / 2, y: isVertical ? 34 : 48 };
  const ptBot: Point2D = { x: svgW / 2, y: svgH - (isVertical ? 34 : 48) };
  const ptEnd: Point2D = { x: svgW - (isVertical ? 66 : 72), y: svgH / 2 };

  // Memoize all roughjs strokes strictly before any conditional returns
  const roughEdges = useMemo(() => {
    const gen = rough.generator();
    const mkLine = (a: Point2D, b: Point2D, seed: number, widthPx = 2.6) =>
      roughDrawableToPaths(
        gen.line(a.x, a.y, b.x, b.y, {
          roughness: 1.05,
          strokeWidth: widthPx,
          seed,
        }),
      );
    return {
      topLeft: mkLine(ptStart, ptTop, 4301),
      topRight: mkLine(ptTop, ptEnd, 4302),
      botLeft: mkLine(ptStart, ptBot, 4303),
      botRight: mkLine(ptBot, ptEnd, 4304),
      shortcut: mkLine(
        { x: ptTop.x, y: ptTop.y + nodeR + 4 },
        { x: ptBot.x, y: ptBot.y - nodeR - 6 },
        4305,
        3.4,
      ),
      nodeStart: roughDrawableToPaths(
        gen.circle(ptStart.x, ptStart.y, nodeR * 2, { roughness: 0.9, strokeWidth: 2.2, seed: 4310 }),
      ),
      nodeTop: roughDrawableToPaths(
        gen.circle(ptTop.x, ptTop.y, nodeR * 2, { roughness: 0.9, strokeWidth: 2.2, seed: 4311 }),
      ),
      nodeBot: roughDrawableToPaths(
        gen.circle(ptBot.x, ptBot.y, nodeR * 2, { roughness: 0.9, strokeWidth: 2.2, seed: 4312 }),
      ),
      nodeEnd: roughDrawableToPaths(
        gen.circle(ptEnd.x, ptEnd.y, nodeR * 2, { roughness: 0.9, strokeWidth: 2.2, seed: 4313 }),
      ),
    };
  }, [ptStart.x, ptStart.y, ptTop.x, ptTop.y, ptBot.x, ptBot.y, ptEnd.x, ptEnd.y, nodeR]);

  // Continuous deterministic vehicle flow pulses
  const flowPhase = localFrame * 0.015;
  const beforeUpperDots = [0.08, 0.42, 0.76].map((off) =>
    samplePolyline([ptStart, ptTop, ptEnd], flowPhase + off),
  );
  const beforeLowerDots = [0.24, 0.58, 0.92].map((off) =>
    samplePolyline([ptStart, ptBot, ptEnd], flowPhase + off),
  );

  // After shortcut activates, all 4,000 drivers pile onto the Z-path: Start -> A -> B -> End
  const shortcutActive = shortcutSpring > 0.35;
  const afterCollapseDots = [0.0, 0.17, 0.34, 0.51, 0.68, 0.85].map((off) =>
    samplePolyline([ptStart, ptTop, ptBot, ptEnd], flowPhase * 0.78 + off),
  );

  // Pill label coordinates placed cleanly along each edge (guaranteed >=38px clear of START/END sublabels and >=22px clear of center shortcut)
  const pillW = isVertical ? 124 : 154;
  const pillH = isVertical ? 28 : 32;
  const pillFont = isVertical ? 15 : 15;

  const posTopLeft = { x: lerpPt(ptStart, ptTop, 0.52).x, y: lerpPt(ptStart, ptTop, 0.52).y - (isVertical ? 15 : 18) };
  const posTopRight = { x: lerpPt(ptTop, ptEnd, 0.48).x, y: lerpPt(ptTop, ptEnd, 0.48).y - (isVertical ? 15 : 18) };
  const posBotLeft = { x: lerpPt(ptStart, ptBot, 0.56).x, y: lerpPt(ptStart, ptBot, 0.56).y + (isVertical ? 14 : 18) };
  const posBotRight = { x: lerpPt(ptBot, ptEnd, 0.44).x, y: lerpPt(ptBot, ptEnd, 0.44).y + (isVertical ? 14 : 18) };
  const posShortcut = { x: svgW / 2, y: svgH / 2 };

  const renderEdgePill = (
    cx: number,
    cy: number,
    label: string,
    opts: { isRed?: boolean; isIdle?: boolean; customW?: number },
  ) => {
    const w = opts.customW ?? pillW;
    const h = pillH;
    const fill = opts.isRed ? redPillBg : pillBg;
    const stroke = opts.isRed ? accentCol : opts.isIdle ? idleStroke : borderCol;
    const txtColor = opts.isRed ? accentCol : opts.isIdle ? mutedText : inkText;
    return (
      <g>
        {/* Always 100% opaque solid backing rect so dashed/roughjs edges NEVER slice through digits */}
        <rect
          x={cx - w / 2}
          y={cy - h / 2}
          width={w}
          height={h}
          rx={3}
          fill={fill}
          stroke={stroke}
          strokeWidth={opts.isRed ? 2.2 : 1.6}
        />
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fill={txtColor}
          opacity={opts.isIdle ? 0.72 : 1}
          fontFamily={NBE_FONTS.mono}
          fontSize={pillFont}
          fontWeight={800}
        >
          {label}
        </text>
      </g>
    );
  };

  const renderNode = (
    pt: Point2D,
    ringPaths: string[],
    label: string,
    sub: string | undefined,
    isHot: boolean,
  ) => (
    <g>
      <circle cx={pt.x} cy={pt.y} r={nodeR - 1} fill={isHot ? accentFill : cardBg} />
      {ringPaths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={isHot ? accentFill : neutralStroke}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      ))}
      <text
        x={pt.x}
        y={pt.y + (isVertical ? 5 : 6)}
        textAnchor="middle"
        fill={isHot ? (isCrimson ? "#111111" : NBE_COLORS.paper) : inkText}
        fontFamily={NBE_FONTS.condensed}
        fontSize={label.length > 2 ? (isVertical ? 15 : 16) : isVertical ? 20 : 23}
        fontWeight={900}
      >
        {label}
      </text>
      {sub && (
        <text
          x={pt.x}
          y={pt.y + nodeR + (isVertical ? 17 : 19)}
          textAnchor="middle"
          fill={mutedText}
          fontFamily={NBE_FONTS.mono}
          fontSize={isVertical ? 15 : 13}
          fontWeight={700}
        >
          {sub}
        </text>
      )}
    </g>
  );

  const renderDiamondPanel = (panel: NetworkPanelSpec, variant: "before" | "after") => {
    const isAfter = variant === "after";
    const showRedCollapse = isAfter && shortcutActive;
    return (
      <div
        style={{
          flex: isVertical ? "none" : "1 1 50%",
          background: subPanelBg,
          border: isAfter ? `2px solid ${accentCol}` : `1.5px solid ${borderCol}`,
          padding: isVertical ? "10px 12px 10px" : "14px 16px 14px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Panel header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: isVertical ? 4 : 6,
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.04em",
              color: inkText,
            }}
          >
            {panel.title}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: isVertical ? 15 : 14,
              fontWeight: 800,
              color: isAfter ? accentCol : mutedText,
              border: `1.5px solid ${isAfter ? accentCol : borderCol}`,
              background: isAfter ? redPillBg : pillBg,
              padding: "2px 8px",
              whiteSpace: "nowrap",
            }}
          >
            {panel.badge}
          </span>
        </div>

        {/* Hand-drawn roughjs 4-node Braess diamond SVG */}
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <svg
            width="100%"
            height={svgH}
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ overflow: "visible" }}
          >
            {/* Outer diamond edges */}
            {roughEdges.topLeft.map((d, i) => (
              <path
                key={`tl-${i}`}
                d={d}
                fill="none"
                stroke={showRedCollapse ? accentFill : neutralStroke}
                strokeWidth={showRedCollapse ? 4.4 : 2.6}
                strokeLinecap="round"
              />
            ))}
            {roughEdges.topRight.map((d, i) => (
              <path
                key={`tr-${i}`}
                d={d}
                fill="none"
                stroke={showRedCollapse ? idleStroke : neutralStroke}
                strokeWidth={showRedCollapse ? 1.8 : 2.6}
                strokeDasharray={showRedCollapse ? "7 6" : undefined}
                strokeLinecap="round"
              />
            ))}
            {roughEdges.botLeft.map((d, i) => (
              <path
                key={`bl-${i}`}
                d={d}
                fill="none"
                stroke={showRedCollapse ? idleStroke : neutralStroke}
                strokeWidth={showRedCollapse ? 1.8 : 2.6}
                strokeDasharray={showRedCollapse ? "7 6" : undefined}
                strokeLinecap="round"
              />
            ))}
            {roughEdges.botRight.map((d, i) => (
              <path
                key={`br-${i}`}
                d={d}
                fill="none"
                stroke={showRedCollapse ? accentFill : neutralStroke}
                strokeWidth={showRedCollapse ? 4.4 : 2.6}
                strokeLinecap="round"
              />
            ))}

            {/* Center vertical A -> B shortcut (AFTER panel only) */}
            {isAfter && (
              <g opacity={interpolate(shortcutSpring, [0, 1], [0, 1])}>
                {roughEdges.shortcut.map((d, i) => (
                  <path
                    key={`sc-${i}`}
                    d={d}
                    fill="none"
                    stroke={accentFill}
                    strokeWidth={4.6}
                    strokeLinecap="round"
                  />
                ))}
                {/* Downward arrowhead onto Node B */}
                <polygon
                  points={`${ptBot.x},${ptBot.y - nodeR - 2} ${ptBot.x - 9},${ptBot.y - nodeR - 16} ${ptBot.x + 9},${ptBot.y - nodeR - 16}`}
                  fill={accentFill}
                />
              </g>
            )}

            {/* Animated Wardrop/Nash vehicle flow pulses */}
            {!showRedCollapse ? (
              <>
                {beforeUpperDots.map((p, idx) => (
                  <circle
                    key={`bu-${idx}`}
                    cx={p.x}
                    cy={p.y}
                    r={6.5}
                    fill={inkText}
                    stroke={cardBg}
                    strokeWidth={2}
                  />
                ))}
                {beforeLowerDots.map((p, idx) => (
                  <circle
                    key={`blp-${idx}`}
                    cx={p.x}
                    cy={p.y}
                    r={6.5}
                    fill={inkText}
                    stroke={cardBg}
                    strokeWidth={2}
                  />
                ))}
              </>
            ) : (
              afterCollapseDots.map((p, idx) => (
                <circle
                  key={`ac-${idx}`}
                  cx={p.x}
                  cy={p.y}
                  r={7.5}
                  fill={accentFill}
                  stroke={cardBg}
                  strokeWidth={2.2}
                />
              ))
            )}

            {/* 4 Network Nodes */}
            {renderNode(ptStart, roughEdges.nodeStart, nodes.start, nodes.startSub, false)}
            {renderNode(ptTop, roughEdges.nodeTop, nodes.top, undefined, showRedCollapse)}
            {renderNode(ptBot, roughEdges.nodeBot, nodes.bottom, undefined, showRedCollapse)}
            {renderNode(ptEnd, roughEdges.nodeEnd, nodes.end, nodes.endSub, false)}

            {/* Solid paper-backed edge labels (rendered LAST so zero strokes cross text) */}
            {renderEdgePill(posTopLeft.x, posTopLeft.y, panel.edgeTopLeft, {
              isRed: showRedCollapse,
            })}
            {renderEdgePill(posTopRight.x, posTopRight.y, panel.edgeTopRight, {
              isIdle: showRedCollapse,
            })}
            {renderEdgePill(posBotLeft.x, posBotLeft.y, panel.edgeBotLeft, {
              isIdle: showRedCollapse,
            })}
            {renderEdgePill(posBotRight.x, posBotRight.y, panel.edgeBotRight, {
              isRed: showRedCollapse,
            })}
            {isAfter && panel.shortcutLabel && shortcutSpring > 0.15 && (
              <g opacity={interpolate(shortcutSpring, [0.15, 0.85], [0, 1], { extrapolateRight: "clamp" })}>
                {renderEdgePill(posShortcut.x, posShortcut.y, panel.shortcutLabel, {
                  isRed: true,
                  customW: isVertical ? 110 : 142,
                })}
              </g>
            )}
          </svg>
        </div>

        {/* Bottom equilibrium readout strip */}
        <div
          style={{
            marginTop: isVertical ? 4 : 6,
            background: cardBg,
            border: `1.5px solid ${showRedCollapse ? accentCol : borderCol}`,
            padding: isVertical ? "6px 12px" : "8px 14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: isVertical ? 15 : 14,
                fontWeight: 800,
                color: showRedCollapse ? accentCol : mutedText,
                letterSpacing: "0.04em",
              }}
            >
              {panel.resultLabel}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.body,
                fontSize: 15,
                color: mutedText,
                marginTop: 1,
              }}
            >
              {panel.resultSub}
            </div>
          </div>
          {isAfter ? (
            <RedPenWrap
              mode="circle"
              startFrame={startFrame + shortcutRevealFrame + 8}
              durationFrames={14}
              padX={10}
              padY={10}
              seed={4388}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: isVertical ? 28 : 34,
                  fontWeight: 900,
                  color: accentCol,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                {panel.resultValue}
              </span>
            </RedPenWrap>
          ) : (
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: isVertical ? 28 : 34,
                fontWeight: 900,
                color: inkText,
                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              {panel.resultValue}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: boardW,
        background: cardBg,
        border: `2.5px solid ${borderCol}`,
        boxShadow: isDark ? "0 18px 48px rgba(0,0,0,0.48)" : "6px 6px 0px rgba(17,17,17,0.14)",
        padding: isVertical ? "14px 16px 12px" : "20px 24px 18px",
        boxSizing: "border-box",
        color: inkText,
        transform: `translateY(${interpolate(entrySpring, [0, 1], [18, 0])}px)`,
        opacity: interpolate(entrySpring, [0, 1], [0.25, 1]),
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top forensic audit strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1.5px solid ${borderCol}`,
          paddingBottom: isVertical ? 6 : 9,
          marginBottom: isVertical ? 8 : 10,
          gap: 12,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 15 : 14,
            fontWeight: 700,
            letterSpacing: "0.05em",
            color: mutedText,
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {sourceTag}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: isVertical ? 15 : 14,
            fontWeight: 800,
            letterSpacing: "0.07em",
            color: isCrimson ? "#111111" : NBE_COLORS.paper,
            background: isCrimson ? NBE_COLORS.paper : NBE_COLORS.red,
            padding: "3px 10px",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Editorial headline */}
      <div style={{ marginBottom: isVertical ? 8 : 12 }}>
        <EditorialHeadlineReveal
          text={headline}
          startFrame={startFrame + 2}
          fontSize={isVertical ? 24 : 30}
          color={inkText}
          textAlign="left"
          lineHeight={1.1}
        />
      </div>

      {/* Main 2-panel comparison: side-by-side (16:9) or stacked (compact="vertical") */}
      <div
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          gap: isVertical ? 10 : 18,
          alignItems: "stretch",
        }}
      >
        {renderDiamondPanel(activeBefore, "before")}
        {renderDiamondPanel(activeAfter, "after")}
      </div>

      {/* Bottom 3-KPI Price-of-Anarchy forensic footer strip (guarantees dense lower half, 100% settled by localFrame <= 10) */}
      <div
        style={{
          marginTop: isVertical ? 10 : 14,
          display: "grid",
          gridTemplateColumns: isVertical ? "repeat(3, 1fr)" : "repeat(3, 1fr) auto",
          gap: isVertical ? 8 : 12,
          alignItems: "stretch",
        }}
      >
        {activeKpis.map((tile, idx) => {
          const tileSpring = spring({
            frame: Math.max(0, localFrame - idx * 2),
            fps,
            config: { damping: 18, stiffness: 220 },
          });
          return (
            <div
              key={tile.label}
              style={{
                background: subPanelBg,
                border: `2px solid ${tile.isRed ? accentCol : borderCol}`,
                padding: isVertical ? "8px 10px" : "10px 14px",
                opacity: interpolate(tileSpring, [0, 1], [0.82, 1]),
                transform: `translateY(${interpolate(tileSpring, [0, 1], [5, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: isVertical ? 15 : 13,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  color: tile.isRed && isDark ? "rgba(250,250,247,0.88)" : mutedText,
                }}
              >
                {tile.label}
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: isVertical ? 26 : 30,
                  fontWeight: 900,
                  color: tile.isRed ? accentCol : inkText,
                  lineHeight: 1.05,
                  marginTop: 2,
                }}
              >
                {tile.value}
              </div>
              {tile.sub && (
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: isVertical ? 15 : 14,
                    color: isDark ? "rgba(250,250,247,0.84)" : mutedText,
                    lineHeight: 1.2,
                    marginTop: 2,
                  }}
                >
                  {tile.sub}
                </div>
              )}
            </div>
          );
        })}

        {/* Compact editorial stamp badge (16:9 only, <=1deg tilt for clean Gate B clearance) */}
        {!isVertical && (
          <div
            style={{
              background: redPillBg,
              border: `2.5px solid ${accentCol}`,
              padding: "10px 16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              minWidth: 196,
              opacity: interpolate(stampSpring, [0, 1], [0, 1]),
              transform: `scale(${interpolate(stampSpring, [0, 1], [1.14, 1])}) rotate(-1deg)`,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: "0.04em",
                color: accentCol,
                lineHeight: 1.05,
              }}
            >
              {stampLabel}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: inkText,
                marginTop: 4,
              }}
            >
              {stampSub}
            </div>
          </div>
        )}
      </div>

      {/* Bottom citation line */}
      {!isVertical && (
        <div
          style={{
            marginTop: 10,
            paddingTop: 8,
            borderTop: `1px solid ${borderCol}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            fontFamily: NBE_FONTS.mono,
            fontSize: 13,
            fontWeight: 600,
            color: mutedText,
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ whiteSpace: "nowrap" }}>{footerRight}</span>
        </div>
      )}
    </div>
  );
};
