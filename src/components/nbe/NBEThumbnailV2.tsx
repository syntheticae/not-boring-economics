import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { fitText } from "@remotion/layout-utils";
import { NBE_COLORS, NBE_FONTS } from "../../design/tokens";

export const NBE_THUMBNAIL_V2_ARCHETYPES = [
  "VisualMetaphorHero",
  "ZineCollageDepth",
  "BigNumberDepthSandwich",
  "MagazineZineCutout",
  "RisographDuotoneMinimal",
  "HalftoneEditorialCream",
  "RisographSingleGroundBait",
  "CleanHalftoneZineCutout",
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
  /** MagazineZineCutout left-column teasers (max 3 short pairs) */
  teasers?: { big: string; small: string; color?: string }[];
  /** RisographDuotoneMinimal left/right flanking words */
  leftWord?: string;
  rightWord?: string;
  /** HalftoneEditorialCream 3-tier copy + bottom-left masking tape tag */
  eyebrow?: string;
  titleLines?: [string, string];
  deck?: string;
  tapeLabel?: string;
  /** RisographSingleGroundBait / CleanHalftoneZineCutout diegetic tag & 2-token stack */
  tagPrice?: string;
  tagX?: number;
  tagY?: number;
  tagRotateDeg?: number;
  stackTop?: string;
  stackBottom?: string;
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
  teasers,
  leftWord = "$1.50",
  rightWord = "$5.3B?",
  eyebrow,
  titleLines,
  deck,
  tapeLabel,
  tagPrice = "$1.50",
  tagX = 640,
  tagY = 472,
  tagRotateDeg = -8,
  stackTop = "$5.3B",
  stackBottom = "BAIT.",
}) => {
  const words = headline.trim().split(/\s+/).filter(Boolean).slice(0, 4);
  const fullHeadline = words.join(" ").toUpperCase();

  if (archetype === "RisographSingleGroundBait") {
    // Konsep 1 (v5): Single unified grainy Signal Red risograph ground (NO floor split, NO faces)
    // + right-side halftone hot dog on hook + diegetic kraft-paper price tag + 2-token left stack
    return (
      <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
        {primaryImageSrc && (
          <Img
            src={staticFile(primaryImageSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
        {/* Gentle left-side contrast gradient keeping grainy red texture continuous */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, rgba(160,18,12,0.34) 0%, rgba(160,18,12,0) 46%)",
            pointerEvents: "none",
          }}
        />
        {/* Left typography: strictly 2 tokens, 2 colors max (#FFD43B + #FAFAF7) */}
        <div
          style={{
            position: "absolute",
            left: 62,
            top: 134,
            width: 520,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            zIndex: 3,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 204,
              fontWeight: 700,
              color: "#FFD43B",
              lineHeight: 0.9,
              letterSpacing: -3,
              textShadow: "0 12px 28px rgba(17,19,22,0.34)",
              display: "block",
            }}
          >
            {stackTop}
          </span>
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 176,
              fontWeight: 700,
              color: "#FAFAF7",
              lineHeight: 0.88,
              letterSpacing: -1,
              marginTop: 28,
              textShadow: "0 12px 28px rgba(17,19,22,0.34)",
              display: "block",
            }}
          >
            {stackBottom}
          </span>
        </div>

        {/* Diegetic physical kraft-paper price tag pinned cleanly near the hook/hot dog */}
        {tagPrice && (
          <div
            style={{
              position: "absolute",
              left: tagX,
              top: tagY,
              transform: `rotate(${tagRotateDeg}deg)`,
              display: "flex",
              alignItems: "center",
              backgroundColor: "#F5EAD2",
              backgroundImage:
                "radial-gradient(rgba(17,19,22,0.08) 1px, transparent 1px)",
              backgroundSize: "6px 6px",
              border: "3px solid #111316",
              borderRadius: "10px 6px 6px 10px",
              padding: "10px 26px 12px 22px",
              gap: 14,
              boxShadow: "0 14px 28px rgba(17,19,22,0.38)",
              zIndex: 4,
            }}
          >
            {/* Punched eyelet ring */}
            <svg width={20} height={20} viewBox="0 0 20 20" aria-hidden>
              <circle cx={10} cy={10} r={7.5} fill="#C63122" stroke="#111316" strokeWidth={2.5} />
              <circle cx={10} cy={10} r={3.5} fill="#7B1912" />
            </svg>
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 48,
                fontWeight: 700,
                color: "#111316",
                lineHeight: 0.9,
                letterSpacing: -0.5,
              }}
            >
              {tagPrice}
            </span>
          </div>
        )}
      </AbsoluteFill>
    );
  }

  if (archetype === "CleanHalftoneZineCutout") {
    // Konsep 2 (v5): Single unified warm archival halftone newsprint cream ground
    // + giant Signal Red figure BEHIND keyed halftone zine cutout + Obsidian Ink 2-token left stack
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#F4EFE6",
          backgroundImage:
            "radial-gradient(rgba(17,19,22,0.11) 1.25px, transparent 1.25px), linear-gradient(132deg, rgba(255,255,255,0.45) 0%, rgba(17,19,22,0.03) 50%, rgba(255,255,255,0.35) 100%)",
          backgroundSize: "8px 8px, 100% 100%",
          overflow: "hidden",
        }}
      >
        {/* Z-LAYER 1: Giant Signal Red figure behind the halftone zine cutout */}
        <div
          style={{
            position: "absolute",
            left: 365,
            top: 12,
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 300,
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: -6,
              color: NBE_COLORS.red,
              whiteSpace: "nowrap",
              textShadow: "5px 7px 0 rgba(17,19,22,0.10)",
              display: "block",
            }}
          >
            {bigNumber}
          </span>
        </div>

        {/* Z-LAYER 2: Keyed coarse halftone zine collage cutout overlapping in front of $5.3B */}
        {foregroundCutoutSrc && (
          <Img
            src={staticFile(foregroundCutoutSrc)}
            style={{
              position: "absolute",
              left: fgX ?? 420,
              top: fgY ?? 150,
              width: fgWidth ?? 690,
              transform: `rotate(${fgRotateDeg}deg)`,
              filter: "drop-shadow(0 24px 36px rgba(17,19,22,0.28))",
              zIndex: 2,
            }}
          />
        )}

        {/* Z-LAYER 3: Clean left stack — strictly Obsidian Ink #111316 (Red + Black total across whole thumbnail!) */}
        <div
          style={{
            position: "absolute",
            left: 58,
            top: 212,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            zIndex: 3,
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 150,
              fontWeight: 700,
              color: "#111316",
              lineHeight: 0.96,
              letterSpacing: -2,
              display: "block",
            }}
          >
            {stackTop}
          </span>
          {/* Hand-drawn red marker underline placed strictly BELOW the $1.50 baseline */}
          <svg
            width={296}
            height={22}
            viewBox="0 0 296 22"
            style={{ marginTop: 10, marginLeft: -4, display: "block", overflow: "visible" }}
            aria-hidden
          >
            <path
              d="M 4 12 Q 148 5 292 10"
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <path
              d="M 10 17 Q 152 12 284 15"
              fill="none"
              stroke={NBE_COLORS.red}
              strokeWidth={5}
              strokeLinecap="round"
            />
          </svg>
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 120,
              fontWeight: 700,
              color: "#111316",
              lineHeight: 0.9,
              letterSpacing: -1,
              marginTop: 14,
              display: "block",
            }}
          >
            {stackBottom}
          </span>
        </div>
      </AbsoluteFill>
    );
  }

  if (archetype === "MagazineZineCutout") {
    // Raw mixed-media crumpled-paper magazine cover (inspired by Dana White UFC collage)
    const singleMasthead = (headline || "COSTCO").trim().toUpperCase();
    const mastFit = fitText({
      fontFamily: NBE_FONTS.condensed,
      text: singleMasthead,
      withinWidth: 1120,
    });
    const mastSize = Math.max(168, Math.min(276, Math.round(mastFit.fontSize)));

    return (
      <AbsoluteFill style={{ backgroundColor: "#F2EFE9", overflow: "hidden" }}>
        {/* Fine magazine halftone + subtle paper creases */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "radial-gradient(rgba(17,19,22,0.12) 1.25px, transparent 1.25px), linear-gradient(128deg, rgba(255,255,255,0.6) 0%, rgba(17,19,22,0.03) 34%, rgba(255,255,255,0.45) 56%, rgba(17,19,22,0.04) 100%)",
            backgroundSize: "9px 9px, 100% 100%",
          }}
        />
        {/* Faint top-right editorial magazine barcode accent (clear of giant masthead & bottom-right badge) */}
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 32,
            display: "flex",
            gap: 2.5,
            height: 46,
            opacity: 0.36,
            zIndex: 2,
          }}
        >
          {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 3, 1, 2, 1, 4, 1, 2].map((bw, i) => (
            <div key={i} style={{ width: bw * 1.8, backgroundColor: i % 2 === 0 ? "#111316" : "transparent" }} />
          ))}
        </div>

        {/* Z-LAYER 1: GIANT bold Signal Red SINGLE-LINE magazine masthead BEHIND the crumpled-paper hero! */}
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            top: -12,
            display: "flex",
            justifyContent: "center",
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: mastSize,
              fontWeight: 700,
              lineHeight: 0.88,
              letterSpacing: 14,
              color: accentColor,
              whiteSpace: "nowrap",
              textShadow: "4px 6px 0 rgba(17,19,22,0.12)",
            }}
          >
            {singleMasthead}
          </span>
        </div>

        {/* Left-margin stacked magazine teaser callouts (clean pure halftone paper behind!) */}
        <div
          style={{
            position: "absolute",
            left: 48,
            top: 266,
            width: 320,
            display: "flex",
            flexDirection: "column",
            gap: 30,
            zIndex: 2,
          }}
        >
          {(teasers ?? []).slice(0, 3).map((t, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 66,
                  fontWeight: 700,
                  lineHeight: 0.88,
                  color: t.color ?? (i === 0 ? "#0D8A9E" : i === 2 ? accentColor : "#111316"),
                }}
              >
                {t.big}
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                  lineHeight: 1.0,
                  color: "#111316",
                  marginTop: 4,
                }}
              >
                {t.small}
              </span>
            </div>
          ))}
        </div>

        {/* Z-LAYER 2: Keyed crumpled white torn-paper hero overlapping IN FRONT of giant red masthead! */}
        {foregroundCutoutSrc && (
          <Img
            src={staticFile(foregroundCutoutSrc)}
            style={{
              position: "absolute",
              left: fgX ?? 340,
              top: fgY ?? 52,
              width: fgWidth ?? 730,
              transform: `rotate(${fgRotateDeg}deg)`,
              filter: "drop-shadow(0 28px 42px rgba(17,19,22,0.34))",
              zIndex: 2,
            }}
          />
        )}

        {/* Z-LAYER 3: Playful hand-drawn editorial marker doodles + crisp subtle magazine crease sheen */}
        <svg
          width={1280}
          height={720}
          viewBox="0 0 1280 720"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}
        >
          {/* Neon-teal + black lightning bolt top-left */}
          <path
            d="M 272 94 L 318 68 L 304 102 L 344 96 L 294 134 L 306 106 Z"
            fill="none"
            stroke="#111316"
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <path
            d="M 274 96 L 320 70 L 306 104 L 346 98 L 296 136 L 308 108 Z"
            fill="none"
            stroke="#00C896"
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          {/* Red marker crown accent top-right */}
          <path
            d="M 1030 148 L 1054 110 L 1080 140 L 1112 104 L 1126 154 Z"
            fill="none"
            stroke={accentColor}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Tiny red marker loop left-mid */}
          <path
            d="M 294 316 C 322 292, 344 334, 312 346 C 282 356, 276 320, 318 312 C 346 308, 340 342, 304 332"
            fill="none"
            stroke={accentColor}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          {/* Subtle diagonal glossy magazine wrap highlight */}
          <polygon points="940,0 1055,0 640,720 535,720" fill="rgba(255,255,255,0.12)" />
        </svg>
      </AbsoluteFill>
    );
  }

  if (archetype === "RisographDuotoneMinimal") {
    // Iconic minimal vermilion red poster + coarse halftone centerpiece (inspired by Alif Mahmud "egg / chicken?")
    return (
      <AbsoluteFill style={{ backgroundColor: "#E63218", overflow: "hidden" }}>
        {primaryImageSrc && (
          <Img
            src={staticFile(primaryImageSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
        {/* Strictly 2 clean bold white sans-serif flanking words — zero clutter, zero boxes! */}
        <div
          style={{
            position: "absolute",
            left: 58,
            top: 256,
            fontFamily: NBE_FONTS.body,
            fontSize: 94,
            fontWeight: 700,
            letterSpacing: -3.5,
            lineHeight: 0.95,
            color: "#FFFFFF",
            textShadow: "0 4px 18px rgba(17,19,22,0.18)",
          }}
        >
          {leftWord}
        </div>
        <div
          style={{
            position: "absolute",
            right: 52,
            top: 256,
            fontFamily: NBE_FONTS.body,
            fontSize: 94,
            fontWeight: 700,
            letterSpacing: -3.5,
            lineHeight: 0.95,
            color: "#FFFFFF",
            textAlign: "right",
            textShadow: "0 4px 18px rgba(17,19,22,0.18)",
          }}
        >
          {rightWord}
        </div>
      </AbsoluteFill>
    );
  }

  if (archetype === "HalftoneEditorialCream") {
    // Bright archival cream 3-tier editorial cover (inspired by "The Evolution of Diversification" on light paper!)
    const [t1, t2] = titleLines ?? ["THE COSTCO", "PROFIT TRAP"];
    return (
      <AbsoluteFill style={{ backgroundColor: "#F5F1E8", overflow: "hidden" }}>
        {primaryImageSrc && (
          <Img
            src={staticFile(primaryImageSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
        {/* Gentle right-half cream clarity boost so typography hits 13:1+ contrast */}
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, rgba(245,241,232,0.0) 0%, rgba(245,241,232,0.0) 41%, rgba(245,241,232,0.72) 55%, rgba(245,241,232,0.58) 100%)",
            pointerEvents: "none",
          }}
        />
        {/* Clean 3-tier editorial right-side typography */}
        <div
          style={{
            position: "absolute",
            left: 556,
            right: 48,
            top: 158,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          {eyebrow && (
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 44,
                fontWeight: 700,
                letterSpacing: 0.8,
                lineHeight: 1.0,
                color: "#111316",
                marginBottom: 8,
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 124,
              fontWeight: 700,
              letterSpacing: -1.5,
              lineHeight: 0.88,
              color: accentColor,
              textTransform: "uppercase",
            }}
          >
            <div>{t1}</div>
            <div>{t2}</div>
          </div>
          {deck && (
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontStyle: "italic",
                fontSize: 38,
                fontWeight: 600,
                lineHeight: 1.18,
                color: "#2A2A2A",
                marginTop: 18,
                maxWidth: 620,
              }}
            >
              {deck}
            </div>
          )}
        </div>
        {/* Crisp label placed dead-center inside bottom-left tilted masking-tape strip */}
        {tapeLabel && (
          <div
            style={{
              position: "absolute",
              left: 112,
              top: 590,
              fontFamily: NBE_FONTS.serif,
              fontSize: 30,
              fontWeight: 800,
              color: "#111316",
              transform: "rotate(7.8deg)",
              letterSpacing: -0.4,
            }}
          >
            {tapeLabel}
          </div>
        )}
      </AbsoluteFill>
    );
  }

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
