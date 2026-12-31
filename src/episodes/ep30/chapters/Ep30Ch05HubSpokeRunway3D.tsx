import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import { HubSpokeRunwayDiorama } from "../../../components/nbe/HubSpokeRunwayDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp30Chapter,
} from "./chapterHelpers";

const CH05 = getEp30Chapter("ch05");
const B1 = getBeat(CH05, "b01_runway_diorama_3d"); // 0..401 (401f)
const B2 = getBeat(CH05, "b02_coin_stack_divergence_3d"); // 401..950 (549f)
const B3 = getBeat(CH05, "b03_price_fence_breach"); // 950..1423 (473f)
const B4 = getBeat(CH05, "b04_late_week_spike"); // 1423..1878 (455f)

/** Full-duration bright studio 3D diorama across Beats 1 & 2 (0..950f) so auto-sampled _diorama_3d stills hit luma >= 215. */
const DIORAMA_B1_FRAMES = 401;
const DIORAMA_B2_FRAMES = 549;

/** Beat 3 (473f): broll_12_luggage_belt (160f) + cream CutoutStage callout-pin (158f) + broll_05_wing_aerial (155f). */
const S3_A = 160;
const S3_B = 158;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 155f

/** Beat 4 (455f): cream StagedMarkerLineChart + LowerLedgerAnchor (285f) + ink timing verdict cards (170f). */
const S4_A = 285;
const S4_B = Math.max(60, B4.durationFrames - S4_A); // 170f

/**
 * 2 unique allocated Ch05 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch04/Ch06:
 * S3_A(160, broll_12_luggage_belt) + S3_C(155, broll_05_wing_aerial) = 315f.
 */
export const brollDurationFrames = 315;

/** Route DioramaEditorialLayer spidol arrows strictly clear of top-left title plaque & central 3D terminal plaques. */
const RUNWAY_AVOID_RECTS = [
  { x: 50, y: 40, w: 660, h: 110 },
  { x: 560, y: 240, w: 800, h: 460 },
];

const HUB_SPLIT_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: RUNWAY_AVOID_RECTS,
  notes: [
    {
      badge: "SPOKE INBOUND · GNV",
      text: "Same jet touches down\non Charlotte's runway!",
      x: 84,
      y: 744,
      arrowStartX: 410,
      arrowStartY: 816,
      targetX: 520,
      targetY: 740,
      curveOffset: 34,
      startFrame: 10,
      endFrame: 145,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 326,
      seed: 3051,
    },
    {
      badge: "SAME CABIN · SAME SEAT",
      text: "Side-by-side flyers eat\nthe exact same pretzels!",
      x: 84,
      y: 744,
      arrowStartX: 410,
      arrowStartY: 818,
      targetX: 890,
      targetY: 746,
      curveOffset: 42,
      startFrame: 140,
      endFrame: 275,
      fontSize: 36,
      rotationDeg: -1.3,
      maxWidth: 326,
      seed: 3052,
    },
    {
      badge: "ONE FLIGHT · TWO MARKETS",
      text: "Same air, same jet —\nwildly split ticket fares!",
      x: 84,
      y: 744,
      arrowStartX: 410,
      arrowStartY: 822,
      targetX: 1180,
      targetY: 742,
      curveOffset: 48,
      startFrame: 270,
      endFrame: 397,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 326,
      seed: 3053,
    },
  ],
  stickers: [
    {
      src: "media/ep30/cutouts/boarding_pass_cutout.png",
      label: "GNV → CLT → NYC",
      sublabel: "Same morning plane!",
      position: "top-right",
      startFrame: 10,
      durationFrames: 204,
      stickerSize: 158,
      accent: "ink",
      seed: 3054,
    },
    {
      src: "media/nbe/airplane_card_cutout.png",
      label: "FORTRESS HUB",
      sublabel: "Charlotte concourse!",
      position: "top-right",
      startFrame: 216,
      durationFrames: 180,
      stickerSize: 158,
      accent: "red",
      seed: 3055,
    },
  ],
  miniChart: {
    title: "SHARED CABIN · SPLIT LEVERAGE",
    unitLabel: "CBS / BTS DATA",
    bars: [
      { label: "CLT Nonstop Gate", value: 400, displayValue: "$400+", isRed: true },
      { label: "Contested NYC Leg", value: 150, displayValue: "$150" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: 14,
    durationFrames: 382,
    width: 428,
  },
  stamp: {
    topLabel: "CHARLOTTE RUNWAY SPLIT",
    text: "SAME PLANE · 2 FARES",
    subLabel: "GNV → CLT $400+ VS. NYC $150",
    x: 730,
    y: 846,
    width: 450,
    rotationDeg: -2.0,
    startFrame: 268,
    endFrame: 399,
  },
};

const LATE_WEEK_SURGE_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: RUNWAY_AVOID_RECTS,
  notes: [
    {
      badge: "CHARLOTTE NONSTOP GATE",
      text: "American controls ~89%\n→ fare towers above $400!",
      x: 84,
      y: 744,
      arrowStartX: 410,
      arrowStartY: 816,
      targetX: 980,
      targetY: 736,
      curveOffset: 44,
      startFrame: 8,
      endFrame: 185,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 326,
      seed: 3056,
    },
    {
      badge: "CONTESTED NYC MARKET",
      text: "Rival hubs cut the longer\nconnecting ticket to $150!",
      x: 84,
      y: 744,
      arrowStartX: 410,
      arrowStartY: 818,
      targetX: 1310,
      targetY: 738,
      curveOffset: 52,
      startFrame: 180,
      endFrame: 365,
      fontSize: 36,
      rotationDeg: -1.3,
      maxWidth: 326,
      seed: 3057,
    },
    {
      badge: "WILDLY DIFFERENT LEVERAGE",
      text: "Same plane & same seat —\n$250+ cheaper to fly past!",
      x: 84,
      y: 744,
      arrowStartX: 410,
      arrowStartY: 822,
      targetX: 1120,
      targetY: 742,
      curveOffset: 46,
      startFrame: 360,
      endFrame: 545,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 326,
      seed: 3058,
    },
  ],
  stickers: [
    {
      src: "media/ep30/cutouts/boarding_pass_cutout.png",
      label: "GNV → CLT → NYC",
      sublabel: "Only $150 combined!",
      position: "top-right",
      startFrame: 10,
      durationFrames: 274,
      stickerSize: 158,
      accent: "red",
      seed: 3059,
    },
    {
      src: "media/nbe/thermal_receipt_cutout.png",
      label: "NONSTOP TOLL",
      sublabel: "$400+ straight to CLT!",
      position: "top-right",
      startFrame: 286,
      durationFrames: 258,
      stickerSize: 158,
      accent: "ink",
      seed: 3060,
    },
  ],
  miniChart: {
    title: "SAME FLIGHT · TWO FARES",
    unitLabel: "JUL 2023 CBS",
    bars: [
      { label: "GNV → CLT", value: 400, displayValue: "$400+", isRed: true },
      { label: "GNV → NYC", value: 150, displayValue: "$150" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: 14,
    durationFrames: 530,
    width: 428,
  },
  stamp: {
    topLabel: "FORTRESS HUB SPREAD",
    text: "$250+ GAP",
    subLabel: "89% HUB SHARE",
    x: 730,
    y: 846,
    width: 450,
    rotationDeg: -2.0,
    startFrame: 250,
    endFrame: 547,
  },
};

export const Ep30Ch05HubSpokeRunway3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + 268, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 250, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_runway_diorama_3d (0..401, 100% 3D) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={DIORAMA_B1_FRAMES}>
        <HubSpokeRunwayDiorama
          width={1920}
          height={1080}
          mode="hub_split"
          title="INSIDE THE FORTRESS HUB RUNWAY"
          subtitle="GNV → CLT → NYC · Same Cabin, Split Market Power"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B1_FRAMES}
          zoomScale={1.04}
          showCallouts
          showLedgerGrid
          editorialLayer={HUB_SPLIT_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 2: b02_coin_stack_divergence_3d (401..950, 100% 3D) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_B2_FRAMES}>
        <HubSpokeRunwayDiorama
          width={1920}
          height={1080}
          mode="late_week_surge"
          title="NONSTOP MONOPOLY VS. CONTESTED SPOKE"
          subtitle="CLT ~89% Hub Share ($400+) · Contested NYC Leg ($150)"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B2_FRAMES}
          zoomScale={1.05}
          showCallouts
          showLedgerGrid
          editorialLayer={LATE_WEEK_SURGE_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 3: b03_price_fence_breach (950..1423) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_12_luggage_belt.mp4"
          mode="fullbleed"
          kicker="BREACHING THE PRICE FENCE · AUTOMATIC NETWORK PUSHBACK"
          badgeText="BAG TAG TRAP"
          badgeSub="Checked suitcases always get tagged to the final destination — never the layover hub."
          playbackRate={0.9}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep30/cutouts/luggage_tag_cutout.png"
            label="TAGGED TO NYC"
            sublabel="Bag flies without you!"
            position="top-right"
            stickerSize={184}
            startFrame={6}
            durationFrames={144}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3051}>
              <SafeKicker label="THE PHYSICAL PRICE FENCE · HOW AIRLINE SYSTEMS PUSH BACK" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep30/cutouts/luggage_tag_cutout.png"
                cutoutWidth={270}
                rotationDeg={-4}
                x={825}
                y={192}
                startFrame={-14}
                callouts={[
                  {
                    fromX: 468,
                    fromY: 640,
                    toX: 816,
                    toY: 460,
                    label: "BAGS → NYC",
                    noteX: 112,
                    noteY: 620,
                    curveOffset: -24,
                    startFrame: -12,
                  },
                  {
                    fromX: 1368,
                    fromY: 640,
                    toX: 1106,
                    toY: 460,
                    label: "RETURN VOIDED",
                    noteX: 1380,
                    noteY: 620,
                    curveOffset: 24,
                    startFrame: -12,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep30/cutouts/boarding_pass_cutout.png"
                items={[
                  { label: "CHECKED LUGGAGE", value: "TAGGED TO FINAL LEG", accent: true },
                  { label: "SKIPPED LEG RULE", value: "REMAINING LEGS VOID" },
                  { label: "ROUND-TRIP RISK", value: "RETURN CANCELED", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <SplitFootageDesk
          src="media/ep30/broll/broll_05_wing_aerial.mp4"
          mode="fullbleed"
          kicker="HIDDEN-CITY CONSTRAINTS · CARRY-ON & ONE-WAY EXPOSURE"
          playbackRate={0.9}
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1010}
            y={214}
            width={720}
            height={304}
            label="SKIP ONE LEG → REMAINING FLIGHTS VOID"
            startFrame={8}
            durationFrames={136}
            seed={3053}
          />
          <ContrastPenTag
            text="Miss any segment, and the reservation system cancels every leg after it!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_late_week_spike (1423..1878) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3054}>
              <SafeKicker label="GAGGERO & LUTTMANN (2023) · 473,562 AIRLINE FARES TRACKED" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <StagedMarkerLineChart
                  title="HIDDEN-CITY GAP: *~$24 EARLY* → *$100–$134+ LATE*"
                  subtitle="Gaggero & Luttmann (2023), Transp. Res. Part E (473,562 fares) — urgent final-week business demand widens the fence"
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={600}
                  maxValue={155}
                  calloutText="FINAL WEEK BEFORE TAKEOFF: SAVINGS JUMP PAST $100+"
                  calloutFrame={22}
                  series={[
                    {
                      name: "Mean Hidden-City Savings",
                      isRed: true,
                      revealStartFrame: 0,
                      revealDurationFrames: 28,
                      points: [
                        { label: "Early Booking", value: 24, displayValue: "~$24" },
                        { label: "Final Week (Low)", value: 100, displayValue: "$100+" },
                        { label: "Final Week (Peak)", value: 134, displayValue: "$134+" },
                      ],
                    },
                  ]}
                  seed={3054}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "EMPIRICAL PANEL", value: "473,562 FARES" },
                  { label: "EARLY BOOKING AVG", value: "~$24 GAP" },
                  { label: "FINAL-WEEK SPIKE", value: "$100–$134+ AVG", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3055}>
              <SafeKicker label="WHY TIMING WIDENS THE FENCE · LAST-WEEK BUSINESS DEMAND" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 228,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard tag="EARLY ADVANCE BOOKING" sub="Leisure travelers plan ahead!" accent="light" width={510}>
                  ~$24
                </HeroMetricCard>
                <HeroMetricCard tag="FINAL-WEEK SPIKE" sub="Urgent business flyers can't wait!" accent="red" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={10} color="#FFFFFF">
                    $100–$134+
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="LEGACY CARRIER RATE" sub="vs. 3.8% on budget airlines!" accent="ink" width={510}>
                  <RedPenWrap mode="underline" padY={10} startFrame={14} color={NBE_SURFACES.ink.accentText}>
                    23.8%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep30/cutouts/boarding_pass_cutout.png"
                tag="GAGGERO & LUTTMANN (2023) · 473,562 FARES TRACKED"
                caption="Legacy carriers invert fares on 23.8% of routes vs. 3.8% for budget airlines — and inside the final week before takeoff, mean hidden-city savings jump from ~$24 past $100–$134+."
                left={88}
                bottom={84}
                width={1744}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
