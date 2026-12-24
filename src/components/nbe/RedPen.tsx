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

export interface RedPenWrapProps {
  children: React.ReactNode;
  mode?: "circle" | "underline" | "strike" | "x-strike" | "highlighter";
  startFrame?: number;
  durationFrames?: number;
  seed?: number;
  color?: string;
  strokeWidth?: number;
  padX?: number;
  padY?: number;
  rotationDeg?: number;
  display?: "inline-block" | "block" | "flex";
  style?: React.CSSProperties;
}

/**
 * DOM-anchored hand-drawn marker/pen annotation.
 * Mathematically 0% miss rate: SVG locks directly to the wrapped child's bounding box.
 */
export const RedPenWrap: React.FC<RedPenWrapProps> = ({
  children,
  mode = "circle",
  startFrame = -999,
  durationFrames = 14,
  seed = 7,
  color,
  strokeWidth = 4.5,
  padX = 14,
  padY = 8,
  rotationDeg = -1.2,
  display = "inline-block",
  style,
}) => {
  const frame = useCurrentFrame();
  const p =
    startFrame <= -500
      ? 1
      : interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

  const resolvedColor =
    color ?? (mode === "highlighter" ? "rgba(255, 212, 59, 0.58)" : NBE_COLORS.red);

  const paths = useMemo(() => {
    const gen = rough.generator();
    if (mode === "circle") {
      const e1 = gen.ellipse(120, 40, 232, 74, {
        roughness: 1.8,
        bowing: 1.4,
        seed,
      });
      const e2 = gen.ellipse(121, 39, 236, 76, {
        roughness: 2.2,
        bowing: 1.7,
        seed: seed + 17,
      });
      return [...drawRoughPathsToStrings(gen, e1), ...drawRoughPathsToStrings(gen, e2)];
    }
    if (mode === "underline") {
      const l1 = gen.line(4, 71, 236, 68, { roughness: 1.8, bowing: 1.4, seed });
      const l2 = gen.line(8, 75, 230, 72, { roughness: 2.2, bowing: 1.2, seed: seed + 13 });
      return [...drawRoughPathsToStrings(gen, l1), ...drawRoughPathsToStrings(gen, l2)];
    }
    if (mode === "strike") {
      const s1 = gen.line(4, 52, 236, 28, { roughness: 2.1, bowing: 1.5, seed });
      return drawRoughPathsToStrings(gen, s1);
    }
    if (mode === "x-strike") {
      // Clean thin 2-stroke marker X cross-out spanning corner-to-corner (NO 3rd middle bar!)
      const x1 = gen.line(4, 6, 236, 74, { roughness: 1.4, bowing: 0.9, seed });
      const x2 = gen.line(4, 74, 236, 6, { roughness: 1.4, bowing: 0.9, seed: seed + 11 });
      return [
        ...drawRoughPathsToStrings(gen, x1),
        ...drawRoughPathsToStrings(gen, x2),
      ];
    }
    return [];
  }, [mode, seed]);

  return (
    <span
      style={{
        position: "relative",
        display,
        ...style,
      }}
    >
      {mode === "highlighter" && p > 0.005 && (
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: -Math.max(4, padX * 0.45),
            right: -Math.max(4, padX * 0.45),
            top: "10%",
            bottom: "6%",
            backgroundColor: resolvedColor,
            borderRadius: "4px 7px 5px 6px",
            transform: `rotate(${rotationDeg * 0.6}deg) scaleX(${p})`,
            transformOrigin: "left center",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
      )}
      <span style={{ position: "relative", zIndex: 1, display: display === "flex" ? "flex" : "inline", width: display === "block" || display === "flex" ? "100%" : undefined }}>
        {children}
      </span>
      {mode !== "highlighter" && p > 0.005 && (
        <svg
          viewBox="0 0 240 80"
          preserveAspectRatio="none"
          aria-hidden
          style={
            mode === "circle"
              ? {
                  position: "absolute",
                  left: `calc(-16% - ${Math.round(padX * 0.45)}px)`,
                  top: `calc(-24% - ${Math.round(padY * 0.6)}px)`,
                  width: `calc(132% + ${Math.round(padX * 0.9)}px)`,
                  height: `calc(148% + ${Math.round(padY * 1.2)}px)`,
                  transform: `rotate(${rotationDeg}deg)`,
                  pointerEvents: "none",
                  overflow: "visible",
                  zIndex: 2,
                }
              : {
                  position: "absolute",
                  left: -padX,
                  top: -padY,
                  width: `calc(100% + ${padX * 2}px)`,
                  height: `calc(100% + ${padY * 2}px)`,
                  pointerEvents: "none",
                  overflow: "visible",
                  clipPath:
                    (mode === "underline" || mode === "strike") && p < 0.999
                      ? `inset(-24px ${((1 - p) * 100).toFixed(2)}% -24px -24px)`
                      : undefined,
                  zIndex: 2,
                }
          }
        >
          {paths.map((d, i) => {
            const isLinear = mode === "underline" || mode === "strike";
            const segStart = startFrame <= -500 ? 0 : (i / Math.max(1, paths.length)) * 0.35;
            const segP = startFrame <= -500 ? 1 : Math.max(0, Math.min(1, (p - segStart) / (1 - segStart)));
            // Avoid Skia wide-span stroke truncation by omitting dash attrs on linear modes and completed strokes
            const useDash = !isLinear && startFrame > -500 && segP < 0.999;
            return (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={resolvedColor}
                strokeWidth={
                  mode === "x-strike"
                    ? strokeWidth
                    : i === 0
                      ? strokeWidth
                      : strokeWidth * 0.72
                }
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                pathLength={useDash ? 1000 : undefined}
                strokeDasharray={useDash ? 1000 : undefined}
                strokeDashoffset={useDash ? 1000 * (1 - segP) : undefined}
              />
            );
          })}
        </svg>
      )}
    </span>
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
