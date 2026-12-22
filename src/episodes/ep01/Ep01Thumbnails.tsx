import React from "react";
import { AbsoluteFill } from "remotion";
import { GraphPaperDesk } from "../../components/nbe/GraphPaperDesk";
import { IsoDiorama } from "../../components/nbe/IsoDiorama";
import { PhotoCutout } from "../../components/nbe/PhotoCutout";
import { RedPenArrow, RedPenNote } from "../../components/nbe/RedPen";
import { ThermalReceipt } from "../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

/**
 * Ep01 Thumbnail A v2 — Forensic Receipt (1280x720)
 * Internal DOM-anchored <RedPenWrap> circle on $65.00 (0% miss rate!),
 * Caveat spidol price accent, crisp hotdog cutout, bottom-right 320px kept clear.
 */
export const Ep01ThumbA: React.FC = () => {
  return (
    <GraphPaperDesk drift={false} vignette={true}>
      <ThermalReceipt
        header="WAREHOUSE CLUB"
        subHeader="AUDIT COPY // FY2025"
        items={[
          { label: "HOT DOG", price: "$1.50", muted: true },
          { label: "CHICKEN", price: "$4.99", muted: true },
          { label: "MEMBERSHIP", price: "$65.00" },
        ]}
        footer=""
        highlightIndex={2}
        highlightStartFrame={-999}
        circleIndex={2}
        circleStartFrame={-999}
        printStartFrame={-999}
        framesPerLine={1}
        x={64}
        y={56}
        width={560}
        rotationDeg={-3.4}
        showBarcode={false}
        scale={0.99}
      />

      <RedPenArrow
        x1={608}
        y1={300}
        x2={704}
        y2={238}
        curveOffset={-24}
        startFrame={-999}
        durationFrames={1}
        strokeWidth={8}
        seed={92}
      />

      <div
        style={{
          position: "absolute",
          left: 696,
          top: 62,
          maxWidth: 540,
          fontFamily: NBE_FONTS.serif,
          fontSize: 96,
          fontWeight: 900,
          lineHeight: 0.94,
          letterSpacing: -2.2,
          color: NBE_COLORS.ink,
        }}
      >
        THE REAL
        <div style={{ color: NBE_COLORS.red }}>PROFIT</div>
      </div>

      {/* Hot dog cutout mid-right (keeps bottom-right timestamp safe) */}
      <PhotoCutout
        src="media/nbe/hotdog_cutout.png"
        x={786}
        y={286}
        width={356}
        startFrame={-999}
        rotationDeg={7}
        stickerBorderPx={11}
      />

      <RedPenNote
        text="$1.50 bait!"
        x={186}
        y={546}
        startFrame={-999}
        fontSize={72}
        rotationDeg={-5}
        color={NBE_COLORS.red}
      />
    </GraphPaperDesk>
  );
};

/**
 * Ep01 Thumbnail B v2 — Bright Daylight Studio 3D IsoDiorama (1280x720)
 * Sparkling gold coin river to Signal Red vault ring, crisp bottom-right clear.
 */
export const Ep01ThumbB: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: -180,
          top: -70,
          width: 1920,
          height: 1080,
          transform: "scale(0.84)",
          transformOrigin: "center center",
        }}
      >
        <IsoDiorama
          width={1920}
          height={1080}
          showLabels={false}
          startFrame={-30}
          orbitAmplitude={0}
          sweepDurationFrames={120}
        />
      </div>

      {/* Top-left editorial lockup */}
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 38,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            display: "inline-block",
            alignSelf: "flex-start",
            fontFamily: NBE_FONTS.mono,
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: 3,
            color: "#FFFFFF",
            backgroundColor: NBE_COLORS.ink,
            padding: "6px 14px",
          }}
        >
          FY2025 10-K AUDIT
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 68,
            fontWeight: 900,
            letterSpacing: -1.8,
            lineHeight: 0.96,
            color: NBE_COLORS.ink,
          }}
        >
          $1.50 → <span style={{ color: NBE_COLORS.red }}>$5.3B</span>
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 48,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-2deg)",
            lineHeight: 0.9,
          }}
        >
          Follow the fees.
        </div>
      </div>
    </AbsoluteFill>
  );
};
