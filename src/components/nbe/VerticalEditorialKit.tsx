import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import type { WordTiming } from "../../lib/autoBeatTimeline";
import { GraphPaperDesk } from "./GraphPaperDesk";
import { RedPenWrap } from "./RedPen";

/**
 * Combined worst-case safe zone across Instagram/FB Reels + YouTube Shorts + TikTok (1080x1920):
 * - top >= 15% (288px)
 * - bottom >= 22% (1498px)
 * - left >= 6% (65px)
 * - right >= 17% (896px)
 */
export const SAFE_9X16 = {
  left: 72,
  right: 192,
  width: 816,
  top: 295,
  bottom: 445,
  height: 1180,
  bottomY: 1475,
} as const;

export const VerticalProgressBar: React.FC<{
  totalFrames: number;
  label?: string;
}> = ({ totalFrames, label = "NOT BORING ECONOMICS · AUDIT" }) => {
  const frame = useCurrentFrame();
  const pct = Math.max(0, Math.min(1, frame / Math.max(1, totalFrames - 1)));

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_9X16.left,
        top: 244,
        width: SAFE_9X16.width,
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 1.8,
            color: "#FFFFFF",
            backgroundColor: "rgba(17,19,22,0.82)",
            padding: "4px 10px",
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: "#FFFFFF",
            backgroundColor: NBE_COLORS.red,
            padding: "4px 10px",
          }}
        >
          {Math.round(pct * 100)}%
        </span>
      </div>
      <div
        style={{
          width: "100%",
          height: 6,
          backgroundColor: "rgba(17,19,22,0.28)",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(pct * 100).toFixed(2)}%`,
            height: "100%",
            backgroundColor: NBE_COLORS.red,
          }}
        />
      </div>
    </div>
  );
};

interface CaptionChunk {
  words: WordTiming[];
  startSec: number;
  endSec: number;
}

function buildCaptionChunks(words: WordTiming[], maxWords = 3, maxChars = 20): CaptionChunk[] {
  const chunks: CaptionChunk[] = [];
  let buf: WordTiming[] = [];
  let chars = 0;

  for (const w of words) {
    const clean = (w.word || "").trim();
    if (!clean) continue;
    const nextChars = chars + (buf.length > 0 ? 1 : 0) + clean.length;
    if (buf.length > 0 && (buf.length >= maxWords || nextChars > maxChars)) {
      chunks.push({
        words: buf,
        startSec: buf[0].startSec,
        endSec: buf[buf.length - 1].endSec,
      });
      buf = [w];
      chars = clean.length;
    } else {
      buf.push(w);
      chars = nextChars;
    }
  }
  if (buf.length > 0) {
    chunks.push({
      words: buf,
      startSec: buf[0].startSec,
      endSec: buf[buf.length - 1].endSec,
    });
  }
  return chunks;
}

/**
 * Word-synced kinetic editorial captions strictly inside universal 9:16 safe box:
 * left: 72, width: 816, top: 1320, maxHeight: 145px (<= 1465px, well above 1498px bottom bar).
 */
const normalizeCaptionToken = (
  raw: string,
  displayMap?: Record<string, string>,
): string => {
  const s = raw.trim();
  if (displayMap) {
    const exact = displayMap[s] ?? displayMap[s.toLowerCase()];
    if (exact !== undefined) return exact;
    const stripped = s.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, "");
    const mapped = displayMap[stripped] ?? displayMap[stripped.toLowerCase()];
    if (mapped !== undefined) {
      return s.replace(stripped, mapped);
    }
  }
  const tldMatch = s.match(/^dot[- ](ai|io|tv|si|com|org|gov|net)([^a-z]*)$/i);
  if (tldMatch) {
    return `.${tldMatch[1].toUpperCase()}${tldMatch[2]}`;
  }
  const low = s.toLowerCase().replace(/[^a-z0-9$-]/g, "");
  if (low === "two-hundred-twelve-billion-dollar") return "$212B";
  if (low === "two-hundred-sixty-nine-billion-dollar") return "$269B";
  if (low === "two-hundred-eleven-point-eight-billion-dollar") return "$211.8B";
  if (s.length > 16 && s.includes("-")) {
    return s.replace(/-/g, " ");
  }
  return s;
};

export const VerticalCaptionBand: React.FC<{
  words: WordTiming[];
  top?: number;
  displayMap?: Record<string, string>;
}> = ({ words, top = 1314, displayMap }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const cleanWords = React.useMemo(
    () => words.map((w) => ({ ...w, word: normalizeCaptionToken(w.word, displayMap) })),
    [words, displayMap],
  );
  const chunks = React.useMemo(() => buildCaptionChunks(cleanWords, 3, 21), [cleanWords]);
  const activeIdx = chunks.findIndex((c, i) => {
    const nextStart = chunks[i + 1]?.startSec ?? c.endSec + 0.45;
    return t >= c.startSec - 0.06 && t < Math.min(c.endSec + 0.55, nextStart);
  });

  if (activeIdx < 0) return null;
  const chunk = chunks[activeIdx];
  const chunkChars = chunk.words.map((w) => w.word).join(" ").length;
  const dynFontSize = chunkChars > 22 ? 34 : chunkChars > 17 ? 38 : 44;
  const chunkEnter = spring({
    frame: Math.max(0, Math.round((t - (chunk.startSec - 0.05)) * fps)),
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.6 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_9X16.left,
        top,
        width: SAFE_9X16.width,
        maxHeight: 168,
        padding: "4px 12px 22px 12px",
        boxSizing: "border-box",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "6px 12px",
          backgroundColor: NBE_COLORS.paper,
          border: `3.5px solid ${NBE_COLORS.ink}`,
          padding: "10px 20px",
          boxSizing: "border-box",
          boxShadow: "0 10px 22px rgba(17,19,22,0.24), 6px 6px 0px #111316",
          transform: `translateY(${(1 - chunkEnter) * 10}px) scale(${0.95 + chunkEnter * 0.05})`,
          maxWidth: SAFE_9X16.width - 28,
        }}
      >
        {chunk.words.map((w, idx) => {
          const isSpoken = t >= w.startSec - 0.04 && t <= w.endSec + 0.14;
          const isPast = t > w.endSec + 0.14;
          return (
            <span
              key={`${activeIdx}-${idx}-${w.word}`}
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: dynFontSize,
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: 0.6,
                textTransform: "uppercase",
                color: isSpoken ? "#FFFFFF" : isPast ? NBE_COLORS.ink : "rgba(17,19,22,0.58)",
                backgroundColor: isSpoken ? NBE_COLORS.red : "transparent",
                padding: isSpoken ? "2px 10px" : "2px 2px",
                transform: isSpoken ? "scale(1.05)" : "scale(1)",
                display: "inline-block",
                maxWidth: SAFE_9X16.width - 68,
                overflowWrap: "break-word",
                textAlign: "center",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const VerticalFullBleedBroll: React.FC<{
  src: string;
  kicker?: string;
  headline?: string;
  markerSub?: string;
  startFrom?: number;
  playbackRate?: number;
  zoomFrom?: number;
  zoomTo?: number;
  durationFrames?: number;
  brightness?: number;
  contrast?: number;
  saturate?: number;
  headlineTop?: number;
  objectPosition?: string;
  children?: React.ReactNode;
}> = ({
  src,
  kicker,
  headline,
  markerSub,
  startFrom = 0,
  playbackRate = 1.0,
  zoomFrom = 1.02,
  zoomTo = 1.13,
  durationFrames = 110,
  brightness = 1.05,
  contrast = 1.08,
  saturate = 1.06,
  headlineTop = 420,
  objectPosition = "center center",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, Math.max(1, durationFrames)], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, Math.max(1, durationFrames)], [-16, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 165, mass: 0.78 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#16181C", overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile(src)}
        muted
        startFrom={startFrom}
        playbackRate={playbackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `scale(${zoom}) translateX(${panX}px)`,
          filter: `brightness(${brightness}) contrast(${contrast}) saturate(${saturate})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(17,19,22,0.56) 0%, rgba(17,19,22,0.34) 26%, rgba(17,19,22,0.36) 56%, rgba(17,19,22,0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      {kicker && (
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left + 44,
            top: 304,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(250,250,247,0.96)",
            border: `2.5px solid ${NBE_COLORS.ink}`,
            padding: "8px 18px",
            boxShadow: "0 10px 24px rgba(17,19,22,0.25)",
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: NBE_COLORS.red,
            }}
          />
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: NBE_COLORS.ink,
            }}
          >
            {kicker}
          </span>
        </div>
      )}

      {(headline || markerSub) && (
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left + 44,
            top: headlineTop,
            width: SAFE_9X16.width - 88,
            transform: `translateY(${(1 - enter) * 20}px)`,
            opacity: Math.max(0.92, Math.min(1, enter * 1.65)),
          }}
        >
          {headline && (
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 70,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.98,
                letterSpacing: -2,
                textShadow: "0 8px 28px rgba(17,19,22,0.72)",
                paddingLeft: 8,
              }}
            >
              <RedPenWrap
                mode="highlighter"
                startFrame={0}
                durationFrames={10}
                color="rgba(215, 38, 30, 0.94)"
                padX={8}
                padY={6}
              >
                {headline}
              </RedPenWrap>
            </div>
          )}
          {markerSub && (
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.hand,
                fontSize: 54,
                fontWeight: 700,
                color: "#FFFFFF",
                backgroundColor: "rgba(17,19,22,0.96)",
                borderLeft: "6px solid #D7261E",
                padding: "6px 18px",
                display: "inline-block",
                maxWidth: SAFE_9X16.width - 88,
                lineHeight: 0.95,
                transform: "rotate(-1deg)",
                transformOrigin: "left center",
              }}
            >
              {markerSub}
            </div>
          )}
        </div>
      )}

      {children}
    </AbsoluteFill>
  );
};

/**
 * Top/Bottom 9:16 editorial split:
 * - Top 44% (845px) real daylight B-roll
 * - Bottom 56% warm #FAFAF7 graph paper stage (main card sits inside x:72..888, y:872..1295)
 */
export const VerticalSplitStack: React.FC<{
  src: string;
  kicker?: string;
  markerTag?: string;
  startFrom?: number;
  durationFrames?: number;
  topHeight?: number;
  children?: React.ReactNode;
}> = ({
  src,
  kicker,
  markerTag,
  startFrom = 0,
  durationFrames = 110,
  topHeight = 825,
  children,
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, durationFrames)], [1.02, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GraphPaperDesk drift>
        {/* Top B-roll half */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: topHeight,
            overflow: "hidden",
            borderBottom: `6px solid ${NBE_COLORS.ink}`,
            backgroundColor: "#EAE7DF",
          }}
        >
          <OffthreadVideo
            src={staticFile(src)}
            muted
            startFrom={startFrom}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${zoom})`,
              filter: "brightness(1.04) contrast(1.08) saturate(1.06)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(17,19,22,0.42) 0%, rgba(17,19,22,0) 38%, rgba(17,19,22,0.48) 100%)",
            }}
          />
          {kicker && (
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                top: 304,
                backgroundColor: NBE_COLORS.red,
                color: "#FFFFFF",
                fontFamily: NBE_FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: 1.8,
                padding: "8px 16px",
                boxShadow: "0 8px 20px rgba(17,19,22,0.28)",
              }}
            >
              {kicker}
            </div>
          )}
          {markerTag && (
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left,
                bottom: 24,
                fontFamily: NBE_FONTS.hand,
                fontSize: 58,
                fontWeight: 700,
                color: "#FFFFFF",
                backgroundColor: "rgba(17,19,22,0.88)",
                borderLeft: "6px solid #D7261E",
                padding: "4px 16px",
                display: "inline-block",
                transform: "rotate(-1.8deg)",
              }}
            >
              {markerTag}
            </div>
          )}
        </div>
        {children}
      </GraphPaperDesk>
    </AbsoluteFill>
  );
};

export const VerticalStatCard: React.FC<{
  kicker: string;
  bigNumber: string;
  unitLabel: string;
  subNote?: string;
  circle?: boolean;
  circleColor?: string;
  top?: number;
  tickerText?: string;
  durationFrames?: number;
  children?: React.ReactNode;
}> = ({
  kicker,
  bigNumber,
  unitLabel,
  subNote,
  circle = true,
  circleColor = NBE_COLORS.red,
  top = 465,
  tickerText = "SEC FORM 10-K · FY2025 · AUDITED · ",
  durationFrames = 100,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 155, mass: 0.85 } });
  const deskScale = interpolate(frame, [0, Math.max(1, durationFrames)], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tickerX = -(frame * 3.2) % 900;

  return (
    <GraphPaperDesk scale={deskScale} drift>
      {/* Animated background ledger ticker strip for kinetic energy */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 300,
          width: 2400,
          overflow: "hidden",
          opacity: 0.11,
          whiteSpace: "nowrap",
          transform: `translateX(${tickerX}px)`,
          fontFamily: NBE_FONTS.mono,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 3,
          color: NBE_COLORS.ink,
        }}
      >
        {tickerText.repeat(6)}
      </div>

      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left,
          top,
          width: SAFE_9X16.width,
          backgroundColor: NBE_COLORS.receipt,
          border: `3px solid ${NBE_COLORS.ink}`,
          borderTop: `12px solid ${NBE_COLORS.red}`,
          padding: "42px 38px 46px 38px",
          boxShadow: "0 26px 50px rgba(17,19,22,0.16), 8px 8px 0px rgba(17,19,22,0.08)",
          transform: `translateY(${(1 - enter) * 44}px) scale(${0.96 + enter * 0.04})`,
          opacity: Math.min(1, enter * 1.4),
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2.2,
            color: NBE_COLORS.muted,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            marginTop: 52,
            fontFamily: NBE_FONTS.serif,
            fontSize: bigNumber.length > 7 ? 96 : 124,
            fontWeight: 900,
            color: circle ? NBE_COLORS.red : NBE_COLORS.ink,
            lineHeight: 0.96,
            letterSpacing: -3,
          }}
        >
          {circle ? (
            <RedPenWrap
              mode="circle"
              startFrame={8}
              durationFrames={12}
              color={circleColor}
              strokeWidth={6}
              padX={24}
              padY={14}
            >
              {bigNumber}
            </RedPenWrap>
          ) : (
            bigNumber
          )}
        </div>
        <div
          style={{
            marginTop: 46,
            fontFamily: NBE_FONTS.condensed,
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: 1.2,
            textTransform: "uppercase",
            color: NBE_COLORS.ink,
            lineHeight: 1.12,
          }}
        >
          {unitLabel}
        </div>
        {subNote && (
          <div
            style={{
              marginTop: 18,
              fontFamily: NBE_FONTS.hand,
              fontSize: 46,
              fontWeight: 700,
              color: NBE_COLORS.red,
              lineHeight: 1.0,
            }}
          >
            {subNote}
          </div>
        )}
      </div>
      {children}
    </GraphPaperDesk>
  );
};

export const Vertical3DStageCard: React.FC<{
  kicker: string;
  headline: string;
  pills: Array<{ text: string; accent?: boolean }>;
  children: React.ReactNode;
}> = ({ kicker, headline, pills, children }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
      {/* Centered bright 3D stage with seamless top/bottom fade (zero hard vignette seam!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 250,
          width: 1080,
          height: 1100,
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        {children}
      </div>

      {/* Top safe-zone header inside x:72..888 */}
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left,
          top: 300,
          width: SAFE_9X16.width,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 1.8,
            padding: "7px 14px",
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: NBE_FONTS.serif,
            fontSize: 48,
            fontWeight: 800,
            color: NBE_COLORS.ink,
            lineHeight: 1.02,
          }}
        >
          {headline}
        </div>
      </div>

      {/* Bottom safe-zone pill row above captions (y: 1190..1290) */}
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left,
          top: 1190,
          width: SAFE_9X16.width,
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        {pills.map((p, idx) => (
          <div
            key={idx}
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: 1.1,
              color: p.accent ? "#FFFFFF" : NBE_COLORS.ink,
              backgroundColor: p.accent ? NBE_COLORS.red : "rgba(255,255,255,0.96)",
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: "9px 16px",
              boxShadow: "0 8px 18px rgba(17,19,22,0.12)",
            }}
          >
            {p.text}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export interface VerticalForensicSlabRow {
  label: string;
  value: string;
  accent?: boolean;
}

export interface VerticalForensicSlabProps {
  surface: "ink" | "crimson" | "cream";
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: VerticalForensicSlabRow[];
  footer: string;
  /** Optional grounded bottom forensic callout sitting cleanly above VerticalCaptionBand (prevents empty lower grid). */
  bottomCallout?: { label: string; metric: string; note?: string };
  revealStartFrame?: number;
  staggerFrames?: number;
  children?: React.ReactNode;
}

/**
 * NBE v5.1 — Progressive Staggered 9:16 Forensic Slab.
 * Eliminates static text dumps and empty lower-half grids on ink/crimson/cream Shorts beats
 * by staggering headline, handwritten note, ledger rows, and a grounded lower callout above captions.
 */
export const VerticalForensicSlab: React.FC<VerticalForensicSlabProps> = ({
  surface,
  eyebrow,
  title,
  sub,
  sourceRight,
  rows,
  footer,
  bottomCallout,
  revealStartFrame = -12,
  staggerFrames = 4,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isCrimson = surface === "crimson";
  const isCream = surface === "cream";
  const fg = isCream ? NBE_COLORS.ink : "#FFFFFF";
  const enter = spring({
    frame: Math.max(0, frame - revealStartFrame),
    fps,
    config: { damping: 15, stiffness: 205, mass: 0.78 },
  });
  const subOp = interpolate(frame, [revealStartFrame + 5, revealStartFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardY = interpolate(frame, [revealStartFrame + 8, revealStartFrame + 20], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardOp = interpolate(frame, [revealStartFrame + 8, revealStartFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const botStart = revealStartFrame + 14 + rows.length * staggerFrames;
  const botOp = interpolate(frame, [botStart, botStart + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <GraphPaperDesk surface={surface} vertical drift>
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 16,
          top: 356,
          width: SAFE_9X16.width - 32,
          transform: `translateY(${((1 - enter) * 20).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: isCrimson ? NBE_COLORS.ink : NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 1.9,
            padding: "8px 18px",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: 80,
            fontWeight: 700,
            color: fg,
            lineHeight: 0.98,
            marginTop: 18,
          }}
        >
          <RedPenWrap
            mode="underline"
            startFrame={revealStartFrame + 4}
            padX={6}
            padY={12}
            color={isCrimson ? "#FFFFFF" : surface === "ink" ? "#FF625B" : NBE_COLORS.red}
          >
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 40,
            fontWeight: 700,
            color: isCream ? NBE_COLORS.red : "#FFFFFF",
            marginTop: 14,
            opacity: subOp,
          }}
        >
          {sub}
        </div>

        {/* Progressive Forensic Ledger Strip */}
        <div
          style={{
            marginTop: 26,
            backgroundColor: NBE_COLORS.receipt,
            border: `3px solid ${NBE_COLORS.ink}`,
            borderTop: `9px solid ${NBE_COLORS.red}`,
            padding: "20px 24px 18px 24px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.34)",
            opacity: cardOp,
            transform: `translateY(${cardY.toFixed(1)}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
              paddingBottom: 10,
              marginBottom: 12,
            }}
          >
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
              {eyebrow}
            </span>
            <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: NBE_COLORS.muted }}>
              {sourceRight}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            {rows.map((r, idx) => {
              const rStart = revealStartFrame + 10 + idx * staggerFrames;
              const rOp = interpolate(frame, [rStart, rStart + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const rX = interpolate(frame, [rStart, rStart + 9], [-12, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={r.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 12,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 21,
                    fontWeight: 700,
                    color: r.accent ? NBE_COLORS.red : NBE_COLORS.ink,
                    opacity: rOp,
                    transform: `translateX(${rX.toFixed(1)}px)`,
                  }}
                >
                  <span>{r.label}</span>
                  <span>{r.value}</span>
                </div>
              );
            })}
          </div>
          <div
            style={{
              borderTop: "1.5px solid rgba(17,17,17,0.18)",
              marginTop: 14,
              paddingTop: 10,
              fontFamily: NBE_FONTS.mono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1.2,
              color: NBE_COLORS.muted,
            }}
          >
            {footer}
          </div>
        </div>
      </div>

      {/* Optional grounded lower-half anchor above VerticalCaptionBand (y: 1060..1265) */}
      {bottomCallout && (
        <div
          style={{
            position: "absolute",
            left: SAFE_9X16.left + 16,
            top: 1085,
            width: SAFE_9X16.width - 32,
            backgroundColor: isCream ? NBE_COLORS.ink : "rgba(17,19,22,0.92)",
            border: `2.5px solid ${isCrimson ? "#FFFFFF" : NBE_COLORS.red}`,
            borderLeft: `10px solid ${isCrimson ? "#FFFFFF" : NBE_COLORS.red}`,
            padding: "18px 24px",
            boxSizing: "border-box",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 18,
            opacity: botOp,
          }}
        >
          <div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, letterSpacing: 1.8, color: "#FF625B" }}>
              {bottomCallout.label}
            </div>
            {bottomCallout.note && (
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FFFFFF", marginTop: 6 }}>
                {bottomCallout.note}
              </div>
            )}
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: "#FFFFFF", whiteSpace: "nowrap" }}>
            {bottomCallout.metric}
          </div>
        </div>
      )}

      {children}
    </GraphPaperDesk>
  );
};
