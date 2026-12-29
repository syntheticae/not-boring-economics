import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NBE_GRID, NBE_SURFACES, type NbeSurfaceVariant } from "../../design/tokens";

export type { NbeSurfaceVariant };

export const NbeSurfaceContext = React.createContext<NbeSurfaceVariant>("cream");
export const useNbeSurface = (): NbeSurfaceVariant => React.useContext(NbeSurfaceContext);

export interface GraphPaperDeskProps {
  /** Surface tonal register: warm archival "cream" (default), obsidian "ink", or Signal Red "crimson". */
  surface?: NbeSurfaceVariant;
  /** Camera center offset in px (animated smoothly by CameraRig) */
  panX?: number;
  panY?: number;
  /** Subtle parallax zoom multiplier */
  scale?: number;
  /** Grid drift enabled (very gentle alive motion) */
  drift?: boolean;
  /** Show subtle vignette around frame edges */
  vignette?: boolean;
  /** Show crisp editorial print registration crop marks (distinct from BPE CAD dimension arrows). */
  showRegistrationMarks?: boolean;
  /** Vertical 9:16 framing mode */
  vertical?: boolean;
  children?: React.ReactNode;
}

/**
 * Not Boring Economics v5 — Studio-Lit 3-Surface Forensic Editorial Grid Canvas.
 * Supports "cream" (warm archival ledger), "ink" (obsidian financial ledger), and
 * "crimson" (Signal Red paradox slab) with crisp 24px/120px precision gridlines,
 * overhead studio radial lighting, and printer's registration crosshairs.
 * Zero CSS blur, zero feTurbulence, zero mixBlendMode: multiply (fast on --gl=swangle).
 */
export const GraphPaperDesk: React.FC<GraphPaperDeskProps> = ({
  surface = "cream",
  panX = 0,
  panY = 0,
  scale = 1,
  drift = true,
  vignette = true,
  showRegistrationMarks = true,
  vertical = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const pal = NBE_SURFACES[surface];
  const dx = drift ? Math.sin(frame / 140) * 5 : 0;
  const dy = drift ? Math.cos(frame / 170) * 3.5 : 0;
  const gx = panX * 0.4 + dx;
  const gy = panY * 0.4 + dy;

  const w = vertical ? 1080 : 1920;
  const h = vertical ? 1920 : 1080;
  const inset = vertical ? 26 : 32;
  const tick = 16;

  return (
    <AbsoluteFill
      data-nbe-surface={surface}
      style={{
        background: `radial-gradient(ellipse 90% 84% at 50% 44%, ${pal.center} 0%, ${pal.center} 50%, ${pal.edge} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Precision 24px minor + 120px major ledger grid */}
      <AbsoluteFill
        style={{
          backgroundImage: [
            `linear-gradient(to right, ${pal.gridMajor} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${pal.gridMajor} 1px, transparent 1px)`,
            `linear-gradient(to right, ${pal.gridMinor} 1px, transparent 1px)`,
            `linear-gradient(to bottom, ${pal.gridMinor} 1px, transparent 1px)`,
          ].join(", "),
          backgroundSize: [
            `${NBE_GRID.majorPx}px ${NBE_GRID.majorPx}px`,
            `${NBE_GRID.majorPx}px ${NBE_GRID.majorPx}px`,
            `${NBE_GRID.minorPx}px ${NBE_GRID.minorPx}px`,
            `${NBE_GRID.minorPx}px ${NBE_GRID.minorPx}px`,
          ].join(", "),
          backgroundPosition: `${gx.toFixed(1)}px ${gy.toFixed(1)}px`,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: "center center",
          pointerEvents: "none",
        }}
      />

      {/* Editorial print proof registration marks (L-crops + hairline crosshairs — zero CAD arrows) */}
      {showRegistrationMarks && (
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Thin top & bottom editorial folio rules */}
          <line x1={inset + 24} y1={inset} x2={w - inset - 24} y2={inset} stroke={pal.regMark} strokeWidth={1} strokeDasharray="3 5" opacity={0.65} />
          <line x1={inset + 24} y1={h - inset} x2={w - inset - 24} y2={h - inset} stroke={pal.regMark} strokeWidth={1} strokeDasharray="3 5" opacity={0.65} />

          {/* Four editorial printer's crop marks + tiny crosshair circles */}
          {[
            [inset, inset, 1, 1],
            [w - inset, inset, -1, 1],
            [inset, h - inset, 1, -1],
            [w - inset, h - inset, -1, -1],
          ].map(([cx, cy, sx, sy], idx) => (
            <g key={idx}>
              <line x1={cx} y1={cy} x2={cx + sx * tick} y2={cy} stroke={idx === 0 || idx === 3 ? pal.regAccent : pal.regMark} strokeWidth={2} />
              <line x1={cx} y1={cy} x2={cx} y2={cy + sy * tick} stroke={idx === 0 || idx === 3 ? pal.regAccent : pal.regMark} strokeWidth={2} />
              <circle cx={cx + sx * 6} cy={cy + sy * 6} r={2.2} fill={idx === 0 || idx === 3 ? pal.regAccent : pal.regMark} opacity={0.75} />
            </g>
          ))}
        </svg>
      )}

      {/* World content slot */}
      <NbeSurfaceContext.Provider value={surface}>
        <AbsoluteFill>{children}</AbsoluteFill>
      </NbeSurfaceContext.Provider>

      {/* Subtle studio edge vignette */}
      {vignette && (
        <AbsoluteFill
          style={{
            backgroundImage:
              surface === "cream"
                ? "radial-gradient(ellipse at 50% 48%, transparent 66%, rgba(17,17,17,0.09) 100%)"
                : "radial-gradient(ellipse at 50% 48%, transparent 60%, rgba(0,0,0,0.28) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
