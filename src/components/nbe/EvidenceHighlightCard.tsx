import React, { useMemo } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export interface EvidenceExcerptLine {
  text: string;
  /** Exact substring inside `text` to highlight BEHIND the glyphs */
  highlightPhrase?: string;
  highlightColor?: "yellow" | "red";
  highlightFrame?: number;
}

export interface EvidenceHighlightCardProps {
  sourceHeader: string;
  filingMeta: string;
  excerptLines: EvidenceExcerptLine[];
  marginNote?: string;
  startFrame?: number;
  x?: number;
  y?: number;
  width?: number;
  rotationDeg?: number;
  seed?: number;
}

const HighlightedText: React.FC<{
  line: EvidenceExcerptLine;
  defaultFrame: number;
  seed: number;
}> = ({ line, defaultFrame, seed }) => {
  const frame = useCurrentFrame();
  const phrase = line.highlightPhrase;
  const idx = phrase ? line.text.indexOf(phrase) : -1;

  const markerPath = useMemo(() => {
    const gen = rough.generator();
    const r = gen.rectangle(2, 4, 196, 36, {
      fill: line.highlightColor === "red" ? "rgba(215, 38, 30, 0.22)" : "rgba(255, 212, 59, 0.52)",
      fillStyle: "solid",
      stroke: "none",
      roughness: 1.5,
      seed,
    });
    return gen.toPaths(r).map((p) => p.d);
  }, [line.highlightColor, seed]);

  if (!phrase || idx < 0) return <>{line.text}</>;

  const start = line.highlightFrame ?? defaultFrame;
  const p = interpolate(frame, [start, start + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const before = line.text.slice(0, idx);
  const after = line.text.slice(idx + phrase.length);

  return (
    <>
      {before}
      <span style={{ position: "relative", display: "inline", padding: "0 4px" }}>
        {p > 0.01 && (
          <svg
            aria-hidden
            viewBox="0 0 200 44"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              left: -3,
              right: -3,
              top: "8%",
              width: "calc(100% + 6px)",
              height: "88%",
              clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
              zIndex: 0,
              pointerEvents: "none",
            }}
          >
            {markerPath.map((d, i) => (
              <path
                key={i}
                d={d}
                fill={line.highlightColor === "red" ? "rgba(215, 38, 30, 0.24)" : "rgba(255, 212, 59, 0.56)"}
              />
            ))}
          </svg>
        )}
        <span style={{ position: "relative", zIndex: 1, fontWeight: 700 }}>{phrase}</span>
      </span>
      {after}
    </>
  );
};

/**
 * Tactile archival Form 10-K / press filing excerpt card with behind-text physical marker sweep.
 * Follows editorial restraint: zero glow/neon, optical settle over first 7 frames only.
 */
export const EvidenceHighlightCard: React.FC<EvidenceHighlightCardProps> = ({
  sourceHeader,
  filingMeta,
  excerptLines,
  marginNote,
  startFrame = 0,
  x = 180,
  y = 175,
  width = 1180,
  rotationDeg = -1.1,
  seed = 71,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const settle = spring({
    frame: local,
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.9 },
  });
  const push = interpolate(local, [0, 150], [1, 1.028], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const focusBlur = interpolate(local, [0, 7], [2.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        backgroundColor: NBE_COLORS.receipt,
        border: `2.5px solid ${NBE_COLORS.ink}`,
        borderTop: `10px solid ${NBE_COLORS.red}`,
        padding: "40px 54px 44px 54px",
        boxShadow: "0 28px 54px rgba(17,17,17,0.16), 0 4px 10px rgba(17,17,17,0.08)",
        transform: `translateY(${(1 - settle) * 34}px) rotate(${rotationDeg}deg) scale(${(0.95 + settle * 0.05) * push})`,
        transformOrigin: "center center",
        filter: focusBlur > 0.05 ? `blur(${focusBlur.toFixed(2)}px)` : undefined,
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: NBE_COLORS.red,
          textTransform: "uppercase",
        }}
      >
        {sourceHeader}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 15,
          color: NBE_COLORS.muted,
          marginTop: 6,
          paddingBottom: 20,
          borderBottom: `1.5px solid ${NBE_COLORS.rule}`,
        }}
      >
        {filingMeta}
      </div>

      <div
        style={{
          marginTop: 28,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          fontFamily: NBE_FONTS.serif,
          fontSize: 38,
          fontWeight: 600,
          lineHeight: 1.38,
          color: NBE_COLORS.ink,
        }}
      >
        {excerptLines.map((line, i) => (
          <div key={i}>
            <HighlightedText line={line} defaultFrame={startFrame + 10 + i * 12} seed={seed + i * 9} />
          </div>
        ))}
      </div>

      {marginNote && (
        <div
          style={{
            marginTop: 26,
            fontFamily: NBE_FONTS.hand,
            fontSize: 48,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-1.8deg)",
            opacity: interpolate(local, [16, 26], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {marginNote}
        </div>
      )}
    </div>
  );
};
