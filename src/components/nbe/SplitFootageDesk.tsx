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
import { RedPenWrap } from "./RedPen";

export interface SplitFootageDeskProps {
  /** Path relative to public/, e.g. "media/ep01/broll/broll_01_warehouse.mp4" */
  src: string;
  mode?: "fullbleed" | "split" | "polaroid";
  /** Split side when mode === "split" */
  side?: "left" | "right";
  /** Optional headline tag / kicker overlaid crisply */
  kicker?: string;
  /** Optional Caveat marker caption */
  markerNote?: string;
  /** Circle a keyword or display metric via DOM-anchored RedPenWrap */
  badgeText?: string;
  badgeSub?: string;
  /** Optional Polaroid position/rotation */
  x?: number;
  y?: number;
  width?: number;
  rotationDeg?: number;
  startFrame?: number;
  playbackRate?: number;
  startFrom?: number;
  /** Extra brightness/contrast polish for daylight retail clarity (never dark navy!) */
  brightness?: number;
  contrast?: number;
  saturate?: number;
  /** Right/left desk content when mode === "split" */
  children?: React.ReactNode;
}

/**
 * Crisp daylight real-footage container for Not Boring Economics.
 * Supports:
 * - "fullbleed": full 1920x1080 real B-roll with subtle top/bottom daylight legibility scrim & corner badge
 * - "split": 50/50 crisp real footage + warm #F4F2EB paper ledger panel
 * - "polaroid": tilted physical photo print taped onto the graph paper desk
 */
export const SplitFootageDesk: React.FC<SplitFootageDeskProps> = ({
  src,
  mode = "fullbleed",
  side = "left",
  kicker,
  markerNote,
  badgeText,
  badgeSub,
  x = 120,
  y = 140,
  width = 760,
  rotationDeg = -2.2,
  startFrame = 0,
  playbackRate = 1.0,
  startFrom = 0,
  brightness = 1.03,
  contrast = 1.08,
  saturate = 1.04,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const zoom = interpolate(local, [0, 180], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const enter = spring({
    frame: local,
    fps,
    config: { damping: 16, stiffness: 145, mass: 0.85 },
  });

  const videoFilter = `brightness(${brightness}) contrast(${contrast}) saturate(${saturate})`;

  if (mode === "polaroid") {
    const height = Math.round(width * 0.5625);
    return (
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: width + 36,
          padding: "18px 18px 54px 18px",
          backgroundColor: "#FFFFFF",
          border: `1.5px solid ${NBE_COLORS.ruleStrong}`,
          borderRadius: 3,
          boxShadow: "0 28px 54px rgba(17,19,22,0.20), 0 4px 12px rgba(17,19,22,0.08)",
          transform: `translateY(${(1 - enter) * 44}px) rotate(${rotationDeg}deg) scale(${0.92 + enter * 0.08})`,
          opacity: Math.min(1, enter * 1.5),
        }}
      >
        {/* Translucent masking tape strip top */}
        <div
          style={{
            position: "absolute",
            top: -16,
            left: "50%",
            width: 140,
            height: 32,
            marginLeft: -70,
            backgroundColor: "rgba(244, 232, 198, 0.82)",
            border: "1px solid rgba(180,165,125,0.45)",
            transform: "rotate(-1.8deg)",
            boxShadow: "0 2px 5px rgba(0,0,0,0.06)",
          }}
        />
        <div style={{ width, height, overflow: "hidden", backgroundColor: "#E9E6DE" }}>
          <OffthreadVideo
            src={staticFile(src)}
            muted
            startFrom={startFrom}
            playbackRate={playbackRate}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${zoom})`,
              filter: videoFilter,
            }}
          />
        </div>
        {(markerNote || kicker) && (
          <div
            style={{
              marginTop: 12,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 38,
                fontWeight: 700,
                color: NBE_COLORS.red,
                lineHeight: 0.95,
              }}
            >
              {markerNote ?? ""}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: NBE_COLORS.muted,
              }}
            >
              {kicker ?? ""}
            </span>
          </div>
        )}
      </div>
    );
  }

  if (mode === "split") {
    const videoEl = (
      <div
        style={{
          position: "relative",
          width: "50%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: "#EAE7DF",
          borderRight: side === "left" ? `5px solid ${NBE_COLORS.ink}` : "none",
          borderLeft: side === "right" ? `5px solid ${NBE_COLORS.ink}` : "none",
        }}
      >
        <OffthreadVideo
          src={staticFile(src)}
          muted
          startFrom={startFrom}
          playbackRate={playbackRate}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom})`,
            filter: videoFilter,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(17,19,22,0.38) 0%, rgba(17,19,22,0) 24%, rgba(17,19,22,0) 70%, rgba(17,19,22,0.52) 100%)",
            pointerEvents: "none",
          }}
        />
        {kicker && (
          <div
            style={{
              position: "absolute",
              left: 56,
              top: 112,
              backgroundColor: NBE_COLORS.red,
              color: "#FFFFFF",
              fontFamily: NBE_FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 2.2,
              padding: "8px 16px",
              boxShadow: "0 8px 20px rgba(17,19,22,0.22)",
            }}
          >
            {kicker}
          </div>
        )}
        {markerNote && (
          <div
            style={{
              position: "absolute",
              left: 44,
              right: 48,
              bottom: 52,
              maxWidth: 850,
              fontFamily: NBE_FONTS.hand,
              fontSize: 44,
              fontWeight: 700,
              color: "#FFFFFF",
              backgroundColor: "rgba(17,17,17,0.90)",
              borderLeft: "6px solid #D7261E",
              padding: "8px 20px 10px 18px",
              lineHeight: 0.98,
              transform: "rotate(-1.8deg)",
              boxShadow: "0 12px 26px rgba(17,17,17,0.34)",
            }}
          >
            {markerNote}
          </div>
        )}
      </div>
    );

    const deskEl = (
      <div
        style={{
          position: "relative",
          width: "50%",
          height: "100%",
          backgroundColor: NBE_COLORS.paper,
          backgroundImage: [
            `linear-gradient(to right, ${NBE_COLORS.gridMajor} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${NBE_COLORS.gridMajor} 1px, transparent 1px)`,
            `linear-gradient(to right, ${NBE_COLORS.gridMinor} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${NBE_COLORS.gridMinor} 1px, transparent 1px)`,
          ].join(", "),
          backgroundSize: "160px 160px, 160px 160px, 32px 32px, 32px 32px",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    );

    return (
      <AbsoluteFill style={{ flexDirection: "row" }}>
        {side === "left" ? (
          <>
            {videoEl}
            {deskEl}
          </>
        ) : (
          <>
            {deskEl}
            {videoEl}
          </>
        )}
      </AbsoluteFill>
    );
  }

  // Default: fullbleed crisp daylight B-roll
  return (
    <AbsoluteFill style={{ backgroundColor: "#14161A", overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile(src)}
        muted
        startFrom={startFrom}
        playbackRate={playbackRate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
          filter: videoFilter,
        }}
      />
      {/* Crisp editorial legibility scrim (NOT heavy dark navy tint!) */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(17,19,22,0.44) 0%, rgba(17,19,22,0.06) 26%, rgba(17,19,22,0.08) 64%, rgba(17,19,22,0.62) 100%)",
          pointerEvents: "none",
        }}
      />
      {kicker && (
        <div
          style={{
            position: "absolute",
            left: 88,
            top: 108,
            display: "flex",
            alignItems: "center",
            gap: 14,
            backgroundColor: "rgba(255,255,255,0.95)",
            border: `2px solid ${NBE_COLORS.ink}`,
            padding: "10px 22px",
            boxShadow: "0 14px 30px rgba(17,19,22,0.18)",
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: NBE_COLORS.red,
            }}
          />
          <span
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2.4,
              color: NBE_COLORS.ink,
            }}
          >
            {kicker}
          </span>
        </div>
      )}

      {badgeText && (
        <div
          style={{
            position: "absolute",
            left: 88,
            bottom: 84,
            transform: `translateY(${(1 - enter) * 28}px)`,
            opacity: Math.min(1, enter * 1.4),
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 80,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 0.96,
              letterSpacing: -2,
              display: "inline-block",
              backgroundColor: "rgba(17,17,17,0.90)",
              borderLeft: "8px solid #D7261E",
              padding: "8px 22px 10px 20px",
              boxShadow: "0 14px 32px rgba(17,19,22,0.48)",
            }}
          >
            <RedPenWrap
              mode="highlighter"
              startFrame={startFrame}
              durationFrames={12}
              color="rgba(215, 38, 30, 0.92)"
              padX={12}
              padY={6}
            >
              {badgeText}
            </RedPenWrap>
          </div>
          {badgeSub && (
            <div style={{ marginTop: 14 }}>
              <div
                style={{
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 46,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  backgroundColor: "rgba(17,17,17,0.90)",
                  borderLeft: "6px solid #D7261E",
                  padding: "6px 18px 8px 16px",
                  display: "inline-block",
                  lineHeight: 0.96,
                  transform: "rotate(-1.4deg)",
                  boxShadow: "0 10px 24px rgba(17,19,22,0.44)",
                }}
              >
                {badgeSub}
              </div>
            </div>
          )}
        </div>
      )}

      {children}
    </AbsoluteFill>
  );
};
