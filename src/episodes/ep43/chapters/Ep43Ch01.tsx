import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  type SubBeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp43Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH01 = getEp43Chapter("ch01"); // 2085f (69.5s)
const B1 = getBeat(CH01, "b01_freeway_paradox_hook"); // 0..490 (490f)
const B2 = getBeat(CH01, "b02_widening_promise"); // 490..827 (337f)
const B3 = getBeat(CH01, "b03_transtar_receipt"); // 827..1252 (425f)
const B4 = getBeat(CH01, "b04_fair_growth_check"); // 1252..1574 (322f)
const B5 = getBeat(CH01, "b05_chapter_bridge"); // 1574..2085 (511f)

/** Reserves a lead B-roll sub-shot and partitions the remainder via sliceSubShots (<= 135f). */
function sliceWithLead(beat: BeatSpec, leadFrames: number, maxLen = 135): SubBeatSpec[] {
  const rest = sliceSubShots(
    { ...beat, durationFrames: Math.max(1, beat.durationFrames - leadFrames) },
    maxLen,
  );
  return [
    { id: `${beat.id}_s01`, startFrame: 0, durationFrames: leadFrames },
    ...rest.map((s, idx) => ({
      id: `${beat.id}_s${String(idx + 2).padStart(2, "0")}`,
      startFrame: s.startFrame + leadFrames,
      durationFrames: s.durationFrames,
    })),
  ];
}

const S1 = sliceWithLead(B1, 150); // [150, 114, 113, 113] = 490f
const S2 = sliceWithLead(B2, 150); // [150, 94, 93] = 337f
const S3 = sliceWithLead(B3, 150); // [150, 92, 92, 91] = 425f
const S4 = sliceWithLead(B4, 150); // [150, 86, 86] = 322f
const S5 = sliceSubShots(B5, 135); // [128, 128, 128, 127] = 511f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep43Ch01 (4 clips x 150f = 600f, 28.78% of 2085f):
 * S1[0](150f, wide_freeway) + S2[0](150f, smooth_expressway) + S3[0](150f, freeway_jam) + S4[0](150f, urban_ramps) = 600f.
 */
export const brollDurationFrames = 600;

export const Ep43Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_freeway_paradox_hook (0..490) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch01_wide_freeway.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="INTERSTATE 10 WEST · HOUSTON KATY FREEWAY"
          badgeText="26 LANES · $2.8B"
          badgeSub="Why are you still trapped on a 26-lane Houston freeway that cost taxpayers $2.8 billion?"
          brightness={1.06}
        >
          <div
            style={{
              position: "absolute",
              top: 104,
              right: 88,
              width: 620,
              minHeight: 266,
              backgroundColor: "rgba(17,17,17,0.95)",
              border: "3px solid rgba(250,250,247,0.28)",
              borderTop: `8px solid ${NBE_COLORS.red}`,
              padding: "20px 26px",
              boxSizing: "border-box",
              boxShadow: "0 18px 36px rgba(0,0,0,0.44)",
              zIndex: 28,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.6,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                TXDOT CORRIDOR SPEC · OCT 2008
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  backgroundColor: NBE_COLORS.red,
                  padding: "3px 10px",
                }}
              >
                I-10 WEST
              </span>
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.condensed,
                fontSize: 54,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 0.96,
              }}
            >
              26 TOTAL LANES · $2.8 BILLION
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                borderTop: "2px dashed rgba(250,250,247,0.24)",
                paddingTop: 12,
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: "rgba(250,250,247,0.72)" }}>
                  MAIN + MANAGED
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 800, color: "#FFFFFF", marginTop: 2 }}>
                  16–18 FREEWAY
                </div>
              </div>
              <div style={{ borderLeft: "2px dashed rgba(250,250,247,0.22)", paddingLeft: 14 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 700, color: "rgba(250,250,247,0.72)" }}>
                  FLANKING ACCESS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 32, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 2 }}>
                  8–10 FRONTAGE
                </div>
              </div>
            </div>
          </div>
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={410}
            y={356}
            width={710}
            height={310}
            label="26 TOTAL LANES · PACKED CONCRETE DECK"
            color={NBE_COLORS.red}
            startFrame={4}
            durationFrames={170}
            seed={4301}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4302}>
            <SafeKicker label="THE $2.8 BILLION TRAFFIC TRAP · INTERSTATE 10 WEST (HOUSTON)" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="KATY FREEWAY TOTAL WIDTH"
                fromValue="$2.8B"
                toValue="26 LANES"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={520}
                fontSize={82}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.28)",
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: NBE_SURFACES.ink.accentText,
                    letterSpacing: 1.6,
                  }}
                >
                  AMONG THE WIDEST HIGHWAY SPANS ON EARTH
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 56,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 0.98,
                  }}
                >
                  CONCRETE WIDER THAN A FOOTBALL FIELD
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 22,
                    fontWeight: 600,
                    color: "rgba(250,250,247,0.88)",
                    lineHeight: 1.32,
                  }}
                >
                  Drive west out of downtown Houston on I-10 and the pavement spans main freeway lanes, managed toll lanes, and flanking frontage roads side by side.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_sedan_cutout.png"
              tag="16–18 FREEWAY + MANAGED LANES"
              caption="Core expressway lanes plus four managed toll lanes running right down the center median."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/ep43_highway_barricade_cutout.png"
              tag="8–10 FRONTAGE & ACCESS LANES"
              caption="Adding continuous frontage corridors pushed peak corridor width to 26 lanes total."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
              items={[
                { label: "CORRIDOR", value: "I-10 KATY FREEWAY" },
                { label: "RECONSTRUCTION COST", value: "$2.8 BILLION", accent: true },
                { label: "PEAK SPAN", value: "26 TOTAL LANES" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4303}>
            <SafeKicker label="THE CONCRETE ANATOMY · COUNTING EVERY LANE ACROSS INTERSTATE 10" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · MAIN FREEWAY" sub="General-purpose I-10 lanes" accent="light" width={510} startFrame={-12}>
                16–18 LANES
              </HeroMetricCard>
              <HeroMetricCard tag="02 · MANAGED + FRONTAGE" sub="Toll & flanking feeder roads" accent="ink" width={510} startFrame={-12}>
                8–10 LANES
              </HeroMetricCard>
              <HeroMetricCard tag="03 · TOTAL SPAN" sub="Among widest on earth" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  26 LANES
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_sedan_cutout.png"
              tag="BUILT FOR FREE-FLOWING RUSH HOURS"
              caption="TxDOT poured billions into one of the most ambitious urban highway widenings in U.S. history."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/ep43_traffic_signal_cutout.png"
              tag="STILL PACKED BUMPER TO BUMPER"
              caption="Instead of ending rush-hour jams, peak travel times climbed higher just years later."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "MAIN + MANAGED + FRONTAGE", value: "UP TO 26 LANES" },
                { label: "TAXPAYER OUTLAY", value: "$2.8B RECONSTRUCTION", accent: true },
                { label: "COMPLETION YEAR", value: "OCTOBER 2008" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4304}>
            <SafeKicker label="SCALE CHECK · CONCRETE ASPHALT VS. AN AMERICAN FOOTBALL FIELD" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="FOOTBALL FIELD · ENDZONE TO ENDZONE"
              leftValue={360}
              leftSuffix=" FT"
              leftDecimals={0}
              leftSub="Full 120-yard regulation field including both endzones"
              unitCount={30}
              unitShape="box"
              rightEyebrow="KATY FREEWAY · WIDEST SECTION"
              rightStat="26 LANES"
              rightSub="Main lanes + managed tollway + flanking frontage roads exceed a full field"
              rightCutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              startFrame={-10}
              slamFrame={14}
              x={88}
              y={178}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "FOOTBALL FIELD", value: "360 FT END-TO-END" },
                { label: "KATY FREEWAY SPAN", value: "26 LANES ACROSS", accent: true },
                { label: "SOURCE", value: "TXDOT I-10 CORRIDOR RECORD" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_widening_promise (490..827) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep43/broll/ep43_ch07_smooth_expressway.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="OCTOBER 2008 · THE RIBBON-CUTTING HONEYMOON"
            badgeText="2008 OPENING"
            badgeSub="Right after Texas finished rebuilding the corridor, speeds jumped — then relief vanished fast."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/steel_watch_cutout.png"
              label="2008 RIBBON CUTTING"
              sublabel="Relief vanished fast!"
              position="top-right"
              stickerSize={186}
              startFrame={-6}
              durationFrames={180}
              seed={4305}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4306}>
            <SafeKicker label="THE ENGINEERING PROMISE · 2008 RIBBON CUTTING VS. CORRIDOR REALITY" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              x={680}
              y={216}
              cutoutWidth={540}
              rotationDeg={-2}
              startFrame={-10}
              callouts={[
                {
                  fromX: 540,
                  fromY: 318,
                  toX: 700,
                  toY: 356,
                  label: "2008 RIBBON CUTTING · $2.8B",
                  noteX: 88,
                  noteY: 212,
                  curveOffset: -22,
                  startFrame: -16,
                },
                {
                  fromX: 1296,
                  fromY: 300,
                  toX: 1170,
                  toY: 356,
                  label: "16–18 FREEWAY + 8–10 FRONTAGE",
                  noteX: 1280,
                  noteY: 212,
                  curveOffset: 24,
                  startFrame: -12,
                },
                {
                  fromX: 1290,
                  fromY: 500,
                  toX: 1160,
                  toY: 468,
                  label: "BRIEF SPEED JUMP — THEN GONE",
                  noteX: 1280,
                  noteY: 466,
                  curveOffset: -22,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 236,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Local boosters celebrated an engineering victory in 2008 — yet the speed bonus vanished within years.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                26 LANES TOTAL
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "PROJECT COMPLETED", value: "2008 (TXDOT I-10)" },
                { label: "CORRIDOR SCOPE", value: "16–18 MAIN + 8–10 TOLL/FRONT.", accent: true },
                { label: "INITIAL HONEYMOON", value: "VANISHED FAST" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4307}>
            <SafeKicker label="THE HONEYMOON EFFECT · WHY NEW LANES FEEL FAST AT FIRST" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.26)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    DAY ONE · OCTOBER 2008
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    SPEEDS JUMPED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Fresh concrete temporarily soaked up existing peak commuters, sparking headlines that Texas had finally outbuilt Houston&apos;s worst bottleneck.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>SHORT-TERM ENGINEERING WIN</span>
                  <Img src={staticFile("media/nbe/red_sedan_cutout.png")} style={{ width: 88, height: 64, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    YEARS LATER · SENSOR AUDIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      RELIEF VANISHED
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Within a few years of opening, Houston TranStar highway sensors logged a sharp reversal across both morning and evening rush hours.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>CHECK THE SENSOR RECEIPT</span>
                  <Img src={staticFile("media/nbe/steel_watch_cutout.png")} style={{ width: 82, height: 68, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
              items={[
                { label: "2008 PROMISE", value: "CRUSH I-10 CHOKEPOINT" },
                { label: "POST-OPENING AUDIT", value: "TRANSTAR SENSORS", accent: true },
                { label: "ACTUAL OUTCOME", value: "COMMUTES GREW LONGER" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_transtar_receipt (827..1252) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep43/broll/ep43_ch01_freeway_jam.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="HOUSTON TRANSTAR SENSOR LOGS · 2011–2014 REVERSAL"
            badgeText="+30% AM · +55% PM"
            badgeSub="Instead of gliding home, commuters sat behind endless red brake lights across I-10."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="TRANSTAR COMMUTE SURGE"
              unitLabel="2011–2014"
              bars={[
                { label: "Morning Rush (AM)", value: 30, displayValue: "+30% (+25m)" },
                { label: "Evening Rush (PM)", value: 55, displayValue: "+55% (+23m)", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={142}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4308}>
            <SafeKicker label="OFFICIAL SENSOR RECORD · HOUSTON TRANSTAR CORRIDOR AUDIT (2011–2014)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="HOUSTON TRANSTAR SENSOR LOGS · KATY FREEWAY TRAVEL-TIME AUDIT"
              filingMeta="MONITORED I-10 WEST SEGMENTS · 2011–2014 POST-EXPANSION WINDOW"
              excerptLines={[
                {
                  text: "Official Houston TranStar sensor logs analyzed across monitored Katy Freeway segments revealed morning rush-hour commutes grew 30% longer (+25 minutes).",
                  highlightPhrase: "morning rush-hour commutes grew 30% longer",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Evening peak drives reversed even more sharply — surging 55% longer (+23 minutes) despite 26 lanes of newly rebuilt concrete.",
                  highlightPhrase: "surging 55% longer (+23 minutes)",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Wider, yet slower!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "MORNING RUSH (AM)", value: "+30% LONGER (+25 MIN)" },
                { label: "EVENING RUSH (PM)", value: "+55% LONGER (+23 MIN)", accent: true },
                { label: "DATA SOURCE", value: "HOUSTON TRANSTAR LOGS" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4309}>
            <SafeKicker label="THE COMMUTER CLOCK · BOTH RUSH HOURS MOVED BACKWARDS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="MORNING COMMUTE (2011–2014)"
                fromValue="BASE"
                toValue="+30%"
                flipFrame={4}
                flipDuration={10}
                tone="paper"
                width={520}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="EVENING COMMUTE (2011–2014)"
                fromValue="BASE"
                toValue="+55%"
                flipFrame={12}
                flipDuration={10}
                tone="red"
                width={520}
                fontSize={86}
              />
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.28)",
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 28px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  ENDLESS RED BRAKE LIGHTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  +25m AM · +23m PM
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3 }}>
                  Adding billions in asphalt failed to hold rush-hour speeds above pre-widening levels.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ep43_traffic_signal_cutout.png"
              tag="MONITORED I-10 SEGMENTS"
              caption="TranStar roadside toll-tag readers tracked actual commuter speeds year over year."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/red_sedan_cutout.png"
              tag="PEAK PM SURGE (+55%)"
              caption="Evening westbound drives out of downtown Houston saw the steepest travel-time climb."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "AM PEAK CHANGE", value: "+30% (+25 MIN)" },
                { label: "PM PEAK CHANGE", value: "+55% (+23 MIN)", accent: true },
                { label: "CORRIDOR COST", value: "$2.8B TAXPAYER FUNDS" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4310}>
            <SafeKicker label="THE $2.8B RECEIPT · WHAT TEXAS BOUGHT VS. WHAT COMMUTERS GOT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 192,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <PriceTagFlipCompare
                leftTagLabel="TXDOT · 2008 WIDENING"
                leftItemTitle="26-LANE KATY FREEWAY"
                leftBaseYear="BUDGET"
                leftEndYear="LANES"
                leftDelta="$2.8B"
                leftEquivLine="16–18 MAIN + 8–10 FRONTAGE"
                leftNote="Finished Oct 2008"
                gapRatio="+55%"
                gapLabel="PM DELAY"
                rightTagLabel="HOUSTON TRANSTAR · 2011–14"
                rightItemTitle="RUSH-HOUR COMMUTE"
                rightBaseYear="AM PEAK"
                rightEndYear="PM PEAK"
                rightDelta="+55%"
                rightEquivLine="AM +30% (+25m) · PM +55% (+23m)"
                rightNote="Monitored I-10 segments"
                rightFooterNote="Wider asphalt, longer jam."
                sourceLabel="HOUSTON TRANSTAR SENSOR LOGS · 2011–2014 AUDIT"
                startFrame={-8}
                width={1360}
                playSfx={false}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "CONCRETE POURED", value: "26 LANES ($2.8B)" },
                { label: "EVENING PEAK SHIFT", value: "+55% LONGER DRIVE", accent: true },
                { label: "NEXT CHECK", value: "DID GROWTH CAUSE IT?" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_fair_growth_check (1252..1574) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch03_urban_ramps.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="FAIR CONTEXT CHECK · BOOMING METRO POPULATION GROWTH"
          badgeText="POP +77%"
          badgeSub="Houston grew 77% over a quarter century — yet peak delay still outpaced growth nearly 3 to 1."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4311}>
              <SafeKicker label="HOUSTON METRO BENCHMARK (1993–2017) · POPULATION VS. LANES VS. DELAY" tone="red" />
              <ContrastPenTag
                text="Delay Outran Growth 3×!"
                right={88}
                top={112}
                fontSize={28}
                rotateDeg={-1.2}
                startFrame={8}
                tone="red"
              />
              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <EditorialBarChart
                  title="HOUSTON *CONGESTION DELAY* OUTRAN *POPULATION GROWTH* NEARLY 3 TO 1"
                  subtitle="Houston Metro 1993–2017 (Rice Kinder Institute / FHWA–TTI): population boom explains only part of the jam"
                  rows={[
                    {
                      label: "Freeway Lane-Miles Expanded",
                      value: 28,
                      displayValue: "+28%",
                      note: "Major multi-billion-dollar highway widenings across the metro",
                    },
                    {
                      label: "Houston Metro Population",
                      value: 77,
                      displayValue: "+77%",
                      note: "Fastest-growing Sunbelt metro over a quarter century",
                    },
                    {
                      label: "Annual Peak Traffic Delay",
                      value: 221,
                      displayValue: "+221%",
                      isRed: true,
                      note: "Total rush-hour hours lost surged nearly triple the population rate",
                    },
                  ]}
                  maxValue={245}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={545}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={4311}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/desk_calculator_cutout.png"
                items={[
                  { label: "LANE-MILES (1993–2017)", value: "+28% ADDED" },
                  { label: "POPULATION (1993–2017)", value: "+77% BOOM" },
                  { label: "PEAK TRAFFIC DELAY", value: "+221% SURGE", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4312}>
            <SafeKicker label="THE GROWTH FILTER · WHY POPULATION TELLS ONLY PART OF THE STORY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "3px solid rgba(250,250,247,0.26)",
                  borderTop: "10px solid #FAFAF7",
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    FAIR CONTEXT · URBAN BOOM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    +77% RESIDENTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Rapid job and housing growth across Greater Houston clearly added demand — any honest audit has to put that number on the table first.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(250,250,247,0.24)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>1993–2017 CENSUS / TTI</span>
                  <Img src={staticFile("media/nbe/desk_calculator_cutout.png")} style={{ width: 78, height: 66, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 410,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    THE MISSING MECHANISM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 70, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
                    <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      +221% DELAY
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.34, marginTop: 16 }}>
                    Delay grew nearly three times faster than population — because pouring unpriced concrete triggers two deeper economic traps.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>2 ECONOMIC FORCES AT WORK</span>
                  <Img src={staticFile("media/nbe/ep43_traffic_signal_cutout.png")} style={{ width: 78, height: 66, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "POPULATION GROWTH", value: "+77% (1993–2017)" },
                { label: "DELAY GROWTH", value: "+221% (~2.9× FASTER)", accent: true },
                { label: "VERDICT", value: "GROWTH ALONE FALLS SHORT" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_chapter_bridge (1574..2085) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4313}>
              <SafeKicker label="TWO RUTHLESS FORCES · WHY FREE CONCRETE SWALLOWS EXTRA LANES WHOLE" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 188,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 32,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.paper,
                    border: `4px solid ${NBE_COLORS.ink}`,
                    padding: "26px 32px",
                    minHeight: 332,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.28)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                      FORCE 01 · FIXED-CAR GAME THEORY (CH02)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                      BRAESS&apos;S PARADOX
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.3, marginTop: 12 }}>
                      Even with zero extra cars on the map, opening a free shortcut makes selfish routing slow every single driver down.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>
                    0 NEW CARS → +15 MIN SLOWER
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: "4px solid #FFFFFF",
                    padding: "26px 32px",
                    minHeight: 332,
                    color: "#FAFAF7",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.32)",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      FORCE 02 · ELASTIC DEMAND (CH03)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                      INDUCED DEMAND
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3, marginTop: 12 }}>
                      Pouring unpriced lanes cuts peak time cost, summoning new trips and freight nearly one-for-one until gridlock returns.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    ELASTICITY ≈ 1.03 · 1:1 BACKFILL
                  </div>
                </div>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/steel_watch_cutout.png"
                tag="FORCE 01 · SELFISH ROUTING"
                caption="Drivers optimize only their own dashboard clock — ignoring delay dumped behind them."
                left={88}
                bottom={236}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/ep43_highway_barricade_cutout.png"
                tag="FORCE 02 · ELASTIC BACKFILL"
                caption="Fresh asphalt pulls drivers off off-peak hours, side streets, and public transit."
                right={88}
                bottom={236}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/red_sedan_cutout.png"
                items={[
                  { label: "FORCE 01 (CH02)", value: "BRAESS GAME THEORY" },
                  { label: "FORCE 02 (CH03)", value: "1:1 INDUCED DEMAND", accent: true },
                  { label: "SOLUTION (CH04–06)", value: "PRICE THE BOTTLENECK" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4314}>
            <SafeKicker label="THE WIDENING TRAP · WHY UNPRICED ASPHALT ALWAYS REFILLS" tone="red" />
            <MarkerFlowDiagram
              title="HOW *UNPRICED CONCRETE* TRIGGERS *BOTH* CONGESTION TRAPS"
              subtitle="Pouring free lanes triggers selfish rerouting immediately and summons new vehicle miles over time"
              layout="horizontal"
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={535}
              startFrame={-12}
              seed={4314}
              nodes={[
                { id: "pour", label: "01 · POUR LANES", sub: "$2.8B Free Asphalt" },
                { id: "speed", label: "02 · BRIEF JUMP", sub: "2008 Honeymoon" },
                { id: "forces", label: "03 · 2 FORCES HIT", sub: "Braess + 1:1 Law", isRed: true },
                { id: "jam", label: "04 · JAM RETURNS", sub: "+55% PM Commute", isRed: true },
              ]}
              edges={[
                { from: "pour", to: "speed", label: "Lower Time Cost" },
                { from: "speed", to: "forces", label: "Reroute + Summon", isRed: true },
                { from: "forces", to: "jam", label: "Refills Peak", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
              items={[
                { label: "ENGINEERING ASSUMPTION", value: "FIXED TRAFFIC VOLUME" },
                { label: "ECONOMIC REALITY", value: "STRATEGIC + ELASTIC", accent: true },
                { label: "UP NEXT", value: "CH02 · 0 NEW CARS PROOF" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4315}>
            <SafeKicker label="STRANGER STILL · MATHEMATICAL GAME THEORY WITH ZERO NEW CARS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 170,
                height: 500,
                display: "grid",
                gridTemplateColumns: "1fr 460px 1fr",
                alignItems: "center",
                gap: 28,
              }}
            >
              <div style={{ textAlign: "right", paddingRight: 10 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>
                  FIXED DRIVER POOL
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 172, fontWeight: 900, color: NBE_COLORS.red, lineHeight: 0.9, letterSpacing: -2 }}>
                  0 NEW
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 10 }}>
                  ZERO EXTRA CARS ON THE MAP
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Img
                  src={staticFile("media/nbe/ep43_highway_barricade_cutout.png")}
                  style={{
                    width: 420,
                    height: 380,
                    objectFit: "contain",
                    transform: "rotate(-2deg)",
                    filter: "drop-shadow(0 22px 24px rgba(17,17,17,0.22))",
                  }}
                />
              </div>

              <div style={{ textAlign: "left", paddingLeft: 10 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>
                  ADD +1 BRAND-NEW ROAD
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 172, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.9, letterSpacing: -2 }}>
                  SLOWER
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, marginTop: 10 }}>
                  EVERY COMMUTER LOSES 15 MIN
                </div>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                bottom: 236,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `9px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                Game theory proves a brand-new road can slow everyone down even when zero extra cars join traffic.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                BRAESS (1968)
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "EXTRA CARS NEEDED", value: "ZERO" },
                { label: "RESULT OF +1 SHORTCUT", value: "EVERYONE SLOWER", accent: true },
                { label: "PROOF NEXT", value: "4,000-CAR DIAMOND BOARD" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4316}>
            <SafeKicker label="THE CORE QUESTION · WHY WIDER ASPHALT FAILS — AND WHAT CLEARS THE JAM" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 202,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="01 · GAME THEORY" sub="Fixed-car Braess shortcut" accent="light" width={510} startFrame={-12}>
                CH02 · MATH
              </HeroMetricCard>
              <HeroMetricCard tag="02 · INDUCED DEMAND" sub="1:1 interstate backfill law" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  CH03 · 1.03
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · WHAT WORKS" sub="Seoul, Stockholm & NYC" accent="light" width={510} startFrame={-12}>
                PRICE IT
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="NEXT: INSIDE THE 1968 BRAESS SHORTCUT PARADOX"
              caption="First, watch 4,000 rational commuters sabotage their own rush hour without adding a single car."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "KATY FREEWAY LESSON", value: "26 LANES STILL JAMMED" },
                { label: "NEXT CHAPTER", value: "CH02 · BRAESS PARADOX", accent: true },
                { label: "FINAL VERDICT", value: "WHY PRICING BEATS CONCRETE" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
