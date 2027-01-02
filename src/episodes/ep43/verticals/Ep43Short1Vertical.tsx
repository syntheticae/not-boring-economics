import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { NetworkEquilibriumBoard } from "../../../components/nbe/NetworkEquilibriumBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp43Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp43Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..106 (106f)
const B2 = getVBeat(CLIP, "b02_katy_shock"); // 106..391 (285f)
const B3 = getVBeat(CLIP, "b03_braess_math"); // 391..856 (465f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 856..1021 (165f)

// Beat 1 (106f): Hook — "How do you pay for 26 Houston lanes yet stay trapped?"
const B1_S0_DUR = B1.durationFrames; // 106f: 0..106 (ep43_ch01_wide_freeway + red_sedan_cutout)

// Beat 2 (285f): Katy Shock — $2.8B widening -> TranStar growth & fresh driving -> PM commutes +55% longer
const B2_S0_DUR = 98; // 106..204 (ep43_ch01_freeway_jam + TranStar floating stat chart)
const B2_S1_DUR = 98; // 204..302 (cream VerticalForensicSlab $2.8B / +55% PM + growth/induced demand)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 89f: 302..391 (ink EditorialBarChart +28% / +77% / +221%)

// Beat 3 (465f): Braess Math — 0 new cars -> balanced 65m routes -> HERO NetworkEquilibriumBoard -> dominant 40m < 45m
const B3_S0_DUR = 117; // 391..508 (ep43_ch02_elevated_viaduct + steel_watch_cutout)
const B3_S1_DUR = 126; // 508..634 (cream MarkerSplitBar 65 min balanced split: 20m bridge + 45m bypass)
const B3_S2_DUR = 146; // 634..780 (cream HERO native unscaled NetworkEquilibriumBoard width={760} compact="vertical" at top: 368)
const B3_S3_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR; // 76f: 780..856 (ink SplitFlapCounterNBE 40m < 45m -> 80m)

// Beat 4 (165f): Loop Turn — Every trip jumps to 80m, yet cities bet billions on wider concrete -> seamless loop (0 promo)
const B4_S0_DUR = 88; // 856..944 (ep43_ch02_topdown_interchange + ep43_highway_barricade_cutout)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 77f: 944..1021 (crimson settled loop payoff slab)

/**
 * Strictly disjoint Short 1 B-roll pool (4 unique clips, 1 mount each, zero overlap with Short 2):
 * B1_S0(106, ch01_wide_freeway) + B2_S0(98, ch01_freeway_jam)
 * + B3_S0(117, ch02_elevated_viaduct) + B4_S0(88, ch02_topdown_interchange)
 * = 409f (40.1% of 1021f).
 */
export const brollDurationFrames = 409;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 298). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={298} />
  </div>
);

export const Ep43Short1Vertical: React.FC = () => {
  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: b2S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b2S2Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 18 },
    { frame: b3S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 18 },
    { frame: b3S2Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 32, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S3Start + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 370, endFrame: 386, fadeFrames: 4 },
          { startFrame: 835, endFrame: 850, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..106) — Daylight full-bleed 26-lane freeway hook */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch01_wide_freeway.mp4"
          kicker="HOUSTON I-10 · TXDOT / TRANSTAR"
          headline="26 LANES · $2.8B"
          markerSub="Widest freeway — still jammed."
          startFrom={12}
          objectPosition="50% 50%"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_sedan_cutout.png"
            label="26 TOTAL LANES"
            sublabel="16–18 main + managed & frontage"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
            seed={431}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 2: b02_katy_shock (106..391) — Katy Freeway jam + VerticalForensicSlab + Houston growth check */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch01_freeway_jam.mp4"
          kicker="KATY FREEWAY (I-10 W) · DONE 2008"
          headline="$2.8B WIDENING"
          markerSub="Post-2008 relief quickly vanished."
          startFrom={0}
          objectPosition="50% 45%"
          durationFrames={B2_S0_DUR}
          brightness={1.05}
        >
          <BrollFloatingStatChartNBE
            title="HOUSTON TRANSTAR (2011–14)"
            unitLabel="POST-2008"
            bars={[
              { label: "AM Commute Delay", value: 30, displayValue: "+30% (+25m)" },
              { label: "PM Commute Delay", value: 55, displayValue: "+55% (+23m)", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-28}
            durationFrames={B2_S0_DUR + 56}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="cream"
            eyebrow="TXDOT / HOUSTON TRANSTAR"
            title="$2.8B · +55% PM"
            sub="Rapid growth & fresh driving refilled every lane"
            sourceRight="TRANSTAR · RICE KINDER"
            rows={[
              { label: "Katy I-10 Scope (2008)", value: "$2.8B · 26 LANES" },
              { label: "AM Commutes (2011–14)", value: "+30% (+25 MIN)" },
              { label: "PM Commutes (2011–14)", value: "+55% (+23 MIN)", accent: true },
            ]}
            footer="TRANSTAR (2011–14) · RICE KINDER INSTITUTE / FHWA-TTI (1993–2017)"
            bottomCallout={{
              label: "GROWTH + INDUCED DEMAND",
              note: "Houston pop +77% & newly induced trips refilled added lanes",
              metric: "+55% PM",
            }}
          >
            <SafeEvidenceStrip badge="KATY FREEWAY RECEIPT" sourceRight="TXDOT · TRANSTAR" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="HOUSTON GROWTH VS. DELAY" sourceRight="RICE KINDER · TTI" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
            <EditorialBarChart
              title="HOUSTON *GROWTH* VS. DELAY"
              subtitle="FHWA / TTI Metro Audit (1993–2017 · 100-City Study)"
              rows={[
                { label: "LANE-MILES", value: 28, displayValue: "+28%", note: "Road build" },
                { label: "POPULATION", value: 77, displayValue: "+77%", note: "Metro boom" },
                { label: "PEAK DELAY", value: 221, displayValue: "+221%", isRed: true, note: "3x surge" },
              ]}
              maxValue={240}
              surface="ink"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={510}
              startFrame={-12}
              rowStaggerFrames={4}
              barDurationFrames={12}
              seed={432}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/red_sedan_cutout.png"
            tag="ELASTIC DEMAND + GROWTH"
            caption="Rice Kinder / FHWA-TTI: Houston population grew 77%, while peak congestion delay surged 221%."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="RICE KINDER"
            text="FHWA/TTI (1993–2017) · TranStar (2011–14)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 3: b03_braess_math (391..856) — Braess Paradox + HERO native unscaled NetworkEquilibriumBoard */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch02_elevated_viaduct.mp4"
          kicker="DIETRICH BRAESS · 1968 PARADOX"
          headline="0 NEW CARS"
          markerSub="Adding a road can slow everyone."
          startFrom={10}
          objectPosition="50% 45%"
          durationFrames={B3_S0_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/steel_watch_cutout.png"
            label="SELFISH ROUTING"
            sublabel="Nash equilibrium beats intuition!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
            seed={433}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="BASELINE: 2 BALANCED ROUTES" sourceRight="BRAESS '68 / '05" />
            <MarkerSplitBar
              title="*65 MIN* BALANCED SPLIT"
              subtitle="4,000 drivers split evenly across two identical routes"
              segments={[
                { label: "UPPER ROUTE (2,000)", value: 50, displayValue: "65 MIN" },
                { label: "LOWER ROUTE (2,000)", value: 50, displayValue: "65 MIN", isRed: true },
              ]}
              surface="cream"
              x={SAFE_9X16.left + 8}
              y={376}
              width={SAFE_9X16.width - 16}
              height={348}
              startFrame={-10}
              seed={434}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 754,
                width: SAFE_9X16.width - 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "18px 22px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: NBE_COLORS.red,
                }}
              >
                4,000-DRIVER MODEL · EACH ROUTE = 2 LEGS
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginTop: 10,
                  borderBottom: "1.5px dashed rgba(17,17,17,0.22)",
                  paddingBottom: 8,
                }}
              >
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Narrow Bridge (T / 100 at 2,000 cars)
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                  }}
                >
                  20 MIN
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Steady Bypass (Fixed) → Total Trip
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: NBE_COLORS.ink }}>
                  45m → 65m
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ep43_traffic_signal_cutout.png"
              tag="BALANCED USER EQUILIBRIUM"
              caption="At 2,000 cars per route, every driver pairs a 20m bridge with a 45m bypass for a 65-minute trip."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="BRAESS 1968"
              text="Braess, Nagurney & Wakolbinger (2005)"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 2: HERO Native Unscaled NetworkEquilibriumBoard width={760} compact="vertical" at top: 368 (ZERO CSS scale!) */}
      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="BRAESS EQUILIBRIUM BOARD" sourceRight="BRAESS · JACM '02" />
            <MotionHold seed={435}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 28,
                  top: 368,
                  width: 760,
                }}
              >
                <NetworkEquilibriumBoard
                  width={760}
                  compact="vertical"
                  startFrame={-18}
                  shortcutRevealFrame={48}
                  stampFrame={54}
                  sourceTag="BRAESS (1968 / 2005) · ROUGHGARDEN & TARDOS (2002)"
                  modelBadge="NASH COLLAPSE"
                  headline="ONE SHORTCUT → +15 MIN SLOWER"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="PRICE OF ANARCHY"
              text="40m < 45m · 80 / 65 = 1.23x · 0 new cars"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="DOMINANT SELFISH ROUTING" sourceRight="40m < 45m EACH LEG" />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 38,
              top: 394,
              display: "flex",
              flexDirection: "column",
              gap: 34,
            }}
          >
            <SplitFlapCounterNBE
              label="EVERY DRIVER PICKS BOTH BRIDGES"
              fromValue="45m BYPASS"
              toValue="40m < 45m LEG"
              flipFrame={4}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={58}
            />
            <SplitFlapCounterNBE
              label="ALL 4,000 DRIVERS LOCKED IN JAM"
              fromValue="65 MIN TRIP"
              toValue="80 MIN (+15m)"
              flipFrame={12}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={58}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 856,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#14161C",
              border: "2.5px solid rgba(250,250,247,0.3)",
              borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
              padding: "16px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: NBE_SURFACES.ink.accentText,
              }}
            >
              BRAESS&apos;S PARADOX · PRICE OF ANARCHY = 1.23x
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.body,
                fontSize: 20,
                fontWeight: 600,
                color: "#FAFAF7",
                marginTop: 8,
                lineHeight: 1.3,
              }}
            >
              With zero new cars, every driver rationally takes 40m &lt; 45m on both bridges — pushing all 4,000 trips to 80 minutes.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/ep43_highway_barricade_cutout.png"
            tag="WORSE FOR EVERY DRIVER"
            caption="Roughgarden & Tardos (2002): Selfish routing can add up to 33.3% extra delay on linear networks."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="BRAESS · JACM"
            text="80 / 65 = 1.23x (+23.1%) · 0 New Cars"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: b04_loop_turn (856..1021) — Seamless loop into b01_hook (ZERO promo outro!) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep43/broll/ep43_ch02_topdown_interchange.mp4"
          kicker="BRAESS PARADOX · ZERO NEW CARS"
          headline="65m → 80m"
          markerSub="Every trip slowed by 15 minutes."
          startFrom={0}
          objectPosition="50% 50%"
          durationFrames={B4_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ep43_highway_barricade_cutout.png"
            label="CONCRETE TRAP"
            sublabel="Wider unpriced roads refill fast!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B4_S0_DUR + 24}
            seed={436}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-14}
            surface="crimson"
            eyebrow="UNPRICED CONCRETE PARADOX"
            title="65m → 80m"
            sub="More asphalt alone never fixes selfish bottlenecks"
            sourceRight="BRAESS '68 · TRANSTAR"
            rows={[
              { label: "Katy Freeway (26 Lanes)", value: "$2.8B · +55% PM", accent: true },
              { label: "Braess 4,000-Car Board", value: "65 MIN → 80 MIN" },
              { label: "New Cars Needed for Jam", value: "ZERO (1.23x PoA)", accent: true },
            ]}
            footer="BRAESS (1968 / 2005) · TXDOT / HOUSTON TRANSTAR (2011–14)"
            bottomCallout={{
              label: "WHY WIDENING BACKFIRES",
              note: "Cities still bet billions on wider concrete — yet rush hour stays trapped",
              metric: "$2.8B",
            }}
          >
            <SafeEvidenceStrip badge="ZERO NEW CARS · +15m SLOWER" sourceRight="BRAESS · TRANSTAR" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
