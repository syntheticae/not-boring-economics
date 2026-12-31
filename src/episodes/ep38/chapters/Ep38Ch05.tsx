import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { MaranelloScarcityVaultDiorama } from "../../../components/nbe/MaranelloScarcityVaultDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp38Chapter,
} from "./chapterHelpers";

const CH05 = getEp38Chapter("ch05");
const B1 = getBeat(CH05, "b01_diorama_factory_reveal"); // 0..688 (688f)
const B2 = getBeat(CH05, "b02_sponsorship_moat_layer"); // 688..1382 (694f)
const B3 = getBeat(CH05, "b03_cash_flow_fortress"); // 1382..2167 (785f)

/**
 * Beat 1 (688f):
 * - S0 (0..135, 135f = 4.5s): broll_05_precision_workshop.mp4
 * - S1 (135..688, 553f = 18.4s): MaranelloScarcityVaultDiorama (mode="scarcity_engine")
 */
const B1_S0_DUR = 135;
const B1_S1_DUR = Math.max(120, B1.durationFrames - B1_S0_DUR); // 553f

/**
 * Beat 2 (694f):
 * - S0 (0..240, 240f = 8.0s, ends on "crowded dealer lots"): broll_04_racetrack_aerial.mp4 + BrollFloatingStatChartNBE + timed sticker
 * - S1 (240..694, 454f = 15.1s): MaranelloScarcityVaultDiorama (mode="scarcity_engine", startFrame=-553 seamless camera continuation!)
 */
const B2_S0_DUR = 240;
const B2_S1_DUR = Math.max(120, B2.durationFrames - B2_S0_DUR); // 454f
const B2_DIO_OFFSET = B1_S1_DUR; // 553f -> continuous camera sweep across B1 + B2 (total 1007f)
const SCARCITY_SWEEP_TOTAL = B1_S1_DUR + B2_S1_DUR; // 1007f

/**
 * Beat 3 (785f):
 * - S0 (0..408, 408f = 13.6s): MaranelloScarcityVaultDiorama (mode="cash_fortress")
 * - S1 (408..598, 190f = 6.33s): broll_16_factory_robot.mp4 split workshop ledger
 * - S2 (598..785, 187f = 6.23s): MarkerWaterfallChart on cream (€7.15B -> €3.69B -> €2.11B -> €1.54B + €32M Net Debt)
 */
const B3_S0_DUR = 408;
const B3_S1_DUR = 190;
const B3_S2_DUR = Math.max(90, B3.durationFrames - B3_S0_DUR - B3_S1_DUR); // 187f

/**
 * 3 unique disjoint Ch05 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch04 or Ch06:
 * B1_S0(135, broll_05_precision_workshop) + B2_S0(240, broll_04_racetrack_aerial) + B3_S1(190, broll_16_factory_robot)
 * = 565f (26.1% of 2167f).
 */
export const brollDurationFrames = 565;

/** Route DioramaEditorialLayer spidol arrows clear of top-left header plate & front 3D plaques. */
const MARANELLO_AVOID_RECTS = [
  { x: 44, y: 32, w: 1105, h: 144 },
  { x: 430, y: 205, w: 1060, h: 555 },
];

/** Beat 1 3D Diorama overlay (localFrame 0..553 — evolves every ~3.5s / 105–138f). */
const B1_DIORAMA_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: MARANELLO_AVOID_RECTS,
  notes: [
    {
      badge: "51.7% GROSS MARGIN",
      text: "€3.69B gross profit kept\nafter direct build costs!",
      x: 74,
      y: 668,
      arrowStartX: 416,
      arrowStartY: 734,
      targetX: 650,
      targetY: 530,
      curveOffset: 38,
      startFrame: -12,
      endFrame: 148,
      fontSize: 34,
      rotationDeg: -1.4,
      maxWidth: 356,
      seed: 3851,
    },
    {
      badge: "2× MASS AUTO CUSHION",
      text: "Mass rivals struggle to\nreach half this spread!",
      x: 74,
      y: 656,
      arrowStartX: 416,
      arrowStartY: 716,
      targetX: 700,
      targetY: 555,
      curveOffset: 28,
      startFrame: 140,
      endFrame: 284,
      fontSize: 34,
      rotationDeg: -1.2,
      maxWidth: 356,
      seed: 3852,
    },
    {
      badge: "€1.0B R&D (14.2% REV)",
      text: "Wide gross spread funds\n€1,014M R&D every year!",
      x: 1412,
      y: 342,
      arrowStartX: 1404,
      arrowStartY: 422,
      targetX: 1185,
      targetY: 492,
      curveOffset: -28,
      startFrame: 276,
      endFrame: 420,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3853,
    },
    {
      badge: "29.5% → 30.2% EBIT",
      text: "Still banks ~30% margins\n(9M 26 hit 30.2% EBIT)!",
      x: 1412,
      y: 342,
      arrowStartX: 1404,
      arrowStartY: 422,
      targetX: 1228,
      targetY: 518,
      curveOffset: -26,
      startFrame: 412,
      endFrame: 560,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3854,
    },
  ],
  stickers: [
    {
      src: "media/ep38/red_supercar_cutout.png",
      label: "51.7% GROSS SPREAD",
      sublabel: "€3.69B factory cushion!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 204,
      stickerSize: 158,
      accent: "red",
      seed: 3855,
    },
    {
      src: "media/ep38/tailor_swatch_cutout.png",
      label: "€1.0B R&D ENGINE",
      sublabel: "14.2% of total revenue!",
      position: "top-right",
      startFrame: 190,
      durationFrames: 190,
      stickerSize: 156,
      accent: "ink",
      seed: 3856,
    },
    {
      src: "media/nbe/brass_gauge_cutout.png",
      label: "29.5% → 30.2% EBIT",
      sublabel: "FY25 to 9M 26 audited!",
      position: "top-right",
      startFrame: 378,
      durationFrames: 185,
      stickerSize: 156,
      accent: "red",
      seed: 3857,
    },
  ],
  miniChart: {
    title: "MARANELLO MARGIN ENGINE (20-F)",
    unitLabel: "% OF FY25 REV",
    bars: [
      { label: "Gross Margin (€3.69B)", value: 51.7, displayValue: "51.7%" },
      { label: "R&D Incurred (€1.01B)", value: 14.2, displayValue: "14.2%" },
      { label: "EBIT Margin (9M 26)", value: 30.2, displayValue: "30.2%", isRed: true },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 570,
    width: 462,
  },
  stamp: {
    topLabel: "FERRARI N.V. · FY25 FORM 20-F GROSS ENGINE",
    text: "51.7% GROSS CUSHION",
    subLabel: "€1.0B R&D FUNDED · 29.5% → 30.2% EBIT",
    x: 688,
    y: 862,
    width: 538,
    rotationDeg: -1.4,
    startFrame: 22,
    endFrame: 560,
  },
};

/** Beat 2 3D Diorama overlay (anchored to B2_DIO_OFFSET = 553..1007 for seamless camera continuation). */
const B2_DIORAMA_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: MARANELLO_AVOID_RECTS,
  notes: [
    {
      badge: "MARKETING = PROFIT CENTER",
      text: "Zero TV discount blitz —\nbrand licensing pays in!",
      x: 74,
      y: 668,
      arrowStartX: 416,
      arrowStartY: 734,
      targetX: 655,
      targetY: 528,
      curveOffset: 36,
      startFrame: B2_DIO_OFFSET - 12,
      endFrame: B2_DIO_OFFSET + 150,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 356,
      seed: 3861,
    },
    {
      badge: "€820M (+22.4% YoY)",
      text: "Sponsorship, F1 & brand\njump from €670M → €820M!",
      x: 1412,
      y: 342,
      arrowStartX: 1404,
      arrowStartY: 422,
      targetX: 1205,
      targetY: 506,
      curveOffset: -28,
      startFrame: B2_DIO_OFFSET + 142,
      endFrame: B2_DIO_OFFSET + 300,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3862,
    },
    {
      badge: "400M+ TIFOSI",
      text: "F1 puts the badge before\n400M+ fans — sponsors pay!",
      x: 1412,
      y: 342,
      arrowStartX: 1404,
      arrowStartY: 422,
      targetX: 1230,
      targetY: 520,
      curveOffset: -26,
      startFrame: B2_DIO_OFFSET + 292,
      endFrame: B2_DIO_OFFSET + 462,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3863,
    },
  ],
  stickers: [
    {
      src: "media/nbe/cash_brick_cutout.png",
      label: "€820M BRAND LINE",
      sublabel: "+22.4% in one year!",
      position: "top-right",
      startFrame: B2_DIO_OFFSET - 12,
      durationFrames: 235,
      stickerSize: 156,
      accent: "red",
      seed: 3864,
    },
    {
      src: "media/ep38/red_supercar_cutout.png",
      label: "400M+ TIFOSI",
      sublabel: "Partners pick up the tab!",
      position: "top-right",
      startFrame: B2_DIO_OFFSET + 220,
      durationFrames: 242,
      stickerSize: 158,
      accent: "ink",
      seed: 3865,
    },
  ],
  miniChart: {
    title: "SPONSORSHIP & BRAND SURGE",
    unitLabel: "FORM 20-F (€M)",
    bars: [
      { label: "FY23 Sponsorship/Brand", value: 572, displayValue: "€572M" },
      { label: "FY24 Sponsorship/Brand", value: 670, displayValue: "€670M" },
      { label: "FY25 (+22.4% YoY)", value: 820, displayValue: "€820M", isRed: true },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: B2_DIO_OFFSET - 12,
    durationFrames: 472,
    width: 462,
  },
  stamp: {
    topLabel: "F1 · COMMERCIAL RIGHTS · BRAND LICENSING",
    text: "PROFIT CENTER",
    subLabel: "€820M (+22.4%) · 11.5% OF REV · 400M+ FANS",
    x: 688,
    y: 862,
    width: 538,
    rotationDeg: -1.3,
    startFrame: B2_DIO_OFFSET + 16,
    endFrame: B2_DIO_OFFSET + 462,
  },
};

/** Beat 3 3D Diorama overlay (mode="cash_fortress", localFrame 0..408 — evolves every ~4.0s). */
const B3_DIORAMA_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: MARANELLO_AVOID_RECTS,
  notes: [
    {
      badge: "€943M CAPEX FUNDED",
      text: "Factory tooling & new\nhybrid platforms paid cash!",
      x: 74,
      y: 668,
      arrowStartX: 416,
      arrowStartY: 734,
      targetX: 650,
      targetY: 530,
      curveOffset: 36,
      startFrame: -12,
      endFrame: 138,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 356,
      seed: 3871,
    },
    {
      badge: "€1.54B IND. FCF",
      text: "€1,535M industrial free\ncash flow (+49.5% YoY)!",
      x: 1412,
      y: 342,
      arrowStartX: 1404,
      arrowStartY: 422,
      targetX: 1205,
      targetY: 506,
      curveOffset: -28,
      startFrame: 130,
      endFrame: 274,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3872,
    },
    {
      badge: "€32M NET IND. DEBT",
      text: "Tiny beside €7.15B sales\n— nearly debt-free moat!",
      x: 1412,
      y: 342,
      arrowStartX: 1404,
      arrowStartY: 422,
      targetX: 1230,
      targetY: 518,
      curveOffset: -26,
      startFrame: 266,
      endFrame: 416,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3873,
    },
  ],
  stickers: [
    {
      src: "media/nbe/vault_wheel_cutout.png",
      label: "€1.54B IND. FCF",
      sublabel: "+49.5% cash surge!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 214,
      stickerSize: 156,
      accent: "red",
      seed: 3874,
    },
    {
      src: "media/nbe/cash_brick_cutout.png",
      label: "€32M NET DEBT",
      sublabel: "Vs €7.15B revenue!",
      position: "top-right",
      startFrame: 200,
      durationFrames: 215,
      stickerSize: 156,
      accent: "ink",
      seed: 3875,
    },
  ],
  miniChart: {
    title: "FY25 INDUSTRIAL CASH FORTRESS",
    unitLabel: "FORM 20-F (€M)",
    bars: [
      { label: "Industrial FCF (+49.5%)", value: 1535, displayValue: "€1,535M", isRed: true },
      { label: "Total CapEx Funded", value: 943, displayValue: "€943M" },
      { label: "Net Industrial Debt", value: 32, displayValue: "€32M" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 422,
    width: 462,
  },
  stamp: {
    topLabel: "INDUSTRIAL BALANCE SHEET · FY25 FORM 20-F",
    text: "DEBT-FREE FORTRESS",
    subLabel: "€1.54B IND. FCF · ONLY €32M NET INDUSTRIAL DEBT",
    x: 688,
    y: 862,
    width: 540,
    rotationDeg: -1.4,
    startFrame: 120,
    endFrame: 416,
  },
};

export const Ep38Ch05: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + B1_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + 24, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + B1_S0_DUR + 278, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 110, src: "audio/sfx/sfx_card_slap.wav", volume: 0.17, durationFrames: 16 },
    { frame: B2.startFrame + B2_S0_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + 146, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.17, durationFrames: 20 },
    { frame: B3.startFrame + 124, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B3.startFrame + B3_S0_DUR + B3_S1_DUR - 10, endFrame: B3.startFrame + B3_S0_DUR + B3_S1_DUR, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_diorama_factory_reveal (0..688, 688f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={260}>
        <MaranelloScarcityVaultDiorama
          width={1920}
          height={1080}
          mode="scarcity_engine"
          title="The Maranello Margin Machine: 51.7% Gross Spread → 30.2% EBIT"
          subtitle="13,640 Annual Quota · €3.69B Gross Profit · €1.01B R&D (14.2% Rev) · FY25 Form 20-F & 9M 26 6-K"
          startFrame={0}
          sweepDurationFrames={SCARCITY_SWEEP_TOTAL}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B1_DIORAMA_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B1.startFrame + 260} durationInFrames={B1_S0_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep38/broll/broll_05_precision_workshop.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · INSIDE THE MARANELLO MARGIN MACHINE"
            badgeText="51.7% GROSS"
            badgeSub="Scarcity pays for its own factory fortress before operating costs."
            playbackRate={0.95}
            brightness={1.14}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep38/red_supercar_cutout.png"
              label="MARANELLO ENGINE"
              sublabel="51.7% gross cushion!"
              position="top-right"
              stickerSize={164}
              startFrame={-6}
              durationFrames={B1_S0_DUR + 16}
              seed={3850}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + 260 + B1_S0_DUR} durationInFrames={B1_S1_DUR - 260}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <MaranelloScarcityVaultDiorama
            width={1920}
            height={1080}
            mode="scarcity_engine"
            title="The Maranello Margin Machine: 51.7% Gross Spread → 30.2% EBIT"
            subtitle="13,640 Annual Quota · €3.69B Gross Profit · €1.01B R&D (14.2% Rev) · FY25 Form 20-F & 9M 26 6-K"
            startFrame={-260}
            sweepDurationFrames={SCARCITY_SWEEP_TOTAL}
            zoomScale={1.0}
            showCallouts
            showLedgerGrid
            editorialLayer={B1_DIORAMA_EDITORIAL}
          />
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_sponsorship_moat_layer (688..1382, 694f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_04_racetrack_aerial.mp4"
          mode="fullbleed"
          kicker="ADVERTISING FLIPPED · FORMULA ONE & BRAND LICENSING"
          badgeText="€820M BRAND"
          badgeSub="Rivals burn cash on TV ads & dealer rebates; Ferrari gets paid."
          playbackRate={0.68}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="F1 & BRAND REVENUE (+22.4%)"
            unitLabel="400M+ FANS · 20-F"
            bars={[
              { label: "FY23 Sponsorship & Brand", value: 572, displayValue: "€572M" },
              { label: "FY24 Sponsorship & Brand", value: 670, displayValue: "€670M" },
              { label: "FY25 (+22.4% YoY)", value: 820, displayValue: "€820M", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={B2_S0_DUR + 16}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="PROFIT CENTER"
            sublabel="400M+ global fans!"
            position="bottom-right"
            stickerSize={154}
            startFrame={106}
            durationFrames={B2_S0_DUR - 96}
            seed={3860}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <MaranelloScarcityVaultDiorama
            width={1920}
            height={1080}
            mode="scarcity_engine"
            title="Marketing as a Profit Center: €820M F1 & Brand Licensing (+22.4%)"
            subtitle="11.5% of Total Revenue · 400M+ Global Tifosi · Corporate Partners Pick Up the Tab (FY25 Form 20-F)"
            startFrame={-B2_DIO_OFFSET}
            sweepDurationFrames={SCARCITY_SWEEP_TOTAL}
            zoomScale={1.0}
            showCallouts
            showLedgerGrid
            editorialLayer={B2_DIORAMA_EDITORIAL}
          />
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_cash_flow_fortress (1382..2167, 785f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <MaranelloScarcityVaultDiorama
          width={1920}
          height={1080}
          mode="cash_fortress"
          title="The Balance Sheet Fortress: €1.54B Free Cash Flow & €32M Net Debt"
          subtitle="€943M CapEx Self-Funded · €1,535M Industrial FCF (+49.5%) · €32M Net Industrial Debt (FY25 Form 20-F)"
          startFrame={0}
          sweepDurationFrames={B3_S0_DUR}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B3_DIORAMA_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_16_factory_robot.mp4"
          mode="split"
          side="left"
          kicker="LEAN LUXURY WORKSHOP · FY25 FORM 20-F"
          markerNote="Scarcity never starves the factory!"
          playbackRate={0.85}
          brightness={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "18px 24px",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: NBE_SURFACES.ink.accentText,
                  letterSpacing: 1.5,
                }}
              >
                MARANELLO WORKFORCE &amp; BALANCE SHEET
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 52,
                  fontWeight: 800,
                  lineHeight: 0.98,
                  marginTop: 6,
                }}
              >
                5,718 STAFF · ULTRA-LEAN FORTRESS
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "18px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  OPERATING PROFIT PER EMPLOYEE (5,544 AVG)
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 44,
                    fontWeight: 800,
                    color: NBE_COLORS.ink,
                    marginTop: 4,
                    lineHeight: 1.02,
                  }}
                >
                  €381,000 ($430,000) / STAFF
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Every engineer and craftsperson supports a high-margin bespoke workshop.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "18px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  INDUSTRIAL NET DEBT VS. MASS RIVALS
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 44,
                    fontWeight: 800,
                    color: NBE_COLORS.red,
                    marginTop: 4,
                    lineHeight: 1.02,
                  }}
                >
                  €32M NET DEBT · €1.54B FCF
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Self-funds €943M CapEx while mass automakers borrow heavily just to retool.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/nbe/vault_wheel_cutout.png")}
                style={{ width: 84, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  SELF-FUNDING SCARCITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Nearly debt-free industrial core backed by €7.15B revenue.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3859}>
              <SafeKicker label="MARANELLO FULL CASH WATERFALL · FY25 FORM 20-F" tone="red" />
              <MarkerWaterfallChart
                title="FROM *€7.15B* REVENUE TO *€1.54B* FREE CASH FLOW"
                subtitle="Audited FY25 Form 20-F industrial profit bridge — ending with just €32M in net industrial debt"
                steps={[
                  { label: "FY25 Rev", delta: 7.15, displayValue: "€7.15B", kind: "start" },
                  { label: "Direct Cost", delta: -3.46, displayValue: "-€3.46B", kind: "negative" },
                  { label: "Gross (51.7%)", delta: 3.69, displayValue: "€3.69B", kind: "start" },
                  { label: "R&D + SG&A", delta: -1.58, displayValue: "-€1.58B", kind: "negative" },
                  { label: "EBIT (29.5%)", delta: 2.11, displayValue: "€2.11B", kind: "start" },
                  { label: "CapEx & Tax", delta: -0.57, displayValue: "-€0.57B", kind: "negative" },
                  { label: "Ind. FCF", delta: 1.54, displayValue: "€1.54B", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={168}
                width={1744}
                height={590}
                startFrame={-24}
                seed={3859}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "GROSS CUSHION", value: "€3.69B (51.7% MARGIN)" },
                  { label: "INDUSTRIAL FCF", value: "€1.54B (+49.5% YOY)", accent: true },
                  { label: "NET INDUSTRIAL DEBT", value: "ONLY €32M (NEARLY ZERO)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
