import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { EditorialHeadlineReveal, EditorialSubtitleReveal } from "./EditorialTextReveal";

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
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  seed?: number;
  animateHeader?: boolean;
}

/**
 * Hand-drawn marker bar chart on graph paper using roughjs.
 * Strict color rule: neutral grey/black bars + ONE Signal Red bar.
 */
export const MarkerChart: React.FC<MarkerChartProps> = ({
  title,
  subtitle,
  data,
  maxValue,
  startFrame = 0,
  x = 920,
  y = 220,
  width = 820,
  height = 600,
  seed = 31,
  animateHeader = true,
}) => {
  const frame = useCurrentFrame();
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
        fill: d.isRed ? NBE_COLORS.red : NBE_COLORS.barGrey,
        fillStyle: "hachure",
        hachureAngle: -42,
        hachureGap: d.isRed ? 7 : 10,
        fillWeight: d.isRed ? 3.8 : 2.6,
        stroke: d.isRed ? NBE_COLORS.red : NBE_COLORS.ink,
        strokeWidth: d.isRed ? 3.6 : 2.6,
        roughness: 1.6,
        seed: seed + 10 + i * 7,
      });
      return { bx, by, h, paths: gen.toPaths(rect) };
    });
  }, [data, topVal, chartH, chartLeft, slotW, barW, baseY, seed]);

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
        color={NBE_COLORS.ink}
        italicColor={NBE_COLORS.red}
        animate={animateHeader}
      />
      {subtitle && (
        <EditorialSubtitleReveal
          text={subtitle}
          startFrame={startFrame < 0 ? startFrame : startFrame + 6}
          fontSize={16}
          color={NBE_COLORS.muted}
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
            stroke={NBE_COLORS.ink}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        ))}

        {barDrawables.map((b, i) => {
          const datum = data[i];
          const barStart = startFrame + 8 + i * 10;
          const p = interpolate(frame, [barStart, barStart + 18], [0, 1], {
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
                fill={datum.isRed ? NBE_COLORS.red : NBE_COLORS.ink}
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
                fill={datum.isRed ? NBE_COLORS.red : NBE_COLORS.inkSoft}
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
