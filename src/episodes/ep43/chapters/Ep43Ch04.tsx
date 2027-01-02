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
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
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
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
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

const CH04 = getEp43Chapter("ch04"); // 2347f (78.2s)
const B1 = getBeat(CH04, "b01_seoul_gamble"); // 0..565 (565f)
const B2 = getBeat(CH04, "b02_gridlock_fear"); // 565..1016 (451f)
const B3 = getBeat(CH04, "b03_self_compliance"); // 1016..1397 (381f)
const B4 = getBeat(CH04, "b04_transit_credit"); // 1397..1775 (378f)
const B5 = getBeat(CH04, "b05_disappearing_traffic"); // 1775..2347 (572f)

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

const S1 = sliceWithLead(B1, 160); // [160, 135, 135, 135] = 565f
const S2 = sliceWithLead(B2, 165); // [165, 96, 95, 95] = 451f
const S3 = sliceSubShots(B3, 135); // [127, 127, 127] = 381f
const S4 = sliceWithLead(B4, 155); // [155, 112, 111] = 378f
const S5 = sliceWithLead(B5, 165); // [165, 102, 102, 102, 101] = 572f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep43Ch04 (4 clips = 645f, 27.48% of 2347f):
 * S1[0](160f, elevated_viaduct) + S2[0](165f, seoul_river_park) + S4[0](155f, transit_hub) + S5[0](165f, seoul_aerial) = 645f.
 */
export const brollDurationFrames = 645;

export const Ep43Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 10, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B5.startFrame + S5[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_seoul_gamble (0..565) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch02_elevated_viaduct.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="SEOUL · 2003 · CHEONGGYECHEON ELEVATED EXPRESSWAY"
          badgeText="168,000 / DAY"
          badgeSub="Cutting straight through downtown Seoul stood an elevated concrete expressway carrying 168K cars daily."
          brightness={1.06}
        />
      </Sequence>

      {/* Flanked Cutout Showcase — digits strictly flanked left/right of ep43_highway_barricade_cutout.png (ZERO z-depth-sandwich!) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4360}>
              <SafeKicker label="THE 2003 SEOUL GAMBLE · DEMOLISHING A 168,000-CAR DOWNTOWN ARTERY" tone="red" />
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
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.8 }}>
                    DAILY CORRIDOR TRAFFIC
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 158,
                      fontWeight: 900,
                      color: NBE_SURFACES.ink.accentText,
                      lineHeight: 0.9,
                      letterSpacing: -2,
                    }}
                  >
                    168K/D
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: "#FFFFFF", marginTop: 10 }}>
                    102.7K ELEVATED + 65.8K SURFACE
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Img
                    src={staticFile("media/nbe/ep43_highway_barricade_cutout.png")}
                    style={{
                      width: 424,
                      height: 386,
                      objectFit: "contain",
                      transform: "rotate(-2.5deg)",
                      filter: "drop-shadow(0 24px 28px rgba(0,0,0,0.48))",
                    }}
                  />
                </div>

                <div style={{ textAlign: "left", paddingLeft: 10 }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.8 }}>
                    ELEVATED DECK TORN OUT
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 158,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      lineHeight: 0.9,
                      letterSpacing: -2,
                    }}
                  >
                    5.8 KM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 10 }}>
                    DEMOLISHED · STREAM RESTORED
                  </div>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  bottom: 236,
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.26)",
                  borderLeft: `9px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "16px 26px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 27, fontStyle: "italic", fontWeight: 700, color: "#FAFAF7" }}>
                  City leaders tore down the concrete overpass, narrowed the street below, and uncovered the buried stream.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                  SEOUL · 2003–2005
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
                items={[
                  { label: "CORRIDOR VOLUME", value: "~168,000 VEH / DAY", accent: true },
                  { label: "ELEVATED + SURFACE", value: "102.7K + 65.8K" },
                  { label: "PROJECT SPAN", value: "5.8 KM STREAM RESTORED" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4361}>
            <SafeKicker label="THE PEEL REVEAL · TEARING OFF CONCRETE TO RECLAIM THE DOWNTOWN CORE" tone="red" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              hiddenCutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
              revealFrame={10}
              x={88}
              y={144}
              width={1744}
              height={575}
              cutoutWidth={440}
              rotationDeg={-3}
              startFrame={-8}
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
                To conventional traffic engineers in 2003, erasing a major central freeway looked like urban madness.
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                CHEONGGYECHEON TEARDOWN
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "OVERPASS STATUS", value: "100% DEMOLISHED", accent: true },
                { label: "SURFACE ROAD", value: "NARROWED TO 2 LANES/SIDE" },
                { label: "UNDERNEATH", value: "HISTORIC URBAN STREAM" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4362}>
            <SafeKicker label="THE CORRIDOR LEDGER · WHAT SEOUL REMOVED IN THE HEART OF DOWNTOWN" tone="red" />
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
              <HeroMetricCard tag="01 · ELEVATED DECK" sub="4-lane concrete viaduct" accent="light" width={510} startFrame={-12}>
                102.7K / D
              </HeroMetricCard>
              <HeroMetricCard tag="02 · SURFACE ARTERIAL" sub="Underneath street lanes" accent="light" width={510} startFrame={-12}>
                65.8K / D
              </HeroMetricCard>
              <HeroMetricCard tag="03 · COMBINED FLOW" sub="Daily vehicles displaced" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  168.5K/D
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ep43_highway_barricade_cutout.png"
              tag="CONCRETE OVERPASS GONE"
              caption="Construction began July 2003, cutting a 5.8-kilometer highway straight out of Seoul's commercial core."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="EVERYONE BRACED FOR GRIDLOCK"
              caption="Local merchants protested fiercely while motorists expected permanent downtown paralysis."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "DEMOLITION START", value: "JULY 2003" },
                { label: "WATERFRONT REOPENING", value: "OCTOBER 2005", accent: true },
                { label: "DISPLACED CORRIDOR", value: "~168,000 VEH / DAY" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_gridlock_fear (565..1016) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep43/broll/ep43_ch04_seoul_river_park.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="SEOUL · OCTOBER 2005 · RESTORED WATERFRONT PARK REOPENS"
            badgeText="NO APOCALYPSE"
            badgeSub="When the restored waterfront opened in 2005, the predicted traffic paralysis never showed up."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/ep43_highway_barricade_cutout.png"
              label="2005 REOPENING"
              sublabel="Gridlock never came!"
              position="top-right"
              stickerSize={186}
              startFrame={8}
              durationFrames={148}
              seed={4363}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4364}>
            <SafeKicker label="THE WATER MYTH SHATTERED · TRAFFIC IS NOT INCOMPRESSIBLE FLUID" tone="red" />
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
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  minHeight: 406,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    OLD ASSUMPTION · WATER IN PIPES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    FIXED FLUID MODEL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Treated 168,000 daily cars like incompressible water: remove one pipe and every drop must flood adjacent downtown streets until total gridlock.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>PREDICTED: PARALYSIS</span>
                  <Img src={staticFile("media/nbe/brass_gauge_cutout.png")} style={{ width: 78, height: 64, objectFit: "contain" }} />
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  minHeight: 406,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.18)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    SEOUL REALITY · ELASTIC HUMANS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      DRIVERS ADAPTED
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Human commuters respond to road supply in reverse too — shifting modes, departure times, routes, or consolidating discretionary car trips.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>OUTCOME: TRAFFIC HELD</span>
                  <Img src={staticFile("media/nbe/ep43_traffic_signal_cutout.png")} style={{ width: 78, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "PIPE-MODEL FORECAST", value: "PERMANENT PARALYSIS" },
                { label: "2005 WATERFRONT RESULT", value: "NO COLLAPSE", accent: true },
                { label: "CORE INSIGHT", value: "TRAFFIC IS ELASTIC" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4365}>
            <SafeKicker label="THE 2005 REOPENING VERDICT · FORECASTED COLLAPSE NEVER ARRIVED" tone="red" />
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
                label="2005 DOWNTOWN TRAFFIC STATUS"
                fromValue="PARALYSIS"
                toValue="FLOW HELD"
                flipFrame={6}
                flipDuration={10}
                tone="red"
                width={520}
                fontSize={80}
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
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  INDUCED DEMAND WORKS IN REVERSE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  TRAFFIC DID NOT COLLAPSE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Just as pouring free lanes creates extra driving, removing an elevated downtown artery reduced total downtown car trips instead of causing permanent gridlock.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/steel_watch_cutout.png"
              tag="BRIEF CONSTRUCTION SLOWDOWN ONLY"
              caption="After an initial adjustment period during demolition, citywide travel times stabilized cleanly."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/red_sedan_cutout.png"
              tag="ELASTIC BEHAVIOR REPLACED THE PIPE MYTH"
              caption="Commuters are strategic decision-makers — not passive droplets forced down a narrower tube."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "MERCHANT PROTESTS (2003)", value: "FEARED GRIDLOCK" },
                { label: "REOPENING OUTCOME (2005)", value: "NO APOCALYPSE", accent: true },
                { label: "ACADEMIC AUDIT", value: "CHUNG ET AL. (2012)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4366}>
            <SafeKicker label="THE DISPLACEMENT CHECK · PREDICTED SPILLOVER VS. MEASURED REALITY" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="NAIVE PIPE MODEL · 100% SPILLOVER"
              leftValue={168}
              leftSuffix="K"
              leftDecimals={0}
              leftSub="Assumed all 168,000 vehicles stay on nearby downtown streets simultaneously"
              unitCount={30}
              unitShape="box"
              rightEyebrow="ACTUAL SEOUL RESULT · 2005+"
              rightStat="-9% CARS"
              rightSub="Downtown car volume dropped 9% as commuters adapted via transit & timing"
              rightCutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              startFrame={-10}
              slamFrame={14}
              x={88}
              y={178}
              width={1744}
              height={620}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "CORRIDOR REMOVED", value: "168,000 VEH / DAY" },
                { label: "DOWNTOWN CAR DROP", value: "-9% MEASURED", accent: true },
                { label: "NEXT EXHIBIT", value: "TRANSPORT POLICY AUDIT" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_self_compliance (1016..1397) ==================== */}
      {/* DESK CAMERA CANVAS: Chung, Hwang & Bae (2012, Transport Policy) -> Self-Compliance -> -9% Downtown Cars */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={1920}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 940, fy: 534, zoom: 1.02 },
              { frame: 62, fx: 980, fy: 546, zoom: 1.05 },
              { frame: S3[0].durationFrames - 1, fx: 960, fy: 540, zoom: 1.015 },
            ]}
          >
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 112,
                bottom: 92,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  borderLeft: `10px solid ${NBE_COLORS.red}`,
                  padding: "16px 26px",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                    TRANSPORT POLICY (2012) · JIN-HYUK CHUNG, KEE YEON HWANG &amp; YUN KYUNG BAE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
                    THE SEOUL CORRIDOR AUDIT · HOW &ldquo;SELF-COMPLIANCE&rdquo; CUT DOWNTOWN CARS -9%
                  </div>
                </div>
                <Img src={staticFile("media/nbe/office_stamp_cutout.png")} style={{ width: 78, height: 68, objectFit: "contain" }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}>
                <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.ink}`, padding: "26px 28px", boxShadow: "8px 8px 0px rgba(17,17,17,0.12)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>CARD 01 · MULTI-YEAR LOG</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 8, lineHeight: 0.98 }}>CHUNG ET AL.</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 12, lineHeight: 1.3 }}>
                    Tracked Seoul&apos;s Cheonggyecheon corridor before demolition, during construction, and across years after reopening.
                  </div>
                </div>
                <div style={{ backgroundColor: "#FFFFFF", border: `3px solid ${NBE_COLORS.ink}`, padding: "26px 28px", boxShadow: "8px 8px 0px rgba(17,17,17,0.12)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>CARD 02 · BEHAVIOR SHIFT</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, color: NBE_COLORS.red, marginTop: 8, lineHeight: 0.98 }}>SELF-COMPLIANCE</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 12, lineHeight: 1.3 }}>
                    After a short construction slowdown, drivers voluntarily adjusted schedules, modes, and routes without coercion.
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.ink, border: `3px solid ${NBE_COLORS.red}`, padding: "26px 28px", boxShadow: "8px 8px 0px rgba(215,38,30,0.18)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>CARD 03 · MEASURED VOLUME</div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", marginTop: 8, lineHeight: 0.98 }}>-9% CARS</div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 12, lineHeight: 1.3 }}>
                    Downtown car traffic fell 9% overall, easing congestion instead of spiraling out of control.
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  backgroundColor: "rgba(253,253,251,0.96)",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "16px 26px",
                }}
              >
                <Img src={staticFile("media/nbe/desk_calculator_cutout.png")} style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }} />
                <div style={{ display: "flex", flex: 1, justifyContent: "space-between", gap: 18 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>PRIMARY STUDY</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink }}>TRANSPORT POLICY (2012)</div>
                  </div>
                  <div style={{ flex: 1, borderLeft: "2px dashed rgba(17,17,17,0.22)", paddingLeft: 18 }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>MECHANISM</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.red }}>SELF-COMPLIANCE</div>
                  </div>
                  <div style={{ flex: 1, borderLeft: "2px dashed rgba(17,17,17,0.22)", paddingLeft: 18 }}>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted }}>DOWNTOWN VOLUME</div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.ink }}>-9% CAR TRAFFIC</div>
                  </div>
                </div>
              </div>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4367}>
            <SafeKicker label="PRIMARY JOURNAL EXHIBIT · CHUNG, HWANG & BAE (2012, TRANSPORT POLICY)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="JIN-HYUK CHUNG, KEE YEON HWANG & YUN KYUNG BAE · TRANSPORT POLICY (2012)"
              filingMeta="THE LOSS OF ROAD CAPACITY AND SELF-COMPLIANCE: LESSONS FROM THE CHEONGGYECHEON STREAM RESTORATION"
              excerptLines={[
                {
                  text: "After an initial slowdown during highway demolition, Seoul commuters adapted behaviorally through what the authors termed 'self-compliance' — shifting away from solo downtown driving.",
                  highlightPhrase: "adapted behaviorally through what the authors termed 'self-compliance'",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Multi-year traffic counts confirmed downtown car traffic dropped 9%, proving capacity removal did not trigger catastrophic gridlock.",
                  highlightPhrase: "downtown car traffic dropped 9%",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Voluntary shift!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "AUTHORS", value: "CHUNG, HWANG & BAE (2012)" },
                { label: "KEY FINDING", value: "SELF-COMPLIANCE SHIFT", accent: true },
                { label: "DOWNTOWN CARS", value: "-9% VOLUME DROP" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4368}>
            <SafeKicker label="THE SELF-COMPLIANCE FLIP · WHY GRIDLOCK EASED INSTEAD OF SPIRALING" tone="red" />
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
                label="DOWNTOWN SEOUL CAR VOLUME"
                fromValue="168K/D"
                toValue="-9.0%"
                flipFrame={6}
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
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  INITIAL CONSTRUCTION BUMP → LONG-RUN EASE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  COMMUTERS ADJUSTED FASTER THAN FORECAST
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.32 }}>
                  Once drivers saw the elevated expressway vanish for good, thousands quietly re-optimized their daily commute — especially because Seoul gave them fast alternatives.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/desk_calculator_cutout.png"
              tag="MULTI-YEAR TRAFFIC LOGS"
              caption="Measured traffic speeds across central Seoul held up even with the elevated freeway erased."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="NOT DEMOLITION MAGIC ALONE"
              caption="Seoul paired the teardown with major transit upgrades so displaced commuters had somewhere faster to go."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "DOWNTOWN VOLUME", value: "-9% CAR TRAFFIC", accent: true },
                { label: "NEXT FACTOR", value: "MEDIAN BRT + SUBWAY" },
                { label: "TRANSIT SURGE", value: "+15.1% BUS / +13.7% SUBWAY" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_transit_credit (1397..1775) ==================== */}
      {/* SAFE ZONE NOTE (#19): ep43_ch04_transit_hub.mp4 -> keep overlays centered/bottom (position="bottom-right")! */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch04_transit_hub.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="PAIRED TRANSIT UPGRADES · MEDIAN BRT, EXTENDED SUBWAYS & PARKING FEES"
          badgeText="BUS +15.1%"
          badgeSub="Seoul didn't rely on demolition magic — dedicated bus lanes and longer subway hours absorbed demand."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="SEOUL MODE SHIFT"
            unitLabel="POST-2005"
            bars={[
              { label: "Bus Ridership (BRT)", value: 15.1, displayValue: "+15.1%", isRed: true },
              { label: "Subway Patronage", value: 13.7, displayValue: "+13.7%", isRed: true },
              { label: "Downtown Car Volume", value: 9.0, displayValue: "-9.0%" },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={-6}
            durationFrames={148}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4369}>
            <SafeKicker label="THE PAIRED TRANSIT CREDIT · HOW SEOUL ABSORBED DISPLACED COMMUTERS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="BUS RIDERSHIP CLIMBED *+15.1%* AND SUBWAY ROSE *+13.7%* AS CARS DROPPED"
                subtitle="Seoul Cheonggyecheon paired reform: dedicated median BRT lanes + extended subway hours + higher downtown parking fees"
                rows={[
                  {
                    label: "Bus Ridership (Dedicated Median BRT)",
                    value: 15.1,
                    displayValue: "+15.1%",
                    isRed: true,
                    note: "Carved exclusive bus rapid transit lanes straight out of central boulevards",
                  },
                  {
                    label: "Subway Patronage (Extended Hours)",
                    value: 13.7,
                    displayValue: "+13.7%",
                    note: "Higher rail frequency and longer peak schedules absorbed commuters cleanly",
                  },
                  {
                    label: "Downtown Car Volume Reduction",
                    value: 9.0,
                    displayValue: "-9.0% CARS",
                    note: "Paired with steeper central parking fees so drivers shifted instead of circling",
                  },
                ]}
                maxValue={18}
                surface="cream"
                framed={false}
                width={1744}
                height={545}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4369}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
              items={[
                { label: "BUS RIDERSHIP", value: "+15.1% SURGE", accent: true },
                { label: "SUBWAY PATRONAGE", value: "+13.7% GAIN" },
                { label: "DOWNTOWN CARS", value: "-9.0% VOLUME" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4370}>
            <SafeKicker label="THE THREE-LEVER PACKAGE · WHY SEOUL BEAT THE BUS-BACKFILL TRAP" tone="red" />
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
              <HeroMetricCard tag="01 · MEDIAN BRT" sub="Dedicated center bus lanes" accent="light" width={510} startFrame={-12}>
                +15.1% BUS
              </HeroMetricCard>
              <HeroMetricCard tag="02 · SUBWAY SERVICE" sub="Longer operating hours" accent="light" width={510} startFrame={-12}>
                +13.7% RAIL
              </HeroMetricCard>
              <HeroMetricCard tag="03 · PARKING + CUT" sub="No open lane to backfill" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  -9% CARS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ep43_traffic_signal_cutout.png"
              tag="FAST ALTERNATIVES CAME FIRST"
              caption="Unlike buses stuck in mixed traffic, dedicated median BRT lanes bypassed queues completely."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/tollgate_booth_cutout.png"
              tag="STEEPER PARKING FEES CLOSED THE LOOP"
              caption="Removing the viaduct plus raising downtown parking fees prevented waiting cars from backfilling."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "LEVER 1", value: "MEDIAN BRT (+15.1%)" },
                { label: "LEVER 2", value: "SUBWAY HOURS (+13.7%)" },
                { label: "LEVER 3", value: "PARKING + TEARDOWN (-9%)", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_disappearing_traffic (1775..2347) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch04_seoul_aerial.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="NOT A LUCKY FLUKE · CAIRNS, ATKINS & GOODWIN (2002) GLOBAL AUDIT"
          badgeText="11% VANISHED"
          badgeSub="Across 70+ road-capacity reductions worldwide, a median 11% of vehicles simply disappeared."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={1040}
            y={212}
            width={760}
            height={110}
            label="70+ GLOBAL CASES · MEDIAN 11% TRAFFIC VANISHED"
            color={NBE_COLORS.red}
            startFrame={10}
            durationFrames={148}
            seed={4371}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4372}>
            <SafeKicker label="GLOBAL META-AUDIT · CAIRNS, ATKINS & GOODWIN (2002 · 70+ ROAD CUTS)" tone="red" />
            <ContrastPenTag
              text="11% Median Simply Vanished!"
              right={88}
              top={112}
              fontSize={28}
              rotateDeg={-1.2}
              startFrame={8}
              tone="red"
            />
            <MarkerChart
              title="SEOUL *-9%* TRACKED THE GLOBAL *11% MEDIAN* OF DISAPPEARING TRAFFIC"
              subtitle="Cairns, Atkins & Goodwin (2002, Municipal Engineer): 70+ urban road-capacity reductions vs. Seoul Cheonggyecheon shift"
              data={[
                { label: "Seoul Downtown Cars", value: 9, displayValue: "-9% CARS" },
                { label: "Cairns '02 (70+ Cities)", value: 11, displayValue: "11% VANISHED", isRed: true },
                { label: "Seoul Bus Mode Shift", value: 15.1, displayValue: "+15.1% BUS" },
              ]}
              maxValue={18.5}
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={586}
              startFrame={-12}
              seed={4372}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "GLOBAL SAMPLE", value: "70+ URBAN ROAD CUTS" },
                { label: "MEDIAN EVAPORATION", value: "11% TRAFFIC VANISHED", accent: true },
                { label: "SOURCE", value: "CAIRNS ET AL. '02 MUNI. ENG." },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4373}>
            <SafeKicker label="THE DISAPPEARING TRAFFIC STUDY · 70+ CITIES WORLDWIDE" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="SALLY CAIRNS, STEPHEN ATKINS & PHIL GOODWIN · MUNICIPAL ENGINEER (2002)"
              filingMeta="DISAPPEARING TRAFFIC? THE STORY SO FAR · AUDIT OF 70+ ROAD-CAPACITY REDUCTIONS"
              excerptLines={[
                {
                  text: "Audited more than 70 real-world urban road-capacity reductions across Europe, North America, and Asia — from bridge closures to pedestrianized avenues.",
                  highlightPhrase: "more than 70 real-world urban road-capacity reductions",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Across those 70+ cases, a median 11% of former vehicles could not be found anywhere on surrounding streets — traffic literally evaporated.",
                  highlightPhrase: "a median 11% of former vehicles",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Not a Seoul fluke!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "CASES AUDITED", value: "70+ GLOBAL CITIES" },
                { label: "MEDIAN TRAFFIC DROP", value: "11% VANISHED", accent: true },
                { label: "SEOUL CONFIRMATION", value: "-9% DOWNTOWN CARS" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4374}>
            <SafeKicker label="TWO-WAY ELASTICITY · WHY CONCRETE ADDITIONS AND REMOVALS MIRROR EACH OTHER" tone="red" />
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
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `10px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  minHeight: 406,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    POUR FREE LANES (DURANTON &amp; TURNER)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    +100% BACKFILL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Expanding unpriced interstate lanes summons ~1.03× new driving until rush-hour congestion returns to baseline.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>
                  ELASTICITY WORKS UPWARD
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  color: "#FAFAF7",
                  minHeight: 406,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.18)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    CUT CAPACITY + PAIR TRANSIT (CAIRNS &apos;02)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      11% MEDIAN
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Across 70+ global cases, reducing urban road space causes a median 11% of traffic to vanish cleanly into other modes and schedules.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  ELASTICITY WORKS IN REVERSE TOO
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "UNPRICED WIDENING", value: "~1.03 BACKFILL" },
                { label: "ROAD CUT + TRANSIT", value: "9%–11% EVAPORATION", accent: true },
                { label: "NEXT QUESTION", value: "THE GEOMETRIC WALL" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[4].startFrame} durationInFrames={S5[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4375}>
              <SafeKicker label="THE GEOMETRIC WALL · WHY ENGINEERS CAN NEVER OUTBUILD A BOTTLENECK" tone="ink" />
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
                <HeroMetricCard tag="SEOUL PROOF" sub="Chung et al. (2012)" accent="light" width={510} startFrame={-12}>
                  -9% CARS
                </HeroMetricCard>
                <HeroMetricCard tag="70+ CITIES" sub="Cairns et al. (2002)" accent="light" width={510} startFrame={-12}>
                  11% GONE
                </HeroMetricCard>
                <HeroMetricCard tag="NEXT: CH05" sub="3D Interchange Model" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    BOTTLENECK
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/ep43_highway_barricade_cutout.png"
                tag="NEXT: WHY YOU CAN'T OUTBUILD A BOTTLENECK (CH05)"
                caption="Bolt wider concrete onto suburbs all decade — every car still funnels into the exact same downtown exit neck."
                left={88}
                bottom={242}
                width={1744}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/tollgate_booth_cutout.png"
                items={[
                  { label: "SEOUL VERDICT", value: "TEARDOWN + BRT WORKED" },
                  { label: "GEOMETRIC REALITY", value: "DOWNTOWN EXIT FUNNEL", accent: true },
                  { label: "UP NEXT", value: "CH05 · VICKREY PRICING" },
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
