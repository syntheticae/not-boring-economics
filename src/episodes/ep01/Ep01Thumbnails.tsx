import React from "react";
import { AbsoluteFill } from "remotion";
import { GraphPaperDesk } from "../../components/nbe/GraphPaperDesk";
import { IsoDiorama } from "../../components/nbe/IsoDiorama";
import { PhotoCutout } from "../../components/nbe/PhotoCutout";
import { RedPenArrow, RedPenCircle, RedPenNote } from "../../components/nbe/RedPen";
import { ThermalReceipt } from "../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

/**
 * Ep01 Thumbnail A — Forensic Receipt (1280x720)
 * 0–4 words max, ONE red accent, bottom-right 320px kept clear for YouTube timestamp.
 */
export const Ep01ThumbA: React.FC = () => {
  return (
    <GraphPaperDesk drift={false} vignette={true}>
      {/* Scaled wrapper from 1920x1080 mental grid onto 1280x720 */}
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
        highlightStartFrame={-20}
        printStartFrame={-100}
        framesPerLine={1}
        x={64}
        y={52}
        width={560}
        rotationDeg={-3.5}
        showBarcode={false}
        scale={0.98}
      />

      {/* Red-pen circle tightly on MEMBERSHIP $65.00 */}
      <RedPenCircle
        x={70}
        y={268}
        width={558}
        height={88}
        startFrame={-20}
        durationFrames={1}
        strokeWidth={8.5}
        seed={91}
        rotationDeg={-3.5}
      />

      {/* Red curved arrow pointing right */}
      <RedPenArrow
        x1={614}
        y1={302}
        x2={710}
        y2={244}
        curveOffset={-24}
        startFrame={-20}
        durationFrames={1}
        strokeWidth={8}
        seed={92}
      />

      {/* Giant 3-word serif hook on upper-right */}
      <div
        style={{
          position: "absolute",
          left: 694,
          top: 64,
          maxWidth: 540,
          fontFamily: NBE_FONTS.serif,
          fontSize: 94,
          fontWeight: 800,
          lineHeight: 0.94,
          letterSpacing: -2,
          color: NBE_COLORS.ink,
        }}
      >
        THE REAL
        <div style={{ color: NBE_COLORS.red }}>PROFIT</div>
      </div>

      {/* Hot dog cutout mid-right (keeps bottom-right corner 320px timestamp area clear) */}
      <PhotoCutout
        src="media/nbe/hotdog_cutout.png"
        x={768}
        y={312}
        width={355}
        startFrame={-20}
        rotationDeg={7}
        stickerBorderPx={10}
      />

      {/* Price handwritten badge cleanly clear of sticker border */}
      <RedPenNote
        text="$1.50"
        x={556}
        y={522}
        startFrame={-20}
        fontSize={68}
        rotationDeg={-7}
        color={NBE_COLORS.ink}
      />
    </GraphPaperDesk>
  );
};

/**
 * Ep01 Thumbnail B — Isometric Warehouse Diorama (1280x720)
 * Clean gold coin stream to vault + short serif hook, bottom-right 320px clear.
 */
export const Ep01ThumbB: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.dioramaBg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: -180,
          top: -80,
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
        />
      </div>

      {/* Top-left editorial serif hook */}
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 40,
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 3,
            color: NBE_COLORS.red,
          }}
        >
          FY2025 10-K AUDIT
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: -1.5,
            lineHeight: 0.96,
            color: NBE_COLORS.ink,
          }}
        >
          $1.50 → <span style={{ color: NBE_COLORS.red }}>$5.3B</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
