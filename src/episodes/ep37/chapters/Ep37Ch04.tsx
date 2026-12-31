import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { ReboundElasticityBoard } from "../../../components/nbe/ReboundElasticityBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp37Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH04 = getEp37Chapter("ch04");
const B1 = getBeat(CH04, "b01_elasticity_formula_reveal"); // 0..482 (482f)
const B2 = getBeat(CH04, "b02_three_elasticity_regimes"); // 482..1116 (634f)
const B3 = getBeat(CH04, "b03_fridge_counterexample"); // 1116..1720 (604f)
const B4 = getBeat(CH04, "b04_empirical_consensus_check"); // 1720..2497 (777f)

const makeSlices = (total: number, parts: readonly number[]) => {
  const out: Array<{ startFrame: number; durationFrames: number }> = [];
  let cursor = 0;
  parts.forEach((d, idx) => {
    const dur = idx === parts.length - 1 ? total - cursor : d;
    out.push({ startFrame: cursor, durationFrames: dur });
    cursor += dur;
  });
  return out;
};

const S1 = makeSlices(B1.durationFrames, [140, 102, 140, 100]); // sum = 482f
const S2 = sliceSubShots(B2, 140); // [127, 127, 127, 127, 126]
const S3 = makeSlices(B3.durationFrames, [115, 140, 117, 116, 116]); // sum = 604f
const S4 = makeSlices(B4.durationFrames, [140, 124, 124, 125, 140, 124]); // sum = 777f

/**
 * Strictly disjoint B-roll clips for Ch04 (1 mount each, 5 clips):
 * S1[0](140, broll_03) + S1[2](140, broll_08) + S3[1](140, broll_09)
 * + S4[0](140, broll_04) + S4[4](140, broll_13)
 * = 700f (28.03% of 2497f).
 */
export const brollDurationFrames = 560;

export const Ep37Ch04: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 32, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 22, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[5].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[5].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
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
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_elasticity_formula_reveal (0..482) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_03.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="FORMAL MICROECONOMICS · ONE CLEAN RULE SETTLES THE PUZZLE"
          badgeText="Ps = Pe / ε"
          badgeSub="Efficiency cuts the effective price you pay per unit of useful service."
          brightness={1.18}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep37/brass_gauge_cutout.png"
            label="EFFICIENCY = PRICE CUT"
            sublabel="η(E) = |Ed| - 1"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 20}
            seed={3741}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3742}>
              <SafeKicker label="THE CORE IDENTITY · EFFICIENCY ACTS LIKE A PRICE CUT (SORRELL 2009)" tone="red" />
              <MarkerFlowDiagram
                title="HOW *EFFICIENCY ε* FLOWS INTO *PRICE ELASTICITY |Ed|*"
                subtitle="With useful service S = ε × E and fixed energy price Pe, effective service price falls to Ps = Pe / ε"
                layout="horizontal"
                surface="cream"
                x={88}
                y={176}
                width={1744}
                height={560}
                startFrame={-12}
                seed={3742}
                nodes={[
                  { id: "eps", label: "EFFICIENCY ε ↑", sub: "S = ε × E" },
                  { id: "ps", label: "PRICE Ps ↓", sub: "Ps = Pe / ε" },
                  { id: "ed", label: "ELASTICITY |Ed|", sub: "η(E) = |Ed| - 1", isRed: true },
                ]}
                edges={[
                  { from: "eps", to: "ps", label: "Slashes Cost / Unit" },
                  { from: "ps", to: "ed", label: "Tests Total Energy E", isRed: true },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                items={[
                  { label: "SERVICE IDENTITY", value: "S = ε × E" },
                  { label: "EFFECTIVE PRICE", value: "Ps = Pe / ε", accent: true },
                  { label: "ENERGY ELASTICITY", value: "η(E) = |Ed| - 1", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3742}>
            <SafeKicker label="LOOK PAST THE MACHINE · BUYERS RESPOND TO EFFECTIVE PRICE" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 120,
                right: 120,
                top: 162,
                bottom: 96,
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
                  padding: "16px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  TRACK 3 · FORMAL MICROECONOMIC IDENTITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  ENGINEERS MUST CHECK DEMAND
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "24px 28px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>
                    WHAT BUYERS ACTUALLY PURCHASE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
                    USEFUL SERVICE, NOT RAW WATTS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8 }}>
                    Nobody buys electricity for fun — people buy bright rooms, highway miles, and cloud compute.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "24px 28px",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red }}>
                    THE DECIDING VARIABLE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 6 }}>
                    OWN-PRICE ELASTICITY |Ed|
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8 }}>
                    Whether total energy shrinks or spikes hinges strictly on whether |Ed| sits below or above 1.
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "16px 24px",
                }}
              >
                <Img
                  src={staticFile("media/nbe/gpu_chip_cutout.png")}
                  style={{ width: 88, height: 72, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    NEXT · THE 3-REGIME ELASTICITY BOARD
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                    Inelastic saves. Unit elastic breaks even. Elastic backfires.
                  </div>
                </div>
              </div>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3743}>
            <SafeKicker label="THREE SERVICES · SAME EFFECTIVE-PRICE MECHANISM" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="BRIGHT ROOM" sub="Lumens per dollar!" accent="light" width={510} startFrame={-12}>
                Ps ↓
              </HeroMetricCard>
              <HeroMetricCard tag="HIGHWAY MILE" sub="Cents per mile drops!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  MPG ↑
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="CLOUD COMPUTE" sub="Test the demand curve!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  |Ed|?
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/led_bulb_cutout.png"
              tag="EFFICIENCY = CHEAPER SERVICE"
              caption="Better bulbs, engines, and AI chips all lower Ps = Pe / ε — acting identically to a direct price discount."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/gpu_chip_cutout.png"
              tag="THREE DISTINCT REGIMES"
              caption="Plug |Ed| into η(E) = |Ed| - 1 to separate genuine energy savings from true Jevons backfire."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "REGIME 1", value: "|Ed| < 1 → SAVES" },
                { label: "REGIME 2", value: "|Ed| = 1 → BREAKEVEN" },
                { label: "REGIME 3", value: "|Ed| > 1 → BACKFIRE", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_three_elasticity_regimes (482..1116) — HERO INNOVATION BET ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3744}>
              <SafeKicker label="HERO MECHANISM BOARD · HOW PRICE ELASTICITY SPLITS THE OUTCOME" tone="red" />
              <SourceBadge
                tag="SORRELL 2009 · GILLINGHAM 2013"
                text="Formal Rebound Identity · η(E) = |Ed| - 1"
                right={88}
                top={112}
              />
              <div style={{ position: "absolute", left: 100, top: 180 }}>
                <ReboundElasticityBoard
                  width={1720}
                  cutoutSrc="media/ep37/brass_gauge_cutout.png"
                  startFrame={-12}
                  stampFrame={32}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3745}>
            <SafeKicker label="REGIME 1 · INELASTIC DEMAND (|Ed| < 1) — TOTAL ENERGY DROPS" tone="ink" />
            <SourceBadge
              tag="MODEST REBOUND"
              text="Household direct rebound stays 5%–30% · 70%–95% savings survive"
              right={88}
              top={112}
            />
            <div style={{ position: "absolute", left: 100, top: 180 }}>
              <ReboundElasticityBoard
                width={1720}
                modelBadge="REGIME 1 · |E| < 1"
                headline="When Demand Stays *Inelastic*, Efficiency Cuts Total Energy"
                leftHeader="NAIVE VS. MODEST REBOUND GAP"
                leftBadge="η(E) = |Ed| - 1 < 0"
                rightHeader="INELASTIC SAVINGS CHECK"
                rightBadge="REBOUND < 100%"
                stampLabel="NET SAVINGS WIN"
                stampSub="5%–30% REBOUND"
                footerLeft="When buyers are satiated (|Ed| < 1), modest extra usage still leaves 70%–95% net energy savings."
                footerRight="REGIME 1 · SATIATED TASK"
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                startFrame={-12}
                stampFrame={24}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3746}>
            <SafeKicker label="REGIME 2 · UNIT ELASTIC BREAKEVEN (|Ed| = 1)" tone="red" />
            <MarkerSplitBar
              title="AT *|Ed| = 1*, EXTRA USAGE WIPES OUT *100%* OF SAVINGS"
              subtitle="Exact breakeven threshold: η(E) = |1.0| - 1 = 0 — lower unit cost induces proportional extra consumption"
              segments={[
                { label: "Engineering Efficiency Reduction", value: 50, displayValue: "UNIT CUT" },
                { label: "Induced Extra Usage (100% Offset)", value: 50, displayValue: "100% OFFSET", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3746}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 552,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.3)",
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.3 }}>
                  UNIT ELASTIC MATH (|Ed| = 1.0)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  HALF PRICE → 2× USAGE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.84)", marginTop: 6, lineHeight: 1.3 }}>
                  Double the machine efficiency cuts effective cost in half — buyers consume twice the service, keeping energy flat.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `3px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                  CROSSING THE LINE (|Ed| &gt; 1.0)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  ELASTIC DEMAND FLIPS THE SIGN
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 6, lineHeight: 1.3 }}>
                  Step one inch past |Ed| = 1 and efficiency stops saving resources — it drives total demand higher.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "BREAKEVEN LINE", value: "|Ed| = 1.0" },
                { label: "REBOUND SHARE", value: "100% OFFSET (ZERO NET)" },
                { label: "NEXT THRESHOLD", value: "|Ed| > 1 → BACKFIRE", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3747}>
            <SafeKicker label="THE SIGN FLIP · ONLY ELASTIC DEMAND TRIGGERS TRUE JEVONS BACKFIRE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="INELASTIC · |Ed| < 1" sub="Total energy falls!" accent="light" width={510} startFrame={-12}>
                SAVES
              </HeroMetricCard>
              <HeroMetricCard tag="UNIT ELASTIC · |Ed| = 1" sub="Gains wiped to zero!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  ZERO NET
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="ELASTIC · |Ed| > 1" sub="Volume outruns efficiency!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                  BACKFIRE
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/brass_gauge_cutout.png"
              tag="ELASTIC DEMAND FLIPS THE MATH"
              caption="When a 10% price cut draws >10% more usage (|Ed| > 1), η(E) turns positive and total consumption climbs."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/gpu_chip_cutout.png"
              tag="GENERAL-PURPOSE INPUTS LIVE HERE"
              caption="Steam in 1776, light in 1800, and AI compute today all sit in unsaturated markets where |Ed| > 1."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "|Ed| < 1", value: "η(E) < 0 · SAVES" },
                { label: "|Ed| = 1", value: "η(E) = 0 · FLAT" },
                { label: "|Ed| > 1", value: "η(E) > 0 · BACKFIRE", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3748}>
            <SafeKicker label="REGIME 3 CLIMAX · TRUE JEVONS BACKFIRE (|Ed| > 1)" tone="red" />
            <SourceBadge
              tag="BACKFIRE > 100%"
              text="Volume outruns efficiency · England Coal 12× · AI Data Centers 945 TWh"
              right={88}
              top={112}
            />
            <div style={{ position: "absolute", left: 100, top: 180 }}>
              <ReboundElasticityBoard
                width={1720}
                modelBadge="REGIME 3 · |E| > 1"
                headline="True Jevons Backfire: *Surging Volume Outruns Efficiency*"
                leftHeader="NAIVE FORECAST VS. ELASTIC BACKFIRE"
                leftBadge="η(E) = |Ed| - 1 > 0"
                rightHeader="3-REGIME ELASTICITY VERDICT"
                rightBadge="JEVONS ZONE"
                stampLabel="BACKFIRE > 100%"
                stampSub="COAL 12× · AI 945 TWh"
                footerLeft="Only elastic demand (|Ed| > 1) flips the sign so total consumption climbs faster than unit fuel drops."
                footerRight="REGIME 3 · GENERAL-PURPOSE INPUT"
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                startFrame={-12}
                stampFrame={22}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_fridge_counterexample (1116..1720) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3749}>
              <SafeKicker label="THE STEELMAN COUNTER-EXAMPLE · NEW US REFRIGERATOR LOAD" tone="red" />
              <MarkerChart
                title="NEW US FRIDGES CUT LOAD *-75%*: *1,800* → *411 kWh*"
                subtitle="Average annual electricity use of new US refrigerators (Rosenfeld 1999 · US EIA Today in Energy)"
                data={[
                  { label: "1974 New Fridge", value: 1800, displayValue: "1,800 kWh" },
                  { label: "2001/09 Standard", value: 450, displayValue: "450 kWh (-75%)" },
                  { label: "2022 Standard", value: 411, displayValue: "411 kWh", isRed: true },
                ]}
                maxValue={2080}
                surface="ink"
                x={88}
                y={174}
                width={1744}
                height={580}
                startFrame={-12}
                seed={3749}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "1974 LOAD", value: "1,800 KWH / YEAR" },
                  { label: "2001/09 STANDARD", value: "450 KWH (-75%)", accent: true },
                  { label: "2022 STANDARD", value: "411 KWH (~20 CU FT)", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_09.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="left"
          kicker="1974–2022 US APPLIANCES · ROSENFELD & EIA AUDIT"
          markerNote="Bigger cabinets, ~2/3 cheaper — yet -75% power!"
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
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                WHY YOUR KITCHEN DEFIED JEVONS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                COLD STORAGE HIT ITS CEILING
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  BETTER COMPRESSORS &amp; INSULATION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  1,800 → 450 KWH (-75%)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Meanwhile average cabinet size grew to ~20 cu ft and real retail prices plunged ~two-thirds.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  SATIATION STOPPED BACKFIRE (|Ed| &lt;&lt; 1)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  ZERO HALLWAY FRIDGES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Families didn't buy five spare fridges just because cold storage got cheap — the kitchen was full.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/nbe/house_key_cutout.png")}
                style={{ width: 88, height: 72, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  US EIA · ROSENFELD (1999)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                  Satiated appliances bank almost 100% of their engineering gains.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3750}>
            <SafeKicker label="THE TRIPLE WIN · LOWER POWER, LARGER VOLUME, LOWER REAL PRICE" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="ANNUAL LOAD (1974→09)" sub="1,800 → 450 kWh/yr!" accent="light" width={510} startFrame={-12}>
                -75%
              </HeroMetricCard>
              <HeroMetricCard tag="CABINET VOLUME" sub="Grew roomier (EIA)!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  ~20 cu ft
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="REAL RETAIL PRICE" sub="Still zero backfire!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  -2/3
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/house_key_cutout.png"
              tag="COLD STORAGE IS SATIATED"
              caption="Once a household chills its groceries cleanly, cheaper kWh doesn't create five new uses for cold space."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="APPLIANCE DIRECT REBOUND: <5%"
              caption="Empirical surveys place household appliance rebound under 5% — meaning >95% of savings stay on the bill."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "POWER CUT", value: "1,800 → 411 KWH (2022)" },
                { label: "CABINET SIZE", value: "GREW TO ~20 CU FT" },
                { label: "DIRECT REBOUND", value: "<5% (SATIATED)", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3751}>
            <SafeKicker label="THE SATIATION SPLIT · HARD CEILING VS. OPEN FRONTIER" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="HOUSEHOLD FRIDGE DEMAND (|Ed| << 1)"
              leftValue={1}
              leftSuffix=" FRIDGE"
              leftSub="Kitchen hits its limit — bills drop cleanly"
              unitCount={20}
              unitShape="box"
              rightEyebrow="GENERAL-PURPOSE INPUTS (|Ed| > 1)"
              rightStat="NO CAP"
              rightSub="Steam & AI invent new jobs!"
              rightCutoutSrc="media/nbe/gpu_chip_cutout.png"
              startFrame={-12}
              slamFrame={16}
              x={88}
              y={178}
              width={1744}
              height={660}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/house_key_cutout.png"
              items={[
                { label: "FRIDGES", value: "|Ed| << 1 · HARD CAP" },
                { label: "STEAM & AI", value: "|Ed| > 1 · OPEN USE", accent: true },
                { label: "TAKEAWAY", value: "CHECK SATIATION FIRST", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3752}>
            <SafeKicker label="PRIMARY EVIDENCE · US EIA & ROSENFELD (1999) FRIDGE AUDIT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="US EIA TODAY IN ENERGY · ARTHUR ROSENFELD (1999) APPLIANCE LEDGER"
              filingMeta="1974–2022 US REFRIGERATOR EFFICIENCY STANDARDS"
              excerptLines={[
                {
                  text: "Between 1974 and 2001/09, new American refrigerators slashed annual electricity load by 75% (from 1,800 down to 450 kWh/yr, and 411 kWh under 2022 standards) even as cabinets grew to ~20 cu ft.",
                  highlightPhrase: "slashed annual electricity load by 75%",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Because cold food storage is deeply satiated (|Ed| << 1), backfire skips mature kitchen appliances and strikes unsaturated general-purpose inputs instead.",
                  highlightPhrase: "backfire skips mature kitchen appliances",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Your kitchen simply hit its limit!"
              x={140}
              y={176}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/house_key_cutout.png"
              items={[
                { label: "1974→2022 LOAD", value: "1,800 → 411 KWH/YR" },
                { label: "REAL PRICE", value: "FELL ~TWO-THIRDS" },
                { label: "WHY NO BACKFIRE", value: "SATIATED DEMAND", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_empirical_consensus_check (1720..2497) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep37/broll/broll_04.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="EMPIRICAL CONSENSUS · SORRELL (2009) & GILLINGHAM ET AL. (2013)"
            badgeText="5%–30% DIRECT REBOUND"
            badgeSub="For mature home appliances, heating & cars, 70% to 95% of expected savings survive."
            brightness={1.08}
          >
            <BrollFloatingStatChartNBE
              title="5%–30% DIRECT REBOUND"
              unitLabel="SORRELL / GILLINGHAM"
              bars={[
                { label: "Home Appliances", value: 5, displayValue: "<5%" },
                { label: "Space Cooling", value: 26, displayValue: "1%–26%" },
                { label: "Heating & Auto", value: 30, displayValue: "10%–30%", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 20}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3753}>
            <SafeKicker label="NATURE (2013) · WHY ECONOMISTS REJECT LAZY ALL-BACKFIRE HEADLINES" tone="red" />
            <MarkerSplitBar
              title="MATURE HOUSEHOLD UPGRADES: *5%–30% REBOUND* VS. *70%–95% SAVED*"
              subtitle="Direct behavioral rebound shaves 5%–30% off intended savings — rarely exceeding 60% even with macro ripples"
              segments={[
                { label: "Direct Behavioral Rebound (5%–30%)", value: 24, displayValue: "5%–30%", isRed: true },
                { label: "Net Energy Savings Preserved (70%–95%)", value: 76, displayValue: "70%–95% SAVED" },
              ]}
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3753}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 552,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                  GILLINGHAM ET AL. (2013 NATURE · 2016 REEP)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  "LITTLE SUPPORT FOR BACKFIRE"
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  Across mature appliances, heating, and passenger vehicles, direct rebound shaves just 5%–30%.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                  INCLUDING MACRO RIPPLES (SORRELL 2009)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  RARELY TOPS 60% TOTAL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 6, lineHeight: 1.3 }}>
                  Even adding wider economy-wide effects leaves at least 40% net energy savings intact in mature uses.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "DIRECT REBOUND", value: "5%–30% (MATURE)" },
                { label: "WITH MACRO EFFECTS", value: "≤60% CEILING" },
                { label: "NET SAVINGS", value: "70%–95% DIRECT", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3754}>
            <SafeKicker label="SECTOR-BY-SECTOR REBOUND AUDIT · SORRELL (2009) & GILLINGHAM (2016)" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 174 }}>
              <EditorialBarChart
                title="EMPIRICAL REBOUND STAYS *WELL BELOW 100%* IN MATURE SECTORS"
                subtitle="Surveyed household direct rebound ranges and macroeconomic ceiling (Sorrell 2009; Gillingham et al. 2013/16)"
                rows={[
                  { label: "Home Appliances (Fridges)", value: 5, displayValue: "<5%", note: "Deeply satiated household cold & kitchen tasks" },
                  { label: "Space Cooling (AC)", value: 26, displayValue: "1%–26%", note: "Modest behavioral adjustment in summer cooling" },
                  { label: "Space Heating", value: 30, displayValue: "10%–30%", note: "Slightly warmer thermostats trim part of savings" },
                  { label: "Passenger Automobiles", value: 30, displayValue: "10%–30%", note: "Cheaper fuel/mile adds modest extra driving" },
                  { label: "Combined w/ Macro Ripples", value: 60, displayValue: "≤60% cap", isRed: true, note: "Still below 100% — genuine net savings remain" },
                ]}
                maxValue={68}
                surface="cream"
                framed={false}
                width={1744}
                height={590}
                startFrame={-12}
                rowStaggerFrames={4}
                barDurationFrames={13}
                seed={3754}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_sedan_cutout.png"
              items={[
                { label: "APPLIANCES", value: "<5% REBOUND" },
                { label: "HEAT & AUTOS", value: "10%–30% REBOUND" },
                { label: "MACRO CAP", value: "≤60% (NOT BACKFIRE)", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3755}>
            <SafeKicker label="PEER-REVIEWED CONSENSUS · NATURE (2013) & ENERGY POLICY (2009)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="GILLINGHAM, KOTCHEN, RAPSON & WAGNER (2013) · NATURE 493: 475–476"
              filingMeta="ALSO SORRELL ET AL. (2009 ENERGY POLICY) & GILLINGHAM ET AL. (2016 REEP)"
              excerptLines={[
                {
                  text: "Behavioural responses shave 5–30% off intended energy savings, reaching no more than 60% when combined with macroeconomic effects.",
                  highlightPhrase: "shave 5–30% off intended energy savings",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Backfire skips satiated appliances. It strikes general-purpose inputs where human appetite isn't anywhere close to full.",
                  highlightPhrase: "strikes general-purpose inputs where human appetite isn't anywhere close to full",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Backfire requires unsaturated demand!"
              x={140}
              y={176}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "NATURE (2013)", value: "5%–30% DIRECT" },
                { label: "SORRELL (2009)", value: "ECONOMY BACKFIRE RARE" },
                { label: "WHERE IT HITS", value: "GENERAL-PURPOSE INPUTS", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_13.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="right"
          kicker="WHERE BACKFIRE ACTUALLY STRIKES · GENERAL-PURPOSE INPUTS"
          markerNote="Human appetite for compute isn't anywhere near full!"
          brightness={1.14}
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
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                THE TWO-PART FILTER FOR JEVONS PARADOX
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                UNSATURATED FRONTIERS EXPLODE
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  SATIATED APPLIANCES (FRIDGES · HEAT · LEDS)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  |Ed| &lt; 1 → SAVINGS STICK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Homes already have enough cold food storage and lit rooms — rebound stays 5%–30%.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  GENERAL-PURPOSE INPUTS (STEAM · COMPUTE · AI)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  |Ed| &gt; 1 → DEMAND SURGES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Every cost drop unlocks new workflows nobody could previously afford to run at all.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/nbe/gpu_chip_cutout.png")}
                style={{ width: 88, height: 72, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  NEXT CHAPTER · MODERN COMPUTE &amp; AI
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                  Koomey's Law made computing millions of times leaner — yet demand exploded.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[5].startFrame} durationInFrames={S4[5].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3756}>
              <SafeKicker label="CHAPTER 05 NEXT · WHEN COMPUTING BECAME THE NEW STEAM ENGINE" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 204,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "stretch",
                  gap: 40,
                }}
              >
                <HeroMetricCard tag="APPLIANCES" sub="Satiated — saves!" accent="light" width={510} startFrame={-12}>
                  &lt;5%
                </HeroMetricCard>
                <HeroMetricCard tag="HEAT &amp; AUTOS" sub="Net savings survive!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    10%–30%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="COMPUTE &amp; AI" sub="Unsaturated frontier!" accent="red" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    |Ed| &gt; 1
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/gpu_chip_cutout.png"
                tag="KOOMEY'S LAW: ~100× PER DECADE"
                caption="From 1946 to 2009, computations per kilowatt-hour doubled every 1.57 years — turning computers into smartphones and cloud AI."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/server_rack_cutout.png"
                tag="NOW ENTERING THE AI TEST CASE"
                caption="With inference dropping >280× and enterprise adoption hitting 78%, data centers are the modern Jevons laboratory."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                items={[
                  { label: "SATIATED TASKS", value: "5%–30% REBOUND" },
                  { label: "OPEN FRONTIER", value: "COMPUTE & AI (|Ed|>1)", accent: true },
                  { label: "NEXT CHAPTER", value: "KOOMEY'S LAW TO AI", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
