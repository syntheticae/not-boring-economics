import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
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
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { JevonsEngineDiorama } from "../components/JevonsEngineDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp37Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH05 = getEp37Chapter("ch05");
const B1 = getBeat(CH05, "b01_koomeys_law_setup"); // 0..647 (647f)
const B2 = getBeat(CH05, "b02_jevons_engine_3d_stage"); // 647..1277 (630f — ONE continuous 3D beat!)
const B3 = getBeat(CH05, "b03_iea_grid_forecast"); // 1277..1954 (677f)

/** Beat 1 (647f): S0 broll_12 (136f) + S1 cream CutoutStage (126f) + S2 ink EditorialBarChart (126f) + S3 broll_11 split (134f) + S4 crimson HeroMetricCard (125f). */
const B1_S0_DUR = 136;
const B1_S1_DUR = 126;
const B1_S2_DUR = 126;
const B1_S3_DUR = 134;
const B1_S4_DUR = Math.max(60, B1.durationFrames - B1_S0_DUR - B1_S1_DUR - B1_S2_DUR - B1_S3_DUR); // 125f

/** Beat 3 (677f): sliceSubShots(B3, 136) -> [136, 136, 135, 135, 135]; B-roll on S0 (136f) & S3 (135f). */
const S3 = sliceSubShots(B3, 136);

/**
 * 4 unique disjoint Ch05 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch04 or Ch06:
 * B1_S0(136, broll_12) + B1_S3(134, broll_11) + S3[0](136, broll_05) + S3[3](135, broll_06) = 541f (27.7% of 1954f).
 */
export const brollDurationFrames = 541;

/** Route DioramaEditorialLayer spidol arrows clear of top-left header plate & front 3D architectural plaques. */
const JEVONS_AVOID_RECTS = [
  { x: 44, y: 32, w: 1090, h: 136 },
  { x: 440, y: 200, w: 1040, h: 550 },
];

const B2_JEVONS_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: JEVONS_AVOID_RECTS,
  notes: [
    {
      badge: "1865 STEAM REPLAY",
      text: "Watt cut fuel ~75% —\nEngland coal rose 12×!",
      x: 78,
      y: 696,
      arrowStartX: 416,
      arrowStartY: 780,
      targetX: 615,
      targetY: 515,
      curveOffset: 42,
      startFrame: -12,
      endFrame: 126,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 348,
      seed: 3751,
    },
    {
      badge: "HARDWARE LEAP",
      text: "+40%/yr energy eff.\nas chip costs fall 30%!",
      x: 78,
      y: 660,
      arrowStartX: 416,
      arrowStartY: 710,
      targetX: 670,
      targetY: 575,
      curveOffset: 30,
      startFrame: 118,
      endFrame: 248,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 348,
      seed: 3752,
    },
    {
      badge: ">200× CHEAPER AI",
      text: "GPT-4 level: $37.50\n→ $0.18 per 1M tokens!",
      x: 1410,
      y: 360,
      arrowStartX: 1405,
      arrowStartY: 440,
      targetX: 1205,
      targetY: 515,
      curveOffset: -28,
      startFrame: 240,
      endFrame: 374,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3753,
    },
    {
      badge: "78% ADOPTION",
      text: "Up from 55% in 2023 —\npocket-change tokens!",
      x: 1410,
      y: 360,
      arrowStartX: 1405,
      arrowStartY: 440,
      targetX: 1225,
      targetY: 525,
      curveOffset: -28,
      startFrame: 366,
      endFrame: 498,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3754,
    },
    {
      badge: "945 TWh BY 2030",
      text: "Global data centers:\n415 → 945 TWh (IEA)!",
      x: 1410,
      y: 360,
      arrowStartX: 1405,
      arrowStartY: 440,
      targetX: 1245,
      targetY: 520,
      curveOffset: -26,
      startFrame: 490,
      endFrame: 635,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 380,
      seed: 3755,
    },
  ],
  stickers: [
    {
      src: "media/ep37/brass_gauge_cutout.png",
      label: "1865 WATT STEAM",
      sublabel: "12× England coal energy!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 218,
      stickerSize: 156,
      accent: "ink",
      seed: 3756,
    },
    {
      src: "media/nbe/gpu_chip_cutout.png",
      label: "+40%/YR EFFICIENCY",
      sublabel: ">200× cheaper flagship AI!",
      position: "top-right",
      startFrame: 204,
      durationFrames: 218,
      stickerSize: 156,
      accent: "red",
      seed: 3757,
    },
    {
      src: "media/nbe/server_rack_cutout.png",
      label: "78% ADOPTION",
      sublabel: "Every cheaper token adds apps!",
      position: "top-right",
      startFrame: 420,
      durationFrames: 215,
      stickerSize: 156,
      accent: "red",
      seed: 3758,
    },
  ],
  miniChart: {
    title: "STANFORD HAI · EPOCH AI (2025)",
    unitLabel: "AI REBOUND ENGINE",
    bars: [
      { label: "Hardware Energy Eff.", value: 40, displayValue: "+40% / YR" },
      { label: "Flagship Cost Drop", value: 94, displayValue: ">200× CHEAPER", isRed: true },
      { label: "Enterprise Adoption", value: 78, displayValue: "78% (2024)" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 642,
    width: 462,
  },
  stamp: {
    topLabel: "1865 STEAM ENGINE → 2025 SERVER RACKS",
    text: "JEVONS REPLAY",
    subLabel: "+40%/YR EFF · >200× CHEAPER · 78% ADOPTION",
    x: 688,
    y: 856,
    width: 536,
    rotationDeg: -1.4,
    startFrame: 22,
    endFrame: 635,
  },
};

export const Ep37Ch05: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + B1_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 24, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B2.startFrame + 244, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 494, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.17, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 10, endFrame: B2.startFrame, fadeFrames: 4 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_koomeys_law_setup (0..647, 647f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · KOOMEY'S LAW TO THE AI POWER GRID"
          badgeText="1.57 YEARS"
          badgeSub="Computations per kWh doubled every 1.57 years for generations."
          playbackRate={0.95}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gpu_chip_cutout.png"
            label="KOOMEY'S LAW"
            sublabel="~100× per decade!"
            position="top-right"
            stickerSize={164}
            startFrame={-6}
            durationFrames={B1_S0_DUR + 16}
            seed={3759}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3760}>
              <SafeKicker label="SILICON EFFICIENCY ENGINE · KOOMEY ET AL. (2011 / 2016)" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/gpu_chip_cutout.png"
                cutoutWidth={520}
                rotationDeg={-3}
                x={186}
                y={224}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1125,
                    fromY: 274,
                    toX: 735,
                    toY: 348,
                    label: "1.57 YRS (1946–2009)",
                    noteX: 1155,
                    noteY: 242,
                    curveOffset: -18,
                    startFrame: -8,
                  },
                  {
                    fromX: 1125,
                    fromY: 466,
                    toX: 748,
                    toY: 478,
                    label: "~100× PER DECADE",
                    noteX: 1155,
                    noteY: 434,
                    curveOffset: -4,
                    startFrame: -4,
                  },
                  {
                    fromX: 1125,
                    fromY: 646,
                    toX: 728,
                    toY: 590,
                    label: "2.6 YRS POST-2000",
                    noteX: 1155,
                    noteY: 614,
                    curveOffset: 16,
                    startFrame: 0,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "1946–2009 DOUBLING", value: "EVERY 1.57 YEARS (~100×/DEC)", accent: true },
                  { label: "POST-2000 PACE", value: "EVERY 2.6 YEARS (~16×/DEC)" },
                  { label: "NET OUTCOME", value: "ESCAPED MAINFRAMES", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3761}>
            <SafeKicker label="COMPUTATIONS PER KILOWATT-HOUR · TWO SILICON ERAS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 170 }}>
              <EditorialBarChart
                title="SILICON EFFICIENCY *COMPOUNDED* FOR GENERATIONS"
                subtitle="Koomey's Law: computations per kWh gain per decade (Koomey et al. 2011 / 2016; Dennard scaling ended ~2005)"
                rows={[
                  {
                    label: "1946–2009 Full Historical Era (1.57 yrs)",
                    value: 100,
                    displayValue: "~100× / DEC",
                    isRed: true,
                    note: "Computations per kWh doubled every 1.57 years",
                  },
                  {
                    label: "Personal Computer Era (1.52 yrs)",
                    value: 106,
                    displayValue: "1.52 YRS 2×",
                    note: "Fastest decade-scale silicon efficiency surge",
                  },
                  {
                    label: "Post-2000 Modern Era (2.6 yrs)",
                    value: 16,
                    displayValue: "~16× / DEC",
                    note: "Slower post-Dennard pace — still exponential",
                  },
                ]}
                maxValue={118}
                surface="ink"
                framed={false}
                width={1744}
                height={595}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3761}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "HISTORICAL DOUBLING", value: "1.57 YRS (1946–2009)", accent: true },
                { label: "MODERN DOUBLING", value: "2.6 YRS (POST-2000)" },
                { label: "TOTAL FOOTPRINT", value: "POCKETS TO CLOUDS", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR} durationInFrames={B1_S3_DUR}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_11.mp4"
          mode="split"
          side="left"
          kicker="SILICON ESCAPE · MAINFRAMES TO EVERY POCKET"
          markerNote="Cheap transistors didn't cap computing!"
          playbackRate={0.95}
          brightness={1.06}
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
                KOOMEY ET AL. (2011 / 2016)
              </div>
              <div
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 54,
                  fontWeight: 800,
                  lineHeight: 0.98,
                  marginTop: 6,
                }}
              >
                FROM BASEMENTS TO EVERY POCKET
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ backgroundColor: "#FFFFFF", border: `2.5px solid ${NBE_COLORS.ink}`, padding: "18px 22px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  BEFORE · SCARCITY ERA
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Room-sized corporate mainframes restricted computing to banks, labs, and governments.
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
                  AFTER · 100×/DECADE EFFICIENCY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.28 }}>
                  Leaner chips escaped mainframes and filled every smartphone, warehouse, and cloud cluster on Earth.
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
                src={staticFile("media/nbe/gpu_chip_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  DEMOCRATIZED DEMAND
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Every efficiency doubling opened millions of brand-new devices.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR + B1_S3_DUR} durationInFrames={B1_S4_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3762}>
            <SafeKicker label="KOOMEY'S LAW TAKEAWAY · EFFICIENCY DEMOCRATIZED SILICON" tone="ink" />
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
                tag="OPS PER KILOWATT-HOUR"
                sub="Every decade across 1946–2009"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  ~100×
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
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    color: NBE_COLORS.red,
                  }}
                >
                  CHEAP TRANSISTORS DIDN&apos;T SHRINK COMPUTING
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 44,
                    fontWeight: 800,
                    color: NBE_COLORS.ink,
                    lineHeight: 1.12,
                  }}
                >
                  Leaner silicon never retired into quiet savings — it multiplied compute into every corner of the economy.
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 22,
                    fontWeight: 600,
                    color: NBE_COLORS.inkSoft,
                    lineHeight: 1.32,
                  }}
                >
                  And now artificial intelligence is replaying James Watt&apos;s steam engine inside server racks.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="MAINFRAMES → GLOBAL CLOUD"
              caption="Post-2000 doubling slowed to 2.6 years (~16×/decade) — still fast enough to power planetary AI scale."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "1946–2009 PACE", value: "1.57 YRS (~100×/DEC)", accent: true },
                { label: "POST-2000 PACE", value: "2.6 YRS (~16×/DEC)" },
                { label: "NEXT STAGE", value: "3D JEVONS REPLAY ENGINE", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_jevons_engine_3d_stage (647..1277, 630f) ==================== */}
      {/* STRICTLY SINGLE continuous Bright Studio 3D mount confined ONLY to b02_jevons_engine_3d_stage */}
      <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
        <JevonsEngineDiorama
          width={1920}
          height={1080}
          mode="coal_to_compute"
          title="The Jevons Rebound Engine: 1865 Steam to 2030 AI Grids"
          subtitle="Hardware Efficiency +40%/yr · Flagship Cost >200× Cheaper · Enterprise Adoption 78% (Stanford HAI · Epoch AI · IEA)"
          startFrame={0}
          sweepDurationFrames={B2.durationFrames}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_JEVONS_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 3: b03_iea_grid_forecast (1277..1954, 677f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="IEA ENERGY & AI · GLOBAL DATA CENTER LOAD (EXCL. CRYPTO)"
          badgeText="415 → 945 TWh"
          badgeSub="Per-task efficiency soars — yet total data center power climbs."
          playbackRate={0.95}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/server_rack_cutout.png"
            label="415 → 945 TWh (IEA 2030)"
            sublabel="More than 2× grid load!"
            position="top-right"
            stickerSize={164}
            startFrame={-6}
            durationFrames={S3[0].durationFrames + 16}
            seed={3763}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3764}>
              <SafeKicker label="IEA GLOBAL DATA CENTER ELECTRICITY · EXCLUDING CRYPTO" tone="red" />
              <MarkerChart
                title="GLOBAL DATA CENTERS: *415 → 945 TWh* BY 2030"
                subtitle="IEA Energy & AI (Apr 2025) & 2026 Key Questions — total global data centers (cloud, storage, streaming & AI, excl. crypto)"
                data={[
                  { label: "2024 (~1.5% Grid)", value: 415, displayValue: "415 TWh" },
                  { label: "2025 (+17% YoY)", value: 485, displayValue: "485 TWh" },
                  { label: "2030 Base (~3% Grid)", value: 945, displayValue: "945 TWh", isRed: true },
                ]}
                maxValue={1100}
                surface="ink"
                x={120}
                y={170}
                width={1680}
                height={595}
                startFrame={-24}
                seed={3764}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "2024 BASELINE", value: "~415 TWh (~1.5% GLOBAL)" },
                  { label: "2025 STEP-UP", value: "485 TWh (+17% YOY)" },
                  { label: "2030 IEA BASE", value: "~945 TWh (~3% GLOBAL)", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3765}>
            <SafeKicker label="WHY TOTAL WATTAGE CLIMBS · IEA 2026 KEY QUESTIONS" tone="red" />
            <MarkerSplitBar
              title="PLAIN TEXT IS TINY — *REASONING & AGENTS* BURN 100×–1,000×"
              subtitle="Per-task AI energy falls ≥10×/yr, yet cheaper tokens unlocked multi-step reasoning, video generation, and coding agents"
              segments={[
                { label: "Simple Text Prompt (1× Baseline)", value: 12, displayValue: "1× TEXT" },
                { label: "Reasoning · Video · Coding Agents", value: 88, displayValue: "100×–1,000×", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={174}
              width={1744}
              height={310}
              startFrame={-12}
              seed={3765}
            />

            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 506,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.65)",
                  padding: "22px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.5,
                      color: "rgba(250,250,247,0.72)",
                    }}
                  >
                    UNIT EFFICIENCY (SAME TASK)
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 56,
                      fontWeight: 700,
                      color: "#FAFAF7",
                      lineHeight: 1.0,
                      marginTop: 6,
                    }}
                  >
                    ≥10× / YR DROP
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 19,
                      fontWeight: 600,
                      color: "rgba(250,250,247,0.82)",
                      lineHeight: 1.28,
                      marginTop: 8,
                    }}
                  >
                    Each fixed query uses far less wattage than a year ago (IEA 2026).
                  </div>
                </div>
                <Img
                  src={staticFile("media/nbe/gpu_chip_cutout.png")}
                  style={{ width: 112, height: 100, objectFit: "contain", flexShrink: 0 }}
                />
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "22px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 1.5,
                      color: NBE_SURFACES.ink.accentText,
                    }}
                  >
                    NEW WORKLOADS UNLOCKED
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 56,
                      fontWeight: 700,
                      color: NBE_SURFACES.ink.accentText,
                      lineHeight: 1.0,
                      marginTop: 6,
                    }}
                  >
                    100×–1,000×
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 19,
                      fontWeight: 600,
                      color: "rgba(250,250,247,0.86)",
                      lineHeight: 1.28,
                      marginTop: 8,
                    }}
                  >
                    Reasoning chains, video generation, and always-on coding agents multiply load.
                  </div>
                </div>
                <Img
                  src={staticFile("media/nbe/ai_keycap_cutout.png")}
                  style={{ width: 112, height: 100, objectFit: "contain", flexShrink: 0 }}
                />
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "PER-TASK AI ENERGY", value: "FALLS ≥10× PER YEAR" },
                { label: "REASONING / VIDEO / AGENTS", value: "100×–1,000× VS TEXT", accent: true },
                { label: "IEA 2030 BASE", value: "~945 TWh EXCL. CRYPTO", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_06.mp4"
          mode="split"
          side="right"
          kicker="THE GRID PARADOX · NEW WORKLOADS"
          markerNote="Cheaper tokens unlocked heavier jobs!"
          playbackRate={0.95}
          brightness={1.1}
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
                padding: "16px 22px",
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
                THREE HEAVY DEMAND MULTIPLIERS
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
                WHAT CHEAP TOKENS UNLOCKED
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                {
                  tag: "01 · DEEP REASONING CHAINS",
                  desc: "Thousands of hidden thinking tokens generated before one visible answer.",
                },
                {
                  tag: "02 · VIDEO GENERATION",
                  desc: "Dense pixel synthesis burning orders of magnitude more wattage than chat.",
                },
                {
                  tag: "03 · ALWAYS-ON CODING AGENTS",
                  desc: "Autonomous loops running background edits, tests, and retries non-stop.",
                },
              ].map((item, idx) => (
                <div
                  key={item.tag}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: idx === 2 ? `3px solid ${NBE_COLORS.red}` : `2.5px solid ${NBE_COLORS.ink}`,
                    borderLeft: `7px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "14px 18px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      color: idx === 2 ? NBE_COLORS.red : NBE_COLORS.muted,
                    }}
                  >
                    {item.tag}
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 19,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                      marginTop: 3,
                      lineHeight: 1.25,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "13px 18px",
              }}
            >
              <Img
                src={staticFile("media/nbe/ai_keycap_cutout.png")}
                style={{ width: 82, height: 66, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  IEA 2026 KEY QUESTIONS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Heavy tasks burn 100×–1,000× more energy than plain text chats.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3766}>
              <SafeKicker label="CHAPTER 05 AUDIT · EFFICIENCY CUTS UNIT COST, NOT GRID LOAD" tone="red" />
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
                  tag="REASONING / VIDEO / AGENTS"
                  sub="Energy vs simple text prompts (IEA)"
                  accent="red"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                    100×–1,000×
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${NBE_COLORS.red}`,
                    padding: "30px 36px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 14,
                    boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: 1.8,
                      color: NBE_COLORS.red,
                    }}
                  >
                    THE MODERN JEVONS MECHANISM
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 44,
                      fontWeight: 800,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.12,
                    }}
                  >
                    Per-task AI energy drops every year — yet global data centers scale from 415 toward 945 TWh.
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 22,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.32,
                    }}
                  >
                    Next: the 3 exact triggers that cause Jevons backfire — and the 2 hard walls that stop it.
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/gpu_chip_cutout.png"
                tag="SCOPE NOTE · TOTAL DATA CENTERS"
                caption="IEA's 415 → 945 TWh tracks all global data centers (cloud, streaming, storage & AI, excluding crypto)."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/server_rack_cutout.png"
                items={[
                  { label: "AI-FOCUSED GROWTH (2025)", value: "+50% YOY (IEA 2026)", accent: true },
                  { label: "2030 BASE PROJECTION", value: "~945 TWh (~3% GLOBAL)", accent: true },
                  { label: "NEXT CHAPTER", value: "3 TRIGGERS & 2 HARD WALLS" },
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
