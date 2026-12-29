import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";
import { useNbeSurface } from "./GraphPaperDesk";
import { RedPenArrow, RedPenNote } from "./RedPen";

export interface CutoutCallout {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label: string;
  noteX: number;
  noteY: number;
  curveOffset?: number;
  startFrame?: number;
  noteColor?: string;
  arrowColor?: string;
}

export interface CutoutStageProps {
  mode: "z-depth-sandwich" | "peel-reveal" | "stack-multiply" | "callout-pin";
  cutoutSrc: string;
  /** Used in z-depth-sandwich behind the foreground cutout */
  backgroundWord?: string;
  backgroundWordColor?: string;
  /** Used in peel-reveal underneath the cover cutout */
  hiddenCutoutSrc?: string;
  revealFrame?: number;
  /** Used in stack-multiply */
  stackCount?: number;
  multiplierBadge?: string;
  /** Used in callout-pin */
  callouts?: CutoutCallout[];
  /** Optional callout text/arrow colors for dark ink/crimson ledger surfaces */
  noteColor?: string;
  arrowColor?: string;
  /** Stage bounds */
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  cutoutWidth?: number;
  rotationDeg?: number;
  startFrame?: number;
  stickerBorderPx?: number;
  children?: React.ReactNode;
}

function stickerFilter(b: number): string {
  return [
    `drop-shadow(${b}px 0 0 ${NBE_COLORS.receipt})`,
    `drop-shadow(-${b}px 0 0 ${NBE_COLORS.receipt})`,
    `drop-shadow(0 ${b}px 0 ${NBE_COLORS.receipt})`,
    `drop-shadow(0 -${b}px 0 ${NBE_COLORS.receipt})`,
    "drop-shadow(0 22px 30px rgba(17,17,17,0.24))",
  ].join(" ");
}

/**
 * Context-driven interactive cutout choreography (4 distinct modes beyond basic sticker drop).
 */
export const CutoutStage: React.FC<CutoutStageProps> = ({
  mode,
  cutoutSrc,
  backgroundWord = "BANK",
  backgroundWordColor,
  hiddenCutoutSrc,
  revealFrame = 18,
  stackCount = 4,
  multiplierBadge = "4.1×",
  callouts = [],
  noteColor,
  arrowColor,
  x = 88,
  y = 120,
  width = 1744,
  height = 840,
  cutoutWidth = 580,
  rotationDeg = -4,
  startFrame = 0,
  stickerBorderPx = 8,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeSurface = useNbeSurface();
  const isDarkSurface = activeSurface !== "cream";
  const resolvedBgWordColor =
    backgroundWordColor ??
    (activeSurface === "crimson" ? "#FFFFFF" : activeSurface === "ink" ? "#FF625B" : NBE_COLORS.red);
  const defaultNoteColor = isDarkSurface ? "#FAFAF7" : undefined;
  const defaultArrowColor =
    activeSurface === "crimson" ? "#FFFFFF" : activeSurface === "ink" ? "#FF625B" : undefined;
  const enter = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.78 },
  });

  if (mode === "z-depth-sandwich") {
    const wordFontSize = Math.min(310, Math.floor((width * 0.92) / Math.max(3, backgroundWord.length * 0.58)));
    const safeCutoutW = Math.min(cutoutWidth, Math.round(width * 0.42));
    return (
      <div style={{ position: "absolute", left: x, top: y, width, height, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "absolute",
            fontFamily: NBE_FONTS.condensed,
            fontSize: wordFontSize,
            fontWeight: 700,
            color: resolvedBgWordColor,
            lineHeight: 0.88,
            letterSpacing: -6,
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            transform: `translateY(${(1 - enter) * 28}px)`,
            opacity: Math.min(1, enter * 1.4),
            zIndex: 1,
          }}
        >
          {backgroundWord}
        </div>
        <Img
          src={staticFile(cutoutSrc)}
          style={{
            position: "relative",
            width: safeCutoutW,
            height: "auto",
            transform: `translateY(${(1 - enter) * -36}px) rotate(${rotationDeg + (1 - enter) * 6}deg) scale(${0.9 + enter * 0.1})`,
            filter: stickerFilter(stickerBorderPx),
            zIndex: 2,
          }}
        />
      </div>
    );
  }

  if (mode === "peel-reveal") {
    const peel = spring({
      frame: Math.max(0, frame - revealFrame),
      fps,
      config: { damping: 15, stiffness: 135, mass: 0.85 },
    });
    return (
      <div style={{ position: "absolute", left: x, top: y, width, height }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${0.94 + peel * 0.06})`,
            opacity: Math.max(0.15, peel),
            zIndex: 1,
          }}
        >
          {hiddenCutoutSrc ? (
            <Img
              src={staticFile(hiddenCutoutSrc)}
              style={{ width: cutoutWidth, height: "auto", filter: stickerFilter(stickerBorderPx) }}
            />
          ) : (
            children
          )}
        </div>
        <div
          style={{
            position: "absolute",
            left: (width - cutoutWidth) / 2,
            top: (height - cutoutWidth * 0.65) / 2,
            width: cutoutWidth,
            transform: `translate(${peel * -440}px, ${peel * -36}px) rotate(${rotationDeg - peel * 14}deg)`,
            filter: stickerFilter(stickerBorderPx),
            zIndex: 2,
          }}
        >
          <Img src={staticFile(cutoutSrc)} style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
      </div>
    );
  }

  if (mode === "stack-multiply") {
    const count = Math.max(2, Math.min(6, stackCount));
    const badgeP = spring({
      frame: Math.max(0, frame - (startFrame + count * 5)),
      fps,
      config: { damping: 12, stiffness: 200, mass: 0.7 },
    });
    return (
      <div style={{ position: "absolute", left: x, top: y, width, height }}>
        {Array.from({ length: count }, (_, i) => {
          const itemP = spring({
            frame: Math.max(0, frame - (startFrame + i * 5)),
            fps,
            config: { damping: 13, stiffness: 175, mass: 0.72 },
          });
          if (frame < startFrame + i * 5) return null;
          const offset = (i - (count - 1) / 2) * 140;
          const tilt = (i - (count - 1) / 2) * 4;
          return (
            <Img
              key={i}
              src={staticFile(cutoutSrc)}
              style={{
                position: "absolute",
                left: width / 2 - cutoutWidth / 2 + offset,
                top: height / 2 - cutoutWidth * 0.34 - Math.abs(i - (count - 1) / 2) * 12,
                width: cutoutWidth * 0.78,
                height: "auto",
                transform: `translateY(${(1 - itemP) * -70}px) rotate(${tilt}deg) scale(${0.86 + itemP * 0.14})`,
                filter: stickerFilter(Math.max(4, stickerBorderPx - 2)),
                zIndex: i + 1,
              }}
            />
          );
        })}
        <div
          style={{
            position: "absolute",
            right: 120,
            top: 40,
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.condensed,
            fontSize: 96,
            fontWeight: 700,
            padding: "8px 28px",
            transform: `rotate(-3deg) scale(${badgeP})`,
            boxShadow: "0 18px 34px rgba(17,17,17,0.28)",
            zIndex: 20,
          }}
        >
          {multiplierBadge}
        </div>
      </div>
    );
  }

  // callout-pin
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
      <Img
        src={staticFile(cutoutSrc)}
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: cutoutWidth,
          height: "auto",
          transform: `rotate(${rotationDeg}deg) scale(${0.92 + enter * 0.08})`,
          filter: stickerFilter(stickerBorderPx),
          zIndex: 5,
        }}
      />
      {callouts.slice(0, 3).map((c, idx) => (
        <React.Fragment key={idx}>
          <RedPenArrow
            x1={c.fromX}
            y1={c.fromY}
            x2={c.toX}
            y2={c.toY}
            curveOffset={c.curveOffset ?? -32}
            startFrame={c.startFrame ?? startFrame + 8 + idx * 8}
            color={c.arrowColor ?? arrowColor ?? defaultArrowColor}
            seed={41 + idx * 13}
          />
          <RedPenNote
            text={c.label}
            x={c.noteX}
            y={Math.max(196, c.noteY)}
            startFrame={(c.startFrame ?? startFrame + 8 + idx * 8) + 4}
            fontSize={44}
            rotationDeg={idx % 2 === 0 ? -3 : 2}
            color={c.noteColor ?? noteColor ?? defaultNoteColor}
            maxWidth={420}
          />
        </React.Fragment>
      ))}
    </div>
  );
};
