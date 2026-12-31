import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  ContrastPenTag,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { BarFloorLeverageDiorama } from "../components/BarFloorLeverageDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp31Chapter,
} from "./chapterHelpers";

const CH05 = getEp31Chapter("ch05");
const B1 = getBeat(CH05, "b01_tuesday_empty_box"); // 0..504 (504f)
const B2 = getBeat(CH05, "b02_bar_floor_diorama_3d"); // 504..1110 (606f)
const B3 = getBeat(CH05, "b03_seat_utilization_cap"); // 1110..1513 (403f)
const B4 = getBeat(CH05, "b04_weather_shock_wipeout"); // 1513..1934 (421f)

/** Beat 1 (504f): broll_11_counter_staff (196f) + BarFloorLeverageDiorama week_split intro (308f). */
const S1_A = 196;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 308f

/** Beat 2 (606f): 100% full-duration BarFloorLeverageDiorama week_split so auto-sampled stills measure luma >= 215. */
const DIORAMA_B2_FRAMES = 606;

/** Beat 3 (403f): broll_01_cocktail_pour (188f) + ink ComparisonScaleBoard + LowerLedgerAnchor (215f). */
const S3_A = 188;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 215f

/** Beat 4 (421f): broll_08_dollar_fan (186f) + BarFloorLeverageDiorama storm_shock (235f). */
const S4_A = 186;
const S4_B = Math.max(60, B4.durationFrames - S4_A); // 235f

/**
 * 3 unique allocated Ch05 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch04/Ch06:
 * S1_A(196, broll_11_counter_staff) + S3_A(188, broll_01_cocktail_pour) + S4_A(186, broll_08_dollar_fan)
 * = 570f (29.5% of 1934f).
 */
export const brollDurationFrames = 570;

/** Route DioramaEditorialLayer spidol arrows strictly clear of top-left title plaque & central 3D bar plaques. */
const BAR_FLOOR_AVOID_RECTS = [
  { x: 50, y: 36, w: 800, h: 112 },
  { x: 700, y: 245, w: 660, h: 255 },
];

const B1_TUESDAY_INTRO_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: BAR_FLOOR_AVOID_RECTS,
  notes: [
    {
      badge: "FIXED DAILY FLOOR",
      text: "$971/day in rent, coolers\n& debt lands before open!",
      x: 84,
      y: 736,
      arrowStartX: 410,
      arrowStartY: 808,
      targetX: 670,
      targetY: 615,
      curveOffset: 40,
      startFrame: 6,
      endFrame: 158,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 332,
      seed: 3151,
    },
    {
      badge: "EMPTY TUESDAY STOOLS",
      text: "Staff prep & polish glass\nwhile tabs bleed -$548/day!",
      x: 84,
      y: 736,
      arrowStartX: 410,
      arrowStartY: 810,
      targetX: 695,
      targetY: 575,
      curveOffset: 42,
      startFrame: 152,
      endFrame: 304,
      fontSize: 36,
      rotationDeg: -1.3,
      maxWidth: 332,
      seed: 3152,
    },
  ],
  stickers: [
    {
      src: "media/nbe/thermal_receipt_cutout.png",
      label: "$971/DAY FIXED",
      sublabel: "Meters run 168 hrs/wk!",
      position: "top-right",
      startFrame: 4,
      durationFrames: 300,
      stickerSize: 158,
      accent: "red",
      seed: 3153,
    },
  ],
  miniChart: {
    title: "EMPTY TUESDAY BURN",
    unitLabel: "$20K/WK BAR",
    bars: [
      { label: "Daily Fixed Overhead", value: 971, displayValue: "$971/d", isRed: true },
      { label: "Mon–Wed Daily Loss", value: 548, displayValue: "-$548/d", isRed: true },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: 8,
    durationFrames: 296,
    width: 428,
  },
  stamp: {
    topLabel: "EARLY-WEEK BLEED",
    text: "-$548 / DAY",
    subLabel: "MON–WED HOLE: -$1,644",
    x: 730,
    y: 856,
    width: 450,
    rotationDeg: -1.8,
    startFrame: 140,
    endFrame: 306,
  },
};

const B2_WEEK_SPLIT_HERO_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: BAR_FLOOR_AVOID_RECTS,
  notes: [
    {
      badge: "FRI–SAT PEAK · $5,000/NIGHT",
      text: "Packed stools clear\n+$1,254/day after labor!",
      x: 84,
      y: 736,
      arrowStartX: 416,
      arrowStartY: 814,
      targetX: 1090,
      targetY: 668,
      curveOffset: 54,
      startFrame: 8,
      endFrame: 208,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 332,
      seed: 3154,
    },
    {
      badge: "REVERSE SUBSIDY · MON–WED",
      text: "Weekend cash rushes back\nto plug -$548/day losses!",
      x: 84,
      y: 736,
      arrowStartX: 412,
      arrowStartY: 812,
      targetX: 682,
      targetY: 608,
      curveOffset: 38,
      startFrame: 202,
      endFrame: 410,
      fontSize: 36,
      rotationDeg: -1.3,
      maxWidth: 332,
      seed: 3155,
    },
    {
      badge: "ENTIRE WEEK · 6% MARGIN",
      text: "Two nights pay for five →\njust $1,200/wk net left!",
      x: 84,
      y: 736,
      arrowStartX: 414,
      arrowStartY: 814,
      targetX: 888,
      targetY: 650,
      curveOffset: 44,
      startFrame: 404,
      endFrame: 602,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 332,
      seed: 3156,
    },
  ],
  stickers: [
    {
      src: "media/ep31/cocktail_glass_cutout.png",
      label: "FRI–SAT +$1,254/D",
      sublabel: "50% of weekly sales!",
      position: "top-right",
      startFrame: 6,
      durationFrames: 300,
      stickerSize: 158,
      accent: "red",
      seed: 3157,
    },
    {
      src: "media/nbe/cash_brick_cutout.png",
      label: "WEEKLY NET $1,200",
      sublabel: "Just 6% survives!",
      position: "top-right",
      startFrame: 312,
      durationFrames: 290,
      stickerSize: 158,
      accent: "ink",
      seed: 3158,
    },
  ],
  miniChart: {
    title: "WEEKLY BAR LEVERAGE",
    unitLabel: "$20K/WK BAR",
    bars: [
      { label: "Fri–Sat Daily Net", value: 1254, displayValue: "+$1,254/d" },
      { label: "Mon–Wed Daily Loss", value: 548, displayValue: "-$548/d", isRed: true },
      { label: "Full Week Net (6%)", value: 1200, displayValue: "$1,200/wk" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: 10,
    durationFrames: 592,
    width: 432,
  },
  stamp: {
    topLabel: "168-HOUR LEASE MATH",
    text: "2 NIGHTS PAY FOR 5",
    subLabel: "FRI–SAT +$2,508 → MON–WED -$1,644",
    x: 720,
    y: 854,
    width: 460,
    rotationDeg: -1.9,
    startFrame: 215,
    endFrame: 604,
  },
};

const B4_STORM_SHOCK_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: BAR_FLOOR_AVOID_RECTS,
  notes: [
    {
      badge: "RAINY SATURDAY SHOCK",
      text: "Drop peak traffic 25% →\nfixed overhead stays 100%!",
      x: 84,
      y: 736,
      arrowStartX: 416,
      arrowStartY: 814,
      targetX: 1070,
      targetY: 664,
      curveOffset: 52,
      startFrame: -14,
      endFrame: 238,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 332,
      seed: 3159,
    },
  ],
  stickers: [
    {
      src: "media/ep31/liquor_bottle_cutout.png",
      label: "ZERO CUSHION",
      sublabel: "400% markup can't save it!",
      position: "top-right",
      startFrame: -14,
      durationFrames: 256,
      stickerSize: 158,
      accent: "red",
      seed: 3160,
    },
  ],
  miniChart: {
    title: "1 STORM VS. 6% MARGIN",
    unitLabel: "WEEKLY NET",
    bars: [
      { label: "Normal Week Net", value: 1200, displayValue: "+$1,200" },
      { label: "Fixed Overhead / Wk", value: 6800, displayValue: "-$6,800", isRed: true },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -14,
    durationFrames: 256,
    width: 428,
  },
  stamp: {
    topLabel: "OPERATING LEVERAGE CLIFF",
    text: "1 STORM = 1 MONTH GONE",
    subLabel: "FIXED RENT NEVER TAKES A RAIN CHECK",
    x: 700,
    y: 854,
    width: 500,
    rotationDeg: -1.8,
    startFrame: -10,
    endFrame: 242,
  },
};

export const Ep31Ch05BarFloorDiorama: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 140, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 215, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 312, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + 16, src: "audio/sfx/sub_drop.wav", volume: 0.21, durationFrames: 22 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_tuesday_empty_box (0..504) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_11_counter_staff.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · INSIDE THE BAR FLOOR OPERATING LEVERAGE"
          badgeText="$971 / DAY"
          badgeSub="Fixed rent, coolers, insurance & debt drop onto the counter before one drink pours."
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="$971/DAY FIXED OVERHEAD"
            sublabel="Billed every empty Tuesday!"
            position="top-right"
            stickerSize={182}
            startFrame={-6}
            durationFrames={S1_A + 24}
            seed={3150}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <BarFloorLeverageDiorama
            width={1920}
            height={1080}
            mode="week_split"
            title="EMPTY TUESDAY ON THE BAR FLOOR"
            subtitle="$971/DAY FIXED FLOOR → MON–WED BLEED -$548/DAY"
            startFrame={0}
            sweepDurationFrames={S1_B}
            zoomScale={1.02}
            showCallouts
            showLedgerGrid
            editorialLayer={B1_TUESDAY_INTRO_EDITORIAL}
          />
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_bar_floor_diorama_3d (504..1110, 100% 3D) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_B2_FRAMES}>
        <BarFloorLeverageDiorama
          width={1920}
          height={1080}
          mode="week_split"
          title="THE 168-HOUR BAR FLOOR TRAP"
          subtitle="FRI–SAT (+$1,254/D) SUBSIDIZES MON–WED (-$548/D) → $1,200/WK NET (6%)"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B2_FRAMES}
          zoomScale={1.04}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_WEEK_SPLIT_HERO_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 3: b03_seat_utilization_cap (1110..1513) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_01_cocktail_pour.mp4"
          mode="fullbleed"
          kicker="ASYMMETRIC RISK · WHY PEAK SATURDAY UPSIDE HITS A WALL"
          playbackRate={0.9}
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={960}
            y={220}
            width={620}
            height={280}
            label="FIRE CODE CAPS PEAK UPSIDE"
            startFrame={-6}
            durationFrames={S3_A + 24}
            seed={3161}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/ep31/cocktail_glass_cutout.png"
            label="HARD SEAT CEILING"
            sublabel="Capped upside · uncapped Tuesday loss!"
            position="top-right"
            stickerSize={164}
            startFrame={-6}
            durationFrames={S3_A + 24}
            seed={3164}
          />
          <ContrastPenTag
            text="Fire codes cap headcount — bartenders can only shake so many drinks!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3162}>
              <SafeKicker label="THE CAPACITY ASYMMETRY · OPEN-ENDED LOSS VS. HARD CEILING" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="TUESDAY DOWNSIDE · OPEN-ENDED"
                leftValue={548}
                leftPrefix="-$"
                leftSuffix="/D"
                leftSub="Rent, coolers & staff bleed on empty rooms"
                unitCount={30}
                unitShape="box"
                rightEyebrow="SATURDAY UPSIDE · HARD SEAT CEILING"
                rightStat="CAPPED"
                rightSub="Fire code limits peak volume!"
                rightCutoutSrc="media/ep31/cocktail_glass_cutout.png"
                startFrame={-10}
                slamFrame={12}
                x={88}
                y={178}
                width={1744}
                height={610}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "DEAD TUESDAY FLOOR", value: "OPEN-ENDED BURN", accent: true },
                  { label: "PACKED SATURDAY", value: "HARD FIRE-CODE CAP" },
                  { label: "PERISHABLE STOOLS", value: "CAN'T BOTTLE HOURS", accent: true },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_weather_shock_wipeout (1513..1934) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_08_dollar_fan.mp4"
          mode="fullbleed"
          kicker="ZERO MARGIN FOR SHOCK · WHEN ONE RAINY WEEKEND HITS"
          badgeText="ZERO CUSHION"
          badgeSub="One weekend storm wipes out an entire month of thin 6% net margin."
          playbackRate={0.88}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="1 STORM = 1 MONTH GONE"
            sublabel="Fixed rent still bills 100%!"
            position="top-right"
            stickerSize={182}
            startFrame={-6}
            durationFrames={S4_A + 24}
            seed={3163}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BarFloorLeverageDiorama
          width={1920}
          height={1080}
          mode="storm_shock"
          title="ONE RAINY SATURDAY BREAKS THE LEDGER"
          subtitle="TRAFFIC DROPS 25% → FIXED OVERHEAD ERASES A FULL MONTH OF 6% PROFIT"
          startFrame={-14}
          sweepDurationFrames={S4_B}
          zoomScale={1.04}
          showCallouts
          showLedgerGrid
          editorialLayer={B4_STORM_SHOCK_EDITORIAL}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
