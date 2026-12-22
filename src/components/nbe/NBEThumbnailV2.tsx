import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { fitText } from "@remotion/layout-utils";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export const NBE_THUMBNAIL_V2_ARCHETYPES = [
  "VisualMetaphorHero",
  "ZineCollageDepth",
  "BigNumberDepthSandwich",
] as const;

export type NBEThumbnailV2Archetype = (typeof NBE_THUMBNAIL_V2_ARCHETYPES)[number];

export interface NBEThumbnailV2Props {
  archetype: NBEThumbnailV2Archetype;
  /** Primary Nano Banana text-free image path relative to public/ */
  primaryImageSrc?: string;
  /** Keyed RGBA cutout path relative to public/ for Z-depth foreground-over-text sandwiching */
  foregroundCutoutSrc?: string;
  /** Strictly 0–4 punchy words (never repeat the full video title verbatim!) */
  headline: string;
  /** Optional word inside headline to highlight with Signal Red (VisualMetaphorHero) or Signal Yellow bar (ZineCollageDepth) */
  accentWord?: string;
  /** Optional short Caveat spidol margin hook (2–3 words max) */
  spidolNote?: string;
  /** Giant background figure for BigNumberDepthSandwich (e.g. "$5.3B") */
  bigNumber?: string;
  /** Accent hex override (defaults to Signal Red #D7261E) */
  accentColor?: string;
  /** Optional foreground placement tuning */
  fgWidth?: number;
  fgX?: number;
  fgY?: number;
  fgRotateDeg?: number;
}

/**
 * Not Boring Economics — Bespoke High-CTR Thumbnail System V2 (1280x720).
 *
 * Mirrors Blueprint Earth's 2-layer architecture (text-free Nano Banana hero art + Remotion vector
 * typography + Z-depth foreground-over-text sandwiching) while keeping 100% NBE editorial zine
 * DNA: warm archival halftone cream, Signal Red #D7261E, Signal Yellow #FFD43B highlight,
 * Oswald condensed display + Caveat spidol accent. Bottom-right 140x44px pill kept 100% clear.
 */
export const NBEThumbnailV2: React.FC<NBEThumbnailV2Props> = ({
  archetype,
  primaryImageSrc,
  foregroundCutoutSrc,
  headline,
  accentWord,
  spidolNote,
  bigNumber = "$5.3B",
  accentColor = NBE_COLORS.red,
  fgWidth,
  fgX,
  fgY,
  fgRotateDeg = -3,
}) => {
  const words = headline.trim().split(/\s+/).filter(Boolean).slice(0, 4);
  const fullHeadline = words.join(" ").toUpperCase();

  if (archetype === "VisualMetaphorHero") {
    const fitted = fitText({
      fontFamily: NBE_FONTS.condensed,
      text: fullHeadline || "THE TRAP",
      withinWidth: 1120,
    });
    const fontSize = Math.max(106, Math.min(162, Math.round(fitted.fontSize)));

    return (
      <AbsoluteFill style={{ backgroundColor: "#F5F2EB", overflow: "hidden" }}>
        {primaryImageSrc && (
          <Img
            src={staticFile(primaryImageSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
        {/* Subtle top light wash so giant editorial headline hits 14:1 contrast cleanly */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(245,242,235,0.92) 0%, rgba(245,242,235,0.55) 26%, rgba(245,242,235,0.0) 44%)",
            pointerEvents: "none",
          }}
        />
        {/* Crisp top headline row (2-color Ink + Signal Red, zero flat boxes!) */}
        <div
          style={{
            position: "absolute",
            left: 52,
            right: 52,
            top: 26,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -1,
              textAlign: "center",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0 22px",
              textShadow: "0 6px 24px rgba(245,242,235,0.85)",
            }}
          >
            {words.map((w, i) => {
              const isAcc =
                accentWord && w.toUpperCase().replace(/[^A-Z0-9.$]/g, "") === accentWord.toUpperCase().replace(/[^A-Z0-9.$]/g, "");
              return (
                <span key={i} style={{ color: isAcc ? accentColor : NBE_COLORS.ink }}>
                  {w.toUpperCase()}
                </span>
              );
            })}
          </div>
          {spidolNote && (
            <div
              style={{
                position: "absolute",
                left: 8,
                top: fontSize + 18,
                fontFamily: NBE_FONTS.hand,
                fontSize: 56,
                fontWeight: 700,
                color: accentColor,
                transform: "rotate(-6deg)",
                lineHeight: 0.92,
                textShadow: "0 3px 12px rgba(245,242,235,0.95)",
              }}
            >
              {spidolNote}
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  if (archetype === "ZineCollageDepth") {
    // Torn-paper editorial split inspired by "Its Getting WORSE" & "The Next Front for War"
    const line1 = words.slice(0, Math.max(1, words.length - 1)).join(" ").toUpperCase();
    const line2 = words[words.length - 1]?.toUpperCase() ?? "PROFIT";
    const f1 = fitText({
      fontFamily: NBE_FONTS.condensed,
      text: line1 || "THE REAL",
      withinWidth: 740,
    });
    const f2 = fitText({
      fontFamily: NBE_FONTS.condensed,
      text: line2,
      withinWidth: 720,
    });
    const s1 = Math.max(88, Math.min(138, Math.round(f1.fontSize)));
    const s2 = Math.max(146, Math.min(220, Math.round(f2.fontSize)));

    return (
      <AbsoluteFill style={{ backgroundColor: accentColor, overflow: "hidden" }}>
        {/* Tactile zine halftone dots over Signal Red backdrop */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "radial-gradient(rgba(17,19,22,0.16) 1.6px, transparent 1.6px)",
            backgroundSize: "14px 14px",
            opacity: 0.55,
          }}
        />
        {/* Torn cream graph-paper left diagonal panel */}
        <svg
          width={1280}
          height={720}
          viewBox="0 0 1280 720"
          style={{ position: "absolute", inset: 0 }}
        >
          <path
            d="M 0 0 L 580 0 L 560 44 L 594 96 L 548 158 L 574 220 L 522 288 L 552 350 L 502 418 L 534 480 L 486 544 L 516 610 L 474 668 L 496 720 L 0 720 Z"
            fill="#FFFFFF"
            opacity={0.94}
          />
          <path
            d="M 0 0 L 564 0 L 544 44 L 578 96 L 532 158 L 558 220 L 506 288 L 536 350 L 486 418 L 518 480 L 470 544 L 500 610 L 458 668 L 480 720 L 0 720 Z"
            fill="#F5F0E6"
          />
        </svg>
        {/* Subtle graph lines clipped loosely on left cream side */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 520,
            height: 720,
            backgroundImage:
              "linear-gradient(to right, rgba(60,110,180,0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(60,110,180,0.11) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            pointerEvents: "none",
          }}
        />
        {/* Dramatic editorial vignette on right red panel */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at 72% 45%, rgba(255,255,255,0.14) 0%, rgba(17,19,22,0.28) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Z-LAYER 2: Giant stacked editorial display typography (right-anchored so fg cutout overlaps cleanly!) */}
        <div
          style={{
            position: "absolute",
            right: 52,
            top: 66,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            zIndex: 2,
          }}
        >
          {spidolNote && (
            <div
              style={{
                fontFamily: NBE_FONTS.hand,
                fontSize: 58,
                fontWeight: 700,
                color: "#FFFFFF",
                transform: "rotate(-3deg)",
                marginBottom: -4,
                textShadow: "0 4px 14px rgba(17,19,22,0.38)",
              }}
            >
              {spidolNote}
            </div>
          )}
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: s1,
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: -1,
              color: "#FFFFFF",
              textShadow: "0 10px 28px rgba(17,19,22,0.38)",
            }}
          >
            {line1}
          </div>
          <div
            style={{
              backgroundColor: "#FFD43B",
              padding: "6px 24px 12px 24px",
              marginTop: 14,
              transform: "rotate(-1.8deg)",
              boxShadow: "0 18px 34px rgba(17,19,22,0.36)",
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: s2,
                fontWeight: 700,
                lineHeight: 0.88,
                letterSpacing: -2,
                color: NBE_COLORS.ink,
                display: "block",
              }}
            >
              {line2}
            </span>
          </div>
        </div>

        {/* Z-LAYER 3: Foreground keyed 3D cutout overlapping part of the background typography! */}
        {foregroundCutoutSrc && (
          <Img
            src={staticFile(foregroundCutoutSrc)}
            style={{
              position: "absolute",
              left: fgX ?? -18,
              top: fgY ?? 58,
              width: fgWidth ?? 665,
              transform: `rotate(${fgRotateDeg}deg)`,
              filter: "drop-shadow(0 28px 44px rgba(17,19,22,0.46))",
              zIndex: 3,
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  // `BigNumberDepthSandwich` — inspired by "Alexander 1917"
  const numFit = fitText({
    fontFamily: NBE_FONTS.condensed,
    text: bigNumber,
    withinWidth: 1180,
  });
  const numSize = Math.max(240, Math.min(390, Math.round(numFit.fontSize)));
  const titleFit = fitText({
    fontFamily: NBE_FONTS.condensed,
    text: fullHeadline || "THE REAL ENGINE",
    withinWidth: 960,
  });
  const titleSize = Math.max(64, Math.min(104, Math.round(titleFit.fontSize)));

  return (
    <AbsoluteFill style={{ backgroundColor: "#EFECE4", overflow: "hidden" }}>
      {/* Z-LAYER 1: Dramatic wide editorial backdrop */}
      {primaryImageSrc && (
        <Img
          src={staticFile(primaryImageSrc)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(245,240,230,0.72) 0%, rgba(245,240,230,0.18) 54%, rgba(17,19,22,0.34) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Z-LAYER 2: GIANT Display Number sitting behind the foreground cutout */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 94,
          display: "flex",
          justifyContent: "center",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: numSize,
            fontWeight: 700,
            lineHeight: 0.84,
            letterSpacing: -8,
            color: accentColor,
            opacity: 0.94,
            textShadow: "0 16px 38px rgba(17,19,22,0.22)",
          }}
        >
          {bigNumber}
        </span>
      </div>

      {/* Z-LAYER 3: Foreground 3D cutout cutting cleanly in FRONT of the giant number! */}
      {foregroundCutoutSrc && (
        <Img
          src={staticFile(foregroundCutoutSrc)}
          style={{
            position: "absolute",
            left: fgX ?? 346,
            top: fgY ?? 214,
            width: fgWidth ?? 560,
            transform: `rotate(${fgRotateDeg}deg)`,
            filter: "drop-shadow(0 26px 46px rgba(17,19,22,0.52))",
            zIndex: 3,
          }}
        />
      )}

      {/* Z-LAYER 4: Clean top punch title */}
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          top: 26,
          display: "flex",
          justifyContent: "center",
          zIndex: 4,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: 1,
            color: NBE_COLORS.ink,
            textShadow: "0 4px 18px rgba(245,240,230,0.92)",
          }}
        >
          {fullHeadline}
        </div>
      </div>

      {spidolNote && (
        <div
          style={{
            position: "absolute",
            left: 52,
            bottom: 44,
            fontFamily: NBE_FONTS.hand,
            fontSize: 60,
            fontWeight: 700,
            color: "#FFD43B",
            transform: "rotate(-3deg)",
            textShadow: "0 5px 18px rgba(17,19,22,0.88)",
            zIndex: 4,
          }}
        >
          {spidolNote}
        </div>
      )}
    </AbsoluteFill>
  );
};
