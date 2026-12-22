import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PrimeTollDiorama } from "../../../components/nbe/PrimeTollDiorama";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildBeatSfx, getBeat, getEp04Chapter, wordCueLocal } from "./chapterHelpers";

const CH01 = getEp04Chapter("ch01");
const B1 = getBeat(CH01, "open_porch_drop");
const B2 = getBeat(CH01, "number_reveal");
const B3 = getBeat(CH01, "tollbooth_slam");

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch01:
 * B1 (126 + 90 + 99) + B2 (102 + 137) + B3 (126 + 140 + 83 + 113 + 98) = 1114f / 2230f (50.0%).
 */
export const brollDurationFrames = 1114;

/** Safe-margined kicker pill placed >= 96px from top edge. */
const SafeKicker: React.FC<{
  label: string;
  tone?: "light" | "red" | "ink";
  left?: number;
  top?: number;
}> = ({ label, tone = "light", left = 88, top = 96 }) => {
  const bg =
    tone === "red"
      ? NBE_COLORS.red
      : tone === "ink"
        ? NBE_COLORS.ink
        : "rgba(255,255,255,0.96)";
  const fg = tone === "light" ? NBE_COLORS.ink : "#FFFFFF";
  const dot = tone === "red" ? "#FFFFFF" : NBE_COLORS.red;
  const border = tone === "light" ? NBE_COLORS.ink : "rgba(255,255,255,0.28)";
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        display: "flex",
        alignItems: "center",
        gap: 12,
        backgroundColor: bg,
        border: `2.5px solid ${border}`,
        padding: "9px 20px",
        boxShadow: "0 12px 26px rgba(17,17,17,0.24)",
        zIndex: 30,
      }}
    >
      <span
        style={{
          width: 11,
          height: 11,
          borderRadius: "50%",
          backgroundColor: dot,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2.1,
          color: fg,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
};

/** Compact recurring Anthropic non-operating caveat badge for Operating Income anchor. */
const NonOpCaveatBadge: React.FC<{
  left?: number;
  right?: number;
  bottom?: number;
  top?: number;
  dark?: boolean;
}> = ({ left, right, bottom, top, dark = false }) => (
  <div
    style={{
      position: "absolute",
      left,
      right,
      bottom,
      top,
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "8px 16px",
      backgroundColor: dark ? "rgba(17,17,17,0.92)" : "rgba(253,253,251,0.96)",
      border: `2px solid ${dark ? NBE_COLORS.red : NBE_COLORS.red}`,
      boxShadow: "0 10px 22px rgba(17,17,17,0.18)",
      zIndex: 25,
    }}
  >
    <span
      style={{
        fontFamily: NBE_FONTS.mono,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: 1.5,
        color: dark ? NBE_COLORS.red : NBE_COLORS.red,
        whiteSpace: "nowrap",
      }}
    >
      10-Q RULE
    </span>
    <span
      style={{
        fontFamily: NBE_FONTS.mono,
        fontSize: 13,
        fontWeight: 600,
        color: dark ? "#FFFFFF" : NBE_COLORS.ink,
        whiteSpace: "nowrap",
      }}
    >
      9M26 Net Inc $113.6B incl. $68.4B non-op gains (incl. Anthropic) — ALL profit claims = Operating Income
    </span>
  </div>
);

/** Reusable bold editorial stat card with spring entrance. */
const HeroMetricCard: React.FC<{
  tag: string;
  children: React.ReactNode;
  sub: string;
  accent?: "red" | "light" | "ink";
  startFrame?: number;
  width?: number;
}> = ({ tag, children, sub, accent = "light", startFrame = 0, width = 560 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 215, mass: 0.78 },
  });
  const bg =
    accent === "red"
      ? NBE_COLORS.red
      : accent === "ink"
        ? NBE_COLORS.ink
        : "rgba(253,253,251,0.97)";
  const fg = accent === "light" ? NBE_COLORS.ink : "#FFFFFF";
  const subFg = accent === "red" ? "#FFFFFF" : NBE_COLORS.red;
  const tagFg = accent === "light" ? NBE_COLORS.muted : "rgba(255,255,255,0.85)";
  const borderColor = accent === "red" ? "#FFFFFF" : accent === "ink" ? NBE_COLORS.red : NBE_COLORS.ink;

  return (
    <div
      style={{
        width,
        backgroundColor: bg,
        border: `4px solid ${borderColor}`,
        padding: "22px 30px 24px 30px",
        boxShadow: "0 22px 48px rgba(17,17,17,0.34)",
        transform: `translateY(${((1 - p) * 38).toFixed(1)}px) scale(${(0.92 + p * 0.08).toFixed(3)})`,
        opacity: Math.min(1, p * 1.65),
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: tagFg,
        }}
      >
        {tag}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.condensed,
          fontSize: 98,
          fontWeight: 700,
          lineHeight: 0.94,
          color: fg,
          marginTop: 8,
          letterSpacing: -1.5,
        }}
      >
        {children}
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 17,
          fontWeight: 700,
          color: subFg,
          marginTop: 10,
          letterSpacing: 0.8,
        }}
      >
        {sub}
      </div>
    </div>
  );
};

/** Subtle crimson halftone/grain background surface for hard-cut shock cards. */
const CrimsonSlab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: NBE_COLORS.red,
      backgroundImage:
        "radial-gradient(rgba(17,17,17,0.16) 1.5px, transparent 1.5px)",
      backgroundSize: "18px 18px",
      overflow: "hidden",
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(17,17,17,0.28) 100%)",
        pointerEvents: "none",
      }}
    />
    {children}
  </AbsoluteFill>
);

/** Obsidian ink contrast surface for pivots & verdict beats. */
const InkSlab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: NBE_COLORS.ink,
      backgroundImage: [
        "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px)",
        "linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "64px 64px",
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Small spring-animated Caveat hook title slamming directly on the opening B-roll frame. */
const ColdOpenHookBanner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.72 },
  });
  const tilt = interpolate(pop, [0, 1], [-8, -2.5]);
  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        bottom: 92,
        transform: `rotate(${tilt.toFixed(2)}deg) scale(${(0.84 + pop * 0.16).toFixed(3)})`,
        transformOrigin: "left bottom",
        zIndex: 25,
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.hand,
          fontSize: 136,
          fontWeight: 700,
          lineHeight: 0.9,
          color: "#FFFFFF",
          textShadow: "0 10px 30px rgba(17,17,17,0.72)",
        }}
      >
        <RedPenWrap
          mode="highlighter"
          startFrame={2}
          durationFrames={12}
          color="rgba(215, 38, 30, 0.96)"
          padX={26}
          padY={10}
          rotationDeg={-1.5}
        >
          FREE SHIPPING?
        </RedPenWrap>
      </div>
      <div
        style={{
          marginTop: 18,
          display: "inline-block",
          backgroundColor: NBE_COLORS.red,
          border: `3px solid ${NBE_COLORS.ink}`,
          padding: "8px 20px",
          fontFamily: NBE_FONTS.mono,
          fontSize: 21,
          fontWeight: 700,
          letterSpacing: 1.6,
          color: "#FFFFFF",
          boxShadow: "0 10px 26px rgba(17,17,17,0.42)",
          transform: "rotate(1.1deg)",
        }}
      >
        BILLIONS OF BOXES · EVERY DECEMBER
      </div>
    </div>
  );
};

/** Horizontal/vertical bar card verifying Q3-26 9M26 Net Income vs Operating Income caveat. */
const AnthropicCaveatCard: React.FC = () => {
  const frame = useCurrentFrame();
  const bars = [
    { label: "9M26 Op Income", sub: "Core Business", val: 79.4, display: "$79.4B", color: NBE_COLORS.ink, red: false },
    { label: "Non-Op Gains", sub: "Incl. Anthropic", val: 68.4, display: "+$68.4B", color: "#9A9A94", red: false },
    { label: "9M26 Net Income", sub: "Inflated Headline", val: 113.6, display: "$113.6B", color: NBE_COLORS.red, red: true },
  ];
  const maxVal = 135;
  const maxBarH = 310;

  return (
    <GraphPaperDesk scale={1.015}>
      <SafeKicker label="Q3 2026 FORM 10-Q · ACCOUNTING RULE #1" tone="ink" />
      <div
        style={{
          position: "absolute",
          left: 88,
          right: 88,
          top: 162,
          bottom: 72,
          backgroundColor: NBE_COLORS.receipt,
          border: `3px solid ${NBE_COLORS.ink}`,
          boxShadow: "0 24px 52px rgba(17,17,17,0.16)",
          padding: "36px 56px 34px 56px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderBottom: `3px solid ${NBE_COLORS.ink}`,
            paddingBottom: 16,
          }}
        >
          <div>
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.02 }}>
              Why We Ignore Net Income Today
            </div>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.muted, marginTop: 8 }}>
              9M26 Net Income ($113.6B) includes $68.4B non-operating gains (incl. Anthropic stake)
            </div>
          </div>
          <div
            style={{
              backgroundColor: NBE_COLORS.red,
              border: `2.5px solid ${NBE_COLORS.ink}`,
              padding: "8px 18px",
              fontFamily: NBE_FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: "#FFFFFF",
              whiteSpace: "nowrap",
            }}
          >
            RULE: OPERATING INCOME ONLY
          </div>
        </div>

        {/* Generous marginTop >= 90px above tall bars so value labels never clip */}
        <div
          style={{
            marginTop: 96,
            display: "flex",
            justifyContent: "space-around",
            alignItems: "flex-end",
            height: maxBarH + 54,
            borderBottom: `4px solid ${NBE_COLORS.ink}`,
            paddingBottom: 0,
          }}
        >
          {bars.map((b, idx) => {
            const p = interpolate(frame, [4 + idx * 8, 26 + idx * 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const h = Math.max(10, Math.round((b.val / maxVal) * maxBarH * p));
            return (
              <div
                key={b.label}
                style={{
                  width: 300,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 52,
                    fontWeight: 700,
                    color: b.red ? NBE_COLORS.red : NBE_COLORS.ink,
                    marginBottom: 14,
                    opacity: Math.min(1, p * 1.4),
                  }}
                >
                  {b.red ? (
                    <RedPenWrap mode="x-strike" startFrame={32} durationFrames={12} strokeWidth={5.5} padX={10} padY={2}>
                      <span style={{ fontSize: 40, whiteSpace: "nowrap" }}>{b.display}</span>
                    </RedPenWrap>
                  ) : idx === 0 ? (
                    <RedPenWrap mode="circle" startFrame={44} durationFrames={14} strokeWidth={4.5} padX={16} padY={6}>
                      <span style={{ whiteSpace: "nowrap" }}>{b.display}</span>
                    </RedPenWrap>
                  ) : (
                    b.display
                  )}
                </div>
                <div
                  style={{
                    width: 210,
                    height: h,
                    backgroundColor: b.color,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderBottom: "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 18 }}>
          {bars.map((b) => (
            <div key={b.label} style={{ width: 300, textAlign: "center" }}>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, fontWeight: 700, color: b.red ? NBE_COLORS.red : NBE_COLORS.ink }}>
                {b.label}
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, color: NBE_COLORS.muted, marginTop: 4 }}>
                {b.sub}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 22,
            textAlign: "center",
            fontFamily: NBE_FONTS.mono,
            fontSize: 14,
            color: NBE_COLORS.muted,
            letterSpacing: 0.9,
          }}
        >
          SOURCE: AMZN Q3 2026 FORM 10-Q (FILED 2026-10-30, ACC 0001018724-26-000040) · $8.0B INVESTED IN ANTHROPIC Q3 2023–Q4 2025
        </div>
      </div>
    </GraphPaperDesk>
  );
};

/**
 * EP04 Chapter 1 — Cold Open (`CounterintuitiveNumberReveal` archetype, 2230f / 74.33s).
 * Beats: open_porch_drop (357f), number_reveal (596f), tollbooth_slam (1277f).
 *
 * Opening 0–5s launches immediately on moving daylight `broll_01_porch_box.mp4` + `Caveat` hook.
 * All numbers strictly verified against `data/ep04_sources.md` (AMZN FY25 10-K & Q3-26 10-Q).
 */
export const Ep04Ch01ColdOpen: React.FC = () => {
  const cueFree = wordCueLocal(CH01, B1, "free", 134);
  const cueShipping = wordCueLocal(CH01, B2, "shipping", 169);
  const cueAnthropic = wordCueLocal(CH01, B3, "Anthropic", 1053);

  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.42, durationFrames: 18 },
    { frame: 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 20 },
    { frame: Math.min(cueFree, 128), src: "audio/sfx/sfx_punch_hit.wav", volume: 0.36, durationFrames: 20 },
    { frame: 170, src: "audio/sfx/shutter-modern.wav", volume: 0.32, durationFrames: 16 },
    { frame: 326, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 20 },
    { frame: B2.startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 38 },
    { frame: B2.startFrame + 112, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 26 },
    { frame: B2.startFrame + Math.min(182, cueShipping + 12), src: "audio/sfx/sfx_cha_ching.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + 314, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 20 },
    { frame: B2.startFrame + 408, src: "audio/sfx/sub_drop.wav", volume: 0.4, durationFrames: 26 },
    { frame: B2.startFrame + 506, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.36, durationFrames: 20 },
    { frame: B3.startFrame + 4, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 28 },
    { frame: B3.startFrame + 266, src: "audio/sfx/sfx_card_slap.wav", volume: 0.38, durationFrames: 18 },
    { frame: B3.startFrame + 368, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.42, durationFrames: 22 },
    { frame: B3.startFrame + 392, src: "audio/sfx/chapter_sting.wav", volume: 0.32, durationFrames: 42 },
    { frame: B3.startFrame + 538, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.32, durationFrames: 26 },
    { frame: B3.startFrame + 757, src: "audio/sfx/metal_clank.wav", volume: 0.3, durationFrames: 20 },
    { frame: B3.startFrame + Math.min(995, cueAnthropic - 55), src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.38, durationFrames: 20 },
    { frame: B3.startFrame + 1184, src: "audio/sfx/seismic_impact.wav", volume: 0.42, durationFrames: 26 },
  ]);

  // Dramatic 0.55–0.65s pre-punchline silence dips before "Wait." and "Simple."
  const silenceDips = [
    { startFrame: B3.startFrame - 18, endFrame: B3.startFrame, fadeFrames: 5 },
    { startFrame: B3.startFrame + 245, endFrame: B3.startFrame + 263, fadeFrames: 5 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        sfxCues={sfxCues}
        silenceDips={silenceDips}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
      />

      {/* ==================== BEAT 1: OPEN_PORCH_DROP (0..357f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1.durationFrames}>
        {/* b1_0 (0..126f): Hero moving daylight snowy December porch drop + Caveat hook */}
        <Sequence from={0} durationInFrames={126}>
          <MultiAngleShotDirector durationFrames={126} entry="punch-zoom" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_01_porch_box.mp4"
              mode="fullbleed"
              startFrom={0}
              brightness={1.14}
              contrast={1.08}
              saturate={1.08}
            >
              <SafeKicker label="FORENSIC AUDIT // AMZN FY2025 10-K" tone="light" />
              <ColdOpenHookBanner />
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b1_1 (126..168f): Hard crimson contrast cut on "labeled free shipping" */}
        <Sequence from={126} durationInFrames={42}>
          <MultiAngleShotDirector durationFrames={42} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <CrimsonSlab>
              <SafeKicker label="CHECKOUT LABEL" tone="ink" />
              <div style={{ position: "absolute", left: 88, top: 290, maxWidth: 980 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 184,
                    fontWeight: 700,
                    lineHeight: 0.9,
                    color: "#FFFFFF",
                    letterSpacing: -3,
                    textShadow: "0 14px 36px rgba(17,17,17,0.3)",
                  }}
                >
                  “FREE”
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 94,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginTop: 8,
                    transform: "rotate(-2.2deg)",
                  }}
                >
                  Wait... who eats the bill?
                </div>
              </div>
              <PhotoCutout
                src="media/ep04/prime_box_cutout.png"
                x={1110}
                y={210}
                width={560}
                startFrame={0}
                rotationDeg={-5.5}
              />
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b1_2 (168..258f): Moving daylight freight truck */}
        <Sequence from={168} durationInFrames={90}>
          <MultiAngleShotDirector durationFrames={90} entry="desk-settle" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_02_delivery_van.mp4"
              mode="fullbleed"
              startFrom={15}
              brightness={1.06}
              contrast={1.08}
            >
              <SafeKicker label="AT CHECKOUT" tone="red" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <HeroMetricCard
                  tag="SHIPPING CHARGE PAID BY YOU"
                  sub="DELIVERY VAN TO YOUR FRONT DOOR"
                  accent="light"
                  width={620}
                >
                  $0.00
                </HeroMetricCard>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b1_3 (258..357f): Split phone shopping + obsidian assumption cross-out */}
        <Sequence from={258} durationInFrames={99}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_06_phone_shop.mp4"
            mode="split"
            side="right"
            startFrom={15}
            markerNote="looks free..."
          >
            <InkSlab>
              <SafeKicker label="COMMON ASSUMPTION" tone="red" left={64} top={96} />
              <div
                style={{
                  position: "absolute",
                  left: 64,
                  right: 64,
                  top: 320,
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.red, letterSpacing: 2 }}>
                  SO NATURALLY, YOU THINK:
                </div>
                <div>
                  <RedPenWrap
                    mode="x-strike"
                    startFrame={58}
                    durationFrames={14}
                    strokeWidth={6.5}
                    padX={12}
                    padY={8}
                  >
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 40,
                        fontWeight: 700,
                        color: "#FFFFFF",
                        letterSpacing: 1.5,
                        whiteSpace: "nowrap",
                      }}
                    >
                      AMAZON EATS THE BILL
                    </span>
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 64,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    opacity: 0.9,
                    lineHeight: 1.0,
                    marginTop: 12,
                  }}
                >
                  Open the 10-K. Watch the math break.
                </div>
              </div>
            </InkSlab>
          </SplitFootageDesk>
        </Sequence>
      </Sequence>

      {/* ==================== BEAT 2: NUMBER_REVEAL (357..953f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
        {/* b2_0 (0..110f): Graph paper 10-K ledger reveal */}
        <Sequence from={0} durationInFrames={110}>
          <MultiAngleShotDirector durationFrames={110} entry="drop-up" fromScale={1.0} toScale={1.03}>
            <GraphPaperDesk>
              <SafeKicker label="PRIMARY FILING · SEC EDGAR" tone="ink" />
              <ThermalReceipt
                header="AMAZON.COM, INC."
                subHeader="FY2025 FORM 10-K · ACC 0001018724-26-000004"
                items={[
                  { label: "Period Ended", price: "DEC 31, 2025" },
                  { label: "Filed With SEC", price: "FEB 06, 2026" },
                  { label: "Total Net Sales", price: "$716.92B" },
                  { label: "Shipping Costs", price: "???.?B" },
                  { label: "Operating Income", price: "??.?B" },
                ]}
                footer="AUDITED LINE ITEMS ONLY"
                printStartFrame={0}
                framesPerLine={11}
                x={120}
                y={190}
                width={760}
                rotationDeg={-1.8}
              />
              <PhotoCutout
                src="media/ep04/prime_box_cutout.png"
                x={1080}
                y={220}
                width={580}
                startFrame={8}
                rotationDeg={4.5}
              />
              <div
                style={{
                  position: "absolute",
                  left: 1020,
                  bottom: 120,
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 64,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                  transform: "rotate(-2.2deg)",
                }}
              >
                Rip open two numbers →
              </div>
            </GraphPaperDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b2_1 (110..169f): Crimson reset card */}
        <Sequence from={110} durationInFrames={59}>
          <MultiAngleShotDirector durationFrames={59} entry="whip-right" fromScale={1.0} toScale={1.05}>
            <CrimsonSlab>
              <SafeKicker label="FY2025 FORM 10-K" tone="ink" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 40 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 128,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    letterSpacing: -2,
                    textAlign: "center",
                    lineHeight: 0.96,
                  }}
                >
                  TWO GIANT NUMBERS
                </div>
                <div
                  style={{
                    marginTop: 22,
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 82,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    transform: "rotate(-2deg)",
                  }}
                >
                  side by side
                </div>
              </AbsoluteFill>
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b2_2 (169..271f): Fullbleed taping box + $102.7B shipping costs */}
        <Sequence from={169} durationInFrames={102}>
          <MultiAngleShotDirector durationFrames={102} entry="desk-settle" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_04_taping_box.mp4"
              mode="fullbleed"
              startFrom={10}
              brightness={1.08}
              contrast={1.08}
            >
              <SafeKicker label="AMZN FY2025 10-K · SHIPPING COSTS" tone="red" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <HeroMetricCard
                  tag="FY25 SHIPPING COSTS ALONE"
                  sub="UP FROM $95.8B IN FY24 · FORM 10-K"
                  accent="light"
                  width={680}
                >
                  <RedPenWrap mode="circle" startFrame={32} durationFrames={14} strokeWidth={5.5} padX={18} padY={6}>
                    <AnimatedNumberRoll
                      to={102.7}
                      from={40}
                      startFrame={6}
                      durationFrames={28}
                      prefix="$"
                      suffix="B"
                      decimals={1}
                    />
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b2_3 (271..408f): Split conveyor + $211.8B combined logistics */}
        <Sequence from={271} durationInFrames={137}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_03_conveyor.mp4"
            mode="split"
            side="left"
            startFrom={10}
            markerNote="moving boxes"
          >
            <GraphPaperDesk>
              <SafeKicker label="ADD FULFILLMENT OPEX" tone="ink" left={60} top={96} />
              <div
                style={{
                  position: "absolute",
                  left: 60,
                  right: 60,
                  top: 230,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "36px 40px",
                  boxShadow: "0 24px 50px rgba(17,17,17,0.16)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    color: NBE_COLORS.ink,
                    paddingBottom: 18,
                    borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`,
                  }}
                >
                  <span>Shipping costs</span>
                  <strong>$102.7B</strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    color: NBE_COLORS.ink,
                    padding: "20px 0",
                    borderBottom: `4px solid ${NBE_COLORS.ink}`,
                  }}
                >
                  <span>+ Fulfillment opex</span>
                  <strong>$109.1B</strong>
                </div>
                <div
                  style={{
                    marginTop: 28,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: NBE_COLORS.red,
                  }}
                >
                  COMBINED FY25 BOX-MOVING BILL
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 118,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    lineHeight: 0.94,
                  }}
                >
                  <RedPenWrap mode="underline" startFrame={64} durationFrames={14} strokeWidth={6} padX={6} padY={6}>
                    <AnimatedNumberRoll
                      to={211.8}
                      from={102.7}
                      startFrame={36}
                      durationFrames={28}
                      prefix="$"
                      suffix="B"
                      decimals={1}
                    />
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    marginTop: 24,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 14,
                    color: NBE_COLORS.muted,
                  }}
                >
                  $102.7B + $109.074B = $211.774B · AMZN FY25 10-K
                </div>
              </div>
            </GraphPaperDesk>
          </SplitFootageDesk>
        </Sequence>

        {/* b2_4 (408..497f): Obsidian pivot into Operating Profit */}
        <Sequence from={408} durationInFrames={89}>
          <MultiAngleShotDirector durationFrames={89} entry="punch-zoom" fromScale={1.0} toScale={1.04}>
            <InkSlab>
              <SafeKicker label="THAT EXACT SAME YEAR" tone="red" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 40 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 64,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    textAlign: "center",
                  }}
                >
                  Yet Amazon still generated...
                </div>
                <div
                  style={{
                    marginTop: 26,
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 148,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    letterSpacing: -2,
                  }}
                >
                  <AnimatedNumberRoll
                    to={79.98}
                    from={0}
                    startFrame={34}
                    durationFrames={34}
                    prefix="$"
                    suffix="B"
                    decimals={2}
                  />
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: 3,
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  FY25 OPERATING PROFIT (11.2% MARGIN)
                </div>
              </AbsoluteFill>
            </InkSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b2_5 (497..596f): Graph paper MarkerChart comparing logistics vs profit */}
        <Sequence from={497} durationInFrames={99}>
          <MultiAngleShotDirector durationFrames={99} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <GraphPaperDesk>
              <SafeKicker label="COST OF MOVING BOXES VS. PROFIT" tone="ink" />
              <MarkerChart
                title="FY2025: Logistics Bill vs. Operating Profit"
                subtitle="AMZN FY2025 FORM 10-K ($ BILLIONS) · OPERATING INCOME BASIS"
                data={[
                  { label: "Shipping", value: 102.7, displayValue: "$102.7B" },
                  { label: "Ship + Fulfill", value: 211.8, displayValue: "$211.8B" },
                  { label: "Operating Profit", value: 80.0, displayValue: "$80.0B", isRed: true },
                ]}
                maxValue={270}
                startFrame={0}
                x={140}
                y={180}
                width={1160}
                height={700}
                seed={41}
              />
              <div style={{ position: "absolute", right: 110, top: 310, width: 470 }}>
                <HeroMetricCard
                  tag="SHIPPING ÷ OP INCOME"
                  sub="MORE THAN ALL PROFIT COMBINED"
                  accent="red"
                  width={470}
                  startFrame={16}
                >
                  1.28×
                </HeroMetricCard>
              </div>
              <NonOpCaveatBadge left={88} bottom={42} />
            </GraphPaperDesk>
          </MultiAngleShotDirector>
        </Sequence>
      </Sequence>

      {/* ==================== BEAT 3: TOLLBOOTH_SLAM (953..2230f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
        {/* b3_0 (0..138f): Crimson 1.28x ratio slam right on "Wait." */}
        <Sequence from={0} durationInFrames={138}>
          <MultiAngleShotDirector durationFrames={138} entry="punch-zoom" fromScale={1.0} toScale={1.045}>
            <CrimsonSlab>
              <SafeKicker label="WAIT. DO THE MATH." tone="ink" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 32 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 248,
                    fontWeight: 700,
                    lineHeight: 0.88,
                    color: "#FFFFFF",
                    letterSpacing: -5,
                    textShadow: "0 18px 40px rgba(17,17,17,0.34)",
                  }}
                >
                  <AnimatedNumberRoll
                    to={1.28}
                    from={0.5}
                    startFrame={20}
                    durationFrames={26}
                    suffix="×"
                    decimals={2}
                  />
                </div>
                <div
                  style={{
                    marginTop: 24,
                    backgroundColor: NBE_COLORS.ink,
                    color: "#FFFFFF",
                    padding: "14px 32px",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 1.8,
                    boxShadow: "0 16px 34px rgba(17,17,17,0.32)",
                  }}
                >
                  $102.7B SHIPPING ÷ $79.98B OPERATING PROFIT
                </div>
                <div
                  style={{
                    marginTop: 24,
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 66,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    transform: "rotate(-1.5deg)",
                  }}
                >
                  just delivering supposedly “free” packages
                </div>
              </AbsoluteFill>
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_1 (138..264f): Fullbleed warehouse aisle + still printed $80B */}
        <Sequence from={138} durationInFrames={126}>
          <MultiAngleShotDirector durationFrames={126} entry="desk-settle" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_05_warehouse_aisle.mp4"
              mode="fullbleed"
              startFrom={12}
              brightness={1.06}
              contrast={1.08}
            >
              <SafeKicker label="FY2025 OPERATING INCOME" tone="light" />
              <div style={{ position: "absolute", left: 88, bottom: 96 }}>
                <HeroMetricCard
                  tag="STILL PRINTED IN FY2025"
                  sub="$79.975B AUDITED OPERATING PROFIT (11.2%)"
                  accent="red"
                  width={680}
                >
                  ~$80B
                </HeroMetricCard>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_2 (264..388f): Obsidian ink "SIMPLE. NOT THE BUSINESS — IT IS THE BAIT." */}
        <Sequence from={264} durationInFrames={124}>
          <MultiAngleShotDirector durationFrames={124} entry="whip-left" fromScale={1.0} toScale={1.04}>
            <InkSlab>
              <SafeKicker label="SIMPLE." tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 290,
                  width: 960,
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, color: "rgba(255,255,255,0.75)", letterSpacing: 2 }}>
                  THE BROWN BOX ON YOUR PORCH IS:
                </div>
                <div>
                  <RedPenWrap mode="x-strike" startFrame={44} durationFrames={12} strokeWidth={6.5} padX={14} padY={8}>
                    <span
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 42,
                        fontWeight: 700,
                        color: "#FFFFFF",
                        letterSpacing: 1.8,
                        whiteSpace: "nowrap",
                      }}
                    >
                      NOT THE BUSINESS
                    </span>
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 138,
                    fontWeight: 700,
                    lineHeight: 0.92,
                    color: "#FFFFFF",
                    transform: "rotate(-2.4deg)",
                    marginTop: 14,
                    opacity: 1,
                  }}
                >
                  It is the bait.
                </div>
              </div>
              <PhotoCutout
                src="media/ep04/prime_box_cutout.png"
                x={1110}
                y={220}
                width={580}
                startFrame={4}
                rotationDeg={5.5}
              />
            </InkSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_3 (388..532f): Bright Studio 3D PrimeTollDiorama (box_toll) */}
        <Sequence from={388} durationInFrames={144}>
          <PrimeTollDiorama
            width={1920}
            height={1080}
            mode="box_toll"
            title="THE HIDDEN TOLLBOOTH ENGINE"
            subtitle="AMZN FY2025 FORM 10-K  ·  Q3 2026 FORM 10-Q"
            startFrame={0}
            sweepDurationFrames={144}
            showCallouts
          />
        </Sequence>

        {/* b3_4 (532..672f): Fullbleed ad laptop + megaphone cutout + $78.5B Ad run-rate */}
        <Sequence from={532} durationInFrames={140}>
          <MultiAngleShotDirector durationFrames={140} entry="desk-settle" fromScale={1.0} toScale={1.05}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_08_ad_laptop.mp4"
              mode="fullbleed"
              startFrom={8}
              brightness={1.05}
              contrast={1.1}
            >
              <SafeKicker label="Q3 2026 FORM 10-Q · ADVERTISING SERVICES" tone="red" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <HeroMetricCard
                  tag="Q3-26 ANNUALIZED AD RUN-RATE"
                  sub="$19.637B × 4 = $78.548B (+10.9% YoY)"
                  accent="light"
                  width={690}
                >
                  <RedPenWrap mode="circle" startFrame={28} durationFrames={14} strokeWidth={5.5} padX={18} padY={6}>
                    <AnimatedNumberRoll
                      to={78.5}
                      from={46.9}
                      startFrame={4}
                      durationFrames={26}
                      prefix="$"
                      suffix="B"
                      decimals={1}
                    />
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep04/ad_megaphone_cutout.png"
                x={1150}
                y={220}
                width={520}
                startFrame={6}
                rotationDeg={-6}
              />
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_5 (672..755f): Fullbleed small business seller desk + 3P tollbooth */}
        <Sequence from={672} durationInFrames={83}>
          <MultiAngleShotDirector durationFrames={83} entry="whip-right" fromScale={1.0} toScale={1.045}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_09_small_biz.mp4"
              mode="fullbleed"
              startFrom={12}
              brightness={1.06}
              contrast={1.08}
            >
              <SafeKicker label="THIRD-PARTY SELLER TOLLBOOTH" tone="ink" />
              <div style={{ position: "absolute", left: 88, bottom: 92 }}>
                <HeroMetricCard
                  tag="FY25 3P SELLER SERVICES"
                  sub="Q3-26: 3P + ADS = $66.1B (96.6% OF ONLINE STORES)"
                  accent="red"
                  width={760}
                >
                  $172.2B
                </HeroMetricCard>
              </div>
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_6 (755..849f): Crimson Accounting Rule #1 divider */}
        <Sequence from={755} durationInFrames={94}>
          <MultiAngleShotDirector durationFrames={94} entry="punch-zoom" fromScale={1.0} toScale={1.04}>
            <CrimsonSlab>
              <SafeKicker label="BEFORE WE DIVE IN" tone="ink" />
              <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 28 }}>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: "4px solid #FFFFFF",
                    padding: "12px 28px",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: 3,
                    color: "#FFFFFF",
                    transform: "rotate(-1.8deg)",
                  }}
                >
                  FORENSIC DISCLOSURE
                </div>
                <div
                  style={{
                    marginTop: 24,
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 132,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    letterSpacing: -2,
                  }}
                >
                  ONE ACCOUNTING RULE
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.92)",
                  }}
                >
                  CHECK THE Q3 2026 FORM 10-Q BEFORE COMPARING PROFITS
                </div>
              </AbsoluteFill>
            </CrimsonSlab>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_7 (849..962f): Split cash bills + Net Income non-op adjustment ledger */}
        <Sequence from={849} durationInFrames={113}>
          <SplitFootageDesk
            src="media/ep04/broll/broll_11_card_cash.mp4"
            mode="split"
            side="right"
            startFrom={15}
            markerNote="non-op gains"
          >
            <GraphPaperDesk>
              <SafeKicker label="Q3 2026 10-Q · 9M26 CHECK" tone="ink" left={60} top={96} />
              <div
                style={{
                  position: "absolute",
                  left: 60,
                  right: 60,
                  top: 235,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "38px 40px",
                  boxShadow: "0 24px 50px rgba(17,17,17,0.16)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, color: NBE_COLORS.red, letterSpacing: 2 }}>
                  9M26 HEADLINE NET INCOME
                </div>
                <div style={{ marginTop: 12 }}>
                  <RedPenWrap mode="x-strike" startFrame={34} durationFrames={12} strokeWidth={5.5} padX={10} padY={4}>
                    <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink, whiteSpace: "nowrap" }}>
                      $113.6B NET INCOME
                    </span>
                  </RedPenWrap>
                </div>
                <div style={{ borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`, margin: "28px 0" }} />
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, color: NBE_COLORS.ink, fontWeight: 700 }}>
                  Includes non-operating “Other income”:
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 98, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 6 }}>
                  +$68.4B
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, color: NBE_COLORS.muted, marginTop: 12 }}>
                  Incl. Anthropic preferred/convertible valuation gains
                </div>
              </div>
            </GraphPaperDesk>
          </SplitFootageDesk>
        </Sequence>

        {/* b3_8 (962..1080f): Dedicated Anthropic caveat chart card */}
        <Sequence from={962} durationInFrames={118}>
          <MultiAngleShotDirector durationFrames={118} entry="drop-up" fromScale={1.0} toScale={1.025}>
            <AnthropicCaveatCard />
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_9 (1080..1178f): Fullbleed highway delivery truck reaffirming Operating Income */}
        <Sequence from={1080} durationInFrames={98}>
          <MultiAngleShotDirector durationFrames={98} entry="desk-settle" fromScale={1.0} toScale={1.045}>
            <SplitFootageDesk
              src="media/ep04/broll/broll_02_delivery_van.mp4"
              mode="fullbleed"
              startFrom={60}
              brightness={1.06}
              contrast={1.08}
            >
              <SafeKicker label="ZERO NON-OP NOISE · ZERO STOCK PICKS" tone="ink" />
              <div style={{ position: "absolute", left: 88, bottom: 112 }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 92,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    textShadow: "0 8px 26px rgba(17,17,17,0.7)",
                    transform: "rotate(-1.8deg)",
                  }}
                >
                  Pure operating economics.
                </div>
              </div>
              <NonOpCaveatBadge left={88} bottom={42} dark />
            </SplitFootageDesk>
          </MultiAngleShotDirector>
        </Sequence>

        {/* b3_10 (1178..1277f): Obsidian finale stamp locking Operating Income */}
        <Sequence from={1178} durationInFrames={99}>
          <MultiAngleShotDirector durationFrames={99} entry="punch-zoom" fromScale={1.0} toScale={1.03}>
            <InkSlab>
              <SafeKicker label="FORENSIC AUDIT LOCK" tone="red" />
              <ForensicStamp
                topLabel="LOCKED METRIC  ·  AMZN 10-K & 10-Q"
                text="OPERATING INCOME"
                subLabel="FY25: $79.98B  ·  9M26: $79.39B  ·  EXCL. ANTHROPIC NON-OP"
                startFrame={6}
                x={420}
                y={340}
                width={1080}
                rotationDeg={-3.2}
                color={NBE_COLORS.red}
              />
              <NonOpCaveatBadge left={330} bottom={72} dark />
            </InkSlab>
          </MultiAngleShotDirector>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
