import React from "react";
import { AbsoluteFill } from "remotion";
import { GraphPaperDesk } from "../components/nbe/GraphPaperDesk";
import { RedPenCircle, RedPenStrike } from "../components/nbe/RedPen";
import { NBE_COLORS, NBE_FONTS } from "../design/tokens";

/**
 * Logo Concept A (1024x1024) — Receipt Slip Wordmark with Red-Pen Strike on "BORING"
 * Pure vector-crisp Remotion composition; zero Nano Banana text artifacts.
 */
export const NBELogoA: React.FC = () => {
  return (
    <GraphPaperDesk drift={false} vignette={false}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        {/* Crisp slightly tilted receipt slip */}
        <div
          style={{
            width: 780,
            backgroundColor: NBE_COLORS.receipt,
            padding: "80px 58px 72px 58px",
            transform: "rotate(-2.2deg)",
            boxShadow: "0 30px 60px rgba(17,17,17,0.18), 0 4px 12px rgba(17,17,17,0.10)",
            border: `2px solid ${NBE_COLORS.rule}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Top perforation dots */}
          <div
            style={{
              width: "100%",
              borderBottom: `3px dashed ${NBE_COLORS.ruleStrong}`,
              marginBottom: 42,
            }}
          />

          <div
            style={{
              fontFamily: NBE_FONTS.hand,
              fontSize: 120,
              fontWeight: 700,
              color: NBE_COLORS.red,
              lineHeight: 0.72,
              alignSelf: "flex-start",
              marginLeft: 28,
              marginBottom: 4,
              transform: "rotate(-6deg)",
            }}
          >
            not
          </div>

          <div
            style={{
              position: "relative",
              fontFamily: NBE_FONTS.mono,
              fontSize: 132,
              fontWeight: 700,
              letterSpacing: 6,
              color: NBE_COLORS.ink,
              lineHeight: 0.96,
            }}
          >
            BORING
          </div>

          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: -1,
              color: NBE_COLORS.ink,
              marginTop: 22,
              lineHeight: 1.0,
            }}
          >
            ECONOMICS
          </div>

          <div
            style={{
              width: "100%",
              borderTop: `3px dashed ${NBE_COLORS.ruleStrong}`,
              marginTop: 42,
            }}
          />

          {/* Bold red ballpoint strike across BORING */}
          <RedPenStrike
            x1={110}
            y1={276}
            x2={670}
            y2={252}
            startFrame={-20}
            durationFrames={1}
            strokeWidth={18}
            seed={14}
          />
        </div>
      </AbsoluteFill>
    </GraphPaperDesk>
  );
};

/**
 * Logo Concept B (1024x1024) — Bold Serif "NBE" Monogram with Red-Pen Circle
 */
export const NBELogoB: React.FC = () => {
  return (
    <GraphPaperDesk drift={false} vignette={false}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "relative",
            width: 780,
            height: 780,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: NBE_FONTS.serif,
              fontSize: 272,
              fontWeight: 800,
              letterSpacing: -12,
              color: NBE_COLORS.ink,
              lineHeight: 0.9,
              marginTop: -12,
            }}
          >
            NBE
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: 7,
              color: NBE_COLORS.muted,
              marginTop: 18,
            }}
          >
            AUDIT · MONEY
          </div>

          <RedPenCircle
            x={-16}
            y={20}
            width={812}
            height={740}
            startFrame={-20}
            durationFrames={1}
            strokeWidth={16}
            seed={42}
            rotationDeg={-3}
          />
        </div>
      </AbsoluteFill>
    </GraphPaperDesk>
  );
};

/**
 * YouTube Banner (2560x1440) — ALL copy strictly inside 1546x423 mobile-safe center (x:507..2053, y:508..931)
 */
export const NBEBannerYouTube: React.FC = () => {
  return (
    <GraphPaperDesk drift={false} vignette={true}>
      {/* Decorative angled ledger edge left & receipt edge right (topic-agnostic, zero invented claims) */}
      <div
        style={{
          position: "absolute",
          left: -110,
          top: 320,
          width: 490,
          height: 820,
          backgroundColor: NBE_COLORS.receipt,
          border: `2px solid ${NBE_COLORS.ruleStrong}`,
          transform: "rotate(-6deg)",
          boxShadow: "0 28px 60px rgba(17,17,17,0.12)",
          padding: "56px 46px",
          fontFamily: NBE_FONTS.mono,
          color: NBE_COLORS.muted,
          fontSize: 22,
          lineHeight: 2.2,
          opacity: 0.88,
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

      <div
        style={{
          position: "absolute",
          right: -90,
          top: 290,
          width: 480,
          height: 860,
          backgroundColor: NBE_COLORS.receipt,
          border: `2px solid ${NBE_COLORS.rule}`,
          transform: "rotate(5deg)",
          boxShadow: "0 28px 60px rgba(17,17,17,0.12)",
          padding: "58px 46px",
          fontFamily: NBE_FONTS.mono,
          color: NBE_COLORS.muted,
          fontSize: 22,
          lineHeight: 2.15,
          opacity: 0.88,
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

      {/* Center mobile-safe lockup (inside 1546x423) */}
      <div
        style={{
          position: "absolute",
          left: 560,
          right: 560,
          top: 526,
          height: 388,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 6,
            color: NBE_COLORS.red,
          }}
        >
          THE HIDDEN MECHANICS OF MONEY
        </div>

        <div
          style={{
            position: "relative",
            fontFamily: NBE_FONTS.serif,
            fontSize: 112,
            fontWeight: 800,
            letterSpacing: -2,
            color: NBE_COLORS.ink,
            lineHeight: 1.0,
            display: "flex",
            alignItems: "baseline",
            gap: 28,
            marginTop: 14,
            marginBottom: 14,
          }}
        >
          <span>Not Boring</span>
          <span style={{ position: "relative", padding: "0 20px" }}>
            Economics
            <RedPenCircle
              x={-28}
              y={-22}
              width={716}
              height={162}
              startFrame={-20}
              durationFrames={1}
              strokeWidth={8}
              seed={77}
              rotationDeg={-1.2}
            />
          </span>
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 21,
            fontWeight: 600,
            letterSpacing: 3.5,
            color: NBE_COLORS.muted,
            marginTop: 14,
          }}
        >
          BUSINESS TEARDOWNS  ·  EVERYDAY ECONOMICS  ·  EVERY WEEK
        </div>
      </div>
    </GraphPaperDesk>
  );
};

/**
 * Facebook Cover (1640x624 @ 2x Retina) — Clear of bottom-left avatar overlay
 */
export const NBEBannerFacebook: React.FC = () => {
  return (
    <GraphPaperDesk drift={false} vignette={true}>
      <div
        style={{
          position: "absolute",
          right: -60,
          top: 60,
          width: 340,
          height: 520,
          backgroundColor: NBE_COLORS.receipt,
          border: `1.5px solid ${NBE_COLORS.rule}`,
          transform: "rotate(5deg)",
          boxShadow: "0 20px 44px rgba(17,17,17,0.12)",
          padding: "32px 28px",
          fontFamily: NBE_FONTS.mono,
          fontSize: 15,
          lineHeight: 2.1,
          color: NBE_COLORS.muted,
          opacity: 0.9,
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

      {/* Lockup shifted slightly right to keep bottom-left avatar completely clear */}
      <div
        style={{
          position: "absolute",
          left: 260,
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
            color: NBE_COLORS.red,
          }}
        >
          THE HIDDEN MECHANICS OF MONEY
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 82,
            fontWeight: 800,
            letterSpacing: -1.5,
            color: NBE_COLORS.ink,
            lineHeight: 1.0,
            display: "flex",
            alignItems: "baseline",
            gap: 20,
            marginTop: 12,
            marginBottom: 12,
          }}
        >
          <span>Not Boring</span>
          <span style={{ position: "relative", padding: "0 16px" }}>
            Economics
            <RedPenCircle
              x={-22}
              y={-16}
              width={532}
              height={120}
              startFrame={-20}
              durationFrames={1}
              strokeWidth={6.5}
              seed={83}
              rotationDeg={-1.2}
            />
          </span>
        </div>

        <div
          style={{
            fontFamily: NBE_FONTS.mono,
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: 2.8,
            color: NBE_COLORS.muted,
            marginTop: 8,
          }}
        >
          EVERY PRICE HAS A PAPER TRAIL
        </div>
      </div>
    </GraphPaperDesk>
  );
};
