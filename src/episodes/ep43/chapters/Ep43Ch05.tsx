import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { InterchangeBottleneckDiorama } from "../components/InterchangeBottleneckDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp43Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH05 = getEp43Chapter("ch05");
const B1 = getBeat(CH05, "b01_diorama"); // 0..554 (554f) — SINGLE CONTINUOUS 3D HERO MOUNT (360f <= 360f)
const B2 = getBeat(CH05, "b02_common_pool_trap"); // 554..1141 (587f)
const B3 = getBeat(CH05, "b03_vickrey_insight"); // 1141..1567 (426f)
const B4 = getBeat(CH05, "b04_tax_switching"); // 1567..2234 (667f)

/** Beat 1 (554f): Strictly 1 continuous ThreeCanvas mount (360f <= 360f) + 194f B-roll tail (with mid-shot overlay swap at f94). */
const DIORAMA_3D_FRAMES = 360;
const B1_TAIL_BROLL_DUR = B1.durationFrames - DIORAMA_3D_FRAMES; // 194f

/** Beat 2 (587f): B2_S0 overpass_merge (140f) + sliceSubShots(447f, 135) -> [112, 112, 112, 111]. */
const B2_BROLL_DUR = 140;
const S2 = sliceSubShots({ ...B2, durationFrames: B2.durationFrames - B2_BROLL_DUR }, 135);

/** Beat 3 (426f): B3_S0 interstate_flow (135f) + sliceSubShots(291f, 135) -> [97, 97, 97]. */
const B3_BROLL_DUR = 135;
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - B3_BROLL_DUR }, 135);

/** Beat 4 (667f): B4_S0 commuter_train (145f) + sliceSubShots(522f, 135) -> [131, 131, 130, 130]. */
const B4_BROLL_DUR = 145;
const S4 = sliceSubShots({ ...B4, durationFrames: B4.durationFrames - B4_BROLL_DUR }, 135);

/**
 * 4 unique disjoint Ch05 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch04 or Ch06:
 * B1_TAIL(194, ep43_ch02_topdown_interchange) + B2_S0(140, ep43_ch05_overpass_merge)
 * + B3_S0(135, ep43_ch03_interstate_flow) + B4_S0(145, ep43_ch05_commuter_train)
 * = 614f (27.5% of 2234f).
 */
export const brollDurationFrames = 614;

/** Keep DioramaEditorialLayer spidol arrows clear of top banner and center 3D interchange decks & right revenue tower. */
const INTERCHANGE_AVOID_RECTS = [
  { x: 44, y: 26, w: 1220, h: 152 },
  { x: 1120, y: 310, w: 260, h: 310 },
];

/** Build phase-aware editorial overlay (unpriced jam f0..164 vs priced Vickrey flow f165..360; ZERO stray markers or orphaned arrows). */
function buildDioramaEditorial(
  isPricedPhase: boolean,
): Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> {
  return {
    showLedgerGrid: true,
    avoidRects: INTERCHANGE_AVOID_RECTS,
    notes: [
      {
        badge: "STAGE 01 · UNPRICED APPROACH",
        text: "Wider outer lanes still jam\nbehind the fixed downtown neck!",
        x: 74,
        y: 654,
        arrowStartX: 438,
        arrowStartY: 706,
        targetX: 732,
        targetY: 505,
        curveOffset: 24,
        startFrame: -18,
        endFrame: 154,
        fontSize: 32,
        rotationDeg: -1.0,
        maxWidth: 382,
        seed: 4351,
      },
      {
        badge: "STAGE 02 · VICKREY TOLL ACTIVE",
        text: "Peak pricing clears the throat\nand recycles coins into transit!",
        x: 74,
        y: 654,
        arrowStartX: 442,
        arrowStartY: 706,
        targetX: 910,
        targetY: 468,
        curveOffset: 26,
        startFrame: 158,
        endFrame: 360,
        fontSize: 32,
        rotationDeg: -1.0,
        maxWidth: 386,
        seed: 4352,
      },
    ],
    stickers: [
      {
        src: "media/nbe/ep43_traffic_signal_cutout.png",
        label: "UNPRICED SPILLBACK",
        sublabel: "Queue spills into wide lanes!",
        position: "top-right",
        startFrame: -14,
        durationFrames: 176,
        stickerSize: 150,
        accent: "red",
        seed: 4356,
      },
      {
        src: "media/nbe/tollgate_booth_cutout.png",
        label: "VICKREY MARGINAL TOLL",
        sublabel: "Swaps wait time for cash!",
        position: "top-right",
        startFrame: 162,
        durationFrames: 204,
        stickerSize: 150,
        accent: "ink",
        seed: 4357,
      },
    ],
    miniChart: isPricedPhase
      ? {
          title: "VICKREY TOLL · FREE-FLOW STATE",
          unitLabel: "PRICED THROAT",
          bars: [
            { label: "Peak Volume Load", value: 78, displayValue: "-22% Cars" },
            { label: "Throat Speed Band", value: 86, displayValue: "45-65 km/h" },
            { label: "Transit Capital Yield", value: 94, displayValue: "Reinvested", isRed: true },
          ],
          position: "bottom-right",
          tone: "paper",
          startFrame: -12,
          durationFrames: 380,
          width: 462,
        }
      : {
          title: "UNPRICED BOTTLENECK · QUEUE STATE",
          unitLabel: "$0 STICKER",
          bars: [
            { label: "Approach Lane Load", value: 96, displayValue: "Overload", isRed: true },
            { label: "Bottleneck Speed", value: 18, displayValue: "Crawl", isRed: true },
            { label: "Transit Revenue", value: 4, displayValue: "$0" },
          ],
          position: "bottom-right",
          tone: "paper",
          startFrame: -12,
          durationFrames: 380,
          width: 462,
        },
    stamp: {
      topLabel: "WILLIAM VICKREY · 1963 / 1969 AER · 1996 NOBEL PRIZE",
      text: "PRICE THE NECK",
      subLabel: "DON'T POUR CONCRETE BEHIND A FIXED EXIT",
      x: 676,
      y: 862,
      width: 568,
      rotationDeg: -1.0,
      startFrame: 278,
      endFrame: 360,
    },
  };
}

export const Ep43Ch05: React.FC = () => {
  const frame = useCurrentFrame();
  const isPricedPhase = frame - B1.startFrame >= 165;
  const dioramaEditorial = buildDioramaEditorial(isPricedPhase);

  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + 24, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.17, durationFrames: 18 },
    { frame: B1.startFrame + 165, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B1.startFrame + 278, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + DIORAMA_3D_FRAMES + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + B2_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + S2[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + S3[1].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[1].startFrame + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[3].startFrame + 18, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH05.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_diorama (0..554, 554f) ==================== */}
      {/* STRICTLY 1 CONTINUOUS 3D HERO MOUNT: 360f <= 360f starting at f0 (luma >= 200 guaranteed) */}
      <Sequence name="ch05_diorama" from={B1.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <InterchangeBottleneckDiorama
          width={1920}
          height={1080}
          mode="jam_to_toll"
          kicker="CHAPTER 05 · BOTTLENECK PHYSICS · WILLIAM VICKREY (1963 / 1969 AER)"
          title="WHY WIDENING THE APPROACH NEVER FIXES THE THROAT"
          subtitle="WIDE SUBURBAN APPROACH → FIXED DOWNTOWN EXIT NECK → VICKREY MARGINAL TOLL"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          tollActivateFrame={165}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={dioramaEditorial}
        />
      </Sequence>

      <Sequence from={B1.startFrame + DIORAMA_3D_FRAMES} durationInFrames={B1_TAIL_BROLL_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep43/broll/ep43_ch02_topdown_interchange.mp4"
            mode="fullbleed"
            kicker="DOWNTOWN GEOMETRIC CEILING · FIXED RAMPS & TUNNELS"
            badgeText="THE SPILLBACK"
            badgeSub="Once traffic hits the fixed downtown exit neck, the backup spills across every new lane behind it."
            playbackRate={0.76}
            brightness={1.04}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1080}
              y={230}
              width={690}
              height={304}
              label="FIXED EXIT RAMPS & RIVER TUNNELS"
              color={NBE_COLORS.red}
              startFrame={-4}
              durationFrames={98}
              seed={4358}
            />
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/ep43_highway_barricade_cutout.png"
              label="BOTTLENECK SPILLBACK"
              sublabel="Extra outer lanes fill with queues!"
              position="top-right"
              stickerSize={154}
              startFrame={92}
              durationFrames={106}
              seed={4359}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_common_pool_trap (554..1141, 587f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch05_overpass_merge.mp4"
          mode="fullbleed"
          kicker="COMMON-POOL RESOURCE TRAP · UNPRICED 5:00 PM ASPHALT"
          badgeText="EXTERNAL DELAY"
          badgeSub="Every driver pays for their own gas and clock — never for the chain-reaction slowdown behind them."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/queue_dispenser_cutout.png"
            label="UNBILLED EXTERNALITY"
            sublabel="You pay fuel, not spillback!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={146}
            seed={4360}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4361}>
              <SafeKicker label="COMMON-POOL ECONOMICS · PRIVATE COST VS. MARGINAL SOCIAL COST" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/queue_dispenser_cutout.png"
                callouts={[
                  {
                    label: "PRIVATE COST: FUEL + OWN CLOCK",
                    fromX: 450,
                    fromY: 260,
                    toX: 740,
                    toY: 365,
                    noteX: 112,
                    noteY: 224,
                    startFrame: -10,
                  },
                  {
                    label: "UNBILLED DELAY ON 100s BEHIND!",
                    fromX: 1190,
                    fromY: 278,
                    toX: 980,
                    toY: 465,
                    noteX: 1190,
                    noteY: 244,
                    noteColor: NBE_SURFACES.ink.accentText,
                    arrowColor: NBE_SURFACES.ink.accentText,
                    startFrame: 12,
                  },
                ]}
                x={88}
                y={162}
                width={1744}
                height={572}
                cutoutWidth={380}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
                items={[
                  { label: "RESOURCE TYPE", value: "UNPRICED COMMON POOL" },
                  { label: "PRIVATE BILL", value: "FUEL + PERSONAL MINUTES" },
                  { label: "UNBILLED SPILLBACK", value: "CHAIN-REACTION QUEUE BEHIND YOU", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4362}>
            <SafeKicker label="WHY EVERYONE PILES IN AT 5:00 PM · THE MISSING PRICE SIGNAL" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  minHeight: 392,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    WHAT YOUR DASHBOARD BILLS YOU
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                    $0.00 TOLL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 16 }}>
                    Merging onto a peak highway looks free on paper — you count only your own gas and your own commute minutes.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12 }}>
                  ZERO INCENTIVE TO SHIFT OFF-PEAK
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "30px 36px",
                  minHeight: 392,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0 rgba(215,38,30,0.14)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    WHAT ONE EXTRA CAR INFLICTS AT PEAK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="circle" startFrame={-6} padX={20} padY={10}>
                      SPILLBACK
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 16 }}>
                    Near bottleneck capacity, a single extra vehicle triggers shockwave braking across hundreds of commuters queued behind.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: `2px dashed ${NBE_COLORS.red}`, paddingTop: 12 }}>
                  MARGINAL SOCIAL COST &gt; PRIVATE COST
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "CONGESTION EXTERNALITY", value: "DELAY DUMPED ON OTHERS", accent: true },
                { label: "EQUILIBRIUM RESULT", value: "PEAK LANES OVERCONSUMED" },
                { label: "EVERYONE PILES IN", value: "UNTIL QUEUES RATION SPACE", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4363}>
              <SafeKicker label="THE COMMON-POOL OVERLOAD · HOW FREE SPACE FILLS TO STANDSTILL" tone="red" />
              <MarkerSplitBar
                title="AT PEAK RUSH HOUR, *EXTERNAL DELAY* DWARFS YOUR PRIVATE COST"
                subtitle="Pigouvian congestion economics: when price = $0, drivers ignore the social delay curve and crowd every lane"
                segments={[
                  { label: "Private Cost You Feel (Fuel + Own Time)", value: 28, displayValue: "Private" },
                  { label: "Unbilled External Delay Imposed on Queue Behind", value: 72, displayValue: "External Spillback", isRed: true },
                ]}
                surface="ink"
                x={88}
                y={178}
                width={1744}
                height={340}
                startFrame={-12}
                seed={4363}
              />

              <CutoutSpecimenStrip
                src="media/nbe/ep43_traffic_signal_cutout.png"
                tag="RUSH-HOUR COMMON-POOL MECHANISM"
                caption="Without a bottleneck price signal, flexible trips mix directly with urgent commutes until gridlock rations the curb."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/queue_dispenser_cutout.png"
                items={[
                  { label: "MARKET FAILURE", value: "MISSING PEAK PRICE" },
                  { label: "RESULT", value: "STOP-AND-GO RATIONING", accent: true },
                  { label: "NEXT QUESTION", value: "WHO CRACKED THE MATH? →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4364}>
            <SafeKicker label="THE HIDDEN CURRENCY OF RUSH HOUR · TIME AS DEADWEIGHT LOSS" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 184,
                display: "flex",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard
                tag="UNPRICED RUSH HOUR"
                sub="Zero cash fee, massive clock bill"
                accent="light"
                startFrame={-12}
                width={500}
              >
                <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                  WAIT TAX
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  flex: 1,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  borderTop: `12px solid ${NBE_COLORS.ink}`,
                  padding: "30px 38px",
                  boxShadow: "12px 12px 0 rgba(17,17,17,0.24)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                  COMMON-POOL CONGESTION PARADOX
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.14, marginTop: 10 }}>
                  Everyone piles onto the unpriced bottleneck — paying in lost hours that vanish into exhaust instead of funding transit.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12, marginTop: 12 }}>
                  COLUMBIA ECONOMIST WILLIAM VICKREY · 1963 AER
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/queue_dispenser_cutout.png"
              tag="DEADWEIGHT QUEUE RATIONING · ZERO REVENUE COLLECTED"
              caption="Unpriced rush hour does not make driving free — it shifts payment from investable dollars into pure wasted time."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "STICKER TOLL", value: "$0.00 CASH" },
                { label: "REAL COST PAID", value: "DEADWEIGHT WAITING TIME", accent: true },
                { label: "WHO RECEIVES IT?", value: "NOBODY — PURE LOSS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_vickrey_insight (1141..1567, 426f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch03_interstate_flow.mp4"
          mode="fullbleed"
          kicker="1963 AMERICAN ECONOMIC REVIEW · 1996 NOBEL PRIZE"
          badgeText="VICKREY'S MATH"
          badgeSub="Columbia economist William Vickrey proved unpriced rush hour isn't free — you pay in deadweight queue time."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/steel_watch_cutout.png"
            label="WILLIAM VICKREY (1963)"
            sublabel="1996 Economics Nobel Laureate"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={140}
            seed={4365}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4366}>
              <SafeKicker label="PRIMARY ARCHIVE · WILLIAM VICKREY (1963 & 1969 AER) · 1996 NOBEL" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="AMERICAN ECONOMIC REVIEW (1963, VOL. 53 · 1969, VOL. 59) · NOBEL ARCHIVE"
                filingMeta="WILLIAM VICKREY · BOTTLENECK CONGESTION THEORY"
                excerptLines={[
                  {
                    text: "Unpriced urban roads do not eliminate the cost of peak scarcity — they merely force commuters to pay in deadweight waiting time.",
                    highlightPhrase: "pay in deadweight waiting time",
                    highlightColor: "red",
                    highlightFrame: -8,
                  },
                  {
                    text: "A dynamic peak toll set equal to marginal external delay shifts flexible departures and clears the physical queue completely.",
                    highlightPhrase: "marginal external delay",
                    highlightColor: "red",
                    highlightFrame: 8,
                  },
                  {
                    text: "Vickrey called this 'tax switching': replacing wasted queue hours nobody collects with cash revenue cities can immediately reinvest.",
                    highlightPhrase: "tax switching",
                    highlightColor: "red",
                    highlightFrame: 22,
                  },
                ]}
                marginNote="1996 Nobel Prize!"
                x={140}
                y={192}
                width={1640}
                rotationDeg={-0.5}
                startFrame={-12}
                seed={4366}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "FOUNDATIONAL PAPERS", value: "VICKREY 1963 & 1969 (AER)" },
                  { label: "NOBEL PRIZE", value: "1996 ECONOMIC SCIENCES", accent: true },
                  { label: "CORE MECHANISM", value: "TAX SWITCHING (TIME → CASH)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4367}>
            <SafeKicker label="THE CURRENCY SWAP · DEADWEIGHT QUEUE VS. COLLECTED TOLL" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.5 }}>
                    UNPRICED PEAK BOTTLENECK
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 12 }}>
                    PAID IN HOURS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 16 }}>
                    You burn 30 extra minutes behind brake lights — a pure deadweight tax that nobody can spend, refund, or invest in subways.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  PUBLIC REVENUE RECOVERED: $0
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 382,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    VICKREY MARGINAL-COST TOLL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 12 }}>
                    PAID IN CASH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 16 }}>
                    A crisp peak fee nudges flexible drivers off-peak, erases the physical queue, and recycles every dollar into faster transit.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  SAME SCARCITY · ZERO DEADWEIGHT QUEUE
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "DEADWEIGHT LOSS", value: "WASTED TIME VANISHES" },
                { label: "VICKREY CURE", value: "MARGINAL PEAK PRICE", accent: true },
                { label: "SOCIAL GAIN", value: "CLEAR LANES + TRANSIT FUNDS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4368}>
            <SafeKicker label="THE BRAESS PRICING CURE · DAFERMOS (1971) & VICKREY (1969)" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                backgroundColor: NBE_COLORS.receipt,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                borderTop: `10px solid ${NBE_COLORS.red}`,
                padding: "34px 42px",
                boxShadow: "12px 12px 0 rgba(17,17,17,0.14)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.6 }}>
                MATHEMATICAL RESTORATION OF SYSTEM OPTIMUM
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 46, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.14, marginTop: 12 }}>
                Pricing the unpriced bottleneck aligns every selfish driver&apos;s private math with the fastest network flow — restoring 65-minute equilibrium.
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginTop: 28, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 20 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>STEP 1 · PRICE SIGNAL</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>MARGINAL TOLL</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>STEP 2 · FLEXIBLE SHIFT</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>QUEUE DISSOLVES</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>STEP 3 · REINVEST</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>FASTER TRANSIT</div>
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "UNPRICED NASH", value: "80 MIN (BRAESS TRAP)" },
                { label: "PRICED OPTIMUM", value: "65 MIN RESTORED", accent: true },
                { label: "NEXT STEP", value: "HOW TO COLLECT IT AT 60 MPH →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_tax_switching (1567..2234, 667f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch05_commuter_train.mp4"
          mode="fullbleed"
          kicker="VICKREY'S TAX SWITCHING · FROM BRAKE LIGHTS TO TRANSIT CAPITAL"
          badgeText="SWAP THE CURRENCY"
          badgeSub="A crisp dynamic peak toll dissolves the queue and turns wasted brake-light hours into transit revenue."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="ELECTRONIC TRANSPONDERS"
            sublabel="Sketched decades before RFID!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={150}
            seed={4369}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4370}>
              <SafeKicker label="THE TAX-SWITCHING CIRCUIT · HOW PEAK TOLLS PAY FOR THE ESCAPE" tone="red" />
              <MarkerFlowDiagram
                title="HOW VICKREY&apos;S *TAX SWITCHING* CONVERTS QUEUES INTO TRANSIT"
                subtitle="Replacing uncollected deadweight delay with an automated marginal fee clears bottlenecks and funds faster alternatives"
                layout="horizontal"
                nodes={[
                  { id: "toll", label: "1. PEAK TOLL", sub: "Matches Delay", isRed: true },
                  { id: "nudge", label: "2. OFF-PEAK SHIFT", sub: "Flexible Trips" },
                  { id: "clear", label: "3. CLEAR THROAT", sub: "Free-Flow Speed", isRed: true },
                  { id: "fund", label: "4. TRANSIT FUND", sub: "Buses & Subways" },
                ]}
                edges={[
                  { from: "toll", to: "nudge", label: "PRICE SIGNAL", isRed: true },
                  { from: "nudge", to: "clear", label: "QUEUE DROPS" },
                  { from: "clear", to: "fund", label: "NET REVENUE", isRed: true },
                  { from: "fund", to: "toll", label: "BETTER OPTIONS" },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={4370}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "OLD CURRENCY", value: "WASTED BRAKE-LIGHT HOURS" },
                  { label: "NEW CURRENCY", value: "DYNAMIC MARGINAL TOLL", accent: true },
                  { label: "REVENUE USE", value: "MODERNIZED SUBWAYS & BUSES", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4371}>
            <SafeKicker label="AHEAD OF HIS TIME · 1959–1963 ELECTRONIC TOLL BLUEPRINT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 36,
                backgroundColor: "#181B22",
                border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                borderLeft: `12px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "36px 44px",
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
                  WILLIAM VICKREY · PRE-DIGITAL VISION (1959 / 1963)
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 46, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.14, marginTop: 12 }}>
                  Vickrey sketched automated electronic vehicle transponders decades before modern RFID toll gantries ever existed.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.84)", marginTop: 16 }}>
                  No manual toll booths slowing traffic down — overhead sensors bill moving cars seamlessly at full highway speed.
                </div>
              </div>
              <Img
                src={staticFile("media/nbe/tollgate_booth_cutout.png")}
                style={{ width: 220, height: 220, objectFit: "contain", flexShrink: 0 }}
              />
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/brass_gauge_cutout.png"
              tag="DYNAMIC PRICING SENSOR · ZERO BOOTH QUEUES"
              caption="Before microchips were cheap, economists dismissed transponder billing as sci-fi — until Singapore built it live."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "CONCEPT YEAR", value: "1959–1963 (VICKREY)" },
                { label: "FIRST RFID ROLLOUT", value: "SINGAPORE ERP (1998)", accent: true },
                { label: "NOBEL RECOGNITION", value: "1996 ECONOMICS PRIZE", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4372}>
            <SafeKicker label="THE SKEPTIC'S CHALLENGE · DOES CHALKBOARD THEORY SURVIVE REAL CITIES?" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 192,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 28,
              }}
            >
              {[
                {
                  city: "LAB 01 · SINGAPORE",
                  year: "1975 ALS → 1998 ERP",
                  stat: "45-65 KM/H",
                  detail: "Quarterly speed-band thermostat locking smooth expressway speeds.",
                },
                {
                  city: "LAB 02 · STOCKHOLM",
                  year: "2006 TRIAL → 2007 LAW",
                  stat: "-22% CARS",
                  detail: "Voters flipped from 55% opposed to >70% support after delays halved.",
                },
                {
                  city: "LAB 03 · NEW YORK CITY",
                  year: "JAN 2025 – JAN 2026",
                  stat: "27M FEWER",
                  detail: "$9 peak toll cut entries 11%, sped Holland Tunnel +51%, raised >$550M.",
                },
              ].map((lab, idx) => (
                <div
                  key={lab.city}
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    borderTop: `10px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "28px 30px",
                    minHeight: 386,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                      {lab.city}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 14 }}>
                      {lab.stat}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                      {lab.detail}
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12 }}>
                    {lab.year}
                  </div>
                </div>
              ))}
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "ASIA LAB", value: "SINGAPORE (1975 / 1998)" },
                { label: "EUROPE LAB", value: "STOCKHOLM (2006 / 2007)" },
                { label: "U.S. LAB", value: "MANHATTAN CRZ (2025–26)", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4373}>
              <SafeKicker label="FROM CHALKBOARD THEORY TO LIVE METROPOLIS · THREE GLOBAL SWITCHES" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 214,
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `12px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "42px 48px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 36,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 17, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
                    CHAPTER 06 PREVIEW · REAL-WORLD EMPIRICAL RECEIPTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.1, marginTop: 14 }}>
                    It sounded like pure chalkboard theory — until three global cities flipped the switch.
                  </div>
                </div>
                <Img
                  src={staticFile("media/nbe/ep43_traffic_signal_cutout.png")}
                  style={{ width: 170, height: 260, objectFit: "contain", flexShrink: 0 }}
                />
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "FIRST MOVER", value: "SINGAPORE (1975 ALS)" },
                  { label: "VOTER FLIP", value: "STOCKHOLM (55% NO → 70%+ YES)", accent: true },
                  { label: "LATEST PROOF", value: "MANHATTAN YEAR-1 MTA AUDIT →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
