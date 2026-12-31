import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { BuffetSteamTableDiorama } from "../components/BuffetSteamTableDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp34Chapter,
} from "./chapterHelpers";

const CH05 = getEp34Chapter("ch05");
const B1 = getBeat(CH05, "b01_cook_to_order_gap"); // 0..299 (299f)
const B2 = getBeat(CH05, "b02_diorama_steam_table"); // 299..1081 (782f)
const B3 = getBeat(CH05, "b03_plate_shrink_study"); // 1081..1540 (459f)

/** Beat 1 (299f): broll_02 commercial buffet tray (160f) + ink cook-to-order vs steam-table contrast slab (139f). */
const S1_A = 160;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 139f

/**
 * Beat 2 (782f): SINGLE continuous BuffetSteamTableDiorama hero mount (580f, <= 600f cloud 3D budget,
 * covering both _diorama_3d stills at luma >= 230) + broll_10 chopping cheap potato starch (112f)
 * + cream MarkerDonutChart Silvennoinen et al. 2019 waste split (90f).
 */
const DIORAMA_B2_FRAMES = 580;
const S2_B_BROLL = 112;
const S2_C = Math.max(60, B2.durationFrames - DIORAMA_B2_FRAMES - S2_B_BROLL); // 90f

/** Beat 3 (459f): broll_15 slicing bright salad (172f) + crimson CutoutStage callout-pin tongs (147f) + cream EditorialBarChart (140f). */
const S3_A = 172;
const S3_B = 147;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 140f

/**
 * 3 unique allocated Ch05 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch04 or Ch06:
 * S1_A(160, broll_02) + S2_B_BROLL(112, broll_10) + S3_A(172, broll_15) = 444f (28.8% of 1540f).
 */
export const brollDurationFrames = 444;

/** Route DioramaEditorialLayer spidol arrows strictly clear of top-left banner & central 3D steam table / carving plaques / waste trough. */
const STEAM_TABLE_AVOID_RECTS = [
  { x: 44, y: 32, w: 860, h: 124 },
  { x: 460, y: 170, w: 1000, h: 520 },
];

const B2_STEAM_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: STEAM_TABLE_AVOID_RECTS,
  notes: [
    {
      badge: "SILVENNOINEN ET AL. (2019)",
      text: "51 Finnish buffets audited →\n17.5% prepared food wasted!",
      x: 78,
      y: 716,
      arrowStartX: 414,
      arrowStartY: 794,
      targetX: 880,
      targetY: 724,
      curveOffset: 42,
      startFrame: -12,
      endFrame: 215,
      fontSize: 34,
      rotationDeg: -1.4,
      maxWidth: 344,
      seed: 3453,
    },
    {
      badge: "SERVING-LINE BLEED",
      text: "11.3% dumped from steam pans\nbefore a single diner eats!",
      x: 78,
      y: 716,
      arrowStartX: 414,
      arrowStartY: 794,
      targetX: 700,
      targetY: 575,
      curveOffset: 46,
      startFrame: 205,
      endFrame: 410,
      fontSize: 34,
      rotationDeg: -1.4,
      maxWidth: 344,
      seed: 3454,
    },
    {
      badge: "FLOOR ENGINEERING",
      text: "Cheap carbs first → pricey\nroast beef behind a carver!",
      x: 78,
      y: 716,
      arrowStartX: 414,
      arrowStartY: 796,
      targetX: 1180,
      targetY: 545,
      curveOffset: 52,
      startFrame: 400,
      endFrame: 590,
      fontSize: 34,
      rotationDeg: -1.4,
      maxWidth: 344,
      seed: 3455,
    },
  ],
  stickers: [
    {
      src: "media/ep34/chafing_dish_cutout.png",
      label: "11.3% STEAM WASTE",
      sublabel: "Dumped untouched!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 220,
      stickerSize: 158,
      accent: "red",
      seed: 3456,
    },
    {
      src: "media/nbe/cash_brick_cutout.png",
      label: "WHOLESALE DRAIN",
      sublabel: "Cash straight to bin!",
      position: "top-right",
      startFrame: 202,
      durationFrames: 215,
      stickerSize: 158,
      accent: "ink",
      seed: 3457,
    },
    {
      src: "media/ep34/serving_tongs_cutout.png",
      label: "CARVER BRAKE",
      sublabel: "Thin roast slices!",
      position: "top-right",
      startFrame: 406,
      durationFrames: 185,
      stickerSize: 158,
      accent: "red",
      seed: 3458,
    },
  ],
  miniChart: {
    title: "PREPARED FOOD WASTE",
    unitLabel: "51 BUFFETS",
    bars: [
      { label: "Serving Line (Steam)", value: 11.3, displayValue: "11.3%", isRed: true },
      { label: "Diner Plate Leftovers", value: 3.9, displayValue: "3.9%" },
      { label: "Kitchen Prep Loss", value: 2.2, displayValue: "2.2%" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 600,
    width: 438,
  },
  stamp: {
    topLabel: "SILVENNOINEN ET AL. (2019) · 482 DAYS",
    text: "17.5% PREPARED FOOD WASTED",
    subLabel: "11.3% SERVING LINE · 3.9% PLATE · 2.2% PREP",
    x: 684,
    y: 856,
    width: 536,
    rotationDeg: -1.5,
    startFrame: -12,
    endFrame: 595,
  },
};

export const Ep34Ch05SteamTableWasteTrap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 6, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 208, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 404, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + DIORAMA_B2_FRAMES + S2_B_BROLL + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + S3_B + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_cook_to_order_gap (0..299) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_02.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · THE STEAM-TABLE ABUNDANCE PENALTY"
          badgeText="ALWAYS FULL"
          badgeSub="Every steam pan stays full even when half the tables sit empty."
          playbackRate={0.9}
          brightness={1.18}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/chafing_dish_cutout.png"
            label="OPEN-TO-CLOSE HEAT"
            sublabel="Zero cook-to-order!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S1_A + 20}
            seed={3451}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3452}>
              <SafeKicker label="THE ABUNDANCE PENALTY · COOK-TO-ORDER VS OPEN STEAM TABLE" tone="red" />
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
                    borderTop: "8px solid #FAFAF7",
                    padding: "28px 34px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 548,
                    boxShadow: "0 20px 44px rgba(0,0,0,0.34)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: 1.8,
                        color: "rgba(250,250,247,0.72)",
                      }}
                    >
                      1. REGULAR FULL-SERVICE GRILL
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 18,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: 82,
                          fontWeight: 700,
                          color: "#FAFAF7",
                          lineHeight: 0.96,
                        }}
                      >
                        ON ORDER
                      </div>
                      <Img
                        src={staticFile("media/nbe/burger_cutout.png")}
                        style={{
                          width: 176,
                          height: 146,
                          objectFit: "contain",
                          filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.42))",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: "#FAFAF7",
                        marginTop: 14,
                      }}
                    >
                      SEARS STEAK AFTER YOU SIT DOWN
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 23,
                      fontWeight: 600,
                      color: "rgba(250,250,247,0.84)",
                      lineHeight: 1.32,
                      borderTop: "1.5px dashed rgba(250,250,247,0.22)",
                      paddingTop: 20,
                    }}
                  >
                    Slow Tuesday shift? Uncooked protein stays chilled in the walk-in cooler until a ticket prints.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "28px 34px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 548,
                    boxShadow: "0 20px 44px rgba(0,0,0,0.34)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: 1.8,
                        color: NBE_SURFACES.ink.accentText,
                      }}
                    >
                      2. OPEN STEAM-TABLE BUFFET
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 18,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: NBE_FONTS.condensed,
                          fontSize: 82,
                          fontWeight: 700,
                          color: NBE_SURFACES.ink.accentText,
                          lineHeight: 0.96,
                        }}
                      >
                        FULL PANS
                      </div>
                      <Img
                        src={staticFile("media/ep34/chafing_dish_cutout.png")}
                        style={{
                          width: 186,
                          height: 146,
                          objectFit: "contain",
                          filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.42))",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: NBE_SURFACES.ink.accentText,
                        marginTop: 14,
                      }}
                    >
                      MUST LOOK ABUNDANT OPEN → CLOSE
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 23,
                      fontWeight: 600,
                      color: "rgba(250,250,247,0.88)",
                      lineHeight: 1.32,
                      borderTop: "1.5px dashed rgba(255,122,115,0.32)",
                      paddingTop: 20,
                    }}
                  >
                    Every tray stays heaped under heat lamps even when half the tables sit empty — burning wholesale food cost every hour.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/chafing_dish_cutout.png"
                items={[
                  { label: "COOK-TO-ORDER", value: "ZERO STANDING TRAY LOSS" },
                  { label: "STEAM-TABLE RULE", value: "FULL PANS ALL SHIFT", accent: true },
                  { label: "SLOW-TRAFFIC RISK", value: "UNTOUCHED FOOD BINNED", accent: true },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_diorama_steam_table (299..1081) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_B_BROLL}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="FLOOR ENGINEERING · FRONT-LOADED CHEAP CARBS"
          badgeText="CARBS FIRST"
          badgeSub="Walk past salad, rolls, and potatoes before reaching roast beef."
          playbackRate={0.9}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_fries_cutout.png"
            label="STARCH BUFFER"
            sublabel="Fills plates cheaply!"
            position="top-right"
            stickerSize={164}
            startFrame={-8}
            durationFrames={S2_B_BROLL + 20}
            seed={3459}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* STRICTLY SINGLE continuous 3D mount in Ch05 (580f <= 600f budget, 411..991 covering both f462 & f924 _diorama_3d stills!) */}
      <Sequence from={B2.startFrame + S2_B_BROLL} durationInFrames={DIORAMA_B2_FRAMES}>
        <BuffetSteamTableDiorama
          width={1920}
          height={1080}
          mode="steam_table_waste"
          title="STEAM TABLE (11.3% DUMPED) → REAR CARVER BRAKE"
          subtitle="SILVENNOINEN ET AL. (2019) · 51 FINNISH BUFFETS (482 OUTLET-DAYS)"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B2_FRAMES}
          zoomScale={1.02}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_STEAM_EDITORIAL}
        />
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 44,
            backgroundColor: "rgba(250,250,247,0.94)",
            border: `2px solid ${NBE_COLORS.ink}`,
            borderLeft: `7px solid ${NBE_COLORS.red}`,
            borderRadius: 4,
            padding: "10px 18px",
            boxShadow: "0 10px 22px rgba(17,17,17,0.12)",
            zIndex: 20,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 900, color: NBE_COLORS.red, letterSpacing: "0.08em" }}>
            STEAM TABLE (11.3% DUMPED) → REAR CARVER BRAKE
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
            SILVENNOINEN ET AL. (2019) · 51 FINNISH BUFFETS (482 OUTLET-DAYS)
          </div>
        </div>
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_B2_FRAMES + S2_B_BROLL} durationInFrames={S2_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3460}>
              <SafeKicker label="SILVENNOINEN ET AL. (2019) · WASTE MANAGEMENT 97 (51 BUFFETS)" tone="red" />
              <MarkerDonutChart
                title="WHERE *17.5%* OF BUFFET FOOD VANISHES"
                subtitle="482 outlet-days across 51 Finnish buffets — 11.3% dumped from serving pans before anyone takes a bite"
                centerLabel="17.5%"
                centerSub="TOTAL WASTE"
                slices={[
                  { label: "Serving Line (Steam Pans)", value: 11.3, displayValue: "11.3% LINE", isRed: true },
                  { label: "Diner Plate Leftovers", value: 3.9, displayValue: "3.9% PLATE" },
                  { label: "Kitchen Prep Trimmings", value: 2.2, displayValue: "2.2% PREP" },
                  { label: "Actually Consumed", value: 82.5, displayValue: "82.5% EATEN" },
                ]}
                surface="cream"
                x={140}
                y={170}
                width={1640}
                height={610}
                startFrame={-12}
                seed={3460}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/chafing_dish_cutout.png"
                items={[
                  { label: "SERVING-LINE LOSS", value: "11.3% DUMPED", accent: true },
                  { label: "PLATE + PREP", value: "3.9% + 2.2%" },
                  { label: "PREPARED WASTE", value: "17.5% (MED. 18.4%)", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_plate_shrink_study (1081..1540) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="KALLBEKKEN & SÆLEN (2013) · 52 NORWEGIAN HOTEL BUFFETS"
          badgeText="-3 CM PLATE"
          badgeSub="Shrinking buffet plates by 3 cm cut food waste by 19.5% right away."
          playbackRate={0.88}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/buffet_plate_cutout.png"
            label="24 CM → 21 CM"
            sublabel="-19.5% food waste!"
            position="top-right"
            stickerSize={176}
            startFrame={-8}
            durationFrames={S3_A + 20}
            seed={3461}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3462}>
              <SafeKicker label="THE PLATE-SIZE BRAKE · KALLBEKKEN & SÆLEN (2013, ECON. LETTERS)" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep34/buffet_plate_cutout.png"
                cutoutWidth={620}
                rotationDeg={-3}
                x={180}
                y={286}
                arrowColor="#FFFFFF"
                noteColor="#FFFFFF"
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1180,
                    fromY: 268,
                    toX: 790,
                    toY: 368,
                    label: "24CM → 21CM",
                    noteX: 1210,
                    noteY: 238,
                    curveOffset: -22,
                    startFrame: -8,
                  },
                  {
                    fromX: 1180,
                    fromY: 468,
                    toX: 800,
                    toY: 486,
                    label: "-19.5% WASTE",
                    noteX: 1210,
                    noteY: 438,
                    curveOffset: -8,
                    startFrame: -2,
                  },
                  {
                    fromX: 1180,
                    fromY: 664,
                    toX: 770,
                    toY: 598,
                    label: "52 HOTELS TESTED",
                    noteX: 1210,
                    noteY: 634,
                    curveOffset: 22,
                    startFrame: 4,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/buffet_plate_cutout.png"
                items={[
                  { label: "PLATE SHRINK", value: "24 CM → 21 CM" },
                  { label: "FOOD WASTE DROP", value: "-19.5% INSTANT", accent: true },
                  { label: "SOCIAL-NORM SIGN", value: "-20.5% WASTE" },
                ]}
                bottom={104}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3463}>
              <SafeKicker label="BUFFET FLOOR BRAKES · FIELD EVIDENCE (2013–2019)" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="EVEN SMART *BRAKES* CAN'T STOP SLOW-SHIFT BLEED"
                  subtitle="Kallbekken & Sælen (2013, 52 hotels) vs Silvennoinen et al. (2019, 51 buffets) — waste still burns cash on quiet shifts"
                  rows={[
                    {
                      label: "Welcome-Back Sign",
                      value: 20.5,
                      displayValue: "-20.5%",
                      note: "52 Norwegian hotels · social-norm plate nudge",
                    },
                    {
                      label: "24 → 21 cm Plates",
                      value: 19.5,
                      displayValue: "-19.5%",
                      isRed: true,
                      note: "7.4% waste drop per 1 cm smaller (~$9/kg saved)",
                    },
                    {
                      label: "Total Prepared Waste",
                      value: 17.5,
                      displayValue: "17.5% LOST",
                      isRed: true,
                      note: "51 Finnish buffets · 11.3% dumped from steam line",
                    },
                    {
                      label: "Serving-Line Discard",
                      value: 11.3,
                      displayValue: "11.3% LINE",
                      note: "Untouched wholesale food binned at closing time",
                    },
                  ]}
                  maxValue={24}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={610}
                  startFrame={-10}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={3463}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/serving_tongs_cutout.png"
                items={[
                  { label: "PLATE SHRINK EFFECT", value: "-7.4% PER 1 CM" },
                  { label: "SAVINGS PER KG", value: "~$9 / KG SAVED" },
                  { label: "UNSOLVED RISK", value: "EMPTY-ROOM BLEED", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
