import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/**
 * Split inline `*keyword*` spans so editorial serif headlines can emphasize a single
 * focal word in authentic Fraunces italic (e.g. "How the U.S. *economy* changed").
 */
export function parseItalicSegments(text: string): Array<{ text: string; italic: boolean }> {
  const parts: Array<{ text: string; italic: boolean }> = [];
  const rx = /\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = rx.exec(text)) !== null) {
    if (m.index > last) {
      parts.push({ text: text.slice(last, m.index), italic: false });
    }
    parts.push({ text: m[1], italic: true });
    last = rx.lastIndex;
  }
  if (last < text.length) {
    parts.push({ text: text.slice(last), italic: false });
  }
  return parts.length > 0 ? parts : [{ text, italic: false }];
}

export interface EditorialHeadlineRevealProps {
  text: string;
  startFrame?: number;
  durationFrames?: number;
  fontSize?: number;
  color?: string;
  italicColor?: string;
  fontFamily?: string;
  fontWeight?: number;
  lineHeight?: number;
  letterSpacing?: number | string;
  textAlign?: "left" | "center" | "right";
  animate?: boolean;
  style?: React.CSSProperties;
}

/**
 * Swangle-safe masked baseline editorial headline reveal (zero CSS blur, zero feTurbulence).
 * Supports `*italic*` focal emphasis using loaded Fraunces 600 italic.
 */
export const EditorialHeadlineReveal: React.FC<EditorialHeadlineRevealProps> = ({
  text,
  startFrame = 0,
  durationFrames = 14,
  fontSize = 42,
  color = NBE_COLORS.ink,
  italicColor,
  fontFamily = NBE_FONTS.serif,
  fontWeight = 700,
  lineHeight = 1.08,
  letterSpacing,
  textAlign = "left",
  animate = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const p =
    !animate || startFrame < 0
      ? 1
      : interpolate(frame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], {
          ...CLAMP,
          easing: Easing.out(Easing.cubic),
        });
  const segments = parseItalicSegments(text);
  const shiftY = (1 - p) * 28;
  const clipRight = ((1 - p) * 18).toFixed(1);
  const op = interpolate(p, [0, 0.35, 1], [0, 0.88, 1], CLAMP);

  return (
    <div
      data-editorial-headline="true"
      style={{
        overflow: "hidden",
        paddingBottom: 3,
        textAlign,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize,
          fontWeight,
          color,
          lineHeight,
          letterSpacing,
          opacity: op,
          transform: `translate3d(0, ${shiftY.toFixed(1)}px, 0)`,
          clipPath: p < 0.99 ? `inset(0 ${clipRight}% 0 0)` : undefined,
        }}
      >
        {segments.map((seg, i) =>
          seg.italic ? (
            <em
              key={i}
              style={{
                fontStyle: "italic",
                fontWeight: 600,
                color: italicColor ?? color,
              }}
            >
              {seg.text}
            </em>
          ) : (
            <React.Fragment key={i}>{seg.text}</React.Fragment>
          ),
        )}
      </div>
    </div>
  );
};

export interface EditorialSubtitleRevealProps {
  text?: string;
  lines?: string[];
  startFrame?: number;
  lineStaggerFrames?: number;
  lineDurationFrames?: number;
  fontSize?: number;
  color?: string;
  fontFamily?: string;
  fontWeight?: number;
  letterSpacing?: number | string;
  textAlign?: "left" | "center" | "right";
  animate?: boolean;
  style?: React.CSSProperties;
}

/** Staggered line-by-line editorial subtitle reveal (pure transform + opacity, zero blur). */
export const EditorialSubtitleReveal: React.FC<EditorialSubtitleRevealProps> = ({
  text,
  lines,
  startFrame = 7,
  lineStaggerFrames = 7,
  lineDurationFrames = 10,
  fontSize = 15,
  color = NBE_COLORS.muted,
  fontFamily = NBE_FONTS.mono,
  fontWeight = 500,
  letterSpacing = 0.6,
  textAlign = "left",
  animate = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const resolvedLines =
    lines && lines.length > 0
      ? lines
      : (text ?? "")
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
  if (resolvedLines.length === 0) return null;

  return (
    <div data-editorial-subtitle="true" style={{ textAlign, ...style }}>
      {resolvedLines.map((line, idx) => {
        const st = startFrame + idx * lineStaggerFrames;
        const p =
          !animate || startFrame < 0
            ? 1
            : interpolate(frame, [st, st + Math.max(1, lineDurationFrames)], [0, 1], {
                ...CLAMP,
                easing: Easing.out(Easing.cubic),
              });
        return (
          <div
            key={idx}
            style={{
              fontFamily,
              fontSize,
              fontWeight,
              color,
              letterSpacing,
              lineHeight: 1.32,
              opacity: p,
              transform: `translate3d(0, ${((1 - p) * 10).toFixed(1)}px, 0)`,
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};

export interface SyncedLabelWipeProps {
  text: string;
  /** Progress 0..1 synchronized directly with its paired bar or data sweep. */
  progress: number;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  style?: React.CSSProperties;
}

/** Progressive character reveal coupled to bar/chart growth with zero vertical jitter. */
export const SyncedLabelWipe: React.FC<SyncedLabelWipeProps> = ({
  text,
  progress,
  fontFamily = NBE_FONTS.body,
  fontSize = 22,
  fontWeight = 700,
  color = NBE_COLORS.ink,
  style,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const count = clamped <= 0.01 ? 0 : Math.min(text.length, Math.max(1, Math.round(clamped * text.length)));
  const visible = text.slice(0, count);
  const hidden = text.slice(count);

  return (
    <span
      data-synced-label-wipe="true"
      style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <span>{visible}</span>
      {hidden && <span style={{ opacity: 0 }}>{hidden}</span>}
    </span>
  );
};
