import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { RedPenWrap } from "../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../design/tokens";

/**
 * Small tilted Signal Yellow sticker label perched above BORING ("EXPLAIN") and ECONOMICS ("FUN").
 */
const YellowStickerBadge: React.FC<{
  label: string;
  fontSize: number;
  rotateDeg: number;
  padding?: string;
  borderWidth?: number;
  style?: React.CSSProperties;
}> = ({
  label,
  fontSize,
  rotateDeg,
  padding = "4px 20px 6px 20px",
  borderWidth = 4,
  style,
}) => {
  return (
    <div
      style={{
        backgroundColor: "#FFD43B",
        color: "#111316",
        fontFamily: NBE_FONTS.condensed,
        fontSize,
        fontWeight: 700,
        letterSpacing: 2.5,
        lineHeight: 0.9,
        textTransform: "uppercase",
        padding,
        border: `${borderWidth}px solid #111316`,
        boxShadow: "0 10px 22px rgba(17,19,22,0.34)",
        whiteSpace: "nowrap",
        transform: `rotate(${rotateDeg}deg)`,
        ...style,
      }}
    >
      {label}
    </div>
  );
};

/**
 * Logo v5 Concept A (1024x1024) — Signal Red Zine + Perimeter 3D Cutout Stickers
 * Lockup: "EXPLAIN" sticker + "~~BORING~~" (NOT dropped, thin red X) + generous gap
 * + "FUN" sticker + "ECONOMICS" (Obsidian Ink, clean & un-crossed).
 */
export const NBELogoV3SignalRed: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#C82720",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Tactile Nano Banana Signal Red zine + 3D vinyl stickers background (scaled gently so stickers peek in circular crop too!) */}
      <Img
        src={staticFile("media/brand/brand_logo_bg_red_v4_nano.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Soft full-bleed crimson center halo (inset:0 so zero clipped box edge!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 46% 26% at 50% 50%, rgba(196,29,22,0.72) 0%, rgba(196,29,22,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Full Wordmark Lockup v5: EXPLAIN ~~BORING~~ / FUN ECONOMICS */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 72,
          marginTop: -18,
        }}
      >
        {/* Top tilted warm-white sticker slip: EXPLAIN badge + BORING crossed out with thin legible red X */}
        <div style={{ position: "relative" }}>
          <YellowStickerBadge
            label="EXPLAIN"
            fontSize={40}
            padding="4px 20px 6px 20px"
            borderWidth={4}
            rotateDeg={-4.5}
            style={{
              position: "absolute",
              top: -48,
              left: 14,
              zIndex: 4,
            }}
          />
          <div
            style={{
              backgroundColor: "#FAFAF7",
              padding: "10px 54px 14px 54px",
              border: "7px solid #111316",
              transform: "rotate(-2.4deg)",
              boxShadow: "0 20px 40px rgba(17,19,22,0.44)",
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 132,
                fontWeight: 700,
                letterSpacing: 2,
                color: "#111316",
                lineHeight: 0.9,
                display: "block",
              }}
            >
              <RedPenWrap
                mode="x-strike"
                startFrame={-999}
                color={NBE_COLORS.red}
                strokeWidth={7.5}
                padX={10}
                padY={6}
                seed={19}
              >
                BORING
              </RedPenWrap>
            </span>
          </div>
        </div>

        {/* Bottom Obsidian Ink strip: FUN badge + ECONOMICS clean, bold, UN-CROSSED */}
        <div style={{ position: "relative" }}>
          <YellowStickerBadge
            label="FUN"
            fontSize={42}
            padding="4px 22px 6px 22px"
            borderWidth={4}
            rotateDeg={3.5}
            style={{
              position: "absolute",
              top: -50,
              left: "50%",
              transform: "translateX(-50%) rotate(3.5deg)",
              zIndex: 4,
            }}
          />
          <div
            style={{
              backgroundColor: "#111316",
              padding: "10px 44px 16px 44px",
              border: "5px solid #FAFAF7",
              transform: "rotate(1.4deg)",
              boxShadow: "0 24px 46px rgba(17,19,22,0.52)",
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 138,
                fontWeight: 700,
                letterSpacing: 4,
                color: "#FAFAF7",
                lineHeight: 0.9,
                display: "block",
              }}
            >
              ECONOMICS
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Logo v5 Concept B (1024x1024) — Direct Editorial Variant
 * "EXPLAIN" sticker + direct white "BORING" crossed out with thin black 2-stroke X
 * + generous gap + "FUN" sticker + Obsidian Ink "ECONOMICS" strip below.
 */
export const NBELogoV3EditorialDirect: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#C82720",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile("media/brand/brand_logo_bg_red_v4_nano.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 46% 26% at 50% 50%, rgba(155,16,12,0.72) 0%, rgba(155,16,12,0) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 68,
          marginTop: -14,
        }}
      >
        <div style={{ position: "relative" }}>
          <YellowStickerBadge
            label="EXPLAIN"
            fontSize={40}
            padding="4px 20px 6px 20px"
            borderWidth={4}
            rotateDeg={-4.5}
            style={{
              position: "absolute",
              top: -46,
              left: 16,
              zIndex: 4,
            }}
          />
          <div
            style={{
              transform: "rotate(-2.5deg)",
              padding: "4px 24px",
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 138,
                fontWeight: 700,
                letterSpacing: 3,
                color: "#FAFAF7",
                lineHeight: 0.9,
                textShadow: "0 10px 26px rgba(17,19,22,0.55)",
                display: "block",
              }}
            >
              <RedPenWrap
                mode="x-strike"
                startFrame={-999}
                color="#111316"
                strokeWidth={8.5}
                padX={10}
                padY={6}
                seed={31}
              >
                BORING
              </RedPenWrap>
            </span>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <YellowStickerBadge
            label="FUN"
            fontSize={42}
            padding="4px 22px 6px 22px"
            borderWidth={4}
            rotateDeg={3.5}
            style={{
              position: "absolute",
              top: -50,
              left: "50%",
              transform: "translateX(-50%) rotate(3.5deg)",
              zIndex: 4,
            }}
          />
          <div
            style={{
              backgroundColor: "#111316",
              padding: "10px 46px 16px 46px",
              transform: "rotate(1.2deg)",
              boxShadow: "0 22px 44px rgba(17,19,22,0.55)",
              border: "5px solid #FFD43B",
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 142,
                fontWeight: 700,
                letterSpacing: 4,
                color: "#FAFAF7",
                lineHeight: 0.9,
                display: "block",
              }}
            >
              ECONOMICS
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * YouTube Banner v3 (2560x1440) — Opsi A: Warm archival cream halftone + torn Signal Red edges
 * + flanking 3D cutout economics stickers + Opsi 2 vector lockup strictly inside 1546x423 safe zone.
 */
export const NBEBannerYouTube: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F5F0E6", overflow: "hidden" }}>
      <Img
        src={staticFile("media/brand/brand_banner_art_v4_nano.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Soft cream editorial halo (inset:0 so zero hard box edge!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 30% 28% at 50% 50%, rgba(245,240,230,0.88) 0%, rgba(245,240,230,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* STRICT MOBILE-SAFE CENTER LOCKUP (inside 1546x423 -> x:507..2053, y:508..931) */}
      <div
        style={{
          position: "absolute",
          left: 540,
          right: 540,
          top: 514,
          height: 410,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 6,
            color: "#FFFFFF",
            backgroundColor: "#111316",
            padding: "6px 22px",
          }}
        >
          THE HIDDEN MECHANICS OF MONEY
        </div>

        {/* v5 Two-Strip Lockup: EXPLAIN ~~BORING~~ + FUN ECONOMICS */}
        <div style={{ display: "flex", alignItems: "center", gap: 36, marginTop: 22 }}>
          <div style={{ position: "relative" }}>
            <YellowStickerBadge
              label="EXPLAIN"
              fontSize={30}
              padding="3px 16px 5px 16px"
              borderWidth={3.5}
              rotateDeg={-4}
              style={{
                position: "absolute",
                top: -40,
                left: 16,
                zIndex: 4,
              }}
            />
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: "5px solid #111316",
                padding: "8px 40px 12px 40px",
                transform: "rotate(-1.8deg)",
                boxShadow: "0 16px 34px rgba(17,19,22,0.20)",
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 112,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: "#111316",
                  lineHeight: 0.9,
                  display: "block",
                }}
              >
                <RedPenWrap
                  mode="x-strike"
                  startFrame={-999}
                  color={NBE_COLORS.red}
                  strokeWidth={6.5}
                  padX={8}
                  padY={4}
                  seed={19}
                >
                  BORING
                </RedPenWrap>
              </span>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <YellowStickerBadge
              label="FUN"
              fontSize={30}
              padding="3px 18px 5px 18px"
              borderWidth={3.5}
              rotateDeg={3.5}
              style={{
                position: "absolute",
                top: -40,
                left: 24,
                zIndex: 4,
              }}
            />
            <div
              style={{
                backgroundColor: "#111316",
                padding: "11px 38px 15px 38px",
                transform: "rotate(1.1deg)",
                boxShadow: "0 18px 36px rgba(17,19,22,0.28)",
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 116,
                  fontWeight: 700,
                  letterSpacing: 4,
                  color: "#FAFAF7",
                  lineHeight: 0.9,
                  display: "block",
                }}
              >
                ECONOMICS
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 58,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-1.8deg)",
            lineHeight: 0.9,
            marginTop: 6,
          }}
        >
          Every price has a paper trail.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Facebook Cover v3 (1640x624 @ 2x Retina) — Opsi A matching YouTube Banner
 * Clear of bottom-left avatar overlay.
 */
export const NBEBannerFacebook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F5F0E6", overflow: "hidden" }}>
      <Img
        src={staticFile("media/brand/brand_banner_art_v4_nano.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 48%",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 32% 38% at 50% 50%, rgba(245,240,230,0.88) 0%, rgba(245,240,230,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Centered lockup clears both side 3D sticker clusters AND bottom-left FB avatar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: "#FFFFFF",
            backgroundColor: "#111316",
            padding: "5px 18px",
          }}
        >
          THE HIDDEN MECHANICS OF MONEY
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 18 }}>
          <div style={{ position: "relative" }}>
            <YellowStickerBadge
              label="EXPLAIN"
              fontSize={22}
              padding="2px 12px 4px 12px"
              borderWidth={3}
              rotateDeg={-4}
              style={{
                position: "absolute",
                top: -28,
                left: 12,
                zIndex: 4,
              }}
            />
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: "4px solid #111316",
                padding: "6px 28px 9px 28px",
                transform: "rotate(-1.8deg)",
                boxShadow: "0 12px 26px rgba(17,19,22,0.18)",
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 74,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: "#111316",
                  lineHeight: 0.9,
                  display: "block",
                }}
              >
                <RedPenWrap
                  mode="x-strike"
                  startFrame={-999}
                  color={NBE_COLORS.red}
                  strokeWidth={5}
                  padX={6}
                  padY={3}
                  seed={19}
                >
                  BORING
                </RedPenWrap>
              </span>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <YellowStickerBadge
              label="FUN"
              fontSize={22}
              padding="2px 14px 4px 14px"
              borderWidth={3}
              rotateDeg={3.5}
              style={{
                position: "absolute",
                top: -28,
                left: 18,
                zIndex: 4,
              }}
            />
            <div
              style={{
                backgroundColor: "#111316",
                padding: "8px 26px 11px 26px",
                transform: "rotate(1.1deg)",
                boxShadow: "0 14px 28px rgba(17,19,22,0.26)",
              }}
            >
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 78,
                  fontWeight: 700,
                  letterSpacing: 3,
                  color: "#FAFAF7",
                  lineHeight: 0.9,
                  display: "block",
                }}
              >
                ECONOMICS
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 46,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-1.8deg)",
            lineHeight: 0.9,
            marginTop: 4,
          }}
        >
          Every price has a paper trail.
        </div>
      </div>
    </AbsoluteFill>
  );
};
