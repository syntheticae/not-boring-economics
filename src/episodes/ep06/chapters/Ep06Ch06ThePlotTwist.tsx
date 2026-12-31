import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep06Ui";
import { buildBeatSfx, getBeat, getEp06Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp06Chapter("ch06");
const B1 = getBeat(CH06, "plot_twist");
const B2 = getBeat(CH06, "afford_bars");
const B3 = getBeat(CH06, "inequality_catch");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch06:
 * B1: S1[0](130) + S1[4](129) = 259
 * B2: S2[0](101) + S2[3](102) + S2[7](100) + S2[8](92) = 395
 * B3: S3[1](83) + S3[5](75) + S3[7](104) = 262
 * Total = 916f (34.6% of 2646f).
 */
export const brollDurationFrames = 916;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/**
 * EP06 Chapter 6 — The Optimistic Plot Twist & Inequality Catch (2646f / 88.2s).
 * Beats: plot_twist (778f), afford_bars (905f), inequality_catch (963f).
 */
export const Ep06Ch06ThePlotTwist: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: 10, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B1.startFrame + S1[2].startFrame + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[6].startFrame + 12, src: "audio/sfx/paper_snap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.32, durationFrames: 36 },
    { frame: B3.startFrame + S3[4].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.34, durationFrames: 22 },
    { frame: B3.startFrame + S3[8].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.32, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 493, endFrame: 509, fadeFrames: 5 }, // Before "No! Exact opposite."
          { startFrame: 1698, endFrame: 1714, fadeFrames: 5 }, // Before "sharp catch"
          { startFrame: 2209, endFrame: 2225, fadeFrames: 5 }, // Before "stealth personal tax"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: plot_twist (778f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_12_barber_trim.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="CHAPTER 06 · THE PLOT TWIST" tone="red" top={112} />
          <ContrastPenTag text="Wait — before you panic." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="desk-settle">
              <MotionHold seed={601}>
                <SafeKicker label="WILLIAM J. BAUMOL · 2012" tone="ink" top={112} />
                <EvidenceHighlightCard
                  sourceHeader="THE COST DISEASE (YALE UNIVERSITY PRESS · 2012)"
                  filingMeta="William J. Baumol — 'Why Computers Get Cheaper and Health Care Doesn't'"
                  excerptLines={[
                    {
                      text: "Rising relative prices in human services do NOT bankrupt society.",
                      highlightPhrase: "do NOT bankrupt society",
                      highlightColor: "red",
                      highlightFrame: 10,
                    },
                    {
                      text: "Rising productivity in progressive sectors lifts real incomes across the pie.",
                      highlightPhrase: "lifts real incomes across the pie",
                      highlightColor: "red",
                      highlightFrame: 24,
                    },
                  ]}
                  marginNote="The twist nobody quotes!"
                  x={190}
                  y={220}
                  width={1540}
                  seed={611}
                />
                <SourceBadge tag="BAUMOL 2012" text="Summary of Yale University Press thesis (not verbatim quote)" right={88} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="drop-up">
            <MotionHold seed={602}>
              <PhotoCutout
                src="media/ep06/vintage_tv_cutout.png"
                x={84}
                y={580}
                width={310}
                rotationDeg={-6}
                startFrame={4}
              />
              <PhotoCutout
                src="media/ep06/barber_shears_cutout.png"
                x={1525}
                y={555}
                width={280}
                rotationDeg={8}
                startFrame={8}
              />
              <div style={{ position: "absolute", left: 420, top: 268 }}>
                <HeroMetricCard tag="IF SERVICES GET PRICIER FOREVER..." sub="Does society eventually run out of money?" accent="light" width={1080}>
                  <RedPenWrap mode="x-strike" startFrame={16} durationFrames={16} strokeWidth={8} color={NBE_COLORS.red}>
                    GO BROKE?
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
            </MotionHold>
          </MultiAngleShotDirector>
          <SafeKicker label="THE HEADLINE FEAR" tone="red" left={88} top={112} />
          <SourceBadge dark tag="BAUMOL 2012" text="Myth: Cost disease makes society poorer in real terms" left={420} bottom={56} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.red,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="punch-zoom">
            <MotionHold seed={603}>
              <div style={{ position: "absolute", left: 140, top: 266 }}>
                <HeroMetricCard tag="THE EXACT OPPOSITE" sub="Rising productivity expands the entire economy" accent="ink" width={1080}>
                  NO. RICHER.
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep06/flatscreen_tv_cutout.png"
                x={1310}
                y={320}
                width={490}
                rotationDeg={4}
                startFrame={6}
              />
            </MotionHold>
          </MultiAngleShotDirector>
          <SafeKicker label="BAUMOL'S REAL PROOF" tone="ink" left={88} top={112} />
          <SourceBadge dark tag="THE COST DISEASE (2012)" text="Cheap abundant goods free up real buying power" left={140} bottom={56} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_09_circuit_pcb.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="SEMICONDUCTORS · FACTORIES · SOFTWARE" top={112} />
          <ContrastPenTag text="Goods get absurdly abundant." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="desk-settle">
            <MotionHold seed={605}>
              <SafeKicker label="REAL ABUNDANCE ENGINE" tone="ink" top={112} />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep06/flatscreen_tv_cutout.png"
                backgroundWord="RICHER"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={620}
                rotationDeg={-3}
                startFrame={0}
              />
              <SourceBadge tag="BAUMOL 2012" text="Society grows dramatically richer in real terms overall" right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: afford_bars (905f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          mode="split"
          side="left"
          startFrom={0}
          kicker="1980 SEARS"
          markerNote="Weeks of budget."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={620}>
              <SafeKicker label="CHECK THE 1980 CATALOG AGAIN" tone="ink" left={68} top={112} />
              <ThermalReceipt
                header="1980 SEARS CATALOG"
                subHeader="1,566 PAGES · CPI-ADJUSTED TO 2026"
                items={[
                  { label: 'BASIC 25" COLOR TV', price: "$469.95", sublabel: "Nominal · no remote control" },
                  { label: "IN 2026 DOLLARS", price: "$1,917", sublabel: "$469.95 × 336.04 ÷ 82.4" },
                  { label: 'DELUXE 25" CONSOLE', price: "$949.95", sublabel: "Oak / pine / pecan cabinet" },
                  { label: "DELUXE IN 2026 $", price: "$3,874", sublabel: "Nearly $3,900 today" },
                ]}
                footer="VIA FULL STACK ECONOMICS"
                highlightIndex={1}
                highlightStartFrame={12}
                framesPerLine={6}
                x={78}
                y={220}
                width={790}
                rotationDeg={-1.0}
              />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="drop-up">
              <MotionHold seed={621}>
                <SafeKicker label='1980 BASIC 25" COLOR TV · NO REMOTE' tone="red" top={112} />
                <CutoutStage
                  mode="z-depth-sandwich"
                  cutoutSrc="media/ep06/vintage_tv_cutout.png"
                  backgroundWord="1980"
                  backgroundWordColor={NBE_COLORS.ink}
                  cutoutWidth={560}
                  rotationDeg={-4}
                  startFrame={0}
                />
                <RedPenNote text="$1,917 in 2026 dollars!" x={1160} y={760} startFrame={16} fontSize={52} rotationDeg={-2} maxWidth={620} />
                <SourceBadge tag="SEARS 1980" text="$469.95 nominal × (336.04 ÷ 82.4) = $1,916.58 real 2026" left={88} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="punch-zoom">
            <MotionHold seed={622}>
              <SafeKicker label="THE DELUXE LIVING-ROOM BENCHMARK" tone="red" top={112} />
              <div style={{ position: "absolute", left: 110, top: 268 }}>
                <HeroMetricCard tag='1980 DELUXE 25" CONSOLE (REAL 2026)' sub="Weeks of household planning · $949.95 nominal" accent="light" width={980}>
                  $3,874
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep06/vintage_tv_cutout.png"
                x={1180}
                y={205}
                width={580}
                rotationDeg={-3}
                startFrame={6}
              />
              <SourceBadge dark tag="SEARS 1980 / BLS CPI" text="Oak, pine, or pecan cabinet w/ remote control" left={110} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label='2026 43" SMART TV' tone="red" top={112} />
          <ContrastPenTag text="Sharper screen. Under $200." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="whip-left">
              <MotionHold seed={624}>
                <SafeKicker label="REAL TELEVISION AFFORDABILITY (2026 DOLLARS)" tone="red" top={112} />
                <MarkerChart
                  title="Buying a Living-Room TV: 1980 vs. 2026"
                  subtitle="1980 Sears Catalog (CPI-adjusted) vs. 2026 43-inch Smart TV retail anchor"
                  data={[
                    { label: '1980 Deluxe 25"', value: 3874, displayValue: "$3,874" },
                    { label: '1980 Basic 25"', value: 1917, displayValue: "$1,917" },
                    { label: '2026 43" Smart*', value: 199, displayValue: "$199 (<$200)", isRed: true },
                  ]}
                  x={220}
                  y={192}
                  width={1480}
                  height={670}
                  seed={621}
                />
                <SourceBadge tag="SEARS / RETAIL BENCHMARK" text="*Illustrative 2026 budget 43-inch smart TV anchor (<$200) vs 1980 Sears real $" left={220} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="desk-settle">
            <MotionHold seed={625}>
              <SafeKicker label="REAL SAVINGS ON A BASIC TV" tone="ink" top={112} />
              <MarkerSplitBar
                title="What Happened to $1,917 of 1980 TV Spending?"
                subtitle="Comparing basic 1980 25-inch TV ($1,917 real) vs. 2026 43-inch smart TV ($199 benchmark)"
                segments={[
                  { label: "Freed Up for Everything Else ($1,718)", value: 1718, displayValue: "89.6% FREED", isRed: true },
                  { label: "2026 TV ($199)", value: 199, displayValue: "$199", isRed: false },
                ]}
                startFrame={2}
                x={120}
                y={260}
                width={1680}
                height={390}
                seed={631}
              />
              <RedPenNote text="Same pie? No — a BIGGER pie!" x={1020} y={690} startFrame={20} fontSize={48} rotationDeg={-2} maxWidth={720} />
              <SourceBadge tag="COMPARISON" text="$1,917 - $199 = $1,718 freed in real purchasing power" left={120} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[6].durationFrames} entry="drop-up">
            <MotionHold seed={626}>
              <SafeKicker label="PEEL BACK 46 YEARS OF HARDWARE" tone="ink" top={112} />
              <CutoutStage
                mode="peel-reveal"
                cutoutSrc="media/ep06/vintage_tv_cutout.png"
                hiddenCutoutSrc="media/ep06/flatscreen_tv_cutout.png"
                revealFrame={12}
                cutoutWidth={540}
                rotationDeg={-4}
                startFrame={0}
              />
              <SourceBadge tag="UPGRADE + DISCOUNT" text='25" CRT ($1,917 real) → 43" Smart (<$200)' right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="MORE TELEVISIONS · MORE SERVICES" top={112} />
          <ContrastPenTag text="More TVs AND more healthcare." left={88} bottom={96} fontSize={52} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_12_barber_trim.mp4"
          mode="split"
          side="right"
          startFrom={0}
          kicker="AGGREGATE PIE"
          markerNote="Bigger for society."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={628}>
              <SafeKicker label="BAUMOL'S OPTIMISTIC VERDICT" tone="red" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="1980 VS. TODAY (IN AGGREGATE)" sub="More screens · more college seats · more haircuts" accent="red" width={780}>
                  BOTH UP
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BAUMOL 2012" text="Productivity growth expands the entire economic pie" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: inequality_catch (963f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.red,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S3[0].durationFrames} entry="punch-zoom">
            <MotionHold seed={640}>
              <SafeKicker label="UNDERNEATH THE OPTIMISTIC MATH" tone="ink" top={112} />
              <div style={{ position: "absolute", left: 100, top: 266 }}>
                <HeroMetricCard tag="BAUMOL'S OWN WARNING" sub="Average wealth rises — households do NOT share gains evenly" accent="ink" width={980}>
                  THE CATCH
                </HeroMetricCard>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 1150,
                  top: 235,
                  width: 670,
                  height: 490,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  boxShadow: "0 24px 48px rgba(17,17,17,0.34)",
                  padding: "24px 28px",
                }}
              >
                <svg width={610} height={436} viewBox="0 0 610 436" style={{ display: "block" }}>
                  <text x={0} y={22} fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill={NBE_COLORS.muted} letterSpacing={1.4}>
                    SPLIT-HOUSEHOLD LEDGER · BAUMOL (2012)
                  </text>
                  <line x1={305} y1={48} x2={305} y2={416} stroke={NBE_COLORS.ink} strokeWidth={3} strokeDasharray="8 6" />
                  <rect x={12} y={62} width={270} height={56} fill={NBE_COLORS.ink} />
                  <text x={147} y={97} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill="#FFFFFF">HIGH-INCOME / TECH</text>
                  <rect x={12} y={142} width={270} height={180} fill="#FFFFFF" stroke={NBE_COLORS.ink} strokeWidth={3} />
                  <rect x={36} y={170} width={222} height={44} fill="#DBD8D0" stroke={NBE_COLORS.ink} strokeWidth={2} />
                  <text x={147} y={198} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill={NBE_COLORS.ink}>ESSENTIALS: MANAGEABLE</text>
                  <text x={147} y={270} textAnchor="middle" fontFamily={NBE_FONTS.hand} fontSize={38} fontWeight={700} fill={NBE_COLORS.ink}>Captures cheap goods</text>
                  <rect x={328} y={62} width={270} height={56} fill={NBE_COLORS.red} />
                  <text x={463} y={97} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill="#FFFFFF">MODEST / FIXED</text>
                  <rect x={328} y={142} width={270} height={180} fill="#FFFFFF" stroke={NBE_COLORS.red} strokeWidth={3} />
                  <rect x={352} y={168} width={222} height={106} fill={NBE_COLORS.red} />
                  <text x={463} y={212} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill="#FFFFFF">CARE, TUITION &amp;</text>
                  <text x={463} y={238} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill="#FFFFFF">HEALTH SQUEEZE</text>
                  <text x={463} y={304} textAnchor="middle" fontFamily={NBE_FONTS.hand} fontSize={34} fontWeight={700} fill={NBE_COLORS.red}>Eats the whole raise</text>
                  <text x={305} y={388} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill={NBE_COLORS.muted}>
                    SAME CHEAP TV · DIFFERENT COST-OF-LIFE REALITY
                  </text>
                </svg>
              </div>
              <SourceBadge dark tag="BAUMOL 2012" text="Why today's economy feels split right down the middle" left={100} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_12_barber_trim.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="SPLIT IN HALF" tone="red" top={112} />
          <ContrastPenTag text="Averages hide the squeeze." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S3[2].durationFrames} entry="desk-settle">
              <MotionHold seed={642}>
                <SafeKicker label="WHO GETS SQUEEZED? · BLS MAY 2025 WAGES" tone="ink" top={112} />
                <ThermalReceipt
                  header="WAGE REALITY CHECK"
                  subHeader="BLS OEWS // MAY 2025 MEDIAN PAY"
                  items={[
                    { label: "BARBERS (HOURLY)", price: "$18.37/hr", sublabel: "Bottom 10%: <$13.75 · Top: >$36.76" },
                    { label: "HAIRSTYLISTS (HOURLY)", price: "$17.21/hr", sublabel: "Bottom 10%: <$13.00 · Top: >$34.23" },
                    { label: "COMBINED ANNUAL PAY", price: "$35,880", sublabel: "Median ($17.25/hr incl. tips)" },
                    { label: "ALL U.S. WORKERS", price: "$50,980", sublabel: "Median annual wage baseline" },
                  ]}
                  footer="SOURCE: BLS OCCUPATION FINDER"
                  highlightIndex={2}
                  highlightStartFrame={12}
                  circleIndex={2}
                  circleStartFrame={20}
                  framesPerLine={6}
                  x={150}
                  y={202}
                  width={830}
                  rotationDeg={-1.2}
                />
                <RedPenNote text="$15,100 below U.S. median!" x={1080} y={370} startFrame={22} fontSize={52} rotationDeg={-2.5} maxWidth={680} />
                <SourceBadge tag="BLS MAY 2025" text="bls.gov/ooh/personal-care-and-service/barbers-hairstylists-and-cosmetologists.htm" right={88} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="drop-up">
            <MotionHold seed={643}>
              <SafeKicker label="AVERAGE ABUNDANCE VS. HOUSEHOLD PAY" tone="red" top={112} />
              <MarkerChart
                title="Annual Median Wage Gap (BLS May 2025)"
                subtitle="Personal care occupations vs. all U.S. workers"
                data={[
                  { label: "Barbers & Stylists", value: 35880, displayValue: "$35,880", isRed: true },
                  { label: "All U.S. Workers", value: 50980, displayValue: "$50,980" },
                ]}
                x={300}
                y={196}
                width={1320}
                height={660}
                seed={641}
              />
              <SourceBadge tag="BLS OEWS MAY 2025" text="Gains aren't shared equally across occupations & households" left={300} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="punch-zoom">
            <MotionHold seed={644}>
              <div style={{ position: "absolute", left: 160, top: 266 }}>
                <HeroMetricCard tag="TECH · FINANCE · ENGINEERING VS. OTHERS" sub="Baumol's cost disease hits slower-wage households like..." accent="red" width={1120}>
                  <RedPenWrap mode="underline" color="#FFFFFF" startFrame={12} durationFrames={14} strokeWidth={6}>
                    A STEALTH TAX
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep06/barber_shears_cutout.png"
                x={1410}
                y={290}
                width={360}
                rotationDeg={8}
                startFrame={6}
              />
            </MotionHold>
          </MultiAngleShotDirector>
          <SafeKicker label="IF YOUR PAY LAGS PRODUCTIVITY LEADERS" tone="red" left={88} top={112} />
          <SourceBadge dark tag="BAUMOL 2012" text="Distribution matters just as much as aggregate GDP" left={160} bottom={56} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_11_cash_dollars.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="GADGETS = EFFORTLESS" top={112} />
          <ContrastPenTag text="Screens feel cheap. Life feels heavy." left={88} bottom={96} fontSize={48} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[6].durationFrames} entry="desk-settle">
            <MotionHold seed={646}>
              <SafeKicker label="THE MIDDLE-CLASS PILLARS · BLS CPI-U" tone="red" top={112} />
              <ThermalReceipt
                header="TWO-SPEED LIFE"
                subHeader="VERIFIED BLS CPI-U CHANGES"
                items={[
                  { label: "TELEVISIONS (1980–26)", price: "-99.1%", sublabel: "Effortless to buy" },
                  { label: "TOYS (1978–26)", price: "-62%", sublabel: "Factory-made goods" },
                  { label: "PERSONAL CARE (1980–26)", price: "+345%", sublabel: "30-minute human trim" },
                  { label: "MEDICAL CARE (1980–26)", price: "+692%", sublabel: "Human care pillar" },
                  { label: "TUITION (1980–26)", price: "+1,284%", sublabel: "13.8× higher since 1980" },
                ]}
                footer="TWO STORIES · SAME RECEIPT"
                highlightIndex={4}
                highlightStartFrame={12}
                framesPerLine={5}
                x={540}
                y={192}
                width={840}
                rotationDeg={-0.8}
              />
              <SourceBadge tag="BLS TRACK 2" text="Exact verified figures — see data/ep06_sources.md" left={540} bottom={44} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_12_barber_trim.mp4"
          mode="split"
          side="left"
          startFrom={0}
          kicker="30-MINUTE TRIM"
          markerNote="Heavier every year."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={647}>
              <SafeKicker label="PERSONAL CARE · 1980 → 2026" tone="red" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="EVEN A RELIABLE TRIM" sub="4.45× cumulative BLS Personal Care index" accent="red" width={780}>
                  +345%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BLS CUUR0000SEGC" text="$10 in 1980 → $44.50 in 2026 YTD" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={8}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S3[8].durationFrames} entry="punch-zoom">
              <MotionHold seed={648}>
                <div style={{ position: "absolute", left: 108, top: 205, display: "flex", gap: 64 }}>
                  <HeroMetricCard tag="STORY 01 · AGGREGATE" sub="Cheap TVs & tech lift total wealth" accent="ink" width={790}>
                    TRUE ✓
                  </HeroMetricCard>
                  <HeroMetricCard tag="STORY 02 · UNEQUAL" sub="Slow-wage households feel squeezed" accent="red" width={790} startFrame={6}>
                    TRUE ✓
                  </HeroMetricCard>
                </div>
                <PhotoCutout
                  src="media/ep06/flatscreen_tv_cutout.png"
                  x={290}
                  y={595}
                  width={350}
                  rotationDeg={-3}
                  startFrame={4}
                />
                <PhotoCutout
                  src="media/ep06/barber_shears_cutout.png"
                  x={1270}
                  y={575}
                  width={280}
                  rotationDeg={7}
                  startFrame={8}
                />
              </MotionHold>
            </MultiAngleShotDirector>
            <SafeKicker label="SIMULTANEOUS REALITY" tone="ink" left={88} top={112} />
            <SourceBadge tag="BAUMOL 2012" text="Both stories are true at the exact same time" left={108} bottom={56} />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
