import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES, type NbeSurfaceVariant } from "../../design/tokens";
import { EditorialHeadlineReveal, EditorialSubtitleReveal } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";

export interface ChartDatum {
  label: string;
  value: number;
  displayValue: string;
  isRed?: boolean;
}

export interface MarkerChartProps {
  title: string;
  subtitle?: string;
  data: ChartDatum[];
  maxValue?: number;
  startFrame?: number;
  surface?: NbeSurfaceVariant;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  seed?: number;
  animateHeader?: boolean;
}

/**
 * Hand-drawn marker bar chart on graph paper using roughjs.
 * Strict color rule: neutral grey/black bars + ONE Signal Red bar (auto-adapts to cream/ink/crimson).
 */
export const MarkerChart: React.FC<MarkerChartProps> = ({
  title,
  subtitle,
  data,
  maxValue,
  startFrame = 0,
  surface,
  x = 920,
  y = 220,
  width = 820,
  height = 600,
  seed = 31,
  animateHeader = true,
}) => {
  const frame = useCurrentFrame();
  const inheritedSurface = useNbeSurface();
  const activeSurface: NbeSurfaceVariant = surface ?? inheritedSurface;
  const pal = NBE_SURFACES[activeSurface];
  const isCream = activeSurface === "cream";
  const isInk = activeSurface === "ink";
  const isCrimson = activeSurface === "crimson";

  const axisStroke = isCream ? NBE_COLORS.ink : pal.text;
  const accentStroke = isCrimson ? "#FFFFFF" : isInk ? "#FF625B" : NBE_COLORS.red;
  const accentFill = isCrimson ? "#FFFFFF" : isInk ? "#FF625B" : NBE_COLORS.red;
  const neutralFill = isCream
    ? NBE_COLORS.barGrey
    : isInk
      ? "rgba(250, 250, 247, 0.72)"
      : "rgba(255, 250, 245, 0.42)";
  const neutralStroke = isCream ? NBE_COLORS.ink : isInk ? "#FAFAF7" : "rgba(255, 250, 245, 0.86)";
  const subTextCol = isCream ? NBE_COLORS.inkSoft : pal.text;
  const mutedCol = isCream ? NBE_COLORS.muted : pal.muted;

  const topVal = maxValue ?? Math.max(...data.map((d) => d.value), 1) * 1.18;

  const chartLeft = 40;
  const chartTop = 128;
  const chartW = width - 80;
  const chartH = height - 210;
  const baseY = chartTop + chartH;

  const axisPaths = useMemo(() => {
    const gen = rough.generator();
    const xAxis = gen.line(chartLeft, baseY, chartLeft + chartW, baseY, {
      roughness: 1.5,
      bowing: 0.8,
      seed,
    });
    const yAxis = gen.line(chartLeft, chartTop - 16, chartLeft, baseY, {
      roughness: 1.5,
      bowing: 0.8,
      seed: seed + 1,
    });
    return [...gen.toPaths(xAxis).map((p) => p.d), ...gen.toPaths(yAxis).map((p) => p.d)];
  }, [chartLeft, chartTop, chartW, baseY, seed]);

  const slotW = chartW / Math.max(1, data.length);
  const barW = Math.min(130, slotW * 0.56);

  const barDrawables = useMemo(() => {
    const gen = rough.generator();
    return data.map((d, i) => {
      const h = Math.max(8, (d.value / topVal) * (chartH - 20));
      const bx = chartLeft + i * slotW + (slotW - barW) / 2;
      const by = baseY - h;
      const rect = gen.rectangle(bx, by, barW, h, {
        fill: d.isRed ? accentFill : neutralFill,
        fillStyle: "hachure",
        hachureAngle: -42,
        hachureGap: d.isRed ? 7 : 10,
        fillWeight: d.isRed ? 3.8 : 2.6,
        stroke: d.isRed ? accentStroke : neutralStroke,
        strokeWidth: d.isRed ? 3.6 : 2.6,
        roughness: 1.6,
        seed: seed + 10 + i * 7,
      });
      return { bx, by, h, paths: gen.toPaths(rect) };
    });
  }, [data, topVal, chartH, chartLeft, slotW, barW, baseY, seed, accentFill, neutralFill, accentStroke, neutralStroke]);

  const titleOp = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, opacity: titleOp }}>
      <EditorialHeadlineReveal
        text={title}
        startFrame={startFrame}
        durationFrames={14}
        fontSize={42}
        color={pal.text}
        italicColor={pal.accentText}
        animate={animateHeader}
      />
      {subtitle && (
        <EditorialSubtitleReveal
          text={subtitle}
          startFrame={startFrame < 0 ? startFrame : startFrame + 6}
          fontSize={16}
          color={mutedCol}
          animate={animateHeader}
          style={{ marginTop: 8 }}
        />
      )}

      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
      >
        {axisPaths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={axisStroke}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        ))}

        {barDrawables.map((b, i) => {
          const datum = data[i];
          const barStart = startFrame + 6 + i * 5;
          const p = interpolate(frame, [barStart, barStart + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const labelY = baseY + 34;
          const valY = b.by - 18 + (1 - p) * b.h;
          return (
            <g key={i}>
              <g
                style={{
                  transform: `translate(0, ${baseY}px) scale(1, ${Math.max(0.001, p)}) translate(0, ${-baseY}px)`,
                }}
              >
                {b.paths.map((pt, j) => (
                  <path
                    key={j}
                    d={pt.d}
                    fill={pt.fill === "none" ? "none" : pt.fill}
                    stroke={pt.stroke}
                    strokeWidth={pt.strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </g>
              <text
                x={b.bx + barW / 2}
                y={valY}
                textAnchor="middle"
                fontFamily={NBE_FONTS.mono}
                fontSize={datum.isRed ? 30 : 24}
                fontWeight={700}
                fill={datum.isRed ? pal.accentText : pal.text}
                opacity={p}
              >
                {datum.displayValue}
              </text>
              <text
                x={b.bx + barW / 2}
                y={labelY}
                textAnchor="middle"
                fontFamily={NBE_FONTS.body}
                fontSize={21}
                fontWeight={datum.isRed ? 700 : 500}
                fill={datum.isRed ? pal.accentText : subTextCol}
              >
                {datum.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
