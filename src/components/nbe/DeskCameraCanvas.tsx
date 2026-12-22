import React from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { NBE_COLORS } from "../../design/tokens";

export interface DeskCameraKeyframe {
  frame: number;
  fx: number;
  fy: number;
  zoom: number;
}

export interface DeskCameraCanvasProps {
  keyframes: DeskCameraKeyframe[];
  worldWidth?: number;
  worldHeight?: number;
  children: React.ReactNode;
}

/**
 * Continuous 2D archival graph-paper world with smooth keyframed camera travel.
 * Connects Receipt -> Chart -> Cutout in one unbroken physical shot (Vox / Johnny Harris style).
 */
export const DeskCameraCanvas: React.FC<DeskCameraCanvasProps> = ({
  keyframes,
  worldWidth = 2600,
  worldHeight = 1480,
  children,
}) => {
  const frame = useCurrentFrame();
  const safeKeys = keyframes.length >= 2
    ? keyframes
    : [{ frame: 0, fx: worldWidth / 2, fy: worldHeight / 2, zoom: 1 }, { frame: 60, fx: worldWidth / 2, fy: worldHeight / 2, zoom: 1 }];

  const frames = safeKeys.map((k) => k.frame);
  const ease = Easing.inOut(Easing.cubic);
  const opts = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: ease };

  const fx = interpolate(frame, frames, safeKeys.map((k) => k.fx), opts);
  const fy = interpolate(frame, frames, safeKeys.map((k) => k.fy), opts);
  const zoom = interpolate(frame, frames, safeKeys.map((k) => k.zoom), opts);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: worldWidth,
          height: worldHeight,
          backgroundColor: NBE_COLORS.paper,
          backgroundImage: [
            `linear-gradient(to right, ${NBE_COLORS.gridMajor} 1.5px, transparent 1.5px)`,
            `linear-gradient(to bottom, ${NBE_COLORS.gridMajor} 1.5px, transparent 1.5px)`,
            `linear-gradient(to right, ${NBE_COLORS.gridMinor} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${NBE_COLORS.gridMinor} 1px, transparent 1px)`,
          ].join(", "),
          backgroundSize: "160px 160px, 160px 160px, 32px 32px, 32px 32px",
          transform: `translate3d(${(960 - fx).toFixed(2)}px, ${(540 - fy).toFixed(2)}px, 0) scale(${zoom.toFixed(4)})`,
          transformOrigin: `${fx.toFixed(2)}px ${fy.toFixed(2)}px`,
        }}
      >
        {children}
      </div>
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          opacity: 0.04,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
