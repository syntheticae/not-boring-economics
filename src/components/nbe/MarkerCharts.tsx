import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { arc as d3Arc, line as d3Line, pie as d3Pie } from "d3-shape";
import { evolvePath } from "@remotion/paths";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES, type NbeSurfaceVariant } from "../../design/tokens";
import { EditorialHeadlineReveal, EditorialSubtitleReveal, SyncedLabelWipe } from "./EditorialTextReveal";
import { useNbeSurface } from "./GraphPaperDesk";

function getChartSurfaceTheme(surface: NbeSurfaceVariant) {
  const pal = NBE_SURFACES[surface];
  const isCream = surface === "cream";
  const isInk = surface === "ink";
  const isCrimson = surface === "crimson";
  return {
    pal,
    isDark: !isCream,
    isCream,
    isInk,
    isCrimson,
    text: pal.text,
    subText: isCream ? NBE_COLORS.inkSoft : isInk ? "rgba(250, 250, 247, 0.84)" : "rgba(255, 250, 245, 0.88)",
    muted: isCream ? NBE_COLORS.muted : pal.muted,
    axis: isCream ? NBE_COLORS.ink : pal.text,
    accentText: pal.accentText,
    accentStroke: isCrimson ? "#FFFFFF" : isInk ? "#FF7A73" : NBE_COLORS.red,
    accentFill: isCrimson ? "#FFFFFF" : isInk ? "#FF7A73" : NBE_COLORS.red,
    neutralStroke: isCream ? NBE_COLORS.ink : isInk ? "#FAFAF7" : "rgba(255, 250, 245, 0.85)",
    neutralBar: isCream
      ? NBE_COLORS.barGrey
      : isInk
        ? "rgba(250, 250, 247, 0.72)"
        : "rgba(255, 250, 245, 0.42)",
    neutralBarAlt: isCream
      ? NBE_COLORS.barGreyDark
      : isInk
        ? "rgba(250, 250, 247, 0.48)"
        : "rgba(17, 17, 17, 0.40)",
    lineNeutral: isCream ? NBE_COLORS.ink : isInk ? "#FAFAF7" : "rgba(255, 250, 245, 0.74)",
    haloBg: isCream ? NBE_COLORS.paper : isInk ? "#181B22" : "#C41F17",
    splitHaloBg: isCream ? NBE_COLORS.receipt : isInk ? "#181B22" : "#8F140E",
    boxFill: isCream ? NBE_COLORS.receipt : isInk ? "#181B22" : "#8F140E",
    boxAccentFill: isCream ? NBE_COLORS.redWash : isInk ? "#B81D16" : "#111111",
    pillFill: isCream ? NBE_COLORS.paper : isInk ? "#181B22" : "#8F140E",
    gapFill: isCream
      ? NBE_COLORS.redWash
      : isInk
        ? "rgba(255, 98, 91, 0.22)"
        : "rgba(255, 255, 255, 0.22)",
    gapStroke: isCrimson ? "#FFFFFF" : isInk ? "#FF625B" : NBE_COLORS.red,
  };
}

const ChartHeader: React.FC<{
  title: string;
  subtitle?: string;
  startFrame?: number;
  animate?: boolean;
  color?: string;
  mutedColor?: string;
  italicColor?: string;
}> = ({
  title,
  subtitle,
  startFrame = 0,
  animate = true,
  color = NBE_COLORS.ink,
  mutedColor = NBE_COLORS.muted,
  italicColor = NBE_COLORS.red,
}) => (
  <>
    <EditorialHeadlineReveal
      text={title}
      startFrame={startFrame}
      durationFrames={14}
      fontSize={42}
      color={color}
      italicColor={italicColor}
      animate={animate}
    />
    {subtitle && (
      <EditorialSubtitleReveal
        text={subtitle}
        startFrame={startFrame < 0 ? startFrame : startFrame + 6}
        fontSize={20}
        color={mutedColor}
        animate={animate}
        style={{ marginTop: 8 }}
      />
    )}
  </>
);

export interface LineSeriesPoint {
  label: string;
  value: number;
  displayValue?: string;
}

export interface LineSeries {
  name: string;
  points: LineSeriesPoint[];
  isRed?: boolean;
}

export interface MarkerLineChartProps {
  title: string;
  subtitle?: string;
  series: LineSeries[];
  fillGapBetweenFirstTwo?: boolean;
  annotation?: { pointIndex: number; seriesIndex?: number; text: string };
  startFrame?: number;
  surface?: NbeSurfaceVariant;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  seed?: number;
}

/** Hand-drawn multi-series line chart (roughjs axes + d3-shape line + evolvePath reveal). */
export const MarkerLineChart: React.FC<MarkerLineChartProps> = ({
  title,
  subtitle,
  series,
  fillGapBetweenFirstTwo = false,
  annotation,
  startFrame = 0,
  surface,
  x = 88,
  y = 180,
  width = 1040,
  height = 640,
  seed = 19,
}) => {
  const frame = useCurrentFrame();
  const inheritedSurface = useNbeSurface();
  const activeSurface: NbeSurfaceVariant = surface ?? inheritedSurface;
  const theme = getChartSurfaceTheme(activeSurface);
  const cLeft = 72;
  const cTop = 128;
  const cW = width - 120;
  const cH = height - 218;
  const baseY = cTop + cH;

  const { minV, maxV, xLabels } = useMemo(() => {
    const vals = series.flatMap((s) => s.points.map((p) => p.value));
    const lo = Math.min(0, ...vals);
    const hi = Math.max(1, ...vals);
    const pad = (hi - lo) * 0.16;
    return {
      minV: lo === 0 ? 0 : lo - pad * 0.5,
      maxV: hi + pad,
      xLabels: series[0]?.points.map((p) => p.label) ?? [],
    };
  }, [series]);

  const toX = (i: number, n: number) => cLeft + 64 + (n <= 1 ? (cW - 128) / 2 : (i / (n - 1)) * (cW - 128));
  const toY = (v: number) => baseY - ((v - minV) / Math.max(1e-6, maxV - minV)) * cH;

  const { axes, gapPaths, lineDs } = useMemo(() => {
    const gen = rough.generator();
    const xa = gen.line(cLeft, baseY, cLeft + cW, baseY, { roughness: 1.4, bowing: 0.7, seed });
    const ya = gen.line(cLeft, cTop - 12, cLeft, baseY, { roughness: 1.4, bowing: 0.7, seed: seed + 1 });
    const ax = [...gen.toPaths(xa).map((p) => p.d), ...gen.toPaths(ya).map((p) => p.d)];

    let gap: Array<{ d: string; stroke: string; strokeWidth: number }> = [];
    if (fillGapBetweenFirstTwo && series.length >= 2 && series[0].points.length >= 2) {
      const a = series[0].points;
      const b = series[1].points;
      const poly: [number, number][] = [
        ...a.map((p, i): [number, number] => [toX(i, a.length), toY(p.value)]),
        ...b.slice().reverse().map((p, i): [number, number] => [toX(b.length - 1 - i, b.length), toY(p.value)]),
      ];
      const gp = gen.polygon(poly, {
        fill: theme.gapFill,
        fillStyle: "hachure",
        hachureAngle: -45,
        hachureGap: 11,
        fillWeight: 2,
        stroke: "none",
        roughness: 1.2,
        seed: seed + 5,
      });
      gap = gen.toPaths(gp).map((p) => ({ d: p.d, stroke: p.stroke, strokeWidth: p.strokeWidth }));
    }

    const genLine = d3Line<LineSeriesPoint>()
      .x((_, i) => toX(i, Math.max(1, xLabels.length)))
      .y((d) => toY(d.value));
    const ds = series.map((s) => genLine(s.points) ?? "");
    return { axes: ax, gapPaths: gap, lineDs: ds };
  }, [cLeft, cTop, cW, baseY, minV, maxV, series, fillGapBetweenFirstTwo, xLabels.length, seed, theme.gapFill]);

  const titleOp = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const drawP = interpolate(frame, [startFrame + 4, startFrame + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const gapOp = interpolate(frame, [startFrame + 12, startFrame + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const annSIdx = annotation?.seriesIndex ?? 0;
  const annPt = annotation ? series[annSIdx]?.points[annotation.pointIndex] : undefined;

  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, opacity: titleOp }}>
      <ChartHeader
        title={title}
        subtitle={subtitle}
        startFrame={startFrame}
        color={theme.text}
        mutedColor={theme.muted}
        italicColor={theme.accentText}
      />
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {axes.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={theme.axis} strokeWidth={3.2} strokeLinecap="round" />
        ))}
        {minV < 0 && maxV > 0 && (
          <g>
            <line
              x1={cLeft}
              y1={toY(0)}
              x2={cLeft + cW}
              y2={toY(0)}
              stroke={theme.muted}
              strokeWidth={2}
              strokeDasharray="8 8"
              opacity={0.72}
            />
            <text x={cLeft - 12} y={toY(0) + 6} textAnchor="end" fontFamily={NBE_FONTS.mono} fontSize={19} fontWeight={700} fill={theme.muted}>
              $0
            </text>
          </g>
        )}
        {gapPaths.length > 0 && (
          <g opacity={gapOp}>
            {gapPaths.map((p, i) => (
              <path key={i} d={p.d} fill="none" stroke={p.stroke === "none" ? theme.gapStroke : p.stroke} strokeWidth={p.strokeWidth} opacity={0.42} />
            ))}
          </g>
        )}
        {series.map((s, si) => {
          const d = lineDs[si];
          const strokeCol = s.isRed ? theme.accentStroke : theme.lineNeutral;
          const textCol = s.isRed ? theme.accentText : theme.text;
          const ev = d ? evolvePath(drawP, d) : { strokeDasharray: "1", strokeDashoffset: 1 };
          return (
            <g key={si}>
              <path
                d={d}
                fill="none"
                stroke={strokeCol}
                strokeWidth={s.isRed ? 6 : 4.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={ev.strokeDasharray}
                strokeDashoffset={ev.strokeDashoffset}
              />
              {s.points.map((pt, pi) => {
                const ptGate = pi / Math.max(1, s.points.length - 1);
                const ptOp = interpolate(drawP, [Math.max(0, ptGate - 0.08), Math.min(1, ptGate + 0.06)], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const px = toX(pi, s.points.length);
                const py = toY(pt.value);
                const steepDropLeft = pi > 0 && s.points[pi - 1].value > pt.value * 2 && pt.value >= 0;
                const labelX = steepDropLeft ? px + 26 : px;
                const labelY = steepDropLeft ? py - 22 : py - 18;
                return (
                  <g key={pi} opacity={ptOp}>
                    <circle cx={px} cy={py} r={s.isRed ? 8.5 : 6.5} fill={theme.haloBg} stroke={strokeCol} strokeWidth={4} />
                    {pt.displayValue && (
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={steepDropLeft ? "start" : "middle"}
                        fontFamily={NBE_FONTS.mono}
                        fontSize={23}
                        fontWeight={700}
                        fill={textCol}
                        stroke={theme.haloBg}
                        strokeWidth={6}
                        strokeLinejoin="round"
                        style={{ paintOrder: "stroke" }}
                      >
                        {pt.displayValue}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
        {xLabels.map((lbl, i) => (
          <text key={i} x={toX(i, xLabels.length)} y={baseY + 36} textAnchor="middle" fontFamily={NBE_FONTS.body} fontSize={21} fontWeight={600} fill={theme.subText}>
            {lbl}
          </text>
        ))}
        {annotation && annPt && (
          <text
            x={toX(annotation.pointIndex, series[annSIdx].points.length)}
            y={toY(annPt.value) - 52}
            textAnchor="middle"
            fontFamily={NBE_FONTS.hand}
            fontSize={38}
            fontWeight={700}
            fill={theme.accentText}
            opacity={gapOp}
          >
            {annotation.text}
          </text>
        )}
      </svg>
      <div style={{ position: "absolute", right: 28, top: 14, display: "flex", gap: 22 }}>
        {series.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: s.isRed ? theme.accentText : theme.text }}>
            <span style={{ width: 20, height: 5, backgroundColor: s.isRed ? theme.accentStroke : theme.lineNeutral, display: "inline-block" }} />
            {s.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export interface WaterfallStep {
  label: string;
  delta: number;
  displayValue: string;
  kind: "start" | "positive" | "negative" | "total";
  isRed?: boolean;
}

export interface MarkerWaterfallChartProps {
  title: string;
  subtitle?: string;
  steps: WaterfallStep[];
  startFrame?: number;
  surface?: NbeSurfaceVariant;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  seed?: number;
}

/** Hand-drawn unit-economics / profit bridge waterfall chart. */
export const MarkerWaterfallChart: React.FC<MarkerWaterfallChartProps> = ({
  title,
  subtitle,
  steps,
  startFrame = 0,
  surface,
  x = 88,
  y = 180,
  width = 1120,
  height = 640,
  seed = 53,
}) => {
  const frame = useCurrentFrame();
  const inheritedSurface = useNbeSurface();
  const activeSurface: NbeSurfaceVariant = surface ?? inheritedSurface;
  const theme = getChartSurfaceTheme(activeSurface);
  const cLeft = 40;
  const cTop = 138;
  const cW = width - 80;
  const cH = height - 228;
  const baseY = cTop + cH;

  const { bars, axes } = useMemo(() => {
    let run = 0;
    const raw = steps.map((s) => {
      if (s.kind === "start" || s.kind === "total") {
        const start = 0;
        const end = s.delta;
        run = s.delta;
        return { ...s, y0: Math.min(start, end), y1: Math.max(start, end), nextRun: run };
      }
      const prev = run;
      run += s.delta;
      return { ...s, y0: Math.min(prev, run), y1: Math.max(prev, run), nextRun: run };
    });
    const maxV = Math.max(1, ...raw.map((r) => r.y1)) * 1.18;
    const minV = Math.min(0, ...raw.map((r) => r.y0));
    const span = Math.max(1e-6, maxV - minV);
    const py = (v: number) => baseY - ((v - minV) / span) * (cH - 16);

    const slotW = cW / Math.max(1, raw.length);
    const barW = Math.min(126, slotW * 0.58);
    const gen = rough.generator();
    const xAx = gen.line(cLeft, py(0), cLeft + cW, py(0), { roughness: 1.4, bowing: 0.7, seed });
    const built = raw.map((r, i) => {
      const bx = cLeft + i * slotW + (slotW - barW) / 2;
      const topY = py(r.y1);
      const botY = py(r.y0);
      const bh = Math.max(10, botY - topY);
      const isHighlight = Boolean(r.isRed || r.kind === "total");
      const rect = gen.rectangle(bx, topY, barW, bh, {
        fill: isHighlight ? theme.accentFill : r.kind === "negative" ? theme.neutralBarAlt : theme.neutralBar,
        fillStyle: "hachure",
        hachureAngle: r.kind === "negative" ? 42 : -42,
        hachureGap: isHighlight ? 6 : 9,
        fillWeight: isHighlight ? 3.5 : 2.4,
        stroke: isHighlight ? theme.accentStroke : theme.neutralStroke,
        strokeWidth: isHighlight ? 3.5 : 2.6,
        roughness: 1.5,
        seed: seed + 10 + i * 7,
      });
      return {
        bx,
        barW,
        topY,
        botY,
        bh,
        connY: py(r.nextRun),
        step: r,
        isHighlight,
        paths: gen.toPaths(rect),
      };
    });
    return { bars: built, axes: gen.toPaths(xAx).map((p) => p.d) };
  }, [steps, cLeft, cW, cH, baseY, seed, theme.accentFill, theme.neutralBarAlt, theme.neutralBar, theme.accentStroke, theme.neutralStroke]);

  const titleOp = interpolate(frame, [startFrame, startFrame + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, opacity: titleOp }}>
      <ChartHeader
        title={title}
        subtitle={subtitle}
        startFrame={startFrame}
        color={theme.text}
        mutedColor={theme.muted}
        italicColor={theme.accentText}
      />
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {axes.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={theme.axis} strokeWidth={3.2} strokeLinecap="round" />
        ))}
        {bars.map((b, i) => {
          const s = startFrame + 2 + i * 4;
          const p = interpolate(frame, [s, s + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          const nextBar = bars[i + 1];
          return (
            <g key={i}>
              {nextBar && b.step.kind !== "total" && (
                <line
                  x1={b.bx + b.barW}
                  y1={b.connY}
                  x2={nextBar.bx}
                  y2={b.connY}
                  stroke={theme.muted}
                  strokeWidth={2}
                  strokeDasharray="6 6"
                  opacity={p}
                />
              )}
              <g style={{ transform: `translate(0, ${b.botY}px) scale(1, ${Math.max(0.001, p)}) translate(0, ${-b.botY}px)` }}>
                {b.paths.map((pt, j) => (
                  <path key={j} d={pt.d} fill="none" stroke={pt.stroke} strokeWidth={pt.strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
                ))}
              </g>
              <text x={b.bx + b.barW / 2} y={b.topY - 14} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={b.isHighlight ? 26 : 21} fontWeight={700} fill={b.isHighlight ? theme.accentText : theme.text} opacity={p}>
                {b.step.displayValue}
              </text>
              <text x={b.bx + b.barW / 2} y={baseY + 34} textAnchor="middle" fontFamily={NBE_FONTS.body} fontSize={19} fontWeight={b.isHighlight ? 700 : 500} fill={b.isHighlight ? theme.accentText : theme.subText}>
                {b.step.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export interface DonutSlice {
  label: string;
  value: number;
  displayValue: string;
  isRed?: boolean;
}

export interface MarkerDonutChartProps {
  title: string;
  subtitle?: string;
  slices: DonutSlice[];
  centerLabel?: string;
  centerSub?: string;
  startFrame?: number;
  surface?: NbeSurfaceVariant;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  seed?: number;
}

/** Hand-drawn roughjs donut chart with Signal Red pop-out slice. */
export const MarkerDonutChart: React.FC<MarkerDonutChartProps> = ({
  title,
  subtitle,
  slices,
  centerLabel,
  centerSub,
  startFrame = 0,
  surface,
  x = 88,
  y = 170,
  width = 880,
  height = 640,
  seed = 83,
}) => {
  const frame = useCurrentFrame();
  const inheritedSurface = useNbeSurface();
  const activeSurface: NbeSurfaceVariant = surface ?? inheritedSurface;
  const theme = getChartSurfaceTheme(activeSurface);
  const cx = width * 0.38;
  const cy = height * 0.56;
  const outerR = Math.min(width, height) * 0.32;
  const innerR = outerR * 0.58;

  const built = useMemo(() => {
    const pieGen = d3Pie<DonutSlice>().value((d) => d.value).sort(null);
    const arcGen = d3Arc<ReturnType<typeof pieGen>[number]>().innerRadius(innerR).outerRadius(outerR).padAngle(0.03);
    const gen = rough.generator();
    const arcs = pieGen(slices);
    return arcs.map((a, i) => {
      const dStr = arcGen(a) ?? "";
      const mid = (a.startAngle + a.endAngle) / 2 - Math.PI / 2;
      const pop = a.data.isRed ? 16 : 0;
      const tx = Math.cos(mid) * pop;
      const ty = Math.sin(mid) * pop;
      const drawable = gen.path(dStr, {
        fill: a.data.isRed ? theme.accentFill : i % 2 === 0 ? theme.neutralBar : theme.neutralBarAlt,
        fillStyle: "hachure",
        hachureAngle: -42 + i * 28,
        hachureGap: a.data.isRed ? 6 : 9,
        fillWeight: a.data.isRed ? 3.4 : 2.3,
        stroke: a.data.isRed ? theme.accentStroke : theme.neutralStroke,
        strokeWidth: a.data.isRed ? 3.4 : 2.4,
        roughness: 1.35,
        seed: seed + i * 11,
      });
      return { datum: a.data, tx, ty, paths: gen.toPaths(drawable) };
    });
  }, [slices, innerR, outerR, seed, theme.accentFill, theme.neutralBar, theme.neutralBarAlt, theme.accentStroke, theme.neutralStroke]);

  const titleOp = interpolate(frame, [startFrame, startFrame + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, opacity: titleOp }}>
      <ChartHeader
        title={title}
        subtitle={subtitle}
        startFrame={startFrame}
        color={theme.text}
        mutedColor={theme.muted}
        italicColor={theme.accentText}
      />
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {built.map((b, i) => {
          const sStart = startFrame + 4 + i * 5;
          const p = interpolate(frame, [sStart, sStart + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          return (
            <g key={i} opacity={p} transform={`translate(${cx + b.tx * p}, ${cy + b.ty * p}) scale(${0.86 + p * 0.14})`}>
              {b.paths.map((pt, j) => (
                <path key={j} d={pt.d} fill="none" stroke={pt.stroke} strokeWidth={pt.strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
              ))}
            </g>
          );
        })}
        {centerLabel && (
          <text x={cx} y={cy - 2} textAnchor="middle" fontFamily={NBE_FONTS.serif} fontSize={54} fontWeight={800} fill={theme.accentText}>
            {centerLabel}
          </text>
        )}
        {centerSub && (
          <text x={cx} y={cy + 30} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={16} fontWeight={700} fill={theme.muted}>
            {centerSub}
          </text>
        )}
      </svg>
      <div style={{ position: "absolute", left: width * 0.68, top: height * 0.34, display: "flex", flexDirection: "column", gap: 18 }}>
        {slices.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 20, height: 20, backgroundColor: s.isRed ? theme.accentFill : i % 2 === 0 ? theme.neutralBar : theme.neutralBarAlt, border: `2px solid ${theme.neutralStroke}`, flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: s.isRed ? theme.accentText : theme.text }}>{s.displayValue}</div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, color: theme.subText }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export interface SplitBarSegment {
  label: string;
  value: number;
  displayValue: string;
  isRed?: boolean;
}

export interface MarkerSplitBarProps {
  title: string;
  subtitle?: string;
  segments: SplitBarSegment[];
  startFrame?: number;
  surface?: NbeSurfaceVariant;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  seed?: number;
}

/** Single horizontal 100% stacked roughjs proportion bar (great for 3s reveals & 9:16). */
export const MarkerSplitBar: React.FC<MarkerSplitBarProps> = ({
  title,
  subtitle,
  segments,
  startFrame = 0,
  surface,
  x = 88,
  y = 260,
  width = 1280,
  height = 360,
  seed = 109,
}) => {
  const frame = useCurrentFrame();
  const inheritedSurface = useNbeSurface();
  const activeSurface: NbeSurfaceVariant = surface ?? inheritedSurface;
  const theme = getChartSurfaceTheme(activeSurface);
  const barY = 160;
  const barH = 108;
  const total = Math.max(1e-6, segments.reduce((acc, s) => acc + s.value, 0));

  const built = useMemo(() => {
    const gen = rough.generator();
    let cx = 12;
    const usable = width - 24;
    return segments.map((s, i) => {
      const w = (s.value / total) * usable;
      const rect = gen.rectangle(cx, barY, Math.max(8, w - 4), barH, {
        fill: s.isRed ? theme.accentFill : i % 2 === 0 ? theme.neutralBar : theme.neutralBarAlt,
        fillStyle: "hachure",
        hachureAngle: s.isRed ? -42 : 42,
        hachureGap: s.isRed ? 6 : 10,
        fillWeight: s.isRed ? 3.4 : 2.3,
        stroke: s.isRed ? theme.accentStroke : theme.neutralStroke,
        strokeWidth: s.isRed ? 3.4 : 2.4,
        roughness: 1.4,
        seed: seed + i * 13,
      });
      const out = { seg: s, cx, w, paths: gen.toPaths(rect) };
      cx += w;
      return out;
    });
  }, [segments, total, width, seed, theme.accentFill, theme.neutralBar, theme.neutralBarAlt, theme.accentStroke, theme.neutralStroke]);

  const op = interpolate(frame, [startFrame, startFrame + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rev = interpolate(frame, [startFrame + 4, startFrame + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, opacity: op }}>
      <ChartHeader
        title={title}
        subtitle={subtitle}
        startFrame={startFrame}
        color={theme.text}
        mutedColor={theme.muted}
        italicColor={theme.accentText}
      />
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g style={{ clipPath: `inset(0 ${(1 - rev) * 100}% 0 0)` }}>
          {built.map((b, i) => {
            const pillFontSize = b.seg.isRed ? 28 : 24;
            const pillW = Math.min(b.w - 16, Math.max(92, b.seg.displayValue.length * (pillFontSize * 0.64) + 28));
            const pillH = pillFontSize + 18;
            const pillX = b.cx + b.w / 2 - pillW / 2;
            const pillY = barY + barH / 2 - pillH / 2;
            const pillBg = b.seg.isRed
              ? activeSurface === "crimson"
                ? "#111316"
                : NBE_COLORS.red
              : activeSurface === "ink"
                ? "#181B22"
                : "#FFFFFF";
            const pillFg = b.seg.isRed ? "#FFFFFF" : theme.text;
            const pillStroke = b.seg.isRed ? "#FFFFFF" : theme.neutralStroke;
            return (
              <g key={i}>
                {b.paths.map((pt, j) => (
                  <path key={j} d={pt.d} fill="none" stroke={pt.stroke} strokeWidth={pt.strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
                ))}
                {b.w > 104 && (
                  <g>
                    <rect
                      x={pillX}
                      y={pillY}
                      width={pillW}
                      height={pillH}
                      rx={6}
                      fill={pillBg}
                      stroke={pillStroke}
                      strokeWidth={2}
                    />
                    <text
                      x={b.cx + b.w / 2}
                      y={barY + barH / 2 + pillFontSize * 0.35}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={pillFontSize}
                      fontWeight={800}
                      fill={pillFg}
                    >
                      {b.seg.displayValue}
                    </text>
                  </g>
                )}
                <text x={b.cx + b.w / 2} y={barY + barH + 38} textAnchor="middle" fontFamily={NBE_FONTS.body} fontSize={20} fontWeight={b.seg.isRed ? 700 : 500} fill={b.seg.isRed ? theme.accentText : theme.subText}>
                  {b.seg.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
  isRed?: boolean;
}

export interface FlowEdge {
  from: string;
  to: string;
  label?: string;
  isRed?: boolean;
}

export interface MarkerFlowDiagramProps {
  title: string;
  subtitle?: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  layout?: "horizontal" | "triangle" | "loop";
  startFrame?: number;
  surface?: NbeSurfaceVariant;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  seed?: number;
}

/** Hand-drawn 2-4 node money/incentive flow diagram with animated curved arrows. */
export const MarkerFlowDiagram: React.FC<MarkerFlowDiagramProps> = ({
  title,
  subtitle,
  nodes,
  edges,
  layout = "loop",
  startFrame = 0,
  surface,
  x = 88,
  y = 160,
  width = 1640,
  height = 680,
  seed = 131,
}) => {
  const frame = useCurrentFrame();
  const inheritedSurface = useNbeSurface();
  const activeSurface: NbeSurfaceVariant = surface ?? inheritedSurface;
  const theme = getChartSurfaceTheme(activeSurface);

  const { boxMap, edgeData } = useMemo(() => {
    const gen = rough.generator();
    const list = nodes.slice(0, 4);
    const boxW = layout === "horizontal" ? 248 : 280;
    const boxH = 118;
    const coords: Record<string, { cx: number; cy: number }> = {};
    if (layout === "horizontal") {
      const gap = (width - 60) / Math.max(1, list.length);
      list.forEach((n, i) => {
        coords[n.id] = { cx: 30 + gap * (i + 0.5), cy: height * 0.58 };
      });
    } else if (layout === "triangle" && list.length === 3) {
      coords[list[0].id] = { cx: width * 0.5, cy: 250 };
      coords[list[1].id] = { cx: width * 0.2, cy: height - 150 };
      coords[list[2].id] = { cx: width * 0.8, cy: height - 150 };
    } else {
      const cx = width * 0.5;
      const cy = height * 0.57;
      const rx = Math.min(width * 0.37, 560);
      const ry = Math.min(height * 0.31, 205);
      list.forEach((n, i) => {
        const ang = (i / Math.max(1, list.length)) * Math.PI * 2 - Math.PI / 2;
        coords[n.id] = { cx: cx + Math.cos(ang) * rx, cy: cy + Math.sin(ang) * ry };
      });
    }

    const boxes = list.map((n, i) => {
      const c = coords[n.id];
      const bx = c.cx - boxW / 2;
      const by = c.cy - boxH / 2;
      const r = gen.rectangle(bx, by, boxW, boxH, {
        fill: n.isRed ? theme.boxAccentFill : theme.boxFill,
        fillStyle: "solid",
        stroke: n.isRed ? theme.accentStroke : theme.neutralStroke,
        strokeWidth: n.isRed ? 4 : 3,
        roughness: 1.5,
        seed: seed + i * 7,
      });
      return { node: n, cx: c.cx, cy: c.cy, bx, by, boxW, boxH, paths: gen.toPaths(r) };
    });

    const map = Object.fromEntries(boxes.map((b) => [b.node.id, b]));
    const ed = edges.map((e, i) => {
      const a = map[e.from];
      const b = map[e.to];
      if (!a || !b) return null;
      const dx = b.cx - a.cx;
      const dy = b.cy - a.cy;
      const dist = Math.max(1, Math.hypot(dx, dy));
      const ux = dx / dist;
      const uy = dy / dist;
      const aIdx = list.findIndex((n) => n.id === e.from);
      const bIdx = list.findIndex((n) => n.id === e.to);
      const isSkipReturn = layout === "horizontal" && Math.abs(bIdx - aIdx) > 1;
      const tA = Math.min(
        (a.boxW / 2 + 8) / Math.max(1e-3, Math.abs(ux)),
        (a.boxH / 2 + 8) / Math.max(1e-3, Math.abs(uy)),
      );
      const tB = Math.min(
        (b.boxW / 2 + 10) / Math.max(1e-3, Math.abs(ux)),
        (b.boxH / 2 + 10) / Math.max(1e-3, Math.abs(uy)),
      );
      const sx = isSkipReturn ? a.cx : a.cx + ux * tA;
      const sy = isSkipReturn ? a.cy + a.boxH * 0.5 + 6 : a.cy + uy * tA;
      const ex = isSkipReturn ? b.cx : b.cx - ux * tB;
      const ey = isSkipReturn ? b.cy + b.boxH * 0.5 + 6 : b.cy - uy * tB;
      const mx = (sx + ex) / 2;
      const my = (sy + ey) / 2;
      const bend = isSkipReturn ? -145 : layout === "horizontal" ? -96 : -68;
      const qx = mx - uy * bend;
      const qy = my + ux * bend;
      const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      const ang = Math.atan2(ey - qy, ex - qx);
      const hLen = 18;
      const head = `M ${(ex - hLen * Math.cos(ang - 0.52)).toFixed(1)} ${(ey - hLen * Math.sin(ang - 0.52)).toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)} L ${(ex - hLen * Math.cos(ang + 0.52)).toFixed(1)} ${(ey - hLen * Math.sin(ang + 0.52)).toFixed(1)}`;
      const lx = 0.25 * sx + 0.5 * qx + 0.25 * ex;
      const ly = isSkipReturn ? 0.25 * sy + 0.5 * qy + 0.25 * ey : (0.25 * sy + 0.5 * qy + 0.25 * ey) - (layout === "horizontal" ? 20 : 0);
      return { edge: e, d, head, lx, ly, idx: i };
    }).filter((v): v is NonNullable<typeof v> => v !== null);

    return { boxMap: boxes, edgeData: ed };
  }, [nodes, edges, layout, width, height, seed, theme.boxAccentFill, theme.boxFill, theme.accentStroke, theme.neutralStroke]);

  const op = interpolate(frame, [startFrame, startFrame + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, opacity: op }}>
      <ChartHeader
        title={title}
        subtitle={subtitle}
        startFrame={startFrame}
        color={theme.text}
        mutedColor={theme.muted}
        italicColor={theme.accentText}
      />
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {/* Pass 1: Node boxes */}
        {boxMap.map((b, i) => {
          const bp = interpolate(frame, [startFrame + i * 3, startFrame + 8 + i * 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <g key={b.node.id} opacity={bp}>
              {b.paths.map((pt, j) => (
                <path key={j} d={pt.d} fill={pt.fill === "none" ? "none" : pt.fill} stroke={pt.stroke} strokeWidth={pt.strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
              ))}
              <text x={b.cx} y={b.cy - (b.node.sub ? 8 : -8)} textAnchor="middle" fontFamily={NBE_FONTS.condensed} fontSize={layout === "horizontal" ? 29 : 32} fontWeight={700} fill={b.node.isRed ? (theme.isInk ? "#FFFFFF" : theme.accentText) : theme.text}>
                {b.node.label}
              </text>
              {b.node.sub && (
                <text x={b.cx} y={b.cy + 26} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={layout === "horizontal" ? 18 : 19} fill={b.node.isRed && theme.isInk ? "rgba(255,255,255,0.92)" : theme.muted}>
                  {b.node.sub}
                </text>
              )}
            </g>
          );
        })}
        {/* Pass 2: Curved strokes + outer arrowheads (never occluded by boxes) */}
        {edgeData.map((ed) => {
          const ep = interpolate(frame, [startFrame + 3 + ed.idx * 3, startFrame + 11 + ed.idx * 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          const ev = evolvePath(ep, ed.d);
          const color = ed.edge.isRed ? theme.accentStroke : theme.lineNeutral;
          return (
            <g key={`edge-${ed.idx}`}>
              <path d={ed.d} fill="none" stroke={color} strokeWidth={ed.edge.isRed ? 5 : 3.5} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
              {ep > 0.75 && <path d={ed.head} fill="none" stroke={color} strokeWidth={ed.edge.isRed ? 5 : 3.5} strokeLinecap="round" strokeLinejoin="round" />}
            </g>
          );
        })}
        {/* Pass 3: Opaque surface-matched edge label pills */}
        {edgeData.map((ed) => {
          const ep = interpolate(frame, [startFrame + 3 + ed.idx * 3, startFrame + 11 + ed.idx * 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          if (!ed.edge.label || ep <= 0.45) return null;
          const strokeCol = ed.edge.isRed ? theme.accentStroke : theme.lineNeutral;
          const textCol = ed.edge.isRed ? theme.accentText : theme.text;
          const pillW = Math.max(92, ed.edge.label.length * 10.6 + 24);
          const pillH = 32;
          return (
            <g key={`lbl-${ed.idx}`}>
              <rect
                x={ed.lx - pillW / 2}
                y={ed.ly - pillH / 2}
                width={pillW}
                height={pillH}
                rx={5}
                fill={theme.pillFill}
                stroke={strokeCol}
                strokeWidth={1.5}
              />
              <text
                x={ed.lx}
                y={ed.ly + 6}
                textAnchor="middle"
                fontFamily={NBE_FONTS.mono}
                fontSize={17}
                fontWeight={700}
                fill={textCol}
              >
                {ed.edge.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export interface EditorialBarRow {
  label: string;
  value: number;
  displayValue: string;
  isRed?: boolean;
  note?: string;
}

export interface EditorialBarChartProps {
  title: string;
  subtitle?: string;
  rows: EditorialBarRow[];
  maxValue?: number;
  startFrame?: number;
  rowStaggerFrames?: number;
  barDurationFrames?: number;
  surface?: NbeSurfaceVariant;
  /** Default false — draws directly onto GraphPaperDesk ledger grid without frame-in-frame card box. */
  framed?: boolean;
  animateHeader?: boolean;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  seed?: number;
}

/**
 * Not Boring Economics v5.4 — Horizontal Editorial Bar Chart with Bar-Synced Label Reveal.
 * Renders roughjs hachure-textured bars (ink + ONE Signal Red accent, auto-adapting to cream/ink/crimson)
 * where each row's label reveals in sync with its bar and right labels auto-scale to never overflow.
 * Zero CSS blur, zero feTurbulence (fast on --gl=swangle).
 */
export const EditorialBarChart: React.FC<EditorialBarChartProps> = ({
  title,
  subtitle,
  rows,
  maxValue,
  startFrame = 0,
  rowStaggerFrames = 6,
  barDurationFrames = 14,
  surface,
  framed = false,
  animateHeader = true,
  x,
  y,
  width = 1040,
  height = 560,
  seed = 61,
}) => {
  const frame = useCurrentFrame();
  const inheritedSurface = useNbeSurface();
  const activeSurface: NbeSurfaceVariant = surface ?? inheritedSurface;
  const theme = getChartSurfaceTheme(activeSurface);
  const topVal = maxValue ?? Math.max(...rows.map((r) => Math.abs(r.value)), 1) * 1.15;

  const padX = framed ? 32 : 8;
  const innerW = width - padX * 2;
  const maxChars = Math.max(...rows.map((r) => r.displayValue.length), 6);
  const maxValFont = maxChars > 16 ? 24 : maxChars > 12 ? 25 : rows.some((r) => r.isRed) ? 30 : 25;
  const labelColW = Math.min(
    Math.round(innerW * 0.34),
    Math.max(210, Math.ceil(maxChars * maxValFont * 0.64) + 24),
  );
  const barMaxW = Math.max(220, innerW - labelColW - 24);
  const barH = Math.min(48, Math.max(32, Math.floor((height - 170) / Math.max(1, rows.length) - 46)));
  const rowGap = Math.max(18, Math.min(30, Math.floor((height - 155 - rows.length * (barH + 34)) / Math.max(1, rows.length))));

  const barDrawables = useMemo(() => {
    const gen = rough.generator();
    return rows.map((row, idx) => {
      const bw = Math.max(24, (Math.abs(row.value) / topVal) * barMaxW);
      const fillCol = row.isRed
        ? theme.accentFill
        : theme.isCream
          ? NBE_COLORS.ink
          : theme.neutralBar;
      const strokeCol = row.isRed ? theme.accentStroke : theme.neutralStroke;
      const rect = gen.rectangle(2, 2, bw, barH, {
        fill: fillCol,
        fillStyle: "hachure",
        hachureAngle: -42,
        hachureGap: row.isRed ? 6 : 6.5,
        fillWeight: row.isRed ? 3.6 : 3.2,
        stroke: strokeCol,
        strokeWidth: row.isRed ? 3.2 : 2.5,
        roughness: 1.45,
        seed: seed + idx * 13,
      });
      return { bw, paths: gen.toPaths(rect) };
    });
  }, [rows, topVal, barMaxW, barH, theme.accentFill, theme.isCream, theme.neutralBar, theme.accentStroke, theme.neutralStroke, seed]);

  const posStyle: React.CSSProperties =
    x !== undefined || y !== undefined
      ? { position: "absolute", left: x ?? 0, top: y ?? 0 }
      : { position: "relative" };

  return (
    <div
      data-editorial-bar-chart="true"
      data-editorial-bar-framed={framed ? "true" : "false"}
      style={{
        ...posStyle,
        width,
        height,
        backgroundColor: framed ? theme.boxFill : "transparent",
        border: framed ? `3px solid ${theme.isDark ? "rgba(255,255,255,0.28)" : NBE_COLORS.ink}` : "none",
        borderTop: framed ? `8px solid ${theme.accentStroke}` : "none",
        padding: framed ? "24px 32px" : "6px 8px",
        boxSizing: "border-box",
      }}
    >
      <ChartHeader
        title={title}
        subtitle={subtitle}
        startFrame={startFrame}
        animate={animateHeader}
        color={theme.text}
        mutedColor={theme.muted}
        italicColor={theme.accentText}
      />

      <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: rowGap }}>
        {rows.map((row, idx) => {
          const rowStart = startFrame < 0 ? -100 : startFrame + 6 + idx * rowStaggerFrames;
          const p =
            startFrame < 0
              ? 1
              : interpolate(frame, [rowStart, rowStart + barDurationFrames], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                });
          const labelP =
            startFrame < 0
              ? 1
              : interpolate(frame, [rowStart, rowStart + Math.round(barDurationFrames * 0.72)], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.quad),
                });
          const valOp =
            startFrame < 0
              ? 1
              : interpolate(p, [0.55, 0.98], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const draw = barDrawables[idx];
          const clipId = `nbe-ebar-${seed}-${idx}`;
          const accentText = row.isRed ? theme.accentText : theme.text;
          const valFont = maxChars > 16 ? 24 : maxChars > 12 ? 25 : row.isRed ? 30 : 25;

          return (
            <div key={idx} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <SyncedLabelWipe
                  text={row.label}
                  progress={labelP}
                  fontSize={25}
                  fontWeight={700}
                  color={accentText}
                />
                {row.note && (
                  <span
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 19,
                      color: theme.muted,
                      opacity: valOp,
                    }}
                  >
                    {row.note}
                  </span>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <svg
                  width={barMaxW + 8}
                  height={barH + 6}
                  viewBox={`0 0 ${barMaxW + 8} ${barH + 6}`}
                  style={{ overflow: "visible", flexShrink: 0 }}
                >
                  <defs>
                    <clipPath id={clipId}>
                      <rect x={0} y={0} width={Math.max(0, (draw.bw + 6) * p)} height={barH + 6} />
                    </clipPath>
                  </defs>
                  {/* Baseline track hair-rule */}
                  <line
                    x1={2}
                    y1={barH + 2}
                    x2={barMaxW + 2}
                    y2={barH + 2}
                    stroke={theme.isDark ? "rgba(255,255,255,0.16)" : "rgba(17,17,17,0.14)"}
                    strokeWidth={1.2}
                    strokeDasharray="4 6"
                  />
                  <g clipPath={`url(#${clipId})`}>
                    {draw.paths.map((pt, j) => (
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
                </svg>

                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: valFont,
                    fontWeight: 700,
                    color: accentText,
                    opacity: valOp,
                    transform: `translate3d(${((1 - valOp) * -10).toFixed(1)}px, 0, 0)`,
                    maxWidth: labelColW,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {row.displayValue}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
