import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { evolvePath } from "@remotion/paths";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES, type NbeSurfaceVariant } from "../../design/tokens";
import { EditorialHeadlineReveal, EditorialSubtitleReveal } from "./EditorialTextReveal";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export interface StagedLinePoint {
  label: string;
  value: number;
  displayValue: string;
}

export interface StagedLineSeries {
  name: string;
  isRed?: boolean;
  revealStartFrame: number;
  revealDurationFrames?: number;
  points: StagedLinePoint[];
}

export interface StagedMarkerLineChartProps {
  title: string;
  subtitle?: string;
  series: StagedLineSeries[];
  maxValue?: number;
  calloutText?: string;
  calloutFrame?: number;
  surface?: NbeSurfaceVariant;
  /** Default false — draws cleanly onto NBE's ledger grid without frame-in-frame card box. */
  framed?: boolean;
  width?: number;
  height?: number;
  seed?: number;
  animateHeader?: boolean;
}

/**
 * Progressive narration-synced hand-drawn line chart for Not Boring Economics v5.
 * Draws series sequentially across a beat so charts stay alive with spoken facts
 * instead of drawing in 0.6s and freezing.
 */
export const StagedMarkerLineChart: React.FC<StagedMarkerLineChartProps> = ({
  title,
  subtitle,
  series,
  maxValue,
  calloutText,
  calloutFrame = 64,
  surface = "cream",
  framed = false,
  width = 1000,
  height = 540,
  seed = 41,
  animateHeader = true,
}) => {
  const frame = useCurrentFrame();
  const pal = NBE_SURFACES[surface];
  const isDark = surface !== "cream";
  const padX = framed ? 28 : 8;
  const svgW = width - padX * 2;
  const svgH = height - 122;
  const cLeft = 56;
  const cTop = 36;
  const cW = svgW - 92;
  const cH = svgH - 96;
  const baseY = cTop + cH;

  const computedMax = useMemo(() => {
    if (maxValue && maxValue > 0) return maxValue;
    const vals = series.flatMap((s) => s.points.map((p) => p.value));
    return Math.max(1, ...vals) * 1.18;
  }, [series, maxValue]);

  const toX = (i: number, n: number) => cLeft + 58 + (i / Math.max(1, n - 1)) * (cW - 104);
  const toY = (v: number) => baseY - (Math.max(0, v) / computedMax) * cH;

  const axes = useMemo(() => {
    const gen = rough.generator();
    const xa = gen.line(cLeft, baseY, cLeft + cW, baseY, { roughness: 1.3, seed });
    const ya = gen.line(cLeft, cTop - 8, cLeft, baseY, { roughness: 1.3, seed: seed + 1 });
    return [...gen.toPaths(xa).map((p) => p.d), ...gen.toPaths(ya).map((p) => p.d)];
  }, [cLeft, cTop, cW, baseY, seed]);

  const xLabels = series[0]?.points ?? [];
  const calloutOp = interpolate(frame, [calloutFrame, calloutFrame + 14], [0, 1], CLAMP);
  const dotFill = framed ? (isDark ? "#14161B" : NBE_COLORS.receipt) : pal.center;

  return (
    <div
      data-staged-chart-framed={framed ? "true" : "false"}
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: framed ? (isDark ? "rgba(20,22,27,0.92)" : NBE_COLORS.receipt) : "transparent",
        border: framed ? `3px solid ${isDark ? "rgba(255,255,255,0.28)" : NBE_COLORS.ink}` : "none",
        borderTop: framed ? `8px solid ${NBE_COLORS.red}` : "none",
        padding: framed ? "22px 28px" : "6px 8px",
        boxSizing: "border-box",
        overflow: "visible",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          paddingBottom: 12,
          borderBottom: `1.5px dashed ${isDark ? "rgba(255,255,255,0.28)" : "rgba(17,17,17,0.26)"}`,
        }}
      >
        <div>
          <EditorialHeadlineReveal
            text={title}
            startFrame={0}
            durationFrames={14}
            fontSize={38}
            fontWeight={800}
            lineHeight={1.04}
            color={pal.text}
            italicColor={surface === "crimson" ? "#FFFFFF" : surface === "ink" ? "#FF7A73" : NBE_COLORS.red}
            animate={animateHeader}
          />
          {subtitle && (
            <EditorialSubtitleReveal
              text={subtitle}
              startFrame={6}
              fontSize={13}
              fontWeight={700}
              letterSpacing={1.0}
              color={pal.muted}
              animate={animateHeader}
              style={{ marginTop: 6 }}
            />
          )}
        </div>
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {series.map((s) => {
            const col = s.isRed ? (surface === "crimson" ? "#FFFFFF" : surface === "ink" ? "#FF7A73" : NBE_COLORS.red) : pal.text;
            return (
              <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 18, height: 4, backgroundColor: col }} />
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: pal.text }}>
                  {s.name.toUpperCase()}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={{ overflow: "visible", marginTop: 10 }}>
        {[0.25, 0.5, 0.75, 1.0].map((frac) => {
          const gy = baseY - frac * cH;
          return (
            <line
              key={`guide-${frac}`}
              x1={cLeft}
              y1={gy}
              x2={cLeft + cW}
              y2={gy}
              stroke={isDark ? "rgba(255,255,255,0.18)" : "rgba(17,17,17,0.14)"}
              strokeWidth={1.2}
              strokeDasharray="5 6"
            />
          );
        })}

        {axes.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={pal.text} strokeWidth={3} strokeLinecap="round" />
        ))}

        {xLabels.map((pt, i) => {
          const px = toX(i, xLabels.length);
          return (
            <g key={`xl-${i}`}>
              <line x1={px} y1={baseY - 5} x2={px} y2={baseY + 6} stroke={pal.text} strokeWidth={2} />
              <text
                x={px}
                y={baseY + 32}
                textAnchor="middle"
                fontFamily={NBE_FONTS.mono}
                fontSize={16}
                fontWeight={700}
                fill={isDark ? "#E5E2DA" : pal.muted}
              >
                {pt.label}
              </text>
            </g>
          );
        })}

        {series.map((s, sIdx) => {
          const col = s.isRed ? (surface === "crimson" ? "#FFFFFF" : surface === "ink" ? "#FF7A73" : NBE_COLORS.red) : pal.text;
          const lineD = s.points
            .map((pt, i) => `${i === 0 ? "M" : "L"} ${toX(i, s.points.length).toFixed(1)} ${toY(pt.value).toFixed(1)}`)
            .join(" ");
          const dur = s.revealDurationFrames ?? 38;
          const p = interpolate(frame, [s.revealStartFrame, s.revealStartFrame + dur], [0, 1], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          });
          if (p <= 0.01) return null;
          const ev = evolvePath(p, lineD);
          return (
            <g key={s.name}>
              <path
                d={lineD}
                fill="none"
                stroke={col}
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={ev.strokeDasharray}
                strokeDashoffset={ev.strokeDashoffset}
              />
              {s.points.map((pt, i) => {
                const gate = i / Math.max(1, s.points.length - 1);
                const ptOp = interpolate(p, [Math.max(0, gate - 0.08), gate + 0.05], [0, 1], CLAMP);
                const px = toX(i, s.points.length);
                const py = toY(pt.value);
                const labelDy = sIdx % 2 === 0 ? -18 : py > baseY - 36 ? -22 : 28;
                return (
                  <g key={`pt-${sIdx}-${i}`} opacity={ptOp}>
                    <line x1={px} y1={py + 9} x2={px} y2={baseY} stroke={col} strokeWidth={1.2} strokeDasharray="4 5" opacity={0.45} />
                    <circle cx={px} cy={py} r={8} fill={dotFill} stroke={col} strokeWidth={3.8} />
                    <text
                      x={px}
                      y={py + labelDy}
                      textAnchor="middle"
                      fontFamily={NBE_FONTS.mono}
                      fontSize={18}
                      fontWeight={700}
                      fill={col}
                    >
                      {pt.displayValue}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {calloutText && calloutOp > 0.05 && (() => {
          const upper = calloutText.toUpperCase();
          const pillW = Math.min(cW * 0.88, Math.max(380, Math.round(upper.length * 10.6 + 44)));
          const pillX = Math.max(cLeft + 8, Math.min(cLeft + cW - pillW - 12, cLeft + cW * 0.44));
          return (
            <g opacity={calloutOp}>
              <rect
                x={pillX}
                y={cTop + 6}
                width={pillW}
                height={42}
                fill={surface === "crimson" ? NBE_COLORS.ink : NBE_COLORS.red}
              />
              <text
                x={pillX + pillW / 2}
                y={cTop + 33}
                textAnchor="middle"
                fontFamily={NBE_FONTS.mono}
                fontSize={16}
                fontWeight={700}
                fill="#FFFFFF"
              >
                {upper}
              </text>
            </g>
          );
        })()}
      </svg>
    </div>
  );
};
