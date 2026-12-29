import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import rough from "roughjs";
import { evolvePath } from "@remotion/paths";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { SAFE_9X16 } from "./VerticalEditorialKit";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export type NbeOverlayCorner = "top-right" | "bottom-right" | "bottom-left" | "top-left";

function cornerPlacement(position: NbeOverlayCorner, vertical: boolean): React.CSSProperties {
  const topY = vertical ? SAFE_9X16.top - 10 : 108;
  const botY = vertical ? SAFE_9X16.bottom + 245 : 84;
  const leftX = vertical ? SAFE_9X16.left + 8 : 84;
  const rightX = vertical ? SAFE_9X16.right + 24 : 84;
  switch (position) {
    case "top-left":
      return { top: topY, left: leftX };
    case "top-right":
      return { top: topY, right: rightX };
    case "bottom-left":
      return { bottom: botY, left: leftX };
    case "bottom-right":
    default:
      return { bottom: botY, right: rightX };
  }
}

export interface BrollStickerPopupNBEProps {
  stickerSrc: string;
  label: string;
  sublabel?: string;
  startFrame?: number;
  durationFrames?: number;
  position?: NbeOverlayCorner;
  stickerSize?: number;
  accent?: "red" | "ink";
  vertical?: boolean;
  seed?: number;
}

/**
 * Transient 2.5-4s Nano Banana transparent 3D sticker + hand-drawn roughjs Signal Red arrow
 * mounted over real daylight footage inside <SplitFootageDesk mode="fullbleed">.
 */
export const BrollStickerPopupNBE: React.FC<BrollStickerPopupNBEProps> = ({
  stickerSrc,
  label,
  sublabel,
  startFrame = 12,
  durationFrames = 96,
  position = "bottom-right",
  stickerSize,
  accent = "red",
  vertical = false,
  seed = 19,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const endFrame = startFrame + durationFrames;
  const size = stickerSize ?? (vertical ? 184 : 220);
  const isRight = position.endsWith("right");
  const accentHex = accent === "red" ? NBE_COLORS.red : NBE_COLORS.ink;

  const { arrowPath, arrowHead } = useMemo(() => {
    const gen = rough.generator();
    const curve = isRight
      ? gen.curve(
          [
            [82, 46],
            [42, 16],
            [10, 22],
          ],
          { roughness: 1.6, bowing: 1.2, seed },
        )
      : gen.curve(
          [
            [10, 46],
            [50, 16],
            [82, 22],
          ],
          { roughness: 1.6, bowing: 1.2, seed },
        );
    const tip = isRight
      ? gen.linearPath(
          [
            [22, 14],
            [10, 22],
            [21, 32],
          ],
          { roughness: 1.2, seed: seed + 3 },
        )
      : gen.linearPath(
          [
            [70, 14],
            [82, 22],
            [71, 32],
          ],
          { roughness: 1.2, seed: seed + 3 },
        );
    return {
      arrowPath: gen.toPaths(curve)[0]?.d ?? "",
      arrowHead: gen.toPaths(tip)[0]?.d ?? "",
    };
  }, [isRight, seed]);

  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const enter = spring({ frame: local, fps, config: { damping: 14, stiffness: 195, mass: 0.72 } });
  const exitOp = interpolate(frame, [endFrame - 12, endFrame], [1, 0], CLAMP);
  const floatY = Math.sin(local * 0.11 + seed) * 5;
  const drawP = interpolate(local, [5, 21], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const evArrow = arrowPath ? evolvePath(drawP, arrowPath) : null;

  return (
    <div
      style={{
        position: "absolute",
        ...cornerPlacement(position, vertical),
        display: "flex",
        flexDirection: isRight ? "row-reverse" : "row",
        alignItems: "center",
        gap: 12,
        opacity: Math.min(1, enter * 1.45) * exitOp,
        transform: `translate3d(0, ${((1 - enter) * 26).toFixed(1)}px, 0) scale(${(0.86 + enter * 0.14).toFixed(4)})`,
        pointerEvents: "none",
        zIndex: 28,
      }}
    >
      <Img
        src={staticFile(stickerSrc)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          transform: `translate3d(0, ${floatY.toFixed(1)}px, 0)`,
          filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.44))",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", alignItems: isRight ? "flex-end" : "flex-start", gap: 4 }}>
        <svg width={92} height={56} viewBox="0 0 92 56" style={{ overflow: "visible" }}>
          {evArrow && (
            <path
              d={arrowPath}
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray={evArrow.strokeDasharray}
              strokeDashoffset={evArrow.strokeDashoffset}
            />
          )}
          {drawP > 0.78 && arrowHead && (
            <path d={arrowHead} fill="none" stroke={NBE_COLORS.red} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
        <div
          style={{
            backgroundColor: "rgba(253, 253, 251, 0.96)",
            border: `3px solid ${NBE_COLORS.ink}`,
            borderLeft: `8px solid ${accentHex}`,
            padding: "10px 16px",
            maxWidth: vertical ? 350 : 340,
            boxShadow: "0 14px 28px rgba(17,17,17,0.34)",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: vertical ? 15 : 16,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: NBE_COLORS.ink,
              textTransform: "uppercase",
              lineHeight: 1.18,
            }}
          >
            {label}
          </div>
          {sublabel && (
            <div
              style={{
                marginTop: 4,
                fontFamily: NBE_FONTS.hand,
                fontSize: vertical ? 26 : 28,
                fontWeight: 700,
                color: accentHex,
                lineHeight: 1.05,
              }}
            >
              {sublabel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export interface BrollStatBar {
  label: string;
  value: number;
  displayValue: string;
  isRed?: boolean;
}

export interface BrollFloatingStatChartNBEProps {
  title: string;
  unitLabel?: string;
  bars: BrollStatBar[];
  startFrame?: number;
  durationFrames?: number;
  position?: "bottom-right" | "bottom-left" | "top-right";
  tone?: "paper" | "ink";
  vertical?: boolean;
}

/**
 * Compact Forensic Receipt comparison bar card animating cleanly over live daylight B-roll for 3-4s.
 */
export const BrollFloatingStatChartNBE: React.FC<BrollFloatingStatChartNBEProps> = ({
  title,
  unitLabel,
  bars,
  startFrame = 10,
  durationFrames = 105,
  position = "bottom-right",
  tone = "paper",
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const endFrame = startFrame + durationFrames;
  if (frame < startFrame || frame > endFrame || bars.length === 0) return null;

  const local = frame - startFrame;
  const enter = spring({ frame: local, fps, config: { damping: 16, stiffness: 185, mass: 0.78 } });
  const exitOp = interpolate(frame, [endFrame - 12, endFrame], [1, 0], CLAMP);
  const maxVal = Math.max(1, ...bars.map((b) => Math.abs(b.value)));
  const cardW = vertical ? SAFE_9X16.width - 72 : 456;
  const isPaper = tone === "paper";
  const bg = isPaper ? "rgba(253,253,251,0.96)" : "rgba(17,17,17,0.94)";
  const fg = isPaper ? NBE_COLORS.ink : "#FFFFFF";
  const muted = isPaper ? NBE_COLORS.muted : "rgba(250,250,247,0.68)";
  const trackBg = isPaper ? "rgba(17,17,17,0.10)" : "rgba(255,255,255,0.14)";

  return (
    <div
      style={{
        position: "absolute",
        ...cornerPlacement(position, vertical),
        width: cardW,
        backgroundColor: bg,
        border: `3px solid ${isPaper ? NBE_COLORS.ink : "rgba(255,255,255,0.22)"}`,
        borderTop: `8px solid ${NBE_COLORS.red}`,
        padding: "16px 20px",
        boxSizing: "border-box",
        boxShadow: "0 18px 36px rgba(17,17,17,0.36)",
        opacity: Math.min(1, enter * 1.45) * exitOp,
        transform: `translate3d(${((1 - enter) * (position.endsWith("right") ? 36 : -36)).toFixed(1)}px, 0, 0)`,
        pointerEvents: "none",
        zIndex: 26,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 1.4,
            color: fg,
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>
        {unitLabel && (
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 700, color: muted }}>
            {unitLabel}
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
        {bars.map((bar, idx) => {
          const barP = interpolate(local, [8 + idx * 8, 28 + idx * 8], [0, 1], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          });
          const pct = Math.max(4, Math.min(100, (Math.abs(bar.value) / maxVal) * 100 * barP));
          const redAccent = isPaper ? NBE_COLORS.red : "#FF625B";
          const fill = bar.isRed ? redAccent : isPaper ? NBE_COLORS.ink : "#D6D4CE";
          return (
            <div key={bar.label}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 600, color: fg }}>
                  {bar.label}
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: bar.isRed ? redAccent : fg,
                  }}
                >
                  {bar.displayValue}
                </span>
              </div>
              <div style={{ height: 11, width: "100%", backgroundColor: trackBg }}>
                <div style={{ height: "100%", width: `${pct.toFixed(1)}%`, backgroundColor: fill }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export interface BrollRedMarkerSpotNBEProps {
  kind?: "circle" | "bracket" | "underline";
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  color?: string;
  startFrame?: number;
  durationFrames?: number;
  strokeWidth?: number;
  seed?: number;
}

/**
 * Hand-drawn roughjs Signal Red editorial marker spotlight drawn directly over real footage.
 */
export const BrollRedMarkerSpotNBE: React.FC<BrollRedMarkerSpotNBEProps> = ({
  kind = "circle",
  x,
  y,
  width,
  height,
  label,
  color = NBE_COLORS.red,
  startFrame = 8,
  durationFrames = 90,
  strokeWidth = 6,
  seed = 37,
}) => {
  const frame = useCurrentFrame();
  const endFrame = startFrame + durationFrames;

  const paths = useMemo(() => {
    const gen = rough.generator();
    if (kind === "underline") {
      const l = gen.line(4, height - 6, width - 4, height - 6, { roughness: 1.8, bowing: 1.3, seed });
      return gen.toPaths(l).map((p) => p.d);
    }
    if (kind === "bracket") {
      const leftB = gen.linearPath(
        [
          [24, 6],
          [6, 6],
          [6, height - 6],
          [24, height - 6],
        ],
        { roughness: 1.4, seed },
      );
      const rightB = gen.linearPath(
        [
          [width - 24, 6],
          [width - 6, 6],
          [width - 6, height - 6],
          [width - 24, height - 6],
        ],
        { roughness: 1.4, seed: seed + 5 },
      );
      return [...gen.toPaths(leftB).map((p) => p.d), ...gen.toPaths(rightB).map((p) => p.d)];
    }
    const el = gen.ellipse(width / 2, height / 2, Math.max(24, width - 10), Math.max(24, height - 10), {
      roughness: 2.0,
      bowing: 1.5,
      seed,
    });
    return gen.toPaths(el).map((p) => p.d);
  }, [kind, width, height, seed]);

  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const drawP = interpolate(local, [0, 20], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
  const exitOp = interpolate(frame, [endFrame - 10, endFrame], [1, 0], CLAMP);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        opacity: exitOp,
        pointerEvents: "none",
        zIndex: 27,
      }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible" }}>
        {paths.map((d, idx) => {
          const ev = evolvePath(drawP, d);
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
      {label && drawP > 0.55 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: -42,
            backgroundColor: "rgba(17,17,17,0.92)",
            borderLeft: `5px solid ${color}`,
            padding: "5px 12px",
            fontFamily: NBE_FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 1.4,
            color: "#FFFFFF",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            opacity: interpolate(drawP, [0.55, 0.9], [0, 1], CLAMP),
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
