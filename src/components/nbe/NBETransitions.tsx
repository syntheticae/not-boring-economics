import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { NBE_COLORS } from "../../design/tokens";

/** Existing public/audio/sfx WAV pairings for NBE v4 tactile transitions. */
export const NBE_TRANSITION_SFX = {
  paperTear: "audio/sfx/paper_snap.wav",
  redMarker: "audio/sfx/sfx_marker_squeak.wav",
  deskSlide: "audio/sfx/sfx_paper_slide.wav",
  whipPan: "audio/sfx/whip.wav",
  shutterSnap: "audio/sfx/shutter-modern.wav",
} as const;

const TEAR_POINTS = [
  [0, 3], [8, 0], [16, 4], [25, 1], [34, 5], [43, 0], [52, 4],
  [61, 1], [70, 5], [79, 0], [88, 4], [95, 1], [100, 3],
];

function tearPolygonHorizontal(pct: number, fromRight: boolean): string {
  const edge = fromRight ? 100 - pct : pct;
  const pts = TEAR_POINTS.map(([y, jitter]) => {
    const x = fromRight ? Math.max(0, Math.min(100, edge + jitter - 2.5)) : Math.max(0, Math.min(100, edge - jitter + 2.5));
    return `${x.toFixed(1)}% ${y}%`;
  });
  if (fromRight) return `polygon(100% 0%, ${pts.join(", ")}, 100% 100%)`;
  return `polygon(0% 0%, ${pts.join(", ")}, 0% 100%)`;
}

const PaperTearComponent: React.FC<
  TransitionPresentationComponentProps<{ direction: "from-right" | "from-left" }>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const p = Easing.inOut(Easing.cubic)(presentationProgress);
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const fromRight = passedProps.direction !== "from-left";
  const pct = p * 112;
  const fiberPoly = (() => {
    const edge = fromRight ? 100 - pct : pct;
    const leftPts = TEAR_POINTS.map(([y, j]) => `${Math.max(0, Math.min(100, edge + j - 3.6)).toFixed(1)}% ${y}%`);
    const rightPts = [...TEAR_POINTS].reverse().map(([y, j]) => `${Math.max(0, Math.min(100, edge + j - 1.4)).toFixed(1)}% ${y}%`);
    return `polygon(${[...leftPts, ...rightPts].join(", ")})`;
  })();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: tearPolygonHorizontal(pct, fromRight) }}>
        {children}
      </AbsoluteFill>
      {p > 0.02 && p < 0.98 && (
        <AbsoluteFill
          aria-hidden
          style={{
            backgroundColor: NBE_COLORS.receipt,
            clipPath: fiberPoly,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export function paperTearWipe(
  props: { direction?: "from-right" | "from-left" } = {},
): TransitionPresentation<{ direction: "from-right" | "from-left" }> {
  return {
    component: PaperTearComponent,
    props: { direction: props.direction ?? "from-right" },
  };
}

const RedMarkerWipeComponent: React.FC<
  TransitionPresentationComponentProps<{ color: string }>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const p = Easing.inOut(Easing.cubic)(presentationProgress);
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const reveal = p * 124;
  const bandX = reveal - 12;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: `polygon(0% 0%, ${Math.min(125, reveal)}% 0%, ${Math.max(0, reveal - 18)}% 100%, 0% 100%)`,
        }}
      >
        {children}
      </AbsoluteFill>
      {p > 0.02 && p < 0.98 && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: -120,
            bottom: -120,
            left: `${bandX}%`,
            width: 110,
            marginLeft: -55,
            backgroundColor: passedProps.color,
            transform: "skewX(-12deg)",
            opacity: 0.94,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export function redMarkerWipe(
  props: { color?: string } = {},
): TransitionPresentation<{ color: string }> {
  return {
    component: RedMarkerWipeComponent,
    props: { color: props.color ?? NBE_COLORS.red },
  };
}

const DeskSlideComponent: React.FC<
  TransitionPresentationComponentProps<{ direction: "from-right" | "from-bottom" }>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const p = Easing.out(Easing.cubic)(presentationProgress);
  if (presentationDirection === "exiting") {
    const dim = interpolate(p, [0, 1], [1, 0.9]);
    return (
      <AbsoluteFill style={{ transform: `scale(${1 - p * 0.02})`, filter: `brightness(${dim})` }}>
        {children}
      </AbsoluteFill>
    );
  }
  const tx = passedProps.direction === "from-right" ? `${(1 - p) * 100}%` : "0%";
  const ty = passedProps.direction === "from-bottom" ? `${(1 - p) * 100}%` : "0%";
  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${tx}, ${ty}, 0)`,
        boxShadow: "-24px 0 48px rgba(17,17,17,0.28)",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export function deskSlideTransition(
  props: { direction?: "from-right" | "from-bottom" } = {},
): TransitionPresentation<{ direction: "from-right" | "from-bottom" }> {
  return {
    component: DeskSlideComponent,
    props: { direction: props.direction ?? "from-right" },
  };
}

const WhipPanComponent: React.FC<
  TransitionPresentationComponentProps<{ direction: "left" | "right" | "up" }>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const p = Easing.inOut(Easing.cubic)(presentationProgress);
  const sign = passedProps.direction === "right" ? -1 : 1;
  const isUp = passedProps.direction === "up";
  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill
        style={{
          transform: isUp
            ? `translate3d(0, ${-p * 100}%, 0)`
            : `translate3d(${-p * 100 * sign}%, 0, 0)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill
      style={{
        transform: isUp
          ? `translate3d(0, ${(1 - p) * 100}%, 0)`
          : `translate3d(${(1 - p) * 100 * sign}%, 0, 0)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export function whipPanCut(
  props: { direction?: "left" | "right" | "up" } = {},
): TransitionPresentation<{ direction: "left" | "right" | "up" }> {
  return {
    component: WhipPanComponent,
    props: { direction: props.direction ?? "left" },
  };
}

const ShutterSnapComponent: React.FC<TransitionPresentationComponentProps<Record<string, never>>> = ({
  children,
  presentationDirection,
  presentationProgress,
}) => {
  if (presentationDirection === "exiting") {
    return <AbsoluteFill style={{ opacity: presentationProgress < 0.5 ? 1 : 0 }}>{children}</AbsoluteFill>;
  }
  const blade = Math.max(0, 1 - Math.abs(presentationProgress - 0.45) * 2.4);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: presentationProgress >= 0.35 ? 1 : 0 }}>
        {children}
      </AbsoluteFill>
      {blade > 0.02 && (
        <AbsoluteFill
          aria-hidden
          style={{
            backgroundColor: NBE_COLORS.ink,
            opacity: blade * 0.85,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export function shutterSnapCut(): TransitionPresentation<Record<string, never>> {
  return { component: ShutterSnapComponent, props: {} };
}

/** Lightweight entry wrapper for standalone <Sequence> beats without TransitionSeries. */
export const BeatTransitionWrap: React.FC<{
  kind: "paperTear" | "redMarker" | "deskSlide" | "shutterSnap";
  durationFrames?: number;
  children: React.ReactNode;
}> = ({ kind, durationFrames = 10, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  if (p >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  if (kind === "deskSlide") {
    return (
      <AbsoluteFill style={{ transform: `translate3d(${(1 - p) * 100}%, 0, 0)` }}>
        {children}
      </AbsoluteFill>
    );
  }
  if (kind === "shutterSnap") {
    const blade = Math.max(0, 1 - p * 1.8);
    return (
      <AbsoluteFill>
        {children}
        {blade > 0.02 && (
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, opacity: blade * 0.7 }} />
        )}
      </AbsoluteFill>
    );
  }
  const reveal = p * 116;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: kind === "paperTear" ? tearPolygonHorizontal(reveal, false) : `inset(0 ${Math.max(0, 100 - reveal)}% 0 0)` }}>
        {children}
      </AbsoluteFill>
      {kind === "redMarker" && p < 0.96 && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${reveal}%`,
            width: 34,
            marginLeft: -17,
            backgroundColor: NBE_COLORS.red,
            transform: "skewX(-8deg)",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
