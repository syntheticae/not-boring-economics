import React, { useMemo } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

function drawRoughPathsToStrings(
  generator: ReturnType<typeof rough.generator>,
  drawable: ReturnType<ReturnType<typeof rough.generator>["circle"]>,
): string[] {
  const sets = generator.toPaths(drawable);
  return sets.map((s) => s.d);
}

/** Draw an animated SVG path with strokeDashoffset reveal. */
const AnimatedStroke: React.FC<{
  d: string;
  progress: number;
  color: string;
  strokeWidth: number;
  roughLen?: number;
}> = ({ d, progress, color, strokeWidth, roughLen = 1400 }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.001) return null;
  const offset = roughLen * (1 - clamped);
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={roughLen}
      strokeDashoffset={offset}
    />
  );
};

export interface RedPenCircleProps {
  x: number;
  y: number;
  width: number;
  height: number;
  startFrame: number;
  durationFrames?: number;
  seed?: number;
  strokeWidth?: number;
  color?: string;
  rotationDeg?: number;
  style?: React.CSSProperties;
}

/** Hand-drawn double-loop red ballpoint circle powered by roughjs (seeded, deterministic). */
export const RedPenCircle: React.FC<RedPenCircleProps> = ({
  x,
  y,
  width,
  height,
  startFrame,
  durationFrames = 14,
  seed = 7,
  strokeWidth = 6,
  color = NBE_COLORS.red,
  rotationDeg = -2.2,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pad = 20;
  const paths = useMemo(() => {
    const gen = rough.generator();
    const e1 = gen.ellipse(
      width / 2 + pad,
      height / 2 + pad,
      width,
      height,
      { roughness: 2.1, bowing: 1.8, seed, stroke: color, strokeWidth },
    );
    const e2 = gen.ellipse(
      width / 2 + pad + 2,
      height / 2 + pad - 1,
      width + 6,
      height + 4,
      { roughness: 2.6, bowing: 2.1, seed: seed + 19, stroke: color, strokeWidth: strokeWidth * 0.75 },
    );
    return [...drawRoughPathsToStrings(gen, e1), ...drawRoughPathsToStrings(gen, e2)];
  }, [width, height, seed, color, strokeWidth]);

  const approxPerim = Math.PI * (width + height) * 1.45;
  return (
    <svg
      width={width + pad * 2}
      height={height + pad * 2}
      viewBox={`0 0 ${width + pad * 2} ${height + pad * 2}`}
      style={{
        position: "absolute",
        left: x - pad,
        top: y - pad,
        transform: `rotate(${rotationDeg}deg)`,
        pointerEvents: "none",
        overflow: "visible",
        ...style,
      }}
    >
      {paths.map((d, i) => {
        const segStart = (i / Math.max(1, paths.length)) * 0.35;
        const segP = Math.max(0, Math.min(1, (p - segStart) / (1 - segStart)));
        return (
          <AnimatedStroke
            key={i}
            d={d}
            progress={segP}
            color={color}
            strokeWidth={i === 0 ? strokeWidth : strokeWidth * 0.72}
            roughLen={approxPerim}
          />
        );
      })}
    </svg>
  );
};

export interface RedPenStrikeProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  startFrame: number;
  durationFrames?: number;
  seed?: number;
  strokeWidth?: number;
  color?: string;
}

/** Hand-drawn red strikethrough line. */
export const RedPenStrike: React.FC<RedPenStrikeProps> = ({
  x1,
  y1,
  x2,
  y2,
  startFrame,
  durationFrames = 9,
  seed = 11,
  strokeWidth = 8,
  color = NBE_COLORS.red,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const paths = useMemo(() => {
    const gen = rough.generator();
    const minX = Math.min(x1, x2);
    const minY = Math.min(y1, y2);
    const line = gen.line(x1 - minX + 12, y1 - minY + 12, x2 - minX + 12, y2 - minY + 12, {
      roughness: 2.2,
      bowing: 1.5,
      seed,
      stroke: color,
      strokeWidth,
    });
    return drawRoughPathsToStrings(gen, line);
  }, [x1, y1, x2, y2, seed, color, strokeWidth]);

  const minX = Math.min(x1, x2);
  const minY = Math.min(y1, y2);
  const w = Math.abs(x2 - x1) + 24;
  const h = Math.abs(y2 - y1) + 24;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.4;

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: "absolute", left: minX - 12, top: minY - 12, pointerEvents: "none", overflow: "visible" }}
    >
      {paths.map((d, i) => (
        <AnimatedStroke key={i} d={d} progress={p} color={color} strokeWidth={strokeWidth} roughLen={len} />
      ))}
    </svg>
  );
};

export interface RedPenArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Quadratic curve control point offset perpendicular to segment */
  curveOffset?: number;
  startFrame: number;
  durationFrames?: number;
  seed?: number;
  strokeWidth?: number;
  color?: string;
}

/** Curved roughjs hand-drawn red arrow pointing from (x1,y1) -> (x2,y2). */
export const RedPenArrow: React.FC<RedPenArrowProps> = ({
  x1,
  y1,
  x2,
  y2,
  curveOffset = -32,
  startFrame,
  durationFrames = 12,
  seed = 23,
  strokeWidth = 5.5,
  color = NBE_COLORS.red,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const headP = interpolate(frame, [startFrame + durationFrames * 0.65, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const { shaftD, headD1, headD2, len } = useMemo(() => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / dist;
    const ny = dx / dist;
    const cx = mx + nx * curveOffset;
    const cy = my + ny * curveOffset;

    const tx = x2 - cx;
    const ty = y2 - cy;
    const angle = Math.atan2(ty, tx);
    const hLen = 22;
    const h1x = x2 - hLen * Math.cos(angle - 0.52);
    const h1y = y2 - hLen * Math.sin(angle - 0.52);
    const h2x = x2 - hLen * Math.cos(angle + 0.52);
    const h2y = y2 - hLen * Math.sin(angle + 0.52);

    const gen = rough.generator();
    const sPath = gen.path(`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`, {
      roughness: 1.5,
      bowing: 0.9,
      seed,
    });
    const l1 = gen.line(x2, y2, h1x, h1y, { roughness: 1.4, seed: seed + 1 });
    const l2 = gen.line(x2, y2, h2x, h2y, { roughness: 1.4, seed: seed + 2 });

    return {
      shaftD: drawRoughPathsToStrings(gen, sPath)[0] ?? `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`,
      headD1: drawRoughPathsToStrings(gen, l1)[0] ?? `M ${x2} ${y2} L ${h1x} ${h1y}`,
      headD2: drawRoughPathsToStrings(gen, l2)[0] ?? `M ${x2} ${y2} L ${h2x} ${h2y}`,
      len: dist * 1.45,
    };
  }, [x1, y1, x2, y2, curveOffset, seed]);

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", overflow: "visible" }}
    >
      <AnimatedStroke d={shaftD} progress={p} color={color} strokeWidth={strokeWidth} roughLen={len} />
      <AnimatedStroke d={headD1} progress={headP} color={color} strokeWidth={strokeWidth} roughLen={60} />
      <AnimatedStroke d={headD2} progress={headP} color={color} strokeWidth={strokeWidth} roughLen={60} />
    </svg>
  );
};

export interface RedPenNoteProps {
  text: string;
  x: number;
  y: number;
  startFrame: number;
  fontSize?: number;
  rotationDeg?: number;
  color?: string;
  maxWidth?: number;
}

/** Handwritten red margin note revealing smoothly like ink from left to right. */
export const RedPenNote: React.FC<RedPenNoteProps> = ({
  text,
  x,
  y,
  startFrame,
  fontSize = 56,
  rotationDeg = -4,
  color = NBE_COLORS.red,
  maxWidth = 520,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  if (p <= 0.01) return null;
  const clipRight = (1 - p) * 100;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        maxWidth,
        fontFamily: NBE_FONTS.hand,
        fontWeight: 700,
        fontSize,
        lineHeight: 0.98,
        color,
        transform: `rotate(${rotationDeg}deg)`,
        whiteSpace: "pre-line",
        clipPath: `inset(-20% ${clipRight}% -20% -5%)`,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};
