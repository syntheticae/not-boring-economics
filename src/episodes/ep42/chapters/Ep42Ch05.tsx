import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  CutoutSpecimenStrip,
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
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { MintLoopArbitrageDiorama } from "../components/MintLoopArbitrageDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp42Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH05 = getEp42Chapter("ch05");
const B1 = getBeat(CH05, "b01_boomerang_problem"); // 0..441 (441f)
const B2 = getBeat(CH05, "b02_diorama"); // 441..937 (496f) — SINGLE CONTINUOUS 3D HERO MOUNT (360f <= 380f)
const B3 = getBeat(CH05, "b03_fed_audit_ratio"); // 937..1468 (531f)
const B4 = getBeat(CH05, "b04_vault_overflow"); // 1468..2000 (532f)

/** Beat 1 (441f): B1_S0 broll_04 (135f) + sliceSubShots(306f, 135) -> [102, 102, 102]. */
const B1_BROLL_DUR = 135;
const S1 = sliceSubShots({ ...B1, durationFrames: B1.durationFrames - B1_BROLL_DUR }, 135);

/** Beat 2 (496f): Strictly 1 continuous ThreeCanvas mount (360f <= 380f) + 136f broll_06 tail. */
const DIORAMA_3D_FRAMES = 360;
const B2_BROLL_DUR = B2.durationFrames - DIORAMA_3D_FRAMES; // 136f

/** Beat 3 (531f): B3_S0 broll_05 (135f) + sliceSubShots(396f, 135) -> [132, 132, 132]. */
const B3_BROLL_DUR = 135;
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - B3_BROLL_DUR }, 135);

/** Beat 4 (532f): B4_S0 broll_07 (135f) + sliceSubShots(397f, 135) -> [133, 132, 132]. */
const B4_BROLL_DUR = 135;
const S4 = sliceSubShots({ ...B4, durationFrames: B4.durationFrames - B4_BROLL_DUR }, 135);

/**
 * 4 unique disjoint Ch05 daylight B-roll shots, strictly 1 mount each:
 * B1_S0(135, broll_04_warehouse_boxes) + B2_TAIL(136, broll_06_freight_truck)
 * + B3_S0(135, broll_05_stacked_cartons) + B4_S0(135, broll_07_plane_wing_clouds)
 * = 541f (27.1% of 2000f).
 */
export const brollDurationFrames = 541;

/** Keep DioramaEditorialLayer spidol arrows clear of top banner and center 3D station plaques. */
const BOOMERANG_AVOID_RECTS = [
  { x: 44, y: 26, w: 1220, h: 152 },
  { x: 375, y: 205, w: 1170, h: 550 },
];

/** Continuous Beat 2 3D Diorama editorial overlay (localFrame 0..360 — timed spidol notes at f24, f115, f210 + stamp at f275). */
const B2_DIORAMA_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: BOOMERANG_AVOID_RECTS,
  notes: [
    {
      badge: "STATION 01 · MINT DOCK",
      text: "$0 standard shipping —\n4.46-lb brass boxes to porches!",
      x: 74,
      y: 650,
      arrowStartX: 416,
      arrowStartY: 716,
      targetX: 556,
      targetY: 536,
      curveOffset: 34,
      startFrame: 24,
      endFrame: 126,
      fontSize: 34,
      rotationDeg: -1.4,
      maxWidth: 368,
      seed: 4251,
    },
    {
      badge: "STATION 02 · BANK DROP",
      text: "Sealed rolls deposited at par —\n$284M cycled for free miles!",
      x: 1412,
      y: 304,
      arrowStartX: 1404,
      arrowStartY: 382,
      targetX: 992,
      targetY: 486,
      curveOffset: -28,
      startFrame: 115,
      endFrame: 224,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 4252,
    },
    {
      badge: "STATION 03 · FED VAULT",
      text: "Banks truck unwanted metal\nstraight into steel cages!",
      x: 74,
      y: 650,
      arrowStartX: 416,
      arrowStartY: 716,
      targetX: 1296,
      targetY: 534,
      curveOffset: 32,
      startFrame: 210,
      endFrame: 360,
      fontSize: 34,
      rotationDeg: -1.2,
      maxWidth: 368,
      seed: 4253,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 472,
      y: 446,
      width: 240,
      height: 132,
      label: "$0 POSTAGE",
      startFrame: 34,
      endFrame: 192,
      seed: 4254,
    },
    {
      kind: "underline",
      x: 1170,
      y: 604,
      width: 268,
      height: 102,
      label: "1.4B VAULT GLUT",
      startFrame: 198,
      endFrame: 360,
      seed: 4255,
    },
  ],
  stickers: [
    {
      src: "media/ep42/coin_box_cutout.png",
      label: "4.464 LB COIN BOX",
      sublabel: "Ten 25-coin rolls · $250 face",
      position: "top-right",
      startFrame: -8,
      durationFrames: 186,
      stickerSize: 156,
      accent: "red",
      seed: 4256,
    },
    {
      src: "media/nbe/vault_wheel_cutout.png",
      label: "STEEL STORAGE CAGES",
      sublabel: "Fresh metal never spent!",
      position: "top-right",
      startFrame: 174,
      durationFrames: 190,
      stickerSize: 156,
      accent: "ink",
      seed: 4257,
    },
  ],
  miniChart: {
    title: "FED $1 COIN STOCKPILE",
    unitLabel: "FED 2011 RPT",
    bars: [
      { label: "Q1 2007 Baseline", value: 67, displayValue: "$67M" },
      { label: "May 31, 2011 Stock", value: 1252, displayValue: "$1.25B" },
      { label: "Dec 2011 Surplus", value: 1400, displayValue: "~1.4B", isRed: true },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -8,
    durationFrames: 372,
    width: 454,
  },
  stamp: {
    topLabel: "FEDERAL RESERVE 2011 REPORT TO CONGRESS",
    text: "BOOMERANG LOOP",
    subLabel: "MINT DOCK → BANK TELLER → FED STEEL VAULT",
    x: 678,
    y: 862,
    width: 564,
    rotationDeg: -1.4,
    startFrame: 275,
    endFrame: 360,
  },
};

export const Ep42Ch05: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + B1_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_BROLL_DUR + S1[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + B1_BROLL_DUR + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 26, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.17, durationFrames: 18 },
    { frame: B2.startFrame + 118, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 275, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + DIORAMA_3D_FRAMES + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + B3_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + S3[1].startFrame + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[1].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[2].startFrame + 18, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH05.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_boomerang_problem (0..441, 441f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_04_warehouse_boxes.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · THE BOOMERANG VAULT GLUT"
          badgeText="ZERO CIRCULATION"
          badgeSub="Instead of buying sandwiches or bus fare, shipped coins turned into heavy financial boomerangs."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep42/coin_box_cutout.png"
            label="4.464-LB PARCEL DROP"
            sublabel="Straight to the teller window!"
            position="top-right"
            stickerSize={156}
            startFrame={-6}
            durationFrames={78}
            seed={4250}
          />
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1110}
            y={236}
            width={670}
            height={304}
            label="BANKS RETURN METAL TO FED VAULTS"
            color={NBE_COLORS.red}
            startFrame={68}
            durationFrames={72}
            seed={4259}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4251}>
              <SafeKicker label="PHYSICAL PARCEL WEIGHT · 31 U.S.C. § 5112 COIN MASS SPEC" tone="red" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep42/coin_box_cutout.png"
                backgroundWord="4.5 LB BOOMERANG"
                x={88}
                y={162}
                width={1744}
                height={610}
                cutoutWidth={540}
                rotationDeg={-4}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "SINGLE $1 COIN", value: "8.100g MANGANESE-BRASS" },
                  { label: "$250 DIRECT SHIP BOX", value: "4.464 LBS (250 COINS)", accent: true },
                  { label: "$1,000 LOOP (4 BOXES)", value: "17.86 LBS HAULED TO BANK", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4252}>
            <SafeKicker label="FEDERAL SPEC LEDGER · DIRECT SHIP BOX WEIGHT & BANK RETURN" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="U.S. MINT DIRECT SHIP SPECIFICATION · 31 U.S.C. § 5112"
              filingMeta="4.464 LBS PER $250 BOX · 8.100g PER COIN"
              excerptLines={[
                {
                  text: "Each Direct Ship carton packs ten 25-coin rolls (250 manganese-brass $1 coins) weighing 2,025 grams — 4.464 lbs per $250 box.",
                  highlightPhrase: "4.464 lbs per $250 box",
                  highlightColor: "red",
                  highlightFrame: -8,
                },
                {
                  text: "Every single $1 coin weighs 8.100g, turning a standard four-box $1,000 mileage order into 17.86 lbs of deadweight metal.",
                  highlightPhrase: "8.100g",
                  highlightColor: "red",
                  highlightFrame: 8,
                },
                {
                  text: "Commercial banks lacked retail cash demand, immediately bundling deposited rolls onto armored trucks back to Federal Reserve vaults.",
                  highlightPhrase: "back to Federal Reserve vaults",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Zero circulation!"
              x={140}
              y={192}
              width={1640}
              rotationDeg={-0.6}
              startFrame={-12}
              seed={4252}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "DIRECT SHIP PARCEL", value: "TEN 25-COIN ROLLS ($250)" },
                { label: "METAL WEIGHT", value: "4.464 LBS / BOX (8.100g)", accent: true },
                { label: "BANK RESPONSE", value: "SHIP STRAIGHT TO FED VAULT", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_BROLL_DUR + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4253}>
              <SafeKicker label="THE UNWANTED METAL CONVEYOR BELT · ZERO SPEND IN COMMERCE" tone="red" />
              <MarkerFlowDiagram
                title="HOW $250 BOXES *BOOMERANGED* BACK TO THE FED"
                subtitle="Instead of circulating at coffee shops or bus fare boxes, sealed coin rolls bounced straight from teller windows into Reserve vaults"
                layout="horizontal"
                nodes={[
                  { id: "mint", label: "1. U.S. MINT", sub: "$0 Free Shipping" },
                  { id: "porch", label: "2. PORCH DROP", sub: "4.464-lb Carton", isRed: true },
                  { id: "teller", label: "3. LOCAL BANK", sub: "Deposited Sealed" },
                  { id: "fed", label: "4. FED VAULT", sub: "Armored Return", isRed: true },
                ]}
                edges={[
                  { from: "mint", to: "porch", label: "FREE POSTAGE", isRed: true },
                  { from: "porch", to: "teller", label: "PAR DEPOSIT" },
                  { from: "teller", to: "fed", label: "SURPLUS DUMP", isRed: true },
                  { from: "fed", to: "mint", label: "STATUTORY MINTING" },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={545}
                startFrame={-12}
                seed={4253}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep42/coin_box_cutout.png"
                items={[
                  { label: "RETAIL SPENDING", value: "BYPASSED COMPLETELY" },
                  { label: "BANK BURDEN", value: "ARMORED RETURN FREIGHT", accent: true },
                  { label: "FINAL DESTINATION", value: "FEDERAL RESERVE STEEL CAGES", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_diorama (441..937, 496f) ==================== */}
      {/* STRICTLY 1 CONTINUOUS 3D HERO MOUNT: 360f <= 380f (hits midpoint sampler f248 dead center!) */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <MintLoopArbitrageDiorama
          width={1920}
          height={1080}
          mode="boomerang_loop"
          title="THE $1 COIN BOOMERANG PIPELINE"
          subtitle="MINT DOCK ($0 SHIP) → PORCH PARCEL → BANK DROP → 1.4B IDLE COINS IN FED VAULTS"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_DIORAMA_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_3D_FRAMES} durationInFrames={B2_BROLL_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep42/broll/broll_06_freight_truck.mp4"
            mode="fullbleed"
            kicker="CROSS-COUNTRY METAL FREIGHT · ZERO COMMERCIAL USE"
            badgeText="HIGHWAY LOOP"
            badgeSub="Freshly stamped brass coins traveled cross-country highways just to sit untouched inside steel cages."
            playbackRate={0.86}
            brightness={1.04}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep42/dollar_coin_cutout.png"
              label="UNTOUCHED IN STEEL CAGES"
              sublabel="Stamped, shipped, then locked!"
              position="top-right"
              stickerSize={156}
              startFrame={-6}
              durationFrames={124}
              seed={4258}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_fed_audit_ratio (937..1468, 531f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_05_stacked_cartons.mp4"
          mode="fullbleed"
          kicker="FEDERAL RESERVE 2011 REPORT TO CONGRESS · RETURN AUDIT"
          badgeText="BROKEN PIPE"
          badgeSub="Reserve Banks ordered zero Native American $1 coins — yet nearly 60% flooded straight back into Fed vaults."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1140}
            y={228}
            width={620}
            height={310}
            label="0 RESERVE BANK ORDERS FOR NATIVE $1"
            color={NBE_COLORS.red}
            startFrame={-4}
            durationFrames={74}
            seed={4260}
          />
          <BrollFloatingStatChartNBE
            title="FED VAULT RETURN RATES"
            unitLabel="FED 2011 RPT"
            bars={[
              { label: "Presidential $1 Returned", value: 40, displayValue: "~40%" },
              { label: "Native American $1 Returned", value: 60, displayValue: "~60%", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={64}
            durationFrames={76}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4261}>
              <SafeKicker label="FEDERAL RESERVE 2011 REPORT TO CONGRESS · BOOMERANG RETURN RATES" tone="red" />
              <MarkerSplitBar
                title="ROUGHLY *40%* OF PRESIDENTIAL $1 COINS RETURNED TO FED VAULTS"
                subtitle="Statutory bank deliveries + Direct Ship drops overwhelmed retail demand across commercial teller windows"
                segments={[
                  { label: "Returned Straight to Fed Vaults", value: 40, displayValue: "~40%", isRed: true },
                  { label: "Held by Collectors / Circulating", value: 60, displayValue: "~60%" },
                ]}
                surface="ink"
                x={88}
                y={176}
                width={1744}
                height={330}
                startFrame={-12}
                seed={4261}
              />

              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 560,
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "22px 32px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 24,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, letterSpacing: 1.6, color: NBE_SURFACES.ink.accentText }}>
                    EVEN WORSE · NATIVE AMERICAN $1 SERIES (DIRECT SHIP FAVORITE)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 34, fontWeight: 800, color: "#FAFAF7", marginTop: 6 }}>
                    Nearly 60% Returned — Despite 0 Ordered by Reserve Banks
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                  ~60% BACK
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep42/dollar_coin_cutout.png"
                items={[
                  { label: "PRESIDENTIAL $1 RETURN", value: "~40% BACK TO FED" },
                  { label: "NATIVE AMERICAN $1 RETURN", value: "~60% BACK TO FED", accent: true },
                  { label: "FED NATIVE $1 ORDERS", value: "0 COINS ORDERED", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4262}>
            <SafeKicker label="THE ACCIDENTAL CONVEYOR BELT · NATIVE AMERICAN $1 AUDIT" tone="red" />
            <MarkerSplitBar
              title="NEARLY *60%* OF NATIVE AMERICAN $1 COINS FLOODED FED VAULTS"
              subtitle="Federal Reserve Banks ordered 0 Native American $1 coins directly — Direct Ship buyers & local banks piped them in"
              segments={[
                { label: "Returned Straight to Fed Vaults (0 Fed Orders!)", value: 60, displayValue: "~60%", isRed: true },
                { label: "Retained Outside Fed Vaults", value: 40, displayValue: "~40%" },
              ]}
              surface="ink"
              x={88}
              y={178}
              width={1744}
              height={340}
              startFrame={-12}
              seed={4262}
            />

            <CutoutSpecimenStrip
              src="media/ep42/coin_box_cutout.png"
              tag="DIRECT SHIP COMPOSITION THRU JUNE 1, 2011 · FED REPORT"
              caption="$184M Native American $1 coins + $60M Presidential $1 coins = $244M shipped before final July 2011 $284M surge."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "RESERVE BANK ORDERS", value: "0 NATIVE AMERICAN $1" },
                { label: "DIRECT SHIP VOLUME", value: "$184M NATIVE (THRU JUN '11)", accent: true },
                { label: "BOOMERANG RATE", value: "NEARLY 60% RETURNED", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4263}>
              <SafeKicker label="THE ACCIDENTAL CONVEYOR BELT · WHO ACTUALLY ORDERED THE METAL?" tone="red" />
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
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `10px solid ${NBE_COLORS.ink}`,
                    padding: "30px 36px",
                    minHeight: 410,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      FEDERAL RESERVE BANK ORDERS (NATIVE $1)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 14 }}>
                      <RedPenWrap mode="circle" startFrame={-8} padX={24} padY={12}>
                        0 COINS
                      </RedPenWrap>
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 18 }}>
                      Regional Reserve Banks saw empty retail demand and placed zero direct Mint orders for Native American $1 coins.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12 }}>
                    COMMERCIAL BANK DEMAND = ZERO
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "30px 36px",
                    minHeight: 410,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0 rgba(215,38,30,0.14)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                      DIRECT SHIP CONVEYOR BELT (BUYERS → BANKS → FED)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 14 }}>
                      $284M
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 18 }}>
                      32,150 Direct Ship buyers swiped rewards cards, dumped sealed rolls at branches, and flooded Fed storage backdoors.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: `2px dashed ${NBE_COLORS.red}`, paddingTop: 12 }}>
                    ~20% OF THE ENTIRE 1.4B VAULT GLUT
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "DIRECT SHIP TOTAL", value: "$284M (260,794 ORDERS)" },
                  { label: "AVG PER BUYER", value: "~$8,834 CYCLED", accent: true },
                  { label: "CONVEYOR RESULT", value: "~60% NATIVE $1 IN FED VAULTS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_vault_overflow (1468..2000, 532f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep42/broll/broll_07_plane_wing_clouds.mp4"
          mode="fullbleed"
          kicker="SURPLUS EXPLOSION · 2007 TO DECEMBER 2011"
          badgeText="1.4B IDLE COINS"
          badgeSub="Combined with statutory deliveries, Federal Reserve stockpiles ballooned from $67M to nearly 1.4 billion idle coins."
          playbackRate={0.86}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="FED $1 COIN VAULT SURPLUS"
            unitLabel="2007–2011"
            bars={[
              { label: "Q1 2007 Baseline", value: 67, displayValue: "$67M" },
              { label: "May 2011 Audit", value: 1252, displayValue: "$1,252M" },
              { label: "Dec 2011 Peak Glut", value: 1400, displayValue: "~1.4B", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={128}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4264}>
              <SafeKicker label="FEDERAL RESERVE VAULT STOCKPILE · 21× SURPLUS SURGE (2007–2011)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <StagedMarkerLineChart
                  title="FED $1 COIN VAULT STOCKPILE: *$67M TO ~1.4 BILLION*"
                  subtitle="Federal Reserve 2011 Report & White House Dec 2011 Halt Notice (Statutory Bank Shipments + Direct Ship Boomerang)"
                  series={[
                    {
                      name: "Fed Vault $1 Coin Surplus ($M / Coins)",
                      isRed: true,
                      revealStartFrame: -12,
                      revealDurationFrames: 24,
                      points: [
                        { label: "Q1 2007", value: 67, displayValue: "$67M" },
                        { label: "2009", value: 780, displayValue: "~$780M" },
                        { label: "MAY 2011", value: 1252, displayValue: "$1,252M" },
                        { label: "DEC 2011", value: 1400, displayValue: "~1.4B COINS" },
                      ],
                    },
                  ]}
                  maxValue={1620}
                  calloutText="20.9× STOCKPILE SURGE IN UNDER 5 YEARS"
                  calloutFrame={6}
                  surface="cream"
                  width={1744}
                  height={564}
                  seed={4264}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "DALLAS VAULT EXPANSION", value: "~$650K BUDGETED" },
                  { label: "INTER-BANK SHIPPING", value: ">$3M COIN TRUCKING", accent: true },
                  { label: "DEC 2011 STOCKPILE", value: "~1.4B IDLE COINS", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4265}>
            <SafeKicker label="REGIONAL VAULT OVERFLOW · STORAGE & INTER-BANK FREIGHT BILL" tone="red" />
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
                  minHeight: 380,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.5 }}>
                    PLANNED DALLAS FED VAULT EXPANSION
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.95, marginTop: 12 }}>
                    ~$650K
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 14 }}>
                    Federal Reserve facilities ran short of reinforced floor space for heavy brass dollar pallets and budgeted a Dallas vault buildout.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  SOURCE: FEDERAL RESERVE 2011 REPORT TO CONGRESS
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "30px 36px",
                  minHeight: 380,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    INTER-BANK SURPLUS COIN TRUCKING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.95, marginTop: 12 }}>
                    &gt;$3 MILLION
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 14 }}>
                    Reserve Banks budgeted over $3M purely to haul surplus dollar coins between regional vaults that had overflowed.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  HAULING UNWANTED CASH FROM VAULT TO VAULT
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/vault_wheel_cutout.png"
              tag="STORAGE OVERFLOW · 1.4 BILLION IDLE COINS BY DEC 2011"
              caption="1.4B brass $1 coins weighed over 11,340 metric tons — sitting idle in steel cages instead of cash registers."
              left={88}
              bottom={244}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep42/coin_box_cutout.png"
              items={[
                { label: "DALLAS VAULT", value: "~$650K PLANNED" },
                { label: "INTER-BANK TRUCKING", value: ">$3M BUDGETED", accent: true },
                { label: "PEAK SURPLUS", value: "~1.4B IDLE COINS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4266}>
              <SafeKicker label="THE TRIPLE-PAY TAXPAYER VERDICT · STAMP · SHIP · LOCK AWAY" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 198,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 28,
                }}
              >
                {[
                  {
                    step: "01 · PAID TO STAMP",
                    metric: "15¢ / COIN",
                    detail: "Variable minting cost on every manganese-brass $1 coin struck under P.L. 109-145.",
                  },
                  {
                    step: "02 · PAID TO SHIP",
                    metric: "$0 + 1.9%",
                    detail: "Free parcel postage on 4.46-lb boxes plus Treasury's separate credit-card swipe fee.",
                  },
                  {
                    step: "03 · PAID TO STORE",
                    metric: ">$3M + $650K",
                    detail: "Inter-bank armored trucking & Dallas vault expansion to lock 1.4B coins in steel cages.",
                  },
                ].map((card) => (
                  <div
                    key={card.step}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `3.5px solid ${NBE_COLORS.ink}`,
                      borderTop: `10px solid ${NBE_COLORS.ink}`,
                      padding: "28px 28px",
                      minHeight: 356,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "10px 10px 0 rgba(17,17,17,0.22)",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                        {card.step}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 72, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                        {card.metric}
                      </div>
                      <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.34, marginTop: 14 }}>
                        {card.detail}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 10 }}>
                      <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>PUBLIC TAB</span>
                      <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>ZERO CIRCULATION</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ position: "absolute", right: 110, top: 104 }}>
                <Img
                  src={staticFile("media/ep42/dollar_coin_cutout.png")}
                  style={{ width: 96, height: 96, objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.34))" }}
                />
              </div>

              <CutoutSpecimenStrip
                src="media/ep42/coin_box_cutout.png"
                tag="THE PUBLIC LEDGER VERDICT · 2008–2011"
                caption="Taxpayers paid three times for the same dollar coin: mint it, mail it free with rewards, then vault it forever."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "MINTING COST", value: "15¢ PER BRASS COIN" },
                  { label: "FED STORAGE COST", value: "$650K VAULT + >$3M SHIP", accent: true },
                  { label: "NEXT BREAKPOINT", value: "JULY 2011 SHUTDOWN →", accent: true },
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
