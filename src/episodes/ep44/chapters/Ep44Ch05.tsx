import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CloudMortgageRackDiorama } from "../../../components/nbe/CloudMortgageRackDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp44Chapter,
} from "./chapterHelpers";

const CH05 = getEp44Chapter("ch05");
const B1 = getBeat(CH05, "b01_cloud_mortgage_diorama"); // 0..554 (554f) — SINGLE CONTINUOUS 3D MOUNT (360f <= 380f)
const B2 = getBeat(CH05, "b02_depreciation_drag"); // 554..1096 (542f)
const B3 = getBeat(CH05, "b03_margin_compression"); // 1096..1610 (514f)
const B4 = getBeat(CH05, "b04_duration_mismatch_trap"); // 1610..2042 (432f)

/** Beat 1 (554f): Strictly 1 continuous ThreeCanvas mount (360f <= 380f) + 194f B-roll tail (with f95 overlay swap). */
const DIORAMA_3D_FRAMES = 360;
const B1_TAIL_BROLL_DUR = B1.durationFrames - DIORAMA_3D_FRAMES; // 194f

/** Beat 2 (542f): 125f B-roll lead + 3 crisp sub-shots (145 + 136 + 136 = 417f). */
const B2_BROLL_DUR = 125;
const B2_S0_DUR = 145;
const B2_S1_DUR = 136;
const B2_S2_DUR = B2.durationFrames - B2_BROLL_DUR - B2_S0_DUR - B2_S1_DUR; // 136f

/** Beat 3 (514f): 125f B-roll lead + 3 crisp sub-shots (135 + 127 + 127 = 389f). */
const B3_BROLL_DUR = 125;
const B3_S0_DUR = 135;
const B3_S1_DUR = 127;
const B3_S2_DUR = B3.durationFrames - B3_BROLL_DUR - B3_S0_DUR - B3_S1_DUR; // 127f

/** Beat 4 (432f): 120f B-roll lead + 200f DeskCameraCanvas architectural compare + 112f crimson paradox finale. */
const B4_BROLL_DUR = 120;
const B4_DESK_DUR = 200;
const B4_CRIMSON_DUR = B4.durationFrames - B4_BROLL_DUR - B4_DESK_DUR; // 112f

/**
 * 4 unique disjoint Ch05 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch04 or Ch06:
 * B1_TAIL(194, broll_02) + B2_S0(125, broll_03) + B3_S0(125, broll_05) + B4_S0(120, broll_08)
 * = 564f (27.6% of 2042f).
 */
export const brollDurationFrames = 564;

/** Protect top-left header banner, top-right sticker, and bottom-right mini-chart from spidol arrow crossings. */
const CLOUD_MORTGAGE_AVOID_RECTS = [
  { x: 64, y: 32, w: 960, h: 165 },
  { x: 1360, y: 50, w: 500, h: 185 },
  { x: 1370, y: 620, w: 490, h: 260 },
];

/** Pre-settled kinetic editorial overlay for CloudMortgageRackDiorama (zero mid-fade opacity at sampled f193/f250). */
const CLOUD_MORTGAGE_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: CLOUD_MORTGAGE_AVOID_RECTS,
  notes: [
    {
      badge: "$152.8B NET PP&E · 6-YR GPU LIFE",
      text: "Upfront server racks & debt\nweigh down the left scale!",
      x: 74,
      y: 318,
      arrowStartX: 468,
      arrowStartY: 394,
      targetX: 705,
      targetY: 462,
      curveOffset: -18,
      startFrame: 4,
      endFrame: 360,
      fontSize: 32,
      rotationDeg: -1.0,
      maxWidth: 400,
      seed: 4451,
    },
    {
      badge: "$638B RPO SLABS · 15–19 YR LEASES",
      text: "Backlog clears slowly while\nlong rent locks in fixed bills!",
      x: 1412,
      y: 312,
      arrowStartX: 1396,
      arrowStartY: 388,
      targetX: 1205,
      targetY: 472,
      curveOffset: 18,
      startFrame: 10,
      endFrame: 360,
      fontSize: 32,
      rotationDeg: 1.0,
      maxWidth: 432,
      seed: 4452,
    },
  ],
  stickers: [
    {
      src: "media/nbe/gpu_chip_cutout.png",
      label: "6-YR STRAIGHT-LINE LIFE",
      sublabel: "Every rack is a melting clock!",
      position: "top-right",
      startFrame: -14,
      durationFrames: 380,
      stickerSize: 146,
      accent: "red",
      seed: 4453,
    },
  ],
  miniChart: {
    title: "CLOUD MORTGAGE LEDGER",
    unitLabel: "Q2 FY27 10-Q",
    bars: [
      { label: "Net PP&E (3.5× in 18m)", value: 152.79, displayValue: "$152.8B" },
      { label: "Off-BS DC Leases (15–19 yr)", value: 263, displayValue: "$263B", isRed: true },
      { label: "Signed RPO Backlog", value: 638, displayValue: "$638B" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 380,
    width: 452,
  },
  stamp: {
    topLabel: "ORACLE Q2 FY27 10-Q · NOTES 3, 4 & LEASES",
    text: "CLOUD MORTGAGE",
    subLabel: "6-YR MELTING SILICON ON 15–19 YR FIXED LEASES",
    x: 682,
    y: 856,
    width: 556,
    rotationDeg: -1.0,
    startFrame: 16,
    endFrame: 360,
  },
};

export const Ep44Ch05: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + 16, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + DIORAMA_3D_FRAMES + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B1.startFrame + DIORAMA_3D_FRAMES + 95, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + B2_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + B2_S0_DUR + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + B2_S0_DUR + B2_S1_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + B3_S0_DUR + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + B4_DESK_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + B4_DESK_DUR + 14, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        bgmIntroVol={0.36}
        bgmOutroVol={0.32}
        totalFrames={CH05.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_cloud_mortgage_diorama (0..554, 554f) ==================== */}
      {/* STRICTLY 1 CONTINUOUS 3D HERO MOUNT: 360f <= 380f (luma >= 210 porcelain studio guaranteed) */}
      <Sequence name="ch05_diorama" from={B1.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <CloudMortgageRackDiorama
          width={1920}
          height={1080}
          mode="leverage_scale"
          kicker="CHAPTER 05 · INSIDE THE CLOUD MORTGAGE MACHINE · Q2 FY27 10-Q"
          title="6-YEAR SILICON RACKS ON 15–19 YEAR LEASES"
          subtitle="$152.8B NET PP&E (3.5× IN 18M) WEIGHED AGAINST $638B SIGNED RPO & $263B OFF-BS LEASES"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={CLOUD_MORTGAGE_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B1.startFrame + DIORAMA_3D_FRAMES} durationInFrames={B1_TAIL_BROLL_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep44/broll/broll_02.mp4"
            mode="fullbleed"
            kicker="NET PROPERTY, PLANT & EQUIPMENT · 3.5× SURGE IN 18 MONTHS"
            badgeText="MELTING CLOCK"
            badgeSub="Net PP&E surged from $43.5B in FY25 to $152.8B by Q2 FY27 — depreciated straight-line over 6 years."
            playbackRate={0.82}
            brightness={1.04}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/server_rack_cutout.png"
              label="$152.8B NET PP&E"
              sublabel="6-yr straight-line GPU life!"
              position="top-right"
              stickerSize={154}
              startFrame={-6}
              durationFrames={102}
              seed={4454}
            />
            <BrollFloatingStatChartNBE
              title="NET PP&E SURGE (18 MONTHS)"
              unitLabel="ORCL 10-K / 10-Q"
              bars={[
                { label: "FY25 End (5/31/25)", value: 43.52, displayValue: "$43.5B" },
                { label: "Q2 FY27 Gross Equip.", value: 101.46, displayValue: "$101.5B" },
                { label: "Q2 FY27 Net PP&E", value: 152.79, displayValue: "$152.8B", isRed: true },
              ]}
              position="top-right"
              tone="paper"
              startFrame={95}
              durationFrames={102}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_depreciation_drag (554..1096, 542f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_03.mp4"
          mode="fullbleed"
          kicker="NON-CASH EQUIPMENT DECAY · STRAIGHT-LINE 6-YEAR SERVER LIFE"
          badgeText="WEAR NEVER PAUSES"
          badgeSub="Annualized quarterly depreciation jumped from $3.1B in FY24 to $16.8B in Q2 FY27 — eating profit every quarter."
          playbackRate={0.9}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gpu_chip_cutout.png"
            label="5.4× DEPRECIATION JUMP"
            sublabel="$3.1B → $16.8B run-rate!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={132}
            seed={4455}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR} durationInFrames={B2_S0_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4456}>
              <SafeKicker label="DEPRECIATION SURGE · ORACLE FY24–FY26 10-K & Q2 FY27 10-Q" tone="red" />
              <MarkerChart
                title="ANNUAL DEPRECIATION *JUMPED 5.4×* TO $16.8B RUN-RATE"
                subtitle="Straight-line 6-year server & network depreciation (Notes 3 & 4) — Q2 FY27 quarterly charge hit $4.2B ($16.8B annualized)"
                data={[
                  { label: "FY24 (5/24)", value: 3.13, displayValue: "$3.1B" },
                  { label: "FY25 (5/25)", value: 3.87, displayValue: "$3.9B" },
                  { label: "FY26 (5/26)", value: 7.62, displayValue: "$7.6B" },
                  { label: "Q2 FY27 Ann.", value: 16.8, displayValue: "$16.8B", isRed: true },
                ]}
                maxValue={19.5}
                surface="ink"
                x={88}
                y={168}
                width={1744}
                height={596}
                startFrame={-28}
                seed={4456}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/gpu_chip_cutout.png"
                items={[
                  { label: "FY24 DEPRECIATION", value: "$3.13B FULL YEAR" },
                  { label: "Q2 FY27 QUARTER", value: "$4.2B ($16.8B RUN-RATE)", accent: true },
                  { label: "ACCOUNTING LIFE", value: "6 YRS STRAIGHT-LINE (NOTE 3/4)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4457}>
            <SafeKicker label="THE NON-CASH PROFIT DRAG · SILICON DECAY EVERY QUARTER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 32,
              }}
            >
              <SplitFlapCounterNBE
                label="FY24 ANNUAL DEPRECIATION"
                fromValue="$3.1B"
                toValue="$3.1B"
                flipFrame={-12}
                flipDuration={8}
                tone="paper"
                width={560}
                fontSize={106}
              />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <Img
                  src={staticFile("media/nbe/gpu_chip_cutout.png")}
                  style={{ width: 170, height: 170, objectFit: "contain" }}
                />
                <span
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: NBE_SURFACES.ink.accentText,
                    letterSpacing: 1.4,
                  }}
                >
                  5.4× RUN-RATE JUMP
                </span>
              </div>
              <SplitFlapCounterNBE
                label="Q2 FY27 ANNUALIZED PACE"
                fromValue="$7.6B"
                toValue="$16.8B"
                flipFrame={-6}
                flipDuration={10}
                tone="red"
                width={560}
                fontSize={106}
              />
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="6-YEAR STRAIGHT-LINE CLOCK · $101.5B GROSS EQUIPMENT + $48.8B CIP"
              caption="Even as top-line OCI revenue surges, mandatory hardware depreciation carves a wider slice out of GAAP operating profit every quarter."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "6M FY27 DEPRECIATION", value: "$7.33B (VS. $3.06B 6M26)" },
                { label: "TTM DEPRECIATION", value: "$11.89B TRAILING 12M", accent: true },
                { label: "UNDEPRECIATED CIP", value: "$48.80B STILL COMING ONLINE", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + B2_S0_DUR + B2_S1_DUR} durationInFrames={B2_S2_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4458}>
              <SafeKicker label="THE PIPELINE WAVE · MORE HARDWARE STILL ENTERING SERVICE" tone="red" />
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
                    minHeight: 386,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0 rgba(17,17,17,0.12)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                      LIVE COMPUTE &amp; NETWORK GEAR (11/30/26)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 12 }}>
                      $101.5B
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                      Gross computer and network equipment already depreciating straight-line over six years across ~181 leased data centers.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12 }}>
                    BOOKED TODAY · $4.2B / QUARTER
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `10px solid ${NBE_COLORS.red}`,
                    padding: "30px 36px",
                    minHeight: 386,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0 rgba(215,38,30,0.14)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                      CONSTRUCTION IN PROGRESS (NOT DEPRECIATED YET)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 12 }}>
                      $48.8B
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.35, marginTop: 14 }}>
                      Data center gear and buildouts still queued in construction-in-progress — every rack starts its 6-year write-off the day it powers on.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, borderTop: `2px dashed ${NBE_COLORS.red}`, paddingTop: 12 }}>
                    NEXT WAVE OF MARGIN PRESSURE →
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep44/ep44_datacenter_chiller_cutout.png"
                items={[
                  { label: "TOTAL NET PP&E", value: "$152.79B (11/30/26)" },
                  { label: "LEASED DATA CENTERS", value: "~181 FACILITIES" },
                  { label: "WHERE IT SHOWS UP", value: "GROSS MARGIN SQUEEZE →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_margin_compression (1096..1610, 514f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="GAAP CLOUD & SOFTWARE GROSS MARGIN · FY24 TO Q2 FY27"
          badgeText="-17.8 PTS DROP"
          badgeSub="GAAP cloud and software gross margin fell from 78.8% in FY24 to 61.0% in Q2 FY27 as power and lease costs spiked."
          playbackRate={0.9}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep44/ep44_datacenter_chiller_cutout.png"
            label="78.8% → 61.0% GAAP GM"
            sublabel="-17.8 pts hardware drag!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={132}
            seed={4459}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR} durationInFrames={B3_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4460}>
              <SafeKicker label="THE BUSINESS-MODEL SWAP · GAAP CLOUD & SOFTWARE GROSS MARGIN" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <StagedMarkerLineChart
                  title="GAAP GROSS MARGIN DROPPED *17.8 POINTS* IN 10 QUARTERS"
                  subtitle="Oracle FY24–FY26 10-K & Q2 FY27 10-Q — Cloud & Software GAAP gross margin fell as leased halls, power & depreciation surged"
                  series={[
                    {
                      name: "GAAP Cloud & Software Gross Margin (%)",
                      isRed: true,
                      revealStartFrame: -12,
                      revealDurationFrames: 24,
                      points: [
                        { label: "FY24 (5/24)", value: 78.8, displayValue: "78.8%" },
                        { label: "FY25 (5/25)", value: 76.5, displayValue: "76.5%" },
                        { label: "FY26 (5/26)", value: 69.9, displayValue: "69.9%" },
                        { label: "Q2 FY27 (11/26)", value: 61.0, displayValue: "61.0%" },
                      ],
                    },
                  ]}
                  maxValue={90}
                  calloutText="-17.8 PTS AS LEASES & POWER SURGE"
                  calloutFrame={-4}
                  surface="cream"
                  width={1744}
                  height={560}
                  seed={4460}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep44/ep44_database_cylinder_cutout.png"
                items={[
                  { label: "FY24 GAAP C&S GM", value: "78.8% (SOFTWARE CORE)" },
                  { label: "Q2 FY27 GAAP C&S GM", value: "61.0% (-17.8 PTS)", accent: true },
                  { label: "SEGMENT MARGIN", value: "64.1% → 53.9% (-10.2 PTS)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4461}>
            <SafeKicker label="SOFTWARE CODE VS. INDUSTRIAL MEGAWATTS · TWO COST CURVES" tone="red" />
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
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 392,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.78)", letterSpacing: 1.4 }}>
                      LEGACY DATABASE CODE (FY24)
                    </span>
                    <Img
                      src={staticFile("media/ep44/ep44_database_cylinder_cutout.png")}
                      style={{ width: 92, height: 92, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.96, marginTop: 8 }}>
                    78.8% GM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.35, marginTop: 12 }}>
                    Pure enterprise database software copies for pennies with minimal physical overhead once installed.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  ZERO CHILLERS · ZERO SUBSTATION BILLS
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 392,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                      LIQUID-COOLED GPU HALLS (Q2 FY27)
                    </span>
                    <Img
                      src={staticFile("media/ep44/ep44_datacenter_chiller_cutout.png")}
                      style={{ width: 92, height: 92, objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.96, marginTop: 8 }}>
                    61.0% GM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.35, marginTop: 12 }}>
                    Running megawatt power grids, cooling chillers, leased server halls, and 6-year GPU fleets burns real cash every hour.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  6M27 LEASE EXPENSE DOUBLED YOY TO $3.0B
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "OCI SHARE OF REV", value: "12.9% (FY24) → 45.4% (Q2)" },
                { label: "6M27 LEASE COSTS", value: "$2.42B OP + $0.58B FIN (2×)", accent: true },
                { label: "STRUCTURAL RESULT", value: "LOWER UTILITY-STYLE MARGINS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4462}>
            <SafeKicker label="THE HOURLY CASH BURN · 6M FY27 LEASE EXPENSE DOUBLED YOY" tone="red" />
            <MarkerSplitBar
              title="6M FY27 LEASE EXPENSE HIT *$3.00B* (2× PRIOR YEAR)"
              subtitle="Oracle Q2 FY27 10-Q — $2.42B operating lease cost plus $0.58B finance lease cost before $263B in unstarted leases even begin"
              segments={[
                { label: "Operating Lease Cost (6M FY27)", value: 2.42, displayValue: "$2.42B OP", isRed: true },
                { label: "Finance Lease Cost (6M FY27)", value: 0.58, displayValue: "$0.58B" },
              ]}
              surface="cream"
              x={88}
              y={180}
              width={1744}
              height={340}
              startFrame={-24}
              seed={4462}
            />

            <CutoutSpecimenStrip
              src="media/ep44/ep44_datacenter_chiller_cutout.png"
              tag="POWER, COOLING & RENT · BEFORE $263B OFF-BS LEASES EVEN COMMENCE"
              caption="Today's $3.0B half-year lease bill only covers commenced halls — another $263B in unstarted data center leases begins Q3 FY27–FY29."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/property_deed_cutout.png"
              items={[
                { label: "6M27 LEASE BILL", value: "$3.00B (2× YOY)" },
                { label: "OFF-BS QUEUE", value: "$263B UNSTARTED HALLS", accent: true },
                { label: "WORST RISK", value: "DURATION MISMATCH TRAP →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_duration_mismatch_trap (1610..2042, 432f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep44/broll/broll_08.mp4"
          mode="fullbleed"
          kicker="ITEM 1A RISK FACTORS · LEASE TERM VS. CONTRACT TERM"
          badgeText="DURATION TRAP"
          badgeSub="Landlords lock Oracle into 15 to 19 year data center leases, while most cloud tenant contracts run 1 to 5 years."
          playbackRate={0.9}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/property_deed_cutout.png"
            label="15–19 YR FIXED LEASES"
            sublabel="vs 1–5 yr cloud deals!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={126}
            seed={4463}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* Continuous Architectural Desk Compare via DeskCameraCanvas + LowerLedgerAnchor bottom={92} */}
      <Sequence from={B4.startFrame + B4_BROLL_DUR} durationInFrames={B4_DESK_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 720, fy: 660, zoom: 1.02 },
              { frame: 36, fx: 720, fy: 660, zoom: 1.02 },
              { frame: 60, fx: 1300, fy: 670, zoom: 0.74 },
              { frame: 136, fx: 1300, fy: 670, zoom: 0.74 },
              { frame: 162, fx: 1880, fy: 660, zoom: 1.02 },
              { frame: 200, fx: 1880, fy: 660, zoom: 1.02 },
            ]}
          >
            {/* Master Architectural Header */}
            <div
              style={{
                position: "absolute",
                left: 160,
                right: 160,
                top: 96,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `10px solid ${NBE_COLORS.red}`,
                padding: "20px 34px",
                boxShadow: "0 16px 32px rgba(17,17,17,0.22)",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.0, color: NBE_SURFACES.ink.accentText }}>
                  ORACLE ITEM 1A RISK DISCLOSURE · DURATION MISMATCH ARCHITECTURE
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.06, marginTop: 4 }}>
                  15–19 Year Landlord Leases vs. 1–5 Year Cloud Deals
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, backgroundColor: NBE_COLORS.red, padding: "10px 20px", whiteSpace: "nowrap" }}>
                DURATION GAP
              </div>
            </div>

            {/* LEFT LEDGER: FIXED LANDLORD LEASES */}
            <div
              style={{
                position: "absolute",
                left: 160,
                top: 280,
                width: 1020,
                height: 740,
                backgroundColor: NBE_COLORS.receipt,
                border: `4px solid ${NBE_COLORS.ink}`,
                borderTop: `14px solid ${NBE_COLORS.ink}`,
                padding: "36px 42px",
                boxSizing: "border-box",
                boxShadow: "14px 14px 0 rgba(17,17,17,0.16)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                    SIDE 01 · FIXED LANDLORD COMMITMENTS
                  </span>
                  <Img
                    src={staticFile("media/nbe/property_deed_cutout.png")}
                    style={{ width: 138, height: 108, objectFit: "contain", filter: "drop-shadow(0 10px 16px rgba(17,17,17,0.22))" }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 10 }}>
                  15–19 YR LEASES
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 33, fontWeight: 700, color: NBE_COLORS.inkSoft, lineHeight: 1.24, marginTop: 14 }}>
                  $263B in off-balance-sheet data center leases plus $53B in on-BS leases lock in non-cancelable real estate rent for nearly two decades.
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, borderTop: `2.5px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 22 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>OFF-BS LEASES</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red }}>$263B</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>LEASED HALLS</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>~181 DCs</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>POWER/GEAR</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink }}>$62.2B</div>
                </div>
              </div>
            </div>

            {/* Center Duration Gap Badge */}
            <div
              style={{
                position: "absolute",
                left: 1218,
                top: 580,
                width: 164,
                height: 164,
                borderRadius: "50%",
                backgroundColor: NBE_COLORS.red,
                border: `5px solid ${NBE_COLORS.ink}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 44,
                fontWeight: 800,
                color: "#FFFFFF",
                boxShadow: "0 16px 30px rgba(215,38,30,0.34)",
                zIndex: 10,
              }}
            >
              <span>19 YR</span>
              <span style={{ fontSize: 22, fontFamily: NBE_FONTS.mono, letterSpacing: 1.4 }}>VS 1–5 YR</span>
            </div>

            {/* RIGHT LEDGER: SHORT CLOUD TENANT DEALS */}
            <div
              style={{
                position: "absolute",
                left: 1420,
                top: 280,
                width: 1020,
                height: 740,
                backgroundColor: NBE_COLORS.ink,
                border: `4px solid ${NBE_COLORS.red}`,
                borderTop: `14px solid ${NBE_COLORS.red}`,
                padding: "36px 42px",
                boxSizing: "border-box",
                boxShadow: "14px 14px 0 rgba(215,38,30,0.22)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 1.8, color: NBE_SURFACES.ink.accentText }}>
                    SIDE 02 · CLOUD TENANT RENEWAL RISK
                  </span>
                  <Img
                    src={staticFile("media/ep44/ep44_datacenter_chiller_cutout.png")}
                    style={{ width: 138, height: 108, objectFit: "contain", filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.45))" }}
                  />
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.94, marginTop: 10 }}>
                  1–5 YR DEALS
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 33, fontWeight: 700, color: "rgba(250,250,247,0.90)", lineHeight: 1.24, marginTop: 14 }}>
                  Most cloud customer agreements reset far sooner — exposing Oracle if GPU rental pricing falls while building rent remains fixed.
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, borderTop: "2.5px dashed rgba(255,122,115,0.36)", paddingTop: 22 }}>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>TENANT TERM</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF" }}>1–5 YRS</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>GPU LIFE</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>6 YRS</div>
                </div>
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>IF RATES DROP</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF" }}>RENT DUE</div>
                </div>
              </div>
            </div>
          </DeskCameraCanvas>

          <LowerLedgerAnchor
            cutoutSrc="media/ep44/ep44_datacenter_chiller_cutout.png"
            items={[
              { label: "LANDLORD LEASE", value: "15–19 YRS ($263B OFF-BS)" },
              { label: "CLOUD TENANT TERM", value: "1–5 YRS (ITEM 1A RISK)", accent: true },
              { label: "EXPOSURE", value: "RENT COMES DUE EVEN IF RATES FALL", accent: true },
            ]}
            bottom={92}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + B4_DESK_DUR} durationInFrames={B4_CRIMSON_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4464}>
              <SafeKicker label="THE LANDLORD TRAP · FIXED BUILDING RENT OUTLIVES THREE GPU GENERATIONS" tone="ink" />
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
                  tag="LOCKED SHELL RENT"
                  sub="Up to 19-year fixed leases"
                  accent="light"
                  startFrame={-12}
                  width={490}
                >
                  <RedPenWrap mode="circle" startFrame={-6} padX={18} padY={10}>
                    19 YEARS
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
                    ORACLE ITEM 1A RISK WARNING
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.14, marginTop: 10 }}>
                    If AI compute pricing drops before those 15 to 19 year data center leases expire, Oracle&apos;s landlord rent still comes due in full.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, borderTop: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingTop: 12, marginTop: 12 }}>
                    HOW DO MICROSOFT, AMAZON &amp; SALESFORCE PLAY THIS? →
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/ep44/ep44_datacenter_chiller_cutout.png"
                tag="THREE 6-YEAR GPU REFRESH CYCLES INSIDE ONE 19-YEAR BUILDING LEASE"
                caption="Signing 19-year shells with 1–5 year tenants forces Oracle to carry both silicon obsolescence risk and real estate rent risk."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/property_deed_cutout.png"
                items={[
                  { label: "UNSTARTED LEASES", value: "$263.0B (Q3 FY27–FY29)" },
                  { label: "PURCHASE OBLIGATIONS", value: "$62.2B GEAR & POWER", accent: true },
                  { label: "NEXT CHAPTER", value: "BIG TECH PEER COMPARISON →", accent: true },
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
