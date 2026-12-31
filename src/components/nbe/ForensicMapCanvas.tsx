import React, { useMemo } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { merge, mesh } from "topojson-client";
import type { GeometryCollection, MultiPolygon, Polygon, Topology } from "topojson-specification";
import { evolvePath } from "@remotion/paths";
import worldData from "world-atlas/countries-110m.json";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../design/tokens";
import { GraphPaperDesk } from "./GraphPaperDesk";
import { SAFE_9X16 } from "./VerticalEditorialKit";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export interface ForensicMapPin {
  name: string;
  lon: number;
  lat: number;
  tag?: string;
  isRed?: boolean;
  revealFrame?: number;
  /** v5.1: optional explicit label side override; defaults to automatic 2D collision avoidance. */
  labelSide?: "auto" | "right" | "left" | "top" | "bottom";
}

export interface ForensicMapArc {
  from: [number, number];
  to: [number, number];
  label?: string;
  labelDx?: number;
  labelDy?: number;
  startFrame?: number;
  durationFrames?: number;
}

export interface ForensicMapCanvasProps {
  pins: ForensicMapPin[];
  arcs?: ForensicMapArc[];
  center?: [number, number];
  scale?: number;
  eyebrow?: string;
  title?: string;
  surface?: "cream" | "ink";
  vertical?: boolean;
  children?: React.ReactNode;
}

/**
 * Not Boring Economics v5 — Merged 2-Path (topojson.merge + topojson.mesh) Forensic World Map.
 * Renders cleanly on NBE's warm archival cream or obsidian ink ledger grid with animated
 * Signal Red trade/capital arcs and receipt-style location pins (zero cyanotype blue, fast on --gl=swangle).
 */
export const ForensicMapCanvas: React.FC<ForensicMapCanvasProps> = ({
  pins,
  arcs = [],
  center,
  scale,
  eyebrow = "GLOBAL LEDGER MAP",
  title,
  surface = "cream",
  vertical = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pal = NBE_SURFACES[surface];
  const isCream = surface === "cream";
  const mapW = vertical ? 1080 : 1920;
  const mapH = vertical ? 1080 : 1080;

  const resolvedCenter: [number, number] = center ?? (pins.length ? [pins[0].lon, pins[0].lat] : [-20, 35]);
  const resolvedScale = scale ?? (vertical ? 280 : 450);

  const { landD, bordersD, projectedPins, projectedArcs } = useMemo(() => {
    const topo = worldData as unknown as Topology<{ countries: GeometryCollection }>;
    const polys = topo.objects.countries.geometries.filter(
      (g): g is Polygon | MultiPolygon => g.type === "Polygon" || g.type === "MultiPolygon",
    );
    const mergedLand = merge(topo, polys);
    const innerBorders = mesh(topo, topo.objects.countries, (a, b) => a !== b);

    const proj = geoNaturalEarth1()
      .center(resolvedCenter)
      .scale(resolvedScale)
      .translate(vertical ? [mapW * 0.5, mapH * 0.52] : [mapW * 0.52, mapH * 0.55]);
    const pathGen = geoPath(proj);

    const rawPins = pins.map((pin) => {
      const xy = proj([pin.lon, pin.lat]) ?? [mapW * 0.5, mapH * 0.5];
      return { ...pin, x: xy[0], y: xy[1] };
    });

    // v5.1 Greedy 2D bounding-box collision solver so clustered regional pins NEVER stack over each other.
    const boxW = vertical ? 248 : 284;
    const safeMinX = vertical ? SAFE_9X16.left + 12 : 44;
    const safeMaxX = vertical ? SAFE_9X16.left + SAFE_9X16.width - 20 : mapW - 44;
    const safeMinY = vertical ? 116 : 196;
    const safeMaxY = vertical ? 960 : mapH - 44;
    const pad = 14;
    const placedBoxes: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];

    const overlapsAny = (x1: number, y1: number, x2: number, y2: number): boolean => {
      if (x1 < safeMinX || x2 > safeMaxX || y1 < safeMinY || y2 > safeMaxY) return true;
      return placedBoxes.some((b) => !(x2 + pad <= b.x1 || x1 - pad >= b.x2 || y2 + pad <= b.y1 || y1 - pad >= b.y2));
    };

    const pPins = rawPins.map((pin) => {
      const boxH = pin.tag ? 66 : 44;
      const preferLeft = pin.labelSide === "left" || (pin.labelSide !== "right" && pin.x + 18 + boxW > safeMaxX);
      const baseRight: [number, number] = [20, -Math.round(boxH / 2)];
      const baseLeft: [number, number] = [-boxW - 20, -Math.round(boxH / 2)];
      const baseTop: [number, number] = [-Math.round(boxW / 2), -boxH - 28];
      const baseBot: [number, number] = [-Math.round(boxW / 2), 28];

      const orderedCandidates: Array<[number, number]> = [];
      if (pin.labelSide === "top") orderedCandidates.push(baseTop);
      else if (pin.labelSide === "bottom") orderedCandidates.push(baseBot);
      else if (pin.labelSide === "left") orderedCandidates.push(baseLeft);
      else if (pin.labelSide === "right") orderedCandidates.push(baseRight);

      orderedCandidates.push(
        preferLeft ? baseLeft : baseRight,
        preferLeft ? baseRight : baseLeft,
        [24, -boxH - 26],
        [-boxW - 24, -boxH - 26],
        [24, 28],
        [-boxW - 24, 28],
        baseTop,
        baseBot,
        [102, -boxH - 54],
        [-boxW - 102, -boxH - 54],
        [102, 62],
        [-boxW - 102, 62],
        [176, -Math.round(boxH / 2)],
        [-boxW - 176, -Math.round(boxH / 2)],
        [140, -boxH - 108],
        [-boxW - 140, -boxH - 108],
        [140, 118],
        [-boxW - 140, 118],
      );

      let chosen: [number, number] = orderedCandidates[0];
      for (const [dx, dy] of orderedCandidates) {
        const bx1 = pin.x + dx;
        const by1 = pin.y + dy;
        if (!overlapsAny(bx1, by1, bx1 + boxW, by1 + boxH)) {
          chosen = [dx, dy];
          break;
        }
      }
      const clampedX = Math.max(safeMinX, Math.min(safeMaxX - boxW, pin.x + chosen[0])) - pin.x;
      const clampedY = Math.max(safeMinY, Math.min(safeMaxY - boxH, pin.y + chosen[1])) - pin.y;
      placedBoxes.push({
        x1: pin.x + clampedX,
        y1: pin.y + clampedY,
        x2: pin.x + clampedX + boxW,
        y2: pin.y + clampedY + boxH,
      });
      return { ...pin, boxW, boxH, boxX: clampedX, boxY: clampedY };
    });

    const pArcs = arcs.map((arc) => {
      const a = proj(arc.from) ?? [mapW * 0.35, mapH * 0.5];
      const b = proj(arc.to) ?? [mapW * 0.65, mapH * 0.5];
      const mx = (a[0] + b[0]) / 2;
      const my = Math.min(a[1], b[1]) - (vertical ? 78 : 118);
      // True quadratic Bezier curve midpoint at t=0.5 (hugs the arc cleanly instead of floating at control point)
      const apexX = 0.25 * a[0] + 0.5 * mx + 0.25 * b[0];
      const apexY = 0.25 * a[1] + 0.5 * my + 0.25 * b[1];
      return {
        ...arc,
        d: `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`,
        midX: apexX,
        midY: apexY,
      };
    });

    return {
      landD: pathGen(mergedLand) ?? "",
      bordersD: pathGen(innerBorders) ?? "",
      projectedPins: pPins,
      projectedArcs: pArcs,
    };
  }, [pins, arcs, resolvedCenter, resolvedScale, vertical, mapW, mapH]);

  const span = Math.max(45, durationInFrames - 1);
  const panX = interpolate(frame, [0, span], vertical ? [16, -16] : [26, -26], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });
  const camScale = interpolate(frame, [0, span], [1.0, 1.06], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });
  const pulse = (frame % 30) / 30;

  return (
    <GraphPaperDesk surface={surface} vertical={vertical} drift>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: vertical ? 280 : 0,
          width: mapW,
          height: mapH,
          transform: `translate3d(${panX.toFixed(1)}px, 0, 0) scale(${camScale.toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        <svg width={mapW} height={mapH} viewBox={`0 0 ${mapW} ${mapH}`} style={{ overflow: "visible" }}>
          <path d={landD} fill={pal.landFill} stroke={pal.landStroke} strokeWidth={1.6} strokeLinejoin="round" />
          <path
            d={bordersD}
            fill="none"
            stroke={isCream ? "rgba(17,17,17,0.24)" : "rgba(250,250,247,0.26)"}
            strokeWidth={0.9}
            strokeLinejoin="round"
          />

          {projectedArcs.map((arc, idx) => {
            const st = arc.startFrame ?? 20 + idx * 14;
            const dur = arc.durationFrames ?? 36;
            const p = interpolate(frame, [st, st + dur], [0, 1], { ...CLAMP, easing: Easing.inOut(Easing.cubic) });
            if (p <= 0.01) return null;
            const ev = evolvePath(p, arc.d);
            return (
              <g key={`arc-${idx}`}>
                <path
                  d={arc.d}
                  fill="none"
                  stroke={NBE_COLORS.red}
                  strokeWidth={vertical ? 5 : 6}
                  strokeLinecap="round"
                  strokeDasharray={ev.strokeDasharray}
                  strokeDashoffset={ev.strokeDashoffset}
                />
                {arc.label && p > 0.6 && (
                  <text
                    x={arc.midX + (arc.labelDx ?? 0)}
                    y={arc.midY + (arc.labelDy ?? -12)}
                    textAnchor="middle"
                    fontFamily={NBE_FONTS.mono}
                    fontSize={vertical ? 14 : 16}
                    fontWeight={800}
                    fill={isCream ? NBE_COLORS.red : "#FFFFFF"}
                    stroke={isCream ? NBE_COLORS.paper : "#111111"}
                    strokeWidth={6}
                    paintOrder="stroke"
                    opacity={interpolate(p, [0.6, 0.95], [0, 1], CLAMP)}
                  >
                    {arc.label.toUpperCase()}
                  </text>
                )}
              </g>
            );
          })}

          {projectedPins.map((pin, idx) => {
            const rf = pin.revealFrame ?? 4 + idx * 14;
            const pop = spring({ frame: Math.max(0, frame - rf), fps, config: { damping: 12, stiffness: 205, mass: 0.7 } });
            if (frame < rf || pop <= 0.02) return null;
            const dotCol = pin.isRed !== false ? NBE_COLORS.red : NBE_COLORS.ink;
            const { boxW, boxH, boxX, boxY } = pin;
            const anchorX = Math.max(boxX, Math.min(boxX + boxW, 0));
            const anchorY = Math.max(boxY, Math.min(boxY + boxH, 0));
            const needsLeader = Math.hypot(anchorX, anchorY) > 26;
            return (
              <g key={`pin-${idx}`} transform={`translate(${pin.x.toFixed(1)}, ${pin.y.toFixed(1)})`}>
                {needsLeader && (
                  <line
                    x1={0}
                    y1={0}
                    x2={(anchorX * pop).toFixed(1)}
                    y2={(anchorY * pop).toFixed(1)}
                    stroke={dotCol}
                    strokeWidth={2.2}
                    strokeDasharray="5 4"
                    opacity={0.92}
                  />
                )}
                <circle r={10 + pulse * 24} fill="none" stroke={dotCol} strokeWidth={2.5} opacity={1 - pulse} />
                <circle r={10 * pop} fill={dotCol} stroke="#FFFFFF" strokeWidth={3} />
                <g transform={`translate(${boxX.toFixed(1)}, ${boxY.toFixed(1)}) scale(${pop.toFixed(3)})`}>
                  <rect
                    width={boxW}
                    height={boxH}
                    fill={isCream ? NBE_COLORS.receipt : "#14161B"}
                    stroke={isCream ? NBE_COLORS.ink : "rgba(255,255,255,0.45)"}
                    strokeWidth={2.5}
                  />
                  <rect width={boxW} height={6} fill={dotCol} />
                  <text
                    x={14}
                    y={30}
                    fontFamily={NBE_FONTS.mono}
                    fontSize={vertical ? 14 : 15}
                    fontWeight={700}
                    fill={pal.text}
                  >
                    {pin.name.toUpperCase()}
                  </text>
                  {pin.tag && (
                    <text
                      x={14}
                      y={54}
                      fontFamily={NBE_FONTS.condensed}
                      fontSize={vertical ? 20 : 22}
                      fontWeight={700}
                      fill={NBE_COLORS.red}
                    >
                      {pin.tag.toUpperCase()}
                    </text>
                  )}
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Header bar — positioned cleanly below VerticalProgressBar in 9:16 with contrast scrim */}
      <div
        style={{
          position: "absolute",
          top: vertical ? SAFE_9X16.top + 42 : 62,
          left: vertical ? SAFE_9X16.left + 8 : 84,
          right: vertical ? SAFE_9X16.right + 8 : 84,
          pointerEvents: "none",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 2.0,
            padding: "5px 14px",
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
        {title && (
          <div
            style={{
              marginTop: 10,
              display: vertical ? "inline-block" : "block",
              backgroundColor: vertical
                ? isCream
                  ? "rgba(250,250,247,0.92)"
                  : "rgba(18,20,25,0.88)"
                : "transparent",
              padding: vertical ? "10px 14px" : 0,
              borderLeft: vertical ? `6px solid ${NBE_COLORS.red}` : "none",
              fontFamily: NBE_FONTS.serif,
              fontSize: vertical ? 46 : 60,
              fontWeight: 800,
              lineHeight: 1.0,
              color: pal.text,
              textShadow: isCream
                ? "0 2px 10px rgba(252,251,247,0.92)"
                : "0 3px 16px rgba(14,16,20,0.88)",
            }}
          >
            {title}
          </div>
        )}
      </div>

      {children}
    </GraphPaperDesk>
  );
};
