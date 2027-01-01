import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import rough from "roughjs";
import { evolvePath } from "@remotion/paths";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { SAFE_9X16 } from "./VerticalEditorialKit";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type DioramaCorner = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export interface DioramaSpidolNote {
  text: string;
  badge?: string;
  x: number;
  y: number;
  arrowStartX?: number;
  arrowStartY?: number;
  targetX?: number;
  targetY?: number;
  curveOffset?: number;
  startFrame: number;
  endFrame?: number;
  color?: string;
  fontSize?: number;
  rotationDeg?: number;
  maxWidth?: number;
  seed?: number;
}

export interface DioramaMarkerAccent {
  kind: "circle" | "x-strike" | "underline";
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  startFrame: number;
  endFrame?: number;
  color?: string;
  strokeWidth?: number;
  seed?: number;
}

export interface DioramaStickerCue {
  src: string;
  label: string;
  sublabel?: string;
  position: DioramaCorner;
  startFrame: number;
  durationFrames: number;
  stickerSize?: number;
  accent?: "red" | "ink";
  seed?: number;
}

export interface DioramaMiniChartBar {
  label: string;
  value: number;
  displayValue: string;
  isRed?: boolean;
}

export interface DioramaMiniChartCue {
  title: string;
  unitLabel?: string;
  bars: DioramaMiniChartBar[];
  position: "top-right" | "bottom-right" | "bottom-left" | "mid-right" | "mid-left";
  tone?: "paper" | "ink";
  startFrame: number;
  durationFrames: number;
  width?: number;
}

export interface DioramaStampCue {
  topLabel?: string;
  text: string;
  subLabel?: string;
  x: number;
  y: number;
  width?: number;
  rotationDeg?: number;
  startFrame: number;
  endFrame?: number;
  color?: string;
}

export interface DioramaAvoidRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DioramaEditorialLayerProps {
  width: number;
  height: number;
  localFrame: number;
  showLedgerGrid?: boolean;
  notes?: DioramaSpidolNote[];
  markers?: DioramaMarkerAccent[];
  stickers?: DioramaStickerCue[];
  miniChart?: DioramaMiniChartCue;
  stamp?: DioramaStampCue;
  avoidRects?: DioramaAvoidRect[];
}

function resolveCorner(pos: DioramaCorner | "mid-right" | "mid-left", isVertical: boolean): React.CSSProperties {
  const topY = isVertical ? SAFE_9X16.top + 8 : 64;
  const botY = isVertical ? SAFE_9X16.bottom + 240 : 216;
  const leftX = isVertical ? SAFE_9X16.left + 8 : 74;
  const rightX = isVertical ? SAFE_9X16.right + 16 : 74;
  switch (pos) {
    case "top-left":
      return { top: topY, left: leftX };
    case "top-right":
      return { top: topY, right: rightX };
    case "mid-left":
      return { top: isVertical ? 660 : 300, left: leftX };
    case "mid-right":
      return { top: isVertical ? 660 : 284, right: rightX };
    case "bottom-left":
      return { bottom: botY, left: leftX };
    case "bottom-right":
    default:
      return { bottom: botY, right: rightX };
  }
}

const SpidolNoteItem: React.FC<{
  note: DioramaSpidolNote;
  localFrame: number;
  width: number;
  height: number;
  avoidRects?: DioramaAvoidRect[];
}> = ({ note, localFrame, width, height, avoidRects }) => {
  const seed = note.seed ?? 31;
  const color = note.color ?? NBE_COLORS.red;
  const isVertical = height > width;
  const maxW = note.maxWidth ?? 380;
  const minX = isVertical ? SAFE_9X16.left : 72;
  const maxX = isVertical
    ? Math.max(SAFE_9X16.left, SAFE_9X16.left + SAFE_9X16.width - maxW)
    : Math.max(72, width - maxW - 72);
  const safeX = Math.max(minX, Math.min(maxX, note.x));
  const safeY = Math.max(176, note.y);

  const arrowData = useMemo(() => {
    if (note.targetX === undefined || note.targetY === undefined) return null;
    const textW = Math.min(maxW, 310);
    const x1 = note.arrowStartX ?? (note.targetX > safeX ? safeX + textW + 14 : safeX - 16);
    const y1 = note.arrowStartY ?? (safeY + (note.badge ? 66 : 36));
    const x2 = note.targetX;
    const y2 = note.targetY;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / dist;
    const ny = dx / dist;
    const baseOff = note.curveOffset ?? -34;
    const evalCurve = (offset: number) => {
      const cX = mx + nx * offset;
      const cY = my + ny * offset;
      return {
        cx: cX,
        cy: cY,
        midX: 0.25 * x1 + 0.5 * cX + 0.25 * x2,
        midY: 0.25 * y1 + 0.5 * cY + 0.25 * y2,
      };
    };
    let curve = evalCurve(baseOff);
    if (avoidRects && avoidRects.length > 0) {
      const hitsAvoid = (px: number, py: number) =>
        avoidRects.some((r) => px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h);
      if (hitsAvoid(curve.midX, curve.midY)) {
        curve = evalCurve(-baseOff);
      }
    }
    const { cx, cy } = curve;
    const angle = Math.atan2(y2 - cy, x2 - cx);
    const hLen = 20;
    const gen = rough.generator();
    const shaft = gen.path(`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`, { roughness: 1.5, bowing: 1.0, seed });
    const h1 = gen.line(x2, y2, x2 - hLen * Math.cos(angle - 0.52), y2 - hLen * Math.sin(angle - 0.52), { roughness: 1.3, seed: seed + 1 });
    const h2 = gen.line(x2, y2, x2 - hLen * Math.cos(angle + 0.52), y2 - hLen * Math.sin(angle + 0.52), { roughness: 1.3, seed: seed + 2 });
    return {
      shaftD: gen.toPaths(shaft)[0]?.d ?? "",
      head1D: gen.toPaths(h1)[0]?.d ?? "",
      head2D: gen.toPaths(h2)[0]?.d ?? "",
    };
  }, [safeX, safeY, maxW, note.targetX, note.targetY, note.curveOffset, note.arrowStartX, note.arrowStartY, note.badge, seed, avoidRects]);

  if (localFrame < note.startFrame) return null;
  if (note.endFrame !== undefined && localFrame > note.endFrame) return null;
  const rel = localFrame - note.startFrame;
  const drawP = interpolate(rel, [0, 16], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const textP = interpolate(rel, [4, 18], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const fadeOut = note.endFrame !== undefined ? interpolate(localFrame, [note.endFrame - 10, note.endFrame], [1, 0], CLAMP) : 1;
  const evShaft = arrowData?.shaftD ? evolvePath(drawP, arrowData.shaftD) : null;

  return (
    <div style={{ position: "absolute", inset: 0, opacity: fadeOut, pointerEvents: "none" }}>
      {arrowData && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {evShaft && (
            <path
              d={arrowData.shaftD}
              fill="none"
              stroke={color}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeDasharray={evShaft.strokeDasharray}
              strokeDashoffset={evShaft.strokeDashoffset}
            />
          )}
          {drawP > 0.72 && (
            <>
              <path d={arrowData.head1D} fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" />
              <path d={arrowData.head2D} fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" />
            </>
          )}
        </svg>
      )}
      <div
        style={{
          position: "absolute",
          left: safeX,
          top: safeY,
          maxWidth: maxW,
          transform: `rotate(${note.rotationDeg ?? -2.2}deg)`,
          clipPath: `inset(-20% ${((1 - textP) * 100).toFixed(1)}% -20% -5%)`,
        }}
      >
        {note.badge && (
          <div
            style={{
              display: "inline-block",
              backgroundColor: NBE_COLORS.ink,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.4,
              padding: "3px 9px",
              marginBottom: 4,
            }}
          >
            {note.badge}
          </div>
        )}
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: note.fontSize ?? 40,
            fontWeight: 700,
            lineHeight: 0.98,
            whiteSpace: "pre-line",
            color,
            textShadow: "0 2px 0 rgba(247,245,238,0.95)",
          }}
        >
          {note.text}
        </div>
      </div>
    </div>
  );
};

const MarkerAccentItem: React.FC<{ marker: DioramaMarkerAccent; localFrame: number }> = ({ marker, localFrame }) => {
  const seed = marker.seed ?? 43;
  const color = marker.color ?? NBE_COLORS.red;
  const strokeWidth = marker.strokeWidth ?? 6;
  const paths = useMemo(() => {
    const gen = rough.generator();
    const { width: w, height: h, kind } = marker;
    if (kind === "x-strike") {
      const a = gen.line(8, 8, w - 8, h - 8, { roughness: 1.5, bowing: 0.9, seed });
      const b = gen.line(8, h - 8, w - 8, 8, { roughness: 1.5, bowing: 0.9, seed: seed + 11 });
      return [...gen.toPaths(a).map((p) => p.d), ...gen.toPaths(b).map((p) => p.d)];
    }
    if (kind === "underline") {
      const l = gen.line(4, h - 6, w - 4, h - 6, { roughness: 1.8, bowing: 1.2, seed });
      return gen.toPaths(l).map((p) => p.d);
    }
    const el = gen.ellipse(w / 2, h / 2, Math.max(24, w - 12), Math.max(24, h - 12), { roughness: 2.0, bowing: 1.4, seed });
    return gen.toPaths(el).map((p) => p.d);
  }, [marker.kind, marker.width, marker.height, seed]);

  if (localFrame < marker.startFrame) return null;
  if (marker.endFrame !== undefined && localFrame > marker.endFrame) return null;
  const rel = localFrame - marker.startFrame;
  const drawP = interpolate(rel, [0, 18], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const fadeOut = marker.endFrame !== undefined ? interpolate(localFrame, [marker.endFrame - 10, marker.endFrame], [1, 0], CLAMP) : 1;

  return (
    <div style={{ position: "absolute", left: marker.x, top: marker.y, width: marker.width, height: marker.height, opacity: fadeOut, pointerEvents: "none" }}>
      <svg width={marker.width} height={marker.height} viewBox={`0 0 ${marker.width} ${marker.height}`} style={{ overflow: "visible" }}>
        {paths.map((d, idx) => {
          const segP = interpolate(drawP, [idx * 0.25, Math.min(1, idx * 0.25 + 0.75)], [0, 1], CLAMP);
          const ev = evolvePath(segP, d);
          return (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={ev.strokeDasharray}
              strokeDashoffset={ev.strokeDashoffset}
            />
          );
        })}
      </svg>
      {marker.label && drawP > 0.55 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: -40,
            transform: "translateX(-50%)",
            backgroundColor: NBE_COLORS.ink,
            borderLeft: `5px solid ${color}`,
            padding: "4px 12px",
            fontFamily: NBE_FONTS.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: 1.3,
            color: "#FFFFFF",
            whiteSpace: "nowrap",
            opacity: interpolate(drawP, [0.55, 0.9], [0, 1], CLAMP),
          }}
        >
          {marker.label}
        </div>
      )}
    </div>
  );
};

const StickerCueItem: React.FC<{ sticker: DioramaStickerCue; localFrame: number; isVertical: boolean }> = ({
  sticker,
  localFrame,
  isVertical,
}) => {
  const { fps } = useVideoConfig();
  const endFrame = sticker.startFrame + sticker.durationFrames;
  if (localFrame < sticker.startFrame || localFrame > endFrame) return null;
  const rel = localFrame - sticker.startFrame;
  const enter = spring({ frame: rel, fps, config: { damping: 14, stiffness: 195, mass: 0.74 } });
  const exitOp = interpolate(localFrame, [endFrame - 12, endFrame], [1, 0], CLAMP);
  const floatY = Math.sin(rel * 0.11 + (sticker.seed ?? 7)) * 4.5;
  const size = sticker.stickerSize ?? (isVertical ? 148 : 176);
  const accentHex = sticker.accent === "ink" ? NBE_COLORS.ink : NBE_COLORS.red;
  const isRight = sticker.position.endsWith("right");

  return (
    <div
      style={{
        position: "absolute",
        ...resolveCorner(sticker.position, isVertical),
        display: "flex",
        flexDirection: isRight ? "row-reverse" : "row",
        alignItems: "center",
        gap: 12,
        opacity: Math.min(1, enter * 1.45) * exitOp,
        transform: `translate3d(0, ${((1 - enter) * 22).toFixed(1)}px, 0) scale(${(0.86 + enter * 0.14).toFixed(4)})`,
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile(sticker.src)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          transform: `translate3d(0, ${floatY.toFixed(1)}px, 0)`,
          filter: "drop-shadow(0 14px 20px rgba(17,17,17,0.28))",
        }}
      />
      <div
        style={{
          backgroundColor: "rgba(253, 253, 251, 0.96)",
          border: `2.5px solid ${NBE_COLORS.ink}`,
          borderLeft: `7px solid ${accentHex}`,
          padding: "9px 14px",
          maxWidth: isVertical ? 260 : 280,
          boxShadow: "0 12px 24px rgba(17,17,17,0.16)",
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.3, color: NBE_COLORS.ink }}>
          {sticker.label}
        </div>
        {sticker.sublabel && (
          <div style={{ marginTop: 3, fontFamily: NBE_FONTS.hand, fontSize: 25, fontWeight: 700, color: accentHex, lineHeight: 1.04 }}>
            {sticker.sublabel}
          </div>
        )}
      </div>
    </div>
  );
};

const MiniChartItem: React.FC<{ chart: DioramaMiniChartCue; localFrame: number; isVertical: boolean }> = ({
  chart,
  localFrame,
  isVertical,
}) => {
  const { fps } = useVideoConfig();
  const endFrame = chart.startFrame + chart.durationFrames;
  if (localFrame < chart.startFrame || localFrame > endFrame || chart.bars.length === 0) return null;
  const rel = localFrame - chart.startFrame;
  const enter = spring({ frame: rel, fps, config: { damping: 16, stiffness: 185, mass: 0.78 } });
  const exitOp = interpolate(localFrame, [endFrame - 12, endFrame], [1, 0], CLAMP);
  const maxVal = Math.max(1, ...chart.bars.map((b) => Math.abs(b.value)));
  const isPaper = (chart.tone ?? "paper") === "paper";
  const cardW = chart.width ?? (isVertical ? 360 : 396);
  const bg = isPaper ? "rgba(253,253,251,0.97)" : "rgba(17,17,17,0.95)";
  const fg = isPaper ? NBE_COLORS.ink : "#FFFFFF";
  const muted = isPaper ? NBE_COLORS.muted : "rgba(250,250,247,0.72)";
  const trackBg = isPaper ? "rgba(17,17,17,0.10)" : "rgba(255,255,255,0.14)";
  const slideDir = chart.position.endsWith("right") ? 1 : -1;

  return (
    <div
      style={{
        position: "absolute",
        ...resolveCorner(chart.position, isVertical),
        width: cardW,
        backgroundColor: bg,
        border: `2.5px solid ${isPaper ? NBE_COLORS.ink : "rgba(255,255,255,0.22)"}`,
        borderTop: `7px solid ${NBE_COLORS.red}`,
        padding: "14px 18px",
        boxSizing: "border-box",
        boxShadow: "0 14px 28px rgba(17,17,17,0.20)",
        opacity: Math.min(1, enter * 1.45) * exitOp,
        transform: `translate3d(${((1 - enter) * 32 * slideDir).toFixed(1)}px, 0, 0)`,
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.3, color: fg }}>
          {chart.title}
        </div>
        {chart.unitLabel && (
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 700, color: muted }}>{chart.unitLabel}</div>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {chart.bars.map((bar, idx) => {
          const barP = interpolate(rel, [6 + idx * 7, 24 + idx * 7], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
          const pct = Math.max(5, Math.min(100, (Math.abs(bar.value) / maxVal) * 100 * barP));
          return (
            <div key={bar.label}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 14, fontWeight: 600, color: fg }}>{bar.label}</span>
                <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: bar.isRed ? (isPaper ? NBE_COLORS.red : "#FF756E") : fg }}>
                  {bar.displayValue}
                </span>
              </div>
              <div style={{ height: 10, width: "100%", backgroundColor: trackBg }}>
                <div style={{ height: "100%", width: `${pct.toFixed(1)}%`, backgroundColor: bar.isRed ? NBE_COLORS.red : isPaper ? NBE_COLORS.ink : "#D6D4CE" }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StampCueItem: React.FC<{ stamp: DioramaStampCue; localFrame: number }> = ({ stamp, localFrame }) => {
  const { fps } = useVideoConfig();
  if (localFrame < stamp.startFrame) return null;
  if (stamp.endFrame !== undefined && localFrame > stamp.endFrame) return null;
  const rel = localFrame - stamp.startFrame;
  const slam = spring({ frame: rel, fps, config: { damping: 12, stiffness: 260, mass: 0.68 } });
  const fadeOut = stamp.endFrame !== undefined ? interpolate(localFrame, [stamp.endFrame - 10, stamp.endFrame], [1, 0], CLAMP) : 1;
  const color = stamp.color ?? NBE_COLORS.red;

  return (
    <div
      style={{
        position: "absolute",
        left: stamp.x,
        top: stamp.y,
        width: stamp.width ?? 340,
        border: `4px solid ${color}`,
        outline: `2px solid ${color}`,
        outlineOffset: 4,
        backgroundColor: "rgba(250, 250, 247, 0.94)",
        padding: "12px 16px 15px 16px",
        textAlign: "center",
        transform: `rotate(${stamp.rotationDeg ?? -4}deg) scale(${(1.22 - slam * 0.22).toFixed(4)})`,
        opacity: Math.min(1, slam * 1.8) * fadeOut,
        boxShadow: "0 12px 24px rgba(17,17,17,0.16)",
        pointerEvents: "none",
      }}
    >
      {stamp.topLabel && (
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 800, letterSpacing: 1.5, color: NBE_COLORS.ink }}>
          {stamp.topLabel}
        </div>
      )}
      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 700, color, lineHeight: 1.0, letterSpacing: 1.5, marginTop: 2 }}>
        {stamp.text}
      </div>
      {stamp.subLabel && (
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 11, fontWeight: 700, letterSpacing: 1.1, color: NBE_COLORS.muted, marginTop: 3 }}>
          {stamp.subLabel}
        </div>
      )}
    </div>
  );
};

/**
 * Reusable NBE v5.2 Kinetic 3D Editorial Stage overlay.
 * Layers subtle archival ledger grid + timed Caveat spidol arrows, roughjs markers,
 * Nano Banana 3D cutout stickers, floating mini-charts, and slamming stamps cleanly over <ThreeCanvas>.
 */
export const DioramaEditorialLayer: React.FC<DioramaEditorialLayerProps> = ({
  width,
  height,
  localFrame,
  showLedgerGrid = true,
  notes = [],
  markers = [],
  stickers = [],
  miniChart,
  stamp,
  avoidRects,
}) => {
  const isVertical = height > width;
  const gridPatternId = `diorama-grid-${width}x${height}`;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 12 }}>
      {showLedgerGrid && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <pattern id={gridPatternId} width={32} height={32} patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(17,17,17,0.042)" strokeWidth={1} />
            </pattern>
          </defs>
          <rect x={0} y={0} width={width} height={height} fill={`url(#${gridPatternId})`} />
          {/* Editorial printer registration corner ticks */}
          <path d="M 28 52 L 28 28 L 52 28" fill="none" stroke="rgba(17,17,17,0.22)" strokeWidth={2} />
          <path d={`M ${width - 52} 28 L ${width - 28} 28 L ${width - 28} 52`} fill="none" stroke="rgba(17,17,17,0.22)" strokeWidth={2} />
          <path d={`M 28 ${height - 52} L 28 ${height - 28} L 52 ${height - 28}`} fill="none" stroke="rgba(17,17,17,0.22)" strokeWidth={2} />
          <path
            d={`M ${width - 52} ${height - 28} L ${width - 28} ${height - 28} L ${width - 28} ${height - 52}`}
            fill="none"
            stroke="rgba(17,17,17,0.22)"
            strokeWidth={2}
          />
        </svg>
      )}
      {markers.map((m, i) => (
        <MarkerAccentItem key={`m-${i}`} marker={m} localFrame={localFrame} />
      ))}
      {notes.map((n, i) => (
        <SpidolNoteItem key={`n-${i}`} note={n} localFrame={localFrame} width={width} height={height} avoidRects={avoidRects} />
      ))}
      {stickers.map((s, i) => (
        <StickerCueItem key={`s-${i}`} sticker={s} localFrame={localFrame} isVertical={isVertical} />
      ))}
      {miniChart && <MiniChartItem chart={miniChart} localFrame={localFrame} isVertical={isVertical} />}
      {stamp && <StampCueItem stamp={stamp} localFrame={localFrame} />}
    </div>
  );
};
