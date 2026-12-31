import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { SelfCheckoutKioskDiorama } from "../../../components/nbe/SelfCheckoutKioskDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp28Chapter,
} from "./chapterHelpers";

const CH05 = getEp28Chapter("ch05");
const B1 = getBeat(CH05, "b01_kiosk_floor_diorama_3d"); // 0..490 (490f)
const B2 = getBeat(CH05, "b02_full_cart_breakdown"); // 490..950 (460f)
const B3 = getBeat(CH05, "b03_unscanned_coin_leak"); // 950..1606 (656f)

/** Continuous 100% Bright Studio 3D stage across entire B1 (490f) so _diorama_3d midpoint hits luma >= 210. */
const DIORAMA_B1_FRAMES = 490;

/** Beat 2 (460f): 280f margin_leak 3D diorama + 180f broll_05_cashier_hand. */
const DIORAMA_B2_FRAMES = 280;
const B2_BROLL_FRAMES = Math.max(60, B2.durationFrames - DIORAMA_B2_FRAMES); // 180f

/** Beat 3 (656f): broll_08 (120) + broll_06 (120) + Crimson SplitFlap (148) + broll_07 (120) + Ink Verdict (148). */
const S3_A = 120;
const S3_B = 120;
const S3_C = 148;
const S3_D = 120;
const S3_E = Math.max(60, B3.durationFrames - S3_A - S3_B - S3_C - S3_D); // 148f

/**
 * 4 unique allocated Ch05 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch04 or Ch06:
 * B2_BROLL_FRAMES(180, broll_05_cashier_hand) + S3_A(120, broll_08_dollar_fan)
 * + S3_B(120, broll_06_mobile_pay) + S3_D(120, broll_07_customer_browse)
 * = 540f (33.6% of 1606f).
 */
export const brollDurationFrames = 540;

const KIOSK_AVOID_RECTS = [
  { x: 48, y: 36, w: 690, h: 138 },
  { x: 240, y: 150, w: 540, h: 270 },
  { x: 1100, y: 150, w: 560, h: 270 },
];

const SIX_KIOSK_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: KIOSK_AVOID_RECTS,
  notes: [
    {
      badge: "6-KIOSK POD FLOOR",
      text: "1 clerk watches 6 lanes\nfrom a single podium!",
      x: 84,
      y: 742,
      arrowStartX: 404,
      arrowStartY: 794,
      targetX: 910,
      targetY: 748,
      curveOffset: 42,
      startFrame: 12,
      endFrame: 168,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 2851,
    },
    {
      badge: "SMALL BASKETS (≤10)",
      text: "Bread, milk & eggs\nclear in under 60 sec!",
      x: 84,
      y: 470,
      arrowStartX: 398,
      arrowStartY: 534,
      targetX: 605,
      targetY: 565,
      curveOffset: 38,
      startFrame: 164,
      endFrame: 330,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 320,
      seed: 2852,
    },
    {
      badge: "SCALE WEIGHT MATCH",
      text: "Every beep matches scale\n→ thin margin stays safe!",
      x: 84,
      y: 742,
      arrowStartX: 404,
      arrowStartY: 794,
      targetX: 690,
      targetY: 630,
      curveOffset: 48,
      startFrame: 326,
      endFrame: 486,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 2853,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 500,
      y: 446,
      width: 260,
      height: 192,
      label: "SMOOTH EXPRESS FLOW",
      startFrame: 158,
      endFrame: 334,
      strokeWidth: 5,
      seed: 2854,
    },
    {
      kind: "circle",
      x: 1110,
      y: 446,
      width: 265,
      height: 196,
      label: "FULL CART RISK ZONE",
      startFrame: 332,
      endFrame: 486,
      strokeWidth: 5,
      seed: 2855,
    },
  ],
  stickers: [
    {
      src: "media/ep28/cutouts/barcode_scanner_cutout.png",
      label: "EXPRESS ≤10 ITEMS",
      sublabel: "Under 60 sec checkout!",
      position: "top-right",
      startFrame: 22,
      durationFrames: 224,
      stickerSize: 158,
      accent: "ink",
      seed: 2856,
    },
    {
      src: "media/ep28/cutouts/banana_bunch_cutout.png",
      label: "WEIGHT SCALE SYNC",
      sublabel: "Every scan verified!",
      position: "top-right",
      startFrame: 254,
      durationFrames: 228,
      stickerSize: 158,
      accent: "red",
      seed: 2857,
    },
  ],
  miniChart: {
    title: "BASKET FLOW vs SCALE SYNC",
    unitLabel: "POD FLOOR AUDIT",
    bars: [
      { label: "Small Basket (≤10 items)", value: 96, displayValue: "<60s CLEAN" },
      { label: "Scale Weight Match", value: 94, displayValue: "~2% NET OK" },
      { label: "Full Cart (40+ items)", value: 100, displayValue: "ALERT SPIKE", isRed: true },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 84,
    durationFrames: 396,
    width: 416,
  },
};

const MARGIN_LEAK_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: KIOSK_AVOID_RECTS,
  notes: [
    {
      badge: "40-ITEM FAMILY CART",
      text: "Tiny bagging deck jams\nhalfway through unload!",
      x: 84,
      y: 468,
      arrowStartX: 398,
      arrowStartY: 534,
      targetX: 1145,
      targetY: 528,
      curveOffset: 54,
      startFrame: 8,
      endFrame: 144,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 320,
      seed: 2861,
    },
    {
      badge: "5 LANES UNWATCHED",
      text: "Every red flash pulls the\nlone clerk across the aisle!",
      x: 84,
      y: 468,
      arrowStartX: 398,
      arrowStartY: 534,
      targetX: 1215,
      targetY: 515,
      curveOffset: 62,
      startFrame: 140,
      endFrame: 276,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 2862,
    },
  ],
  markers: [
    {
      kind: "x-strike",
      x: 1118,
      y: 448,
      width: 256,
      height: 184,
      label: "DECK OVERLOAD",
      startFrame: 22,
      endFrame: 152,
      strokeWidth: 5,
      seed: 2863,
    },
    {
      kind: "circle",
      x: 1272,
      y: 590,
      width: 228,
      height: 174,
      label: "SHRINK DRAIN",
      startFrame: 148,
      endFrame: 276,
      strokeWidth: 5,
      seed: 2864,
    },
  ],
  stickers: [
    {
      src: "media/ep28/cutouts/barcode_scanner_cutout.png",
      label: "ALERT LIGHT LOOP",
      sublabel: "Deck jams every 30 sec!",
      position: "top-right",
      startFrame: 14,
      durationFrames: 256,
      stickerSize: 156,
      accent: "red",
      seed: 2865,
    },
  ],
  miniChart: {
    title: "SINGLE-CLERK BLIND SPOT",
    unitLabel: "6-LANE POD",
    bars: [
      { label: "Active Lane Helped", value: 17, displayValue: "1 / 6 LANES" },
      { label: "Unwatched Machines", value: 83, displayValue: "5 UNWATCHED", isRed: true },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 42,
    durationFrames: 230,
    width: 412,
  },
  stamp: {
    topLabel: "POD SUPERVISION BREAKDOWN",
    text: "1 CLERK · 6 LANES",
    subLabel: "5 MACHINES LEFT UNWATCHED",
    x: 84,
    y: 786,
    width: 440,
    rotationDeg: -2.4,
    startFrame: 162,
  },
};

export const Ep28Ch05KioskLeakage3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + 22, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 162, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + DIORAMA_B2_FRAMES + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B + S3_C + S3_D + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_kiosk_floor_diorama_3d (0..490, 100% 3D) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={DIORAMA_B1_FRAMES}>
        <SelfCheckoutKioskDiorama
          width={1920}
          height={1080}
          mode="six_kiosk_pod"
          title="SIX-KIOSK POD FLOOR BOTTLENECK"
          subtitle="Small Baskets (≤10 Items) → Scale Sync → Clean Margin"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B1_FRAMES}
          zoomScale={1.04}
          showCallouts
          showLedgerGrid
          editorialLayer={SIX_KIOSK_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 2: b02_full_cart_breakdown (490..950) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_B2_FRAMES}>
        <SelfCheckoutKioskDiorama
          width={1920}
          height={1080}
          mode="margin_leak"
          title="40-ITEM CART OVERLOAD · MARGIN LEAK"
          subtitle="Full Cart Jams Deck → Red Alert → 5 Lanes Unwatched"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B2_FRAMES}
          zoomScale={1.05}
          showCallouts
          showLedgerGrid
          editorialLayer={MARGIN_LEAK_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_B2_FRAMES} durationInFrames={B2_BROLL_FRAMES}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep28/broll/broll_05_cashier_hand.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · ONE ATTENDANT ACROSS SIX FLASHING LANES"
            playbackRate={0.88}
            brightness={1.04}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1010}
              y={224}
              width={720}
              height={308}
              label="5 LANES UNWATCHED"
              startFrame={10}
              durationFrames={156}
              seed={522}
            />
            <ContrastPenTag
              text="Every red flash pulls the lone clerk across the aisle!"
              left={88}
              bottom={84}
              fontSize={36}
              startFrame={12}
              tone="red"
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_unscanned_coin_leak (950..1606) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_08_dollar_fan.mp4"
          mode="fullbleed"
          kicker="WHOLESALE CASH DRAIN · WHERE GROCERY MARGIN BLEEDS AWAY"
          badgeText="WHOLESALE LEAK"
          badgeSub="Every missed barcode, stacked tray, or wrong fruit code drains cash straight off the scale."
          playbackRate={0.94}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/banana_bunch_cutout.png"
            label="MISSED SCANS"
            sublabel="Supplier cash drained!"
            position="top-right"
            stickerSize={182}
            startFrame={8}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_06_mobile_pay.mp4"
          mode="fullbleed"
          kicker="SUPPLIERS PAID UPFRONT · ZERO CUSHION ON 2% NET MARGIN"
          playbackRate={0.94}
          brightness={1.05}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={1080}
            y={220}
            width={580}
            height={290}
            label="PAID UPFRONT BY GROCER"
            startFrame={8}
            durationFrames={102}
            seed={532}
          />
          <ContrastPenTag
            text="Grocer paid suppliers upfront — zero cushion for unscanned goods!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={533}>
              <SafeKicker label="THE 2% MARGIN WIPEOUT · ONE UNSCANNED $20 STEAK" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 232,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <SplitFlapCounterNBE
                  label="1 UNSCANNED $20 STEAK → PAID $100 CARTS WIPED"
                  fromValue="$20 STEAK"
                  toValue="~10 CARTS"
                  flipFrame={8}
                  flipDuration={10}
                  tone="ink"
                  width={840}
                  fontSize={86}
                />
                <HeroMetricCard tag="2% GROCERY MARGIN" sub="~$2 net profit per $100 cart!" accent="light" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={14}>
                    10× WIPE
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                items={[
                  { label: "UNSCANNED ITEM", value: "$20 STEAK (PAID UPFRONT)" },
                  { label: "PROFIT PER $100 CART", value: "~$2 NET (2% FMI AVG)", accent: true },
                  { label: "CARTS WIPED OUT", value: "~10 FULL PAID CARTS", accent: true },
                ]}
                bottom={84}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B + S3_C} durationInFrames={S3_D}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_07_customer_browse.mp4"
          mode="fullbleed"
          kicker="TEN FULL CARTS TO RECOVER ONE UNSCANNED STEAK"
          playbackRate={0.94}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="STEAK vs PAID CARTS"
            unitLabel="2% NET MARGIN"
            bars={[
              { label: "1 Paid $100 Cart Profit", value: 2, displayValue: "$2 NET" },
              { label: "10 Paid Carts Profit", value: 20, displayValue: "$20 NET" },
              { label: "1 Unscanned $20 Steak", value: 20, displayValue: "-$20 LOSS", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={6}
            durationFrames={106}
          />
          <ContrastPenTag
            text="One missed $20 steak wipes out ~10 paid $100 carts!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B + S3_C + S3_D} durationInFrames={S3_E}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={535}>
              <SafeKicker label="CHAPTER 05 VERDICT · CUT WAGES, OPENED AN UNSEALABLE LEAK" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 230,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard tag="FRONT-END RATIO" sub="1 attendant watching 6 steel lanes!" accent="light" width={510}>
                  1 : 6 POD
                </HeroMetricCard>
                <HeroMetricCard tag="SHRINK MULTIPLIER" sub="Unwatched full carts leak fast!" accent="red" width={510}>
                  <RedPenWrap mode="circle" padY={12} startFrame={12} color="#FFFFFF">
                    2× LOSS
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="GROCERY NET CUSHION" sub="Zero room for missed barcodes!" accent="light" width={510}>
                  ~2% NET
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep28/cutouts/barcode_scanner_cutout.png"
                tag="CH05 FLOOR AUDIT · UNSEALED LEAKAGE"
                caption="Cutting hourly wages opened an inventory leak across six lanes that one harried attendant cannot physically seal."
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
