import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { RedPenWrap } from "../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../design/tokens";

/**
 * Logo v3 Concept A (1024x1024) — Signal Red Zine + Perimeter 3D Cutout Stickers + Opsi 2 Lockup
 * "NOT BORING" decisively crossed out with bold Signal Red X-slash on a tilted white slip;
 * "ECONOMICS" crisp, bold, and UN-CROSSED inside an Obsidian Ink strip underneath.
 * Perimeter 3D stickers (Adam Smith w/ shades, banknote, gold coins + arrow, receipt + magnifier)
 * framed cleanly inside the square AND scaled cleanly so circular avatar crops keep character!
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
        src={staticFile("media/brand/brand_logo_bg_red_nano.jpg")}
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
            "radial-gradient(ellipse 46% 28% at 50% 50%, rgba(196,29,22,0.82) 0%, rgba(196,29,22,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Full Wordmark Lockup (Opsi 2: NOT BORING crossed out, ECONOMICS clean!) */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          marginTop: 8,
        }}
      >
        {/* Top tilted warm-white sticker slip: NOT BORING crossed out with red marker X-slash */}
        <div
          style={{
            backgroundColor: "#FAFAF7",
            padding: "12px 46px 14px 46px",
            border: "7px solid #111316",
            transform: "rotate(-2.4deg)",
            boxShadow: "0 20px 40px rgba(17,19,22,0.44)",
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 122,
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
              strokeWidth={12}
              padX={8}
              padY={6}
              seed={19}
            >
              NOT BORING
            </RedPenWrap>
          </span>
        </div>

        {/* Bottom Obsidian Ink strip: ECONOMICS clean, bold, UN-CROSSED */}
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
              fontSize: 144,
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
    </AbsoluteFill>
  );
};

/**
 * Logo v3 Concept B (1024x1024) — Direct Editorial Variant
 * Pure bold white "NOT BORING" crossed out directly with Black + Yellow marker X-slash
 * over the Signal Red zine canvas; "ECONOMICS" crisp inside an Obsidian Ink strip below.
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
        src={staticFile("media/brand/brand_logo_bg_red_nano.jpg")}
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
            "radial-gradient(ellipse 46% 28% at 50% 50%, rgba(155,16,12,0.78) 0%, rgba(155,16,12,0) 100%)",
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
          gap: 10,
        }}
      >
        <div
          style={{
            transform: "rotate(-2.5deg)",
            padding: "4px 18px",
          }}
        >
          <span
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 132,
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
              strokeWidth={15}
              padX={8}
              padY={6}
              seed={31}
            >
              <RedPenWrap
                mode="strike"
                startFrame={-999}
                color="#FFD43B"
                strokeWidth={9}
                padX={6}
                padY={2}
                seed={7}
              >
                NOT BORING
              </RedPenWrap>
            </RedPenWrap>
          </span>
        </div>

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
              fontSize: 148,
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
        src={staticFile("media/brand/brand_banner_art_nano.jpg")}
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
          top: 520,
          height: 398,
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
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 6,
            color: "#FFFFFF",
            backgroundColor: "#111316",
            padding: "7px 24px",
          }}
        >
          THE HIDDEN MECHANICS OF MONEY
        </div>

        {/* Opsi 2 Two-Strip Lockup: NOT BORING (X-crossed!) + ECONOMICS (clean!) */}
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "5px solid #111316",
              padding: "8px 34px 12px 34px",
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
                strokeWidth={11}
                padX={12}
                padY={4}
                seed={19}
              >
                NOT BORING
              </RedPenWrap>
            </span>
          </div>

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

        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 64,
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

/**
 * Facebook Cover v3 (1640x624 @ 2x Retina) — Opsi A matching YouTube Banner
 * Clear of bottom-left avatar overlay.
 */
export const NBEBannerFacebook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F5F0E6", overflow: "hidden" }}>
      <Img
        src={staticFile("media/brand/brand_banner_art_nano.jpg")}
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
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: "#FFFFFF",
            backgroundColor: "#111316",
            padding: "5px 18px",
          }}
        >
          THE HIDDEN MECHANICS OF MONEY
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "4px solid #111316",
              padding: "6px 24px 9px 24px",
              transform: "rotate(-1.8deg)",
              boxShadow: "0 12px 26px rgba(17,19,22,0.18)",
            }}
          >
            <span
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 72,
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
                strokeWidth={9}
                padX={9}
                padY={3}
                seed={19}
              >
                NOT BORING
              </RedPenWrap>
            </span>
          </div>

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
                fontSize: 76,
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

        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 50,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-1.8deg)",
            lineHeight: 0.9,
            marginTop: 2,
          }}
        >
          Every price has a paper trail.
        </div>
      </div>
    </AbsoluteFill>
  );
};
