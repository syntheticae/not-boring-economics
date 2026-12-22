import React from "react";
import { AbsoluteFill } from "remotion";
import { GraphPaperDesk } from "../components/nbe/GraphPaperDesk";
import { RedPenWrap } from "../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../design/tokens";

/**
 * Logo v2 Concept 1 (1024x1024) — Obsidian Ink Solid Anchor (#111316)
 * High contrast on BOTH YouTube Dark Mode & Light Mode feeds, readable down to 28px.
 * Celebrates the beloved Caveat marker/spidol accent + crisp Fraunces serif.
 */
export const NBELogoV2Obsidian: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#111316",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural dark grid texture */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Crisp tilted white editorial receipt accent tag */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Top bold red spidol flourish */}
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 132,
            fontWeight: 700,
            color: NBE_COLORS.red,
            lineHeight: 0.72,
            transform: "rotate(-6deg)",
            marginBottom: -12,
            alignSelf: "flex-start",
            marginLeft: 18,
          }}
        >
          not boring
        </div>

        {/* Monolithic bold serif monogram */}
        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 332,
            fontWeight: 900,
            letterSpacing: -18,
            color: "#FAFAF7",
            lineHeight: 0.88,
            paddingRight: 18,
          }}
        >
          NBE
        </div>

        {/* Crisp Signal Red marker underline */}
        <div
          style={{
            marginTop: 18,
            width: 560,
            height: 22,
            backgroundColor: NBE_COLORS.red,
            transform: "rotate(-1.8deg)",
            borderRadius: 4,
          }}
        />

        {/* Bottom tiny crisp descriptor (visible at 140px+, clean negative space at 28px) */}
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: 10,
            color: "#FFD43B",
            marginTop: 32,
          }}
        >
          ECONOMICS
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Logo v2 Concept 2 (1024x1024) — Signal Red Solid Anchor (#D7261E)
 * Instant scroll-stopper badge (like The Economist / Vox high-contrast stamp).
 */
export const NBELogoV2SignalRed: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#D7261E",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Subtle diagonal paper sheen */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(circle at 28% 22%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 56%)",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: "rotate(-2deg)",
        }}
      >
        {/* Cream tilted receipt pill */}
        <div
          style={{
            backgroundColor: "#FAFAF7",
            padding: "46px 68px 34px 68px",
            boxShadow: "0 26px 56px rgba(17,19,22,0.34)",
            border: "10px solid #111316",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.hand,
              fontSize: 108,
              fontWeight: 700,
              color: "#D7261E",
              lineHeight: 0.72,
              marginBottom: -4,
              transform: "rotate(-4deg)",
            }}
          >
            not boring
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 280,
              fontWeight: 900,
              letterSpacing: -14,
              color: "#111316",
              lineHeight: 0.88,
              paddingRight: 10,
            }}
          >
            NBE
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Logo v2 Concept 3 (1024x1024) — Deep Money Forest Solid Anchor (#0D3B2E)
 * Wealth/finance authority meets sharp Caveat spidol wit + golden receipt bar.
 */
export const NBELogoV2MoneyForest: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0D3B2E",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 256,
            fontWeight: 900,
            letterSpacing: -12,
            color: "#FAFAF7",
            lineHeight: 0.88,
            paddingRight: 12,
          }}
        >
          <RedPenWrap
            mode="circle"
            startFrame={-999}
            color="#FFD43B"
            strokeWidth={16}
            padX={22}
            padY={18}
            rotationDeg={-3}
          >
            NBE
          </RedPenWrap>
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 88,
            fontWeight: 700,
            color: "#FFD43B",
            marginTop: 74,
            transform: "rotate(-3deg)",
            lineHeight: 0.9,
          }}
        >
          audit the receipt
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * YouTube Banner v2 (2560x1440) — ALL copy strictly inside 1546x423 mobile-safe center
 * Uses DOM-anchored <RedPenWrap> (0% miss rate!) + prominent Caveat spidol tagline.
 */
export const NBEBannerYouTube: React.FC = () => {
  return (
    <GraphPaperDesk drift={false} vignette={true}>
      {/* Left angled ledger edge */}
      <div
        style={{
          position: "absolute",
          left: -96,
          top: 300,
          width: 490,
          height: 840,
          backgroundColor: NBE_COLORS.receipt,
          border: `3px solid ${NBE_COLORS.ink}`,
          transform: "rotate(-6deg)",
          boxShadow: "0 28px 60px rgba(17,19,22,0.16)",
          padding: "56px 46px",
          fontFamily: NBE_FONTS.mono,
          color: NBE_COLORS.muted,
          fontSize: 22,
          lineHeight: 2.2,
          opacity: 0.94,
        }}
      >
        <div style={{ color: NBE_COLORS.ink, fontWeight: 700 }}>PROFIT &amp; LOSS</div>
        <div>──────────────────────</div>
        <div>REVENUE .......... $—</div>
        <div>COST OF GOODS .... $—</div>
        <div>OPERATING COSTS .. $—</div>
        <div>──────────────────────</div>
        <div style={{ color: NBE_COLORS.red, fontWeight: 700 }}>THE REAL PROFIT ↑</div>
      </div>

      {/* Right angled receipt edge */}
      <div
        style={{
          position: "absolute",
          right: -82,
          top: 280,
          width: 480,
          height: 860,
          backgroundColor: NBE_COLORS.receipt,
          border: `3px solid ${NBE_COLORS.ink}`,
          transform: "rotate(5deg)",
          boxShadow: "0 28px 60px rgba(17,19,22,0.16)",
          padding: "58px 46px",
          fontFamily: NBE_FONTS.mono,
          color: NBE_COLORS.muted,
          fontSize: 22,
          lineHeight: 2.15,
          opacity: 0.94,
        }}
      >
        <div style={{ color: NBE_COLORS.ink, fontWeight: 700, textAlign: "center" }}>AUDIT COPY</div>
        <div>──────────────────────</div>
        <div>COFFEE ........ $6.75</div>
        <div>STREAMING ..... $15.99</div>
        <div>CONCERT TIX ... $189.00</div>
        <div>RENT .......... $2,140</div>
        <div>──────────────────────</div>
        <div style={{ color: NBE_COLORS.red, fontWeight: 700 }}>WHO GETS PAID? .. ???</div>
      </div>

      {/* Mobile-safe center lockup (1546x423 -> x:507..2053, y:508..931) */}
      <div
        style={{
          position: "absolute",
          left: 550,
          right: 550,
          top: 520,
          height: 396,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 6,
            color: "#FFFFFF",
            backgroundColor: NBE_COLORS.ink,
            padding: "8px 24px",
          }}
        >
          THE HIDDEN MECHANICS OF MONEY
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 104,
            fontWeight: 900,
            letterSpacing: -2,
            color: NBE_COLORS.ink,
            lineHeight: 1.0,
            display: "flex",
            alignItems: "baseline",
            gap: 72,
            marginTop: 12,
            marginBottom: 8,
          }}
        >
          <span>Not Boring</span>
          <RedPenWrap
            mode="circle"
            startFrame={-999}
            color={NBE_COLORS.red}
            strokeWidth={8}
            padX={10}
            padY={6}
            rotationDeg={-1.2}
          >
            Economics
          </RedPenWrap>
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 64,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-1.8deg)",
            lineHeight: 0.9,
            marginTop: 18,
          }}
        >
          Every price has a paper trail.
        </div>
      </div>
    </GraphPaperDesk>
  );
};

/**
 * Facebook Cover v2 (1640x624 @ 2x Retina) — Clear of bottom-left avatar overlay
 */
export const NBEBannerFacebook: React.FC = () => {
  return (
    <GraphPaperDesk drift={false} vignette={true}>
      <div
        style={{
          position: "absolute",
          right: -54,
          top: 52,
          width: 340,
          height: 520,
          backgroundColor: NBE_COLORS.receipt,
          border: `2.5px solid ${NBE_COLORS.ink}`,
          transform: "rotate(5deg)",
          boxShadow: "0 20px 44px rgba(17,19,22,0.16)",
          padding: "32px 28px",
          fontFamily: NBE_FONTS.mono,
          fontSize: 15,
          lineHeight: 2.1,
          color: NBE_COLORS.muted,
          opacity: 0.94,
        }}
      >
        <div style={{ color: NBE_COLORS.ink, fontWeight: 700, textAlign: "center" }}>AUDIT COPY</div>
        <div>────────────────</div>
        <div>COFFEE ... $6.75</div>
        <div>STREAM ... $15.99</div>
        <div>TIX ...... $189.00</div>
        <div>RENT ..... $2,140</div>
        <div>────────────────</div>
        <div style={{ color: NBE_COLORS.red, fontWeight: 700 }}>PROFIT? ... ???</div>
      </div>

      {/* Shifted slightly right so bottom-left avatar stays 100% clear */}
      <div
        style={{
          position: "absolute",
          left: 270,
          right: 260,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 4.5,
            color: "#FFFFFF",
            backgroundColor: NBE_COLORS.ink,
            padding: "6px 18px",
          }}
        >
          THE HIDDEN MECHANICS OF MONEY
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 78,
            fontWeight: 900,
            letterSpacing: -1.5,
            color: NBE_COLORS.ink,
            lineHeight: 1.0,
            display: "flex",
            alignItems: "baseline",
            gap: 58,
            marginTop: 10,
            marginBottom: 8,
          }}
        >
          <span>Not Boring</span>
          <RedPenWrap
            mode="circle"
            startFrame={-999}
            color={NBE_COLORS.red}
            strokeWidth={6.5}
            padX={8}
            padY={5}
            rotationDeg={-1.2}
          >
            Economics
          </RedPenWrap>
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 50,
            fontWeight: 700,
            color: NBE_COLORS.red,
            transform: "rotate(-1.8deg)",
            lineHeight: 0.9,
            marginTop: 14,
          }}
        >
          Every price has a paper trail.
        </div>
      </div>
    </GraphPaperDesk>
  );
};
