import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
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
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { ConcessionDecoyCounterDiorama } from "../components/ConcessionDecoyCounterDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp40Chapter,
} from "./chapterHelpers";

const CH05 = getEp40Chapter("ch05");
const B1 = getBeat(CH05, "b01_two_three_tier_engines"); // 0..461 (461f)
const B2 = getBeat(CH05, "b02_asymmetric_decoy_push"); // 461..811 (350f) — SINGLE CONTINUOUS 3D HERO MOUNT
const B3 = getBeat(CH05, "b03_williams_sonoma_compromise"); // 811..1432 (621f)
const B4 = getBeat(CH05, "b04_camera_middle_shift"); // 1432..2083 (651f)

/** Beat 1 (461f): S0 broll_05 (155f) + S1 broll_08 (155f) + S2 MarkerFlowDiagram ink (151f) = 461f. */
const B1_S0_DUR = 155;
const B1_S1_DUR = 155;
const B1_S2_DUR = B1.durationFrames - B1_S0_DUR - B1_S1_DUR; // 151f

/** Beat 2 (350f): Strictly 1 continuous ThreeCanvas mount spanning ALL of B2 (461..811 = 350f <= 600f). */
const DIORAMA_3D_FRAMES = 350;

/** Beat 3 (621f): S0 broll_06 (155f) + S1 broll_07 (155f) + S2 PriceTagFlipCompare (160f) + S3 EvidenceHighlightCard ink (151f) = 621f. */
const B3_S0_DUR = 155;
const B3_S1_DUR = 155;
const B3_S2_DUR = 160;
const B3_S3_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR; // 151f

/** Beat 4 (651f): S0 EditorialBarChart (175f) + S1 ComparisonScaleBoard (165f) + S2 CutoutStage ink (160f) + S3 crimson summary (151f) = 651f. */
const B4_S0_DUR = 175;
const B4_S1_DUR = 165;
const B4_S2_DUR = 160;
const B4_S3_DUR = B4.durationFrames - B4_S0_DUR - B4_S1_DUR - B4_S2_DUR; // 151f

/**
 * 4 unique disjoint Ch05 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch04 or Ch06:
 * B1_S0(155, broll_05) + B1_S1(155, broll_08) + B3_S0(155, broll_06) + B3_S1(155, broll_07)
 * = 620f (29.8% of 2083f).
 */
export const brollDurationFrames = 620;

/** Route DioramaEditorialLayer spidol arrows clear of top-left header plate & front 3D plaques. */
const COUNTER_AVOID_RECTS = [
  { x: 44, y: 32, w: 1155, h: 144 },
  { x: 420, y: 205, w: 1080, h: 555 },
];

/** Continuous Beat 2 3D Diorama editorial overlay (localFrame 0..350 — 3 timed notes evolving every ~115f + 2 ep40 stickers). */
const B2_DIORAMA_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: COUNTER_AVOID_RECTS,
  notes: [
    {
      badge: "ENGINE A · PURE DECOY",
      text: "Middle tier sits up against\nthe ceiling strictly to lose!",
      x: 74,
      y: 652,
      arrowStartX: 418,
      arrowStartY: 718,
      targetX: 648,
      targetY: 526,
      curveOffset: 36,
      startFrame: -12,
      endFrame: 116,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 366,
      seed: 4051,
    },
    {
      badge: "ASYMMETRIC LAUNCH",
      text: "Losing a direct check vaults\nyou straight to the top tub!",
      x: 1412,
      y: 336,
      arrowStartX: 1404,
      arrowStartY: 416,
      targetX: 1175,
      targetY: 488,
      curveOffset: -28,
      startFrame: 108,
      endFrame: 234,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 4052,
    },
    {
      badge: "80.4% GROSS MARGIN",
      text: "Every top-tub upgrade feeds\npure snack cash to the till!",
      x: 74,
      y: 652,
      arrowStartX: 418,
      arrowStartY: 718,
      targetX: 865,
      targetY: 540,
      curveOffset: 28,
      startFrame: 226,
      endFrame: 356,
      fontSize: 34,
      rotationDeg: -1.2,
      maxWidth: 366,
      seed: 4053,
    },
  ],
  stickers: [
    {
      src: "media/ep40/popcorn_tub_cutout.png",
      label: "ENGINE A: DECOY",
      sublabel: "Built to lose → vaults to top!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 150,
      stickerSize: 158,
      accent: "red",
      seed: 4054,
    },
    {
      src: "media/ep40/menu_stamp_cutout.png",
      label: "CEILING PUSH",
      sublabel: "Dominated tier launches buyers up!",
      position: "top-right",
      startFrame: 132,
      durationFrames: 224,
      stickerSize: 156,
      accent: "ink",
      seed: 4055,
    },
  ],
  miniChart: {
    title: "3-TIER TARGET SHARE",
    unitLabel: "AUDITED LIFTS",
    bars: [
      { label: "Decoy Top Target (MIT Bundle)", value: 84, displayValue: "84% TOP", isRed: true },
      { label: "Compromise Mid (Minolta '92)", value: 57, displayValue: "57% MID" },
      { label: "Dominated Decoy Share (Huber)", value: 2, displayValue: "0–2% SOLD" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 366,
    width: 462,
  },
  stamp: {
    topLabel: "CHOICE ARCHITECTURE · ENGINE A VS. ENGINE B",
    text: "BUILT TO LOSE",
    subLabel: "DOMINATED MIDDLE TIER VAULTS BUYERS UPWARD",
    x: 688,
    y: 862,
    width: 540,
    rotationDeg: -1.3,
    startFrame: 12,
    endFrame: 356,
  },
};

export const Ep40Ch05: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B2.startFrame + 136, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.17, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + B3_S2_DUR + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        totalFrames={CH05.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_two_three_tier_engines (0..461, 461f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · DECOYS VERSUS COMPROMISE LADDERS"
          badgeText="2 ENGINES"
          badgeSub="Retailers run two distinct three-tier blueprints behind the counter."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep40/popcorn_tub_cutout.png"
            label="STRUCTURE WINS"
            sublabel="Same 3 tiers — opposite targets!"
            position="top-right"
            stickerSize={158}
            startFrame={-6}
            durationFrames={B1_S0_DUR + 16}
            seed={4050}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_08.mp4"
          mode="fullbleed"
          kicker="BEHIND THE REGISTER · CONTEXT RESHAPES VALUE"
          badgeText="MENU GEOMETRY"
          badgeSub="Where the middle tier sits dictates where your wallet lands."
          playbackRate={0.88}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="TWO 3-TIER BLUEPRINTS"
            unitLabel="SIMONSON & TVERSKY"
            bars={[
              { label: "Engine A: Decoy Vaults to Top", value: 84, displayValue: "84% TOP", isRed: true },
              { label: "Engine B: Anchor Pulls to Mid", value: 57, displayValue: "57% MID" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={B1_S1_DUR + 16}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4051}>
              <SafeKicker label="THE RETAIL PRICING BLUEPRINT · ASYMMETRIC DOMINANCE VS. COMPROMISE" tone="red" />
              <MarkerFlowDiagram
                title="TWO *CONTEXT ENGINES* STEER OPPOSITE TARGETS"
                subtitle="Shoppers mix them up every day — yet menu spacing decides whether buyers vault to the ceiling or settle in the middle"
                layout="horizontal"
                nodes={[
                  { id: "menu", label: "1. 3-TIER LINEUP", sub: "Entry · Mid · Top" },
                  { id: "decoy", label: "2. ENGINE A: DECOY", sub: "Mid crowds ceiling", isRed: true },
                  { id: "comp", label: "3. ENGINE B: ANCHOR", sub: "High flagship added" },
                  { id: "target", label: "4. WALLET TARGET", sub: "Top vs. Center win", isRed: true },
                ]}
                edges={[
                  { from: "menu", to: "decoy", label: "CRUSHED MIDDLE", isRed: true },
                  { from: "decoy", to: "comp", label: "VS. EXTREME TOP" },
                  { from: "comp", to: "target", label: "STRUCTURE STEERS", isRed: true },
                  { from: "target", to: "menu", label: "CONTEXT ALIBI" },
                ]}
                surface="ink"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={4051}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "ENGINE A (ATTRACTION)", value: "DOMINATED MID → VAULTS TO TOP", accent: true },
                  { label: "ENGINE B (COMPROMISE)", value: "HIGH ANCHOR → HERDS TO CENTER" },
                  { label: "CORE MECHANISM", value: "REASON-BASED JUSTIFICATION", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_asymmetric_decoy_push (461..811, 350f) — 1 CONTINUOUS 3D HERO MOUNT ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
        <ConcessionDecoyCounterDiorama
          width={1920}
          height={1080}
          mode="dual_ladder"
          title="Decoy Ceiling Push vs. Compromise Pull"
          subtitle="Dominated Middle Vaults Buyers Up · High Anchor Herds 57% to Center (1992)"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_DIORAMA_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 3: b03_williams_sonoma_compromise (811..1432, 621f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep40/broll/broll_06.mp4"
            mode="fullbleed"
            kicker="ENGINE B · TRADEOFF CONTRAST & COMPROMISE (1992)"
            badgeText="$275 STALLED"
            badgeSub="Williams-Sonoma struggled to move its $275 home bread maker alone."
            playbackRate={0.88}
            brightness={1.05}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep40/menu_stamp_cutout.png"
              label="SOLO SHELF PROBLEM"
              sublabel="No high anchor to frame $275!"
              position="top-right"
              stickerSize={156}
              startFrame={-6}
              durationFrames={B3_S0_DUR + 16}
              seed={4056}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <SplitFootageDesk
          src="media/ep40/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="HIGH-ANCHOR REFRAMING · WILLIAMS-SONOMA CATALOG"
          badgeText="+$429 ANCHOR"
          badgeSub="Parking a larger $429 machine beside it nearly doubled $275 sales."
          playbackRate={0.88}
          brightness={1.05}
        >
          <BrollFloatingStatChartNBE
            title="WILLIAMS-SONOMA BREAD MAKER"
            unitLabel="SIMONSON & TVERSKY '92"
            bars={[
              { label: "$275 Model Sold Alone", value: 50, displayValue: "1.0× PACE" },
              { label: "$275 Model + $429 Anchor", value: 98, displayValue: "~2.0× PACE", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={B3_S1_DUR + 16}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4057}>
              <SafeKicker label="WILLIAMS-SONOMA HIGH ANCHOR · SIMONSON & TVERSKY (JMR 1992)" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 174,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <PriceTagFlipCompare
                  leftTagLabel="ORIGINAL · SOLO SHELF"
                  leftItemTitle="BREAD MAKER"
                  leftBaseYear="SOLO"
                  leftEndYear="LIST"
                  leftDelta="$275"
                  leftEquivLine="SLOW SOLO DEMAND"
                  leftNote="Looked pricey in isolation"
                  gapRatio="~2×"
                  gapLabel="$275 SALES LIFT"
                  rightTagLabel="ADDED · TOP ANCHOR"
                  rightItemTitle="DELUXE MODEL"
                  rightBaseYear="HIGH"
                  rightEndYear="TIER"
                  rightDelta="$429"
                  rightEquivLine="FEW $429 UNITS SOLD"
                  rightNote="Reframed $275 as sensible"
                  rightFooterNote="High contrast doubled $275 unit sales."
                  sourceLabel="SIMONSON & TVERSKY · JMR 1992"
                  startFrame={-12}
                  width={1380}
                  playSfx={false}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "ORIGINAL MACHINE", value: "$275 BREAD MAKER" },
                  { label: "ADDED HIGH ANCHOR", value: "$429 LARGER MODEL (FEW SOLD)" },
                  { label: "CONTRAST OUTCOME", value: "$275 UNIT SALES ~DOUBLED", accent: true },
                ]}
                bottom={90}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR + B3_S2_DUR} durationInFrames={B3_S3_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4058}>
            <SafeKicker label="ARCHIVAL RESEARCH RECORD · SIMONSON & TVERSKY (JMR 1992)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="JOURNAL OF MARKETING RESEARCH · VOL. 29, NO. 3 (AUG 1992)"
              filingMeta="Itamar Simonson & Amos Tversky — Choice in Context: Tradeoff Contrast and Extremeness Aversion"
              excerptLines={[
                {
                  text: "When Williams-Sonoma struggled to sell a home bread maker at $275, adding a larger model at $429 reframed the shelf.",
                  highlightPhrase: "larger model at $429",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Few shoppers bought the expensive $429 machine, yet unit sales of the original $275 bread maker nearly doubled.",
                  highlightPhrase: "nearly doubled",
                  highlightColor: "red",
                  highlightFrame: 32,
                },
                {
                  text: "Across three-tier lineups, extremeness aversion pulls uncertain buyers away from both edges into the compromise middle.",
                  highlightPhrase: "extremeness aversion",
                  highlightColor: "red",
                  highlightFrame: 58,
                },
              ]}
              marginNote="High anchor reframes everything below!"
              startFrame={-10}
              x={88}
              y={182}
              width={1184}
              rotationDeg={-0.8}
              seed={4058}
            />

            <div
              style={{
                position: "absolute",
                right: 88,
                top: 186,
                width: 520,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  color: "#FAFAF7",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 26px",
                  boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  TRADEOFF CONTRAST → COMPROMISE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 8 }}>
                  $429 FRAMES $275
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 10, lineHeight: 1.3 }}>
                  Stretch a high anchor across a three-camera lineup and buyers dodge both extremes for the safe middle.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  padding: "18px 22px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <Img
                  src={staticFile("media/ep40/print_bundle_cutout.png")}
                  style={{ width: 92, height: 76, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    SAFE MIDDLE ALIBI
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 3 }}>
                    Not too cheap, not extravagant — easy to defend.
                  </div>
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              items={[
                { label: "SOLO SHELF", value: "$275 STALLED ALONE" },
                { label: "HIGH ANCHOR", value: "+$429 MODEL ADDED", accent: true },
                { label: "UNIT EFFECT", value: "$275 SALES ~2.0×", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_camera_middle_shift (1432..2083, 651f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4059}>
              <SafeKicker label="MINOLTA 35MM CAMERA EXPERIMENT · SIMONSON & TVERSKY (1992 · N=115)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="ADDING A *$469.99* FLAGSHIP PULLED *57%* TO THE MIDDLE"
                  subtitle="Simonson & Tversky (JMR 1992): Buyers split 50/50 on 2 cameras ($169.99 vs. $239.99) — adding $469.99 herded 57% center"
                  rows={[
                    { label: "Entry Minolta Body ($169.99 · was 50% in 2-set)", value: 22, displayValue: "22% ($170)" },
                    { label: "Midrange Compromise ($239.99 · was 50% in 2-set)", value: 57, displayValue: "57% ($240)", isRed: true, note: "72% of lower pair" },
                    { label: "Flagship High Anchor ($469.99 · added top tier)", value: 21, displayValue: "21% ($470)" },
                  ]}
                  maxValue={70}
                  surface="cream"
                  width={1744}
                  height={585}
                  startFrame={-24}
                  seed={4059}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                items={[
                  { label: "2-CAMERA BASELINE", value: "50% ($170) VS. 50% ($240)" },
                  { label: "+$469.99 FLAGSHIP", value: "22% / 57% / 21% SPLIT", accent: true },
                  { label: "LOWER-PAIR SHIFT", value: "$239.99 JUMPED 50% → 72%", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR} durationInFrames={B4_S1_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4060}>
            <SafeKicker label="TWO DISTINCT LADDERS · COMPROMISE CENTER PULL VS. DECOY CEILING PUSH" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="ENGINE B · COMPROMISE PULL"
              leftValue={57}
              leftSuffix="%"
              leftSub="PICKED $239.99 MIDDLE MINOLTA CAMERA"
              unitCount={57}
              unitShape="box"
              rightEyebrow="ENGINE A · DECOY PUSH"
              rightStat="84%"
              rightSub="Vaulted straight to top tier!"
              rightCutoutSrc="media/ep40/popcorn_tub_cutout.png"
              startFrame={-12}
              slamFrame={14}
              x={88}
              y={178}
              width={1744}
              height={640}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep40/print_bundle_cutout.png"
              items={[
                { label: "COMPROMISE LADDER", value: "DODGE EXTREMES → 57% MIDDLE" },
                { label: "DECOY LADDER", value: "CRUSHED MID → 84% TOP TIER", accent: true },
                { label: "SELLER LEVER", value: "SPACING PICKS THE WINNER", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR} durationInFrames={B4_S2_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4061}>
              <SafeKicker label="HOW TO READ ANY 3-TIER SIGN · SPACING REVEALS THE TARGET" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep40/menu_stamp_cutout.png"
                cutoutWidth={360}
                rotationDeg={-3}
                x={206}
                y={204}
                arrowColor={NBE_SURFACES.ink.accentText}
                noteColor="#FAFAF7"
                startFrame={-12}
                callouts={[
                  {
                    fromX: 1110,
                    fromY: 274,
                    toX: 615,
                    toY: 332,
                    label: "CROWDED NEAR TOP → DECOY",
                    noteX: 1140,
                    noteY: 232,
                    curveOffset: -18,
                    startFrame: -10,
                  },
                  {
                    fromX: 1110,
                    fromY: 462,
                    toX: 625,
                    toY: 468,
                    label: "DISTANT FLAGSHIP → COMPROMISE",
                    noteX: 1140,
                    noteY: 420,
                    curveOffset: -4,
                    startFrame: -6,
                  },
                  {
                    fromX: 1110,
                    fromY: 644,
                    toX: 610,
                    toY: 590,
                    label: "BOTH REWRITE FAIR VALUE",
                    noteX: 1140,
                    noteY: 602,
                    curveOffset: 16,
                    startFrame: -2,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep40/popcorn_tub_cutout.png"
                items={[
                  { label: "TINY TOP STEP", value: "ENGINE A VAULTS YOU UPWARD", accent: true },
                  { label: "TOWERING TOP TIER", value: "ENGINE B HERDS YOU CENTER" },
                  { label: "UP NEXT (CH06)", value: "WHY 27 LAB TESTS FAILED →", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR} durationInFrames={B4_S3_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4062}>
            <SafeKicker label="CHAPTER 05 SYNTHESIS · ONE VAULTS UPWARD, ONE HERDS CENTER" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="MIDDLE VS. TOP TARGETS"
                sub="Spacing picks your winner!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  57% / 84%
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  TWO LADDERS · TWO TARGETS
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  One ladder vaults you upward into the priciest bucket. The other herds you safely into the center.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Yet when modern researchers swapped clean number sheets for real product photos and taste tests, decoy pricing hit a wall.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep40/popcorn_tub_cutout.png"
              tag="NEXT: THE 2014 JMR REALITY CHECK"
              caption="Why classic decoys worked in 4 of 5 pure number grids — then scored 0 wins across 27 real sensory experiments."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep40/menu_stamp_cutout.png"
              items={[
                { label: "WILLIAMS-SONOMA", value: "$429 ANCHOR ~2× $275 SALES" },
                { label: "MINOLTA CAMERAS", value: "57% COMPROMISE MIDDLE", accent: true },
                { label: "CHAPTER 06", value: "WHEN DECOYS BACKFIRE →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
