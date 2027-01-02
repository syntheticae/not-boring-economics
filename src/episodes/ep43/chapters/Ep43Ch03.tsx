import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { ReboundElasticityBoard } from "../../../components/nbe/ReboundElasticityBoard";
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

const CH03 = getEp43Chapter("ch03"); // 2553f (85.1s)
const B1 = getBeat(CH03, "b01_braess_vs_induced"); // 0..519 (519f)
const B2 = getBeat(CH03, "b02_aer_audit"); // 519..1020 (501f)
const B3 = getBeat(CH03, "b03_one_to_one_law"); // 1020..1465 (445f)
const B4 = getBeat(CH03, "b04_four_channels"); // 1465..1981 (516f)
const B5 = getBeat(CH03, "b05_transit_backfill_twist"); // 1981..2553 (572f)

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

const S1 = sliceWithLead(B1, 150); // [150, 123, 123, 123] = 519f
const S2 = sliceWithLead(B2, 150); // [150, 117, 117, 117] = 501f
const S3: SubBeatSpec[] = [
  { id: `${B3.id}_s01`, startFrame: 0, durationFrames: 225 }, // Promoted ReboundElasticityBoard
  { id: `${B3.id}_s02`, startFrame: 225, durationFrames: 110 },
  { id: `${B3.id}_s03`, startFrame: 335, durationFrames: B3.durationFrames - 335 }, // 110f
];
const S4: SubBeatSpec[] = [
  { id: `${B4.id}_s01`, startFrame: 0, durationFrames: 145 }, // freight_interstate (4.8s source)
  { id: `${B4.id}_s02`, startFrame: 145, durationFrames: 111 },
  { id: `${B4.id}_s03`, startFrame: 256, durationFrames: 150 }, // urban_ramps (5.0s source)
  { id: `${B4.id}_s04`, startFrame: 406, durationFrames: B4.durationFrames - 406 }, // 110f
];
const S5 = sliceWithLead(B5, 150); // [150, 106, 106, 105, 105] = 572f

/**
 * Disjoint single-mount fullbleed daylight B-roll clips for Ep43Ch03 (5 clips = 745f, 29.18% of 2553f):
 * S1[0](150f, interstate_flow) + S2[0](150f, wide_freeway) + S4[0](145f, freight_interstate) + S4[2](150f, urban_ramps) + S5[0](150f, commuter_train) = 745f.
 */
export const brollDurationFrames = 745;

export const Ep43Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[3].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + 28, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B5.startFrame + S5[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B5.startFrame + S5[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B5.startFrame - 12, endFrame: B5.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_braess_vs_induced (0..519) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch03_interstate_flow.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="ANTHONY DOWNS (1962) · TRIPLE CONVERGENCE ON URBAN HIGHWAYS"
          badgeText="ELASTIC DEMAND"
          badgeSub="Faster asphalt pulls commuters from off-peak hours, side streets, and transit straight onto the freeway."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_sedan_cutout.png"
            label="TRIPLE CONVERGENCE"
            sublabel="Time · Route · Mode!"
            position="top-right"
            stickerSize={188}
            startFrame={8}
            durationFrames={132}
            seed={4340}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4341}>
            <SafeKicker label="ANTHONY DOWNS (1962) · THE THREE WAVES OF TRIPLE CONVERGENCE" tone="red" />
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
              <HeroMetricCard tag="01 · TIME SHIFT" sub="Off-peak moves to rush hour" accent="light" width={510} startFrame={-12}>
                PEAK SHIFT
              </HeroMetricCard>
              <HeroMetricCard tag="02 · ROUTE SHIFT" sub="Side streets merge onto I-10" accent="red" width={510} startFrame={-12}>
                DETOURS
              </HeroMetricCard>
              <HeroMetricCard tag="03 · MODE SHIFT" sub="Riders leave buses for cars" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  BUS → CAR
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/steel_watch_cutout.png"
              tag="IMMEDIATE SHORT-RUN REFILL"
              caption="Drivers who used to leave at 6:00 AM or take local streets immediately converge on newly widened peak lanes."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/red_sedan_cutout.png"
              tag="FASTER ROAD = LOWER TIME PRICE"
              caption="Cutting rush-hour travel time acts like putting highway space on sale — summoning extra peak demand."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_traffic_signal_cutout.png"
              items={[
                { label: "CONCEPT ORIGIN", value: "ANTHONY DOWNS (1962)" },
                { label: "3 CONVERGENCE WAVES", value: "TIME · ROUTE · MODE", accent: true },
                { label: "LONG-RUN TEST", value: "228 U.S. METROS (2011)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4342}>
            <SafeKicker label="TWO DISTINCT FORCES · FIXED-CAR REROUTING VS. ELASTIC DEMAND" tone="red" />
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
                    FORCE 01 · BRAESS (1968)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    FIXED CAR POOL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Zero new drivers enter the network. Purely selfish shortcut choices stretch the existing 4,000 commuters from 65m to 80m.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>GAME-THEORY REROUTING</span>
                  <Img src={staticFile("media/nbe/steel_watch_cutout.png")} style={{ width: 78, height: 64, objectFit: "contain" }} />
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
                    FORCE 02 · DOWNS (1962) + AER (2011)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      ELASTIC DEMAND
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    On real urban interstates, open asphalt summons fresh trips, commercial trucks, and longer commutes until congestion fills right back up.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>TOTAL VOLUME EXPANDS</span>
                  <Img src={staticFile("media/nbe/red_sedan_cutout.png")} style={{ width: 88, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "BRAESS POOL", value: "FIXED 4,000 CARS" },
                { label: "URBAN HIGHWAY POOL", value: "ELASTIC VKT EXPANSION", accent: true },
                { label: "NEXT EXHIBIT", value: "DOWNS CONVERGENCE LOOP" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4343}>
            <SafeKicker label="THE CONVERGENCE LOOP · HOW OPEN LANES SUMMON THEIR OWN JAM" tone="red" />
            <MarkerFlowDiagram
              title="HOW *TRIPLE CONVERGENCE* SWALLOWS *NEW PEAK LANES* ALIVE"
              subtitle="Anthony Downs (1962): every speed gain on an unpriced expressway draws in three pent-up commuter pools"
              layout="horizontal"
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={535}
              startFrame={-12}
              seed={4343}
              nodes={[
                { id: "widen", label: "01 · NEW LANES", sub: "Speeds Briefly Jump" },
                { id: "time", label: "02 · TIME + ROUTE", sub: "Off-Peak & Side Streets", isRed: true },
                { id: "mode", label: "03 · MODE SHIFT", sub: "Transit → Private Car", isRed: true },
                { id: "jam", label: "04 · JAM REFILLS", sub: "Rush Hour Slows Again" },
              ]}
              edges={[
                { from: "widen", to: "time", label: "Lower Time Cost" },
                { from: "time", to: "mode", label: "Pulls Latent Trips", isRed: true },
                { from: "mode", to: "jam", label: "Equilibrium Resets", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "TRIGGER", value: "FASTER UNPRICED ASPHALT" },
                { label: "RESPONSE", value: "3 CONVERGENCE WAVES", accent: true },
                { label: "EMPIRICAL PROOF", value: "DURANTON & TURNER (2011)" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_aer_audit (519..1020) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep43/broll/ep43_ch01_wide_freeway.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="DURANTON & TURNER (2011) · AMERICAN ECONOMIC REVIEW AUDIT"
            badgeText="228 U.S. METROS"
            badgeSub="Economists tracked 228 American metro areas across two decades of federal highway logs."
            brightness={1.06}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4344}>
            <SafeKicker label="LANDMARK EMPIRICAL AUDIT · AMERICAN ECONOMIC REVIEW (2011)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="GILLES DURANTON & MATTHEW A. TURNER · AMERICAN ECONOMIC REVIEW"
              filingMeta="VOL. 101 NO. 6 · OCT 2011 · PP. 2616–2652 · THE FUNDAMENTAL LAW OF ROAD CONGESTION"
              excerptLines={[
                {
                  text: "Tracked 228 U.S. metropolitan statistical areas across 1983–2003 federal Highway Performance Monitoring System (HPMS) logs to measure causal VKT expansion.",
                  highlightPhrase: "228 U.S. metropolitan statistical areas across 1983–2003",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "To isolate cause from correlation, they used 1947 interstate plans, 1898 rail networks, and 1528–1850 exploration routes as statistical instruments.",
                  highlightPhrase: "1947 interstate plans, 1898 rail networks",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
              ]}
              marginNote="Causal IV proof!"
              x={116}
              y={184}
              width={1688}
              rotationDeg={-0.5}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "JOURNAL RECORD", value: "AER VOL. 101 NO. 6 (2011)" },
                { label: "DATASET SCOPE", value: "228 U.S. METROS · 1983–2003", accent: true },
                { label: "CAUSAL METHOD", value: "HISTORIC ROAD & RAIL IVs" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4345}>
            <SafeKicker label="CAUSAL IDENTIFICATION · THREE HISTORIC INSTRUMENTS SEPARATED CAUSE FROM GROWTH" tone="red" />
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
              <HeroMetricCard tag="IV 01 · EXPLORATION" sub="Historic overland trails" accent="light" width={510} startFrame={-12}>
                1528–1850
              </HeroMetricCard>
              <HeroMetricCard tag="IV 02 · RAIL NETWORK" sub="19th-century rail corridors" accent="light" width={510} startFrame={-12}>
                1898 RAIL
              </HeroMetricCard>
              <HeroMetricCard tag="IV 03 · HIGHWAY PLAN" sub="Pre-suburban interstate map" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  1947 PLAN
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/desk_calculator_cutout.png"
              tag="WHY HISTORIC MAPS MATTER"
              caption="1898 railroads and 1947 federal highway blueprints predict later lane-miles without reacting to 1990s traffic spikes."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="ELIMINATES REVERSE CAUSALITY"
              caption="Proves building extra lanes genuinely causes extra driving — rather than planners merely chasing growth."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/mint_scale_cutout.png"
              items={[
                { label: "SAMPLE", value: "228 U.S. METROS" },
                { label: "OBSERVATION SPAN", value: "20 YEARS (1983–2003)" },
                { label: "CAUSAL DESIGN", value: "INSTRUMENTAL VARIABLES", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4346}>
            <SafeKicker label="CORRELATION VS. CAUSATION · WHAT THE 228-METRO AUDIT PROVED" tone="red" />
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
                    THE SKEPTIC&apos;S OBJECTION
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    MAYBE GROWTH CAME FIRST?
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Critics argued cities only widened highways when planners already saw booming population and rising traffic heading their way.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(17,17,17,0.22)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink }}>REVERSE-CAUSALITY CONCERN</span>
                  <Img src={staticFile("media/nbe/mint_scale_cutout.png")} style={{ width: 78, height: 64, objectFit: "contain" }} />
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
                    THE IV VERDICT (AER 2011)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                    <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                      LANES CREATE TRAFFIC
                    </RedPenWrap>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.32, marginTop: 14 }}>
                    Even using century-old rail and 1947 highway instruments, extra interstate lane-miles still triggered near-1:1 driving expansion.
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px dashed rgba(255,98,91,0.34)", paddingTop: 14 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>SEE THE 1.03 ELASTICITY BOARD</span>
                  <Img src={staticFile("media/nbe/desk_calculator_cutout.png")} style={{ width: 78, height: 64, objectFit: "contain" }} />
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "METHOD", value: "2SLS INSTRUMENTAL VARS" },
                { label: "INTERSTATE RESULT", value: "ELASTICITY ≈ 1.03", accent: true },
                { label: "NEXT EXHIBIT", value: "1:1 CAPACITY BOARD" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_one_to_one_law (1020..1465) ==================== */}
      {/* PROMOTED REUSE: ReboundElasticityBoard fully parameterized for Duranton & Turner (2011) Interstate 1.03 Law */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4347}>
              <SafeKicker label="THE FUNDAMENTAL LAW OF ROAD CONGESTION · DURANTON & TURNER (2011 AER)" tone="red" />
              <ContrastPenTag
                text="1% More Lanes → 1.03% More Driving"
                right={88}
                top={112}
                fontSize={28}
                rotateDeg={-1.1}
                startFrame={74}
                tone="ink"
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 176,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <ReboundElasticityBoard
                  sourceTag="DURANTON & TURNER (2011) · AMERICAN ECONOMIC REVIEW (VOL. 101, NO. 6)"
                  modelBadge="1:1 CONGESTION LAW"
                  headline="Why Adding Interstate Lanes Expands Driving Nearly One-for-One"
                  leftHeader="PLANNERS' FORECAST VS. ACTUAL VKT BACKFILL"
                  leftBadge="ELASTICITY ≈ 1.03"
                  formulaText="VKT / LANE ELASTICITY ≈ 1.03"
                  naiveLabel="NAIVE PLAN"
                  actualLabel="ACTUAL (1.03)"
                  baselineLabel="100% BASELINE"
                  surplusLabel="INDUCED VKT"
                  xAxisLabel="INTERSTATE LANE-KM CAPACITY EXPANSION"
                  yAxisLabel="TOTAL VKT"
                  rightHeader="DURANTON–TURNER CAPACITY REGIMES"
                  rightBadge="228 U.S. METROS"
                  regimeRows={[
                    {
                      regimeCode: "e < 0.5",
                      label: "1. UNCONGESTED RURAL CORRIDOR",
                      tag: "LOW DEMAND",
                      detail: "Sparse corridors lack pent-up peak queues, so wider asphalt stays mostly free-flowing",
                      barPct: 26,
                      valuePill: "PARTIAL RELIEF",
                    },
                    {
                      regimeCode: "e ≈ 0.8",
                      label: "2. MAJOR URBAN ARTERIALS",
                      tag: "HIGH FILL",
                      detail: "City boulevards pull diverted neighborhood traffic and longer local household trips",
                      barPct: 74,
                      valuePill: "~80% BACKFILL",
                    },
                    {
                      regimeCode: "e ≈ 1.03",
                      label: "3. U.S. INTERSTATE HIGHWAYS",
                      tag: "1:1 LAW",
                      detail: "Every +10% interstate lane-km induces ~+10.3% vehicle-km until peak jams return",
                      barPct: 98,
                      valuePill: "1:1 BACKFILL",
                      isHeroRed: true,
                    },
                  ]}
                  metrics={[
                    {
                      label: "INTERSTATE ELASTICITY",
                      value: "~1.03",
                      sub: "+1% lane-km → ~+1.03% VKT (AER 2011)",
                      isRed: true,
                    },
                    {
                      label: "EMPIRICAL SAMPLE",
                      value: "228 METROS",
                      sub: "Federal HPMS highway logs · 1983–2003",
                    },
                    {
                      label: "LONG-RUN JAM RELIEF",
                      value: "ZERO NET",
                      sub: "Fundamental Law of Road Congestion",
                    },
                  ]}
                  stampLabel="1:1 BACKFILL"
                  stampSub="ELASTICITY 1.03"
                  footerLeft="Adding free interstate lanes lowers time cost until induced VKT refills peak congestion."
                  footerRight="TRACK 3 · EMPIRICAL LAW"
                  cutoutSrc="media/nbe/red_sedan_cutout.png"
                  width={1620}
                  startFrame={-12}
                  stampFrame={28}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4348}>
            <SafeKicker label="THE 1.03 ELASTICITY VERDICT · POUR CONCRETE, GET PROPORTIONAL CARS" tone="red" />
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
                label="INTERSTATE LANE CAPACITY"
                fromValue="BASE"
                toValue="+10.0%"
                flipFrame={4}
                flipDuration={10}
                tone="paper"
                width={520}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="VEHICLE MILES TRAVELED"
                fromValue="+0.0%"
                toValue="+10.3%"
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
                  HIT TRANSPORT PLANNING LIKE A BRICK
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
                  ONE FOR ONE REFILL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3 }}>
                  Unpriced interstate capacity expands traffic in exact lockstep until the jam stabilizes right back where it started.
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ep43_highway_barricade_cutout.png"
              tag="CONCRETE CANNOT OUTRUN ELASTICITY 1.03"
              caption="Widening without pricing only scales total throughput while leaving rush-hour speeds stuck."
              left={88}
              bottom={242}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/brass_gauge_cutout.png"
              tag="EQUILIBRIUM PRESSURE GAUGE"
              caption="Driving expands until the time penalty of waiting rises back to match commuters' willingness to queue."
              right={88}
              bottom={242}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "LANE EXPANSION", value: "+10.0% LANE-KM" },
                { label: "INDUCED VKT", value: "+10.3% DRIVING", accent: true },
                { label: "LAW NAME", value: "FUNDAMENTAL LAW OF CONGESTION" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4349}>
            <SafeKicker label="THE FUNDAMENTAL LAW · UNPRICED INTERSTATE EXPANSION REFILLS 1:1" tone="ink" />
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
              <HeroMetricCard tag="01 · POUR LANES" sub="Billions in free interstate" accent="light" width={510} startFrame={-12}>
                +10% LANES
              </HeroMetricCard>
              <HeroMetricCard tag="02 · VKT RESPONSE" sub="Duranton & Turner (2011)" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  +10.3% VKT
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="03 · NET RELIEF" sub="Congestion returns intact" accent="light" width={510} startFrame={-12}>
                ZERO GAIN
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/office_stamp_cutout.png"
              tag="NEXT: WHERE DO ALL THOSE FRESH MILES ACTUALLY COME FROM?"
              caption="Duranton and Turner decomposed the 1:1 jump across households, commercial freight trucks, and metro migration."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/desk_calculator_cutout.png"
              items={[
                { label: "INTERSTATE ELASTICITY", value: "~1.03 (AER 2011)", accent: true },
                { label: "FREIGHT SHARE", value: "UP TO 29% OF JUMP" },
                { label: "NATIONAL DELAY", value: "+144% TOP 100 METROS" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_four_channels (1465..1981) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep43/broll/ep43_ch03_freight_interstate.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="WHERE FRESH MILES COME FROM · HOUSEHOLDS, FREIGHT & MIGRATION"
            badgeText="UP TO 29% TRUCK"
            badgeSub="Commercial freight trucks alone account for up to 29% of induced interstate traffic."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="INDUCED VKT CHANNELS"
              unitLabel="AER 2011"
              bars={[
                { label: "Existing Households", value: 39, displayValue: "9%–39%" },
                { label: "Commercial Freight", value: 29, displayValue: "19%–29%", isRed: true },
                { label: "Metro Migration", value: 10, displayValue: "~10%" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={136}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4350}>
            <SafeKicker label="DECOMPOSING THE 1:1 SURGE · FOUR CHANNELS OF INDUCED VEHICLE MILES" tone="red" />
            <MarkerSplitBar
              title="WHO FILLS THE *FRESH LANES*? HOUSEHOLDS, *FREIGHT TRUCKS* & MIGRATION"
              subtitle="Duranton & Turner (2011 AER) upper-bound channel ranges showing how wider interstates summon new miles"
              segments={[
                { label: "Households (9–39%)", value: 39, displayValue: "9–39%" },
                { label: "Commercial Freight (19–29%)", value: 29, displayValue: "19–29%", isRed: true },
                { label: "Migration (~10%)", value: 10, displayValue: "~10%" },
                { label: "Diverted / Other", value: 22, displayValue: "Diverted" },
              ]}
              surface="cream"
              x={88}
              y={172}
              width={1744}
              height={340}
              startFrame={-10}
              seed={4350}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 548,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.ink}`,
                  padding: "18px 22px",
                  minHeight: 212,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  CHANNEL 01 · EXISTING HOUSEHOLDS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  9%–39% SHARE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.28 }}>
                  Local drivers take longer suburban commutes, extra errands, and farther weekend trips.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "18px 22px",
                  color: "#FAFAF7",
                  minHeight: 212,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  CHANNEL 02 · COMMERCIAL FREIGHT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
                  19%–29% SHARE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 6, lineHeight: 1.28 }}>
                  Logistics firms reroute regional semi-trucks and cluster warehouses along wider interstates.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.ink}`,
                  padding: "18px 22px",
                  minHeight: 212,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  CHANNEL 03 · NEW RESIDENTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  ~10% MIGRATION
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.28 }}>
                  Road-rich metros attract new households and auto-oriented sprawl over multi-year spans.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "HOUSEHOLD DRIVING", value: "9%–39% OF NEW VKT" },
                { label: "COMMERCIAL FREIGHT", value: "19%–29% OF NEW VKT", accent: true },
                { label: "METRO MIGRATION", value: "~10% OF NEW VKT" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep43/broll/ep43_ch03_urban_ramps.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="NATIONAL HIGHWAY REALITY · TOP 100 U.S. METROPOLITAN AREAS (1993–2017)"
            badgeText="+144% DELAY"
            badgeSub="Lane building outpaced population growth across major U.S. metros — yet traffic delay still soared 144%."
            brightness={1.06}
          >
            <BrollRedMarkerSpotNBE
              kind="circle"
              x={1080}
              y={178}
              width={700}
              height={232}
              label="TOP 100 METROS: +42% LANES -> +144% DELAY"
              color={NBE_COLORS.red}
              startFrame={8}
              durationFrames={134}
              seed={4351}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4352}>
            <SafeKicker label="TOP 100 U.S. METROS (1993–2017) · MORE LANES PER PERSON, +144% DELAY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="U.S. FREEWAY BUILDING OUTPACED *POPULATION* — YET DELAY SOARED *+144%*"
                subtitle="Top 100 U.S. Urbanized Areas (1993–2017, FHWA / TTI / Transportation for America)"
                rows={[
                  {
                    label: "Metro Population Growth",
                    value: 32,
                    displayValue: "+32%",
                    note: "Combined population growth across America's 100 largest metros",
                  },
                  {
                    label: "Freeway Lane-Miles Built",
                    value: 42,
                    displayValue: "+42%",
                    note: "Highway expansion grew faster than population — $500B+ spent",
                  },
                  {
                    label: "Total Annual Traffic Delay",
                    value: 144,
                    displayValue: "+144%",
                    isRed: true,
                    note: "Congestion hours surged more than triple the rate of lane building",
                  },
                ]}
                maxValue={162}
                surface="ink"
                framed={false}
                width={1744}
                height={545}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={4352}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "POPULATION (TOP 100)", value: "+32%" },
                { label: "FREEWAY LANES BUILT", value: "+42% (OUTPACED POP)" },
                { label: "TOTAL TRAFFIC DELAY", value: "+144% SURGE", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 5: b05_transit_backfill_twist (1981..2553) ==================== */}
      <Sequence from={B5.startFrame + S5[0].startFrame} durationInFrames={S5[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep43/broll/ep43_ch05_commuter_train.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE SHARPER SURPRISE · WHY EXPANDING BUSES ALONE BARELY CUT FREEWAY TRAFFIC"
          badgeText="LATENT BACKFILL"
          badgeSub="Whenever riders left cars behind for transit, waiting drivers quickly backfilled the open lane."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B5.startFrame + S5[1].startFrame} durationInFrames={S5[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4353}>
              <SafeKicker label="THE TRANSIT BACKFILL TWIST · DURANTON & TURNER (2011 AER)" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/brass_gauge_cutout.png"
                x={720}
                y={206}
                cutoutWidth={440}
                rotationDeg={-2}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 546,
                    fromY: 318,
                    toX: 734,
                    toY: 356,
                    label: "COMMUTER SHIFTS TO NEW BUSES",
                    noteX: 88,
                    noteY: 212,
                    curveOffset: -22,
                    startFrame: -16,
                  },
                  {
                    fromX: 1272,
                    fromY: 306,
                    toX: 1140,
                    toY: 356,
                    label: "OPEN LANE DROPS TIME COST",
                    noteX: 1286,
                    noteY: 212,
                    curveOffset: 24,
                    startFrame: -12,
                  },
                  {
                    fromX: 1266,
                    fromY: 500,
                    toX: 1136,
                    toY: 470,
                    label: "WAITING DRIVERS BACKFILL LANE",
                    noteX: 1286,
                    noteY: 468,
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
                  Transit alone leaves unpriced asphalt wide open — so{" "}
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                    LATENT BACKFILL
                  </RedPenWrap>{" "}
                  refills the freeway fast.
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                  AER (2011) BUS FINDING
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
                items={[
                  { label: "BUSES ALONE EFFECT", value: "NEAR-ZERO VKT DROP" },
                  { label: "MECHANISM", value: "LATENT DRIVER BACKFILL", accent: true },
                  { label: "NEXT TEST (CH04)", value: "SEOUL HIGHWAY TEARDOWN" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B5.startFrame + S5[2].startFrame} durationInFrames={S5[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4354}>
            <SafeKicker label="THE VACUUM EFFECT · WHY UNPRICED ASPHALT NEVER STAYS EMPTY" tone="red" />
            <MarkerFlowDiagram
              title="WHY *NEW BUSES ALONE* LEAVE *FREEWAY CONGESTION* INTACT"
              subtitle="Transit gives riders a vital escape — yet without road pricing or lane reallocation, pent-up cars take the freed space"
              layout="horizontal"
              surface="ink"
              x={88}
              y={170}
              width={1744}
              height={420}
              startFrame={-12}
              seed={4354}
              nodes={[
                { id: "bus", label: "01 · ADD BUSES", sub: "Transit Expands" },
                { id: "leave", label: "02 · CARS EXIT", sub: "Riders Switch Modes" },
                { id: "open", label: "03 · FREE SPACE", sub: "Unpriced Lane Opens", isRed: true },
                { id: "fill", label: "04 · BACKFILL", sub: "Latent Drivers Jump In", isRed: true },
              ]}
              edges={[
                { from: "bus", to: "leave", label: "Mode Shift" },
                { from: "leave", to: "open", label: "Speeds Rise", isRed: true },
                { from: "open", to: "fill", label: "Vacancy Filled", isRed: true },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 604,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.26)",
                  borderLeft: "9px solid #FAFAF7",
                  padding: "20px 28px",
                  minHeight: 218,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.74)", letterSpacing: 1.4 }}>
                    01 · WHAT EXTRA BUSES ACTUALLY DO
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1, marginTop: 8 }}>
                    HIGHER TOTAL CORRIDOR THROUGHPUT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3, marginTop: 10 }}>
                    Better bus service gives riders a reliable alternative and moves more people — yet leaves freeway lanes priced at $0.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "rgba(250,250,247,0.78)" }}>
                  DURANTON &amp; TURNER (2011 AER) · 228-METRO BUS AUDIT
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `9px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "20px 28px",
                  minHeight: 218,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                    02 · WHY THE FREEWAY STAYS JAMMED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: "#FFFFFF", lineHeight: 1, marginTop: 8 }}>
                    WAITING DRIVERS CLAIM EVERY GAP
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", lineHeight: 1.3, marginTop: 10 }}>
                    Until a city either cuts general lanes or charges a peak fee, latent off-peak and side-street drivers instantly refill the gap.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  TRANSIT + LANE REALLOCATION / PRICING = LASTING RELIEF
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "TRANSIT BENEFIT", value: "MOVES MORE PEOPLE" },
                { label: "UNPRICED FREEWAY", value: "STILL REFILLS TO PEAK", accent: true },
                { label: "MISSING HALF", value: "CUT OR PRICE ROAD SPACE" },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[3].startFrame} durationInFrames={S5[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4355}>
            <SafeKicker label="THE POLICY DEADLOCK · BOTH STANDARD FIXES HIT THE SAME WALL" tone="red" />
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
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    OPTION A · WIDEN HIGHWAYS ALONE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    1.03 BACKFILL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Multi-billion-dollar concrete additions summon new vehicle miles nearly 1-for-1 across households and freight.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red }}>
                  FAILS TO CLEAR CONGESTION
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  borderTop: `10px solid ${NBE_COLORS.red}`,
                  padding: "28px 34px",
                  minHeight: 386,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    OPTION B · EXPAND BUSES ALONE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>
                    LATENT BACKFILL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32, marginTop: 14 }}>
                    Without reallocating lanes or charging peak fees, every car removed by transit gets replaced by another waiting driver.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red }}>
                  FREEWAY STILL STAYS FULL
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ep43_highway_barricade_cutout.png"
              items={[
                { label: "WIDEN FREEWAYS", value: "SWALLOWED 1:1" },
                { label: "BUSES ALONE", value: "LATENT BACKFILL" },
                { label: "RADICAL EXPERIMENT", value: "TEAR DOWN THE HIGHWAY", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B5.startFrame + S5[4].startFrame} durationInFrames={S5[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={4356}>
            <SafeKicker label="THE UNTHINKABLE TEST · WHAT IF A MEGACITY TEARS ITS HIGHWAY DOWN?" tone="ink" />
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
              <HeroMetricCard tag="WIDENING ALONE" sub="228-metro 1.03 law" accent="light" width={510} startFrame={-12}>
                BACKFILLED
              </HeroMetricCard>
              <HeroMetricCard tag="BUSES ALONE" sub="Waiting drivers refill" accent="light" width={510} startFrame={-12}>
                BACKFILLED
              </HeroMetricCard>
              <HeroMetricCard tag="SEOUL · 2003" sub="Demolish 168K/day deck" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  TEAR IT DOWN
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/ep43_highway_barricade_cutout.png"
              tag="NEXT: SEOUL CHEONGGYECHEON EXPRESSWAY DEMOLITION (CH04)"
              caption="In 2003, Seoul tore out a 168,000-car downtown expressway — and defied every traffic-apocalypse forecast."
              left={88}
              bottom={242}
              width={1744}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/brass_gauge_cutout.png"
              items={[
                { label: "CITY CASE STUDY", value: "SEOUL, SOUTH KOREA (2003)" },
                { label: "CORRIDOR REMOVED", value: "168,000 VEHICLES / DAY", accent: true },
                { label: "UP NEXT", value: "CH04 · DISAPPEARING TRAFFIC" },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
