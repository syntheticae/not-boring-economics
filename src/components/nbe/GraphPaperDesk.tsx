import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { NBE_COLORS } from "../../design/tokens";

export interface GraphPaperDeskProps {
  /** Camera center offset in px (animated smoothly by CameraRig) */
  panX?: number;
  panY?: number;
  /** Subtle parallax zoom multiplier */
  scale?: number;
  /** Grid drift enabled (very gentle alive motion) */
  drift?: boolean;
  /** Show subtle vignette around frame edges */
  vignette?: boolean;
  children?: React.ReactNode;
}

/**
 * Tactile warm-white graph-paper desk background with subtle film grain.
 * Distinct from Blueprint Earth's cream (#F2EDE4) and navy (#0E2A4D).
 */
export const GraphPaperDesk: React.FC<GraphPaperDeskProps> = ({
  panX = 0,
  panY = 0,
  scale = 1,
  drift = true,
  vignette = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const dx = drift ? Math.sin(frame / 140) * 6 : 0;
  const dy = drift ? Math.cos(frame / 170) * 4 : 0;
  const gx = panX * 0.4 + dx;
  const gy = panY * 0.4 + dy;
  const grainShiftX = (frame * 13) % 256;
  const grainShiftY = (frame * 7) % 256;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: NBE_COLORS.paper,
        overflow: "hidden",
      }}
    >
      {/* Procedural CSS minor (32px) + major (160px) graph grid */}
      <AbsoluteFill
        style={{
          backgroundImage: [
            `linear-gradient(to right, ${NBE_COLORS.gridMajor} 1.5px, transparent 1.5px)`,
            `linear-gradient(to bottom, ${NBE_COLORS.gridMajor} 1.5px, transparent 1.5px)`,
            `linear-gradient(to right, ${NBE_COLORS.gridMinor} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${NBE_COLORS.gridMinor} 1px, transparent 1px)`,
          ].join(", "),
          backgroundSize: "160px 160px, 160px 160px, 32px 32px, 32px 32px",
          backgroundPosition: `${gx}px ${gy}px`,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      />

      {/* World content slot */}
      <AbsoluteFill>{children}</AbsoluteFill>

      {/* Lightweight GPU tiled paper grain (never SVG feTurbulence!) */}
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile("media/film_grain_256.png")})`,
          backgroundRepeat: "repeat",
          backgroundPosition: `${grainShiftX}px ${grainShiftY}px`,
          opacity: 0.045,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      />

      {/* Subtle tactile edge vignette */}
      {vignette && (
        <AbsoluteFill
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 48%, transparent 66%, rgba(17,17,17,0.11) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
