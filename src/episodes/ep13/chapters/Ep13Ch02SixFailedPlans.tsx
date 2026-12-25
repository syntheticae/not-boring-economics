import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep13Ui";
import { buildBeatSfx, getBeat, getEp13Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp13Chapter("ch02");
const B1 = getBeat(CH02, "currency_graveyard");
const B2 = getBeat(CH02, "collor_confiscation");
const B3 = getBeat(CH02, "inertial_memory");

const S1 = sliceSubShots(B1, 145); // [126, 126, 126, 126, 126, 126, 125]
const S2 = sliceSubShots(B2, 145); // [145, 145, 145, 145, 144, 144, 144]
const S3 = sliceSubShots(B3, 145); // [144, 144, 144, 144, 143, 143]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](126) + S1[4](126) = 252
 * B2: S2[0](145) + S2[4](144) = 289
 * B3: S3[0](144) + S3[4](143) = 287
 * Total = 828f (30.1% of 2755f).
 */
export const brollDurationFrames = 828;

export const Ep13Ch02SixFailedPlans: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 858, endFrame: 876, fadeFrames: 5 },
          { startFrame: 1870, endFrame: 1888, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: currency_graveyard (0..881) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_04_counting_bills.mp4"
            mode="fullbleed"
            kicker="BANCO CENTRAL DO BRASIL · MONETARY STANDARDS LEDGER"
            markerNote="Five different currencies burned through in just 8 years."
          />
          <ContrastPenTag text="Chop 3 zeros... print new bills... repeat!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* Continuous DeskCameraCanvas panning across the 5 currency renames & 18 zeros */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames + S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 960, fy: 640, zoom: 1.0 },
              { frame: 110, fx: 1320, fy: 640, zoom: 1.04 },
              { frame: 240, fx: 1640, fy: 680, zoom: 1.08 },
            ]}
          >
            <SafeKicker label="BRAZIL CURRENCY GRAVEYARD · 1986–1994" tone="red" left={160} top={160} />
            <ThermalReceipt
              header="BCB CURRENCY LEDGER"
              subHeader="5 CURRENCIES IN 8 YEARS (12+ ZEROS)"
              items={[
                { label: "1986 · Cruzado (Cz$)", price: "÷ 1,000" },
                { label: "1989 · Cruzado Novo", price: "÷ 1,000" },
                { label: "1990 · Cruzeiro (Cr$)", price: "1 : 1" },
                { label: "1993 · Cruzeiro Real", price: "÷ 1,000" },
                { label: "1994 · Real (R$)", price: "÷ 2,750" },
              ]}
              circleIndex={4}
              circleStartFrame={24}
              footer="2.75 TRILLION 1986 CRUZEIROS = R$ 1.00"
              x={200}
              y={260}
              width={760}
              rotationDeg={-1.1}
            />
            <div style={{ position: "absolute", left: 1080, top: 280 }}>
              <HeroMetricCard tag="SINCE 1942 · OLD RÉIS" sub="2.75 × 10^18 old réis = 1 Real" accent="ink" width={520}>
                18 ZEROS
              </HeroMetricCard>
            </div>
            <ForensicStamp
              topLabel="BCB SYNTHESIS"
              text="18 ZEROS WIPED"
              subLabel="5 renames in 8 years"
              x={1720}
              y={360}
              width={560}
              startFrame={42}
              rotationDeg={-2.8}
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={214}>
            <SafeKicker label="THE ZERO-CHOPPING ILLUSION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                1942 RÉIS → 1994 REAL · BANCO CENTRAL SYNTHESIS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                2,750,000,000,000,000,000
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                2.75 quintillion old réis to equal one single Real!
              </div>
            </div>
            <ForensicStamp
              topLabel="REALITY CHECK"
              text="ZEROS CAME BACK"
              subLabel="Renaming never fixed cause"
              x={1280}
              y={324}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_05_factory_line.mp4"
          mode="split"
          side="right"
          kicker="COINS WORTH LESS THAN SCRAP METAL"
          markerNote="Every currency reset bought months — never years."
        >
          <SafeKicker label="1986–1994 TRACK RECORD" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="CURRENCY LIFESPAN" sub="Average survival before rename" accent="red" width={500}>
              19 MOS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Citizens learned to distrust every promise!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames + S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={216}>
            <SafeKicker label="THE SIX FAILED STABILIZATION PLANS · 1985–1991" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="FAILED SHOCK PLANS"
              subHeader="BRASÍLIA ARCHIVE · 1985–1991"
              items={[
                { label: "1986 · Cruzado I & II", price: "FREEZE → SHORTAGE" },
                { label: "1987 · Bresser Plan", price: "REBOUNDED" },
                { label: "1989 · Summer (Verão)", price: "1,972% IPCA" },
                { label: "1990 · Collor Plan I", price: "80% FROZEN!" },
                { label: "1991 · Collor Plan II", price: "FAILED AGAIN" },
              ]}
              circleIndex={3}
              circleStartFrame={18}
              footer="EVERY PLAN REACHED FOR BIGGER HAMMERS — ALL COLLAPSED"
              x={440}
              y={172}
              width={1040}
              rotationDeg={-0.6}
            />
            <SourceBadge tag="BCB ARCHIVE" text="Six heterodox freezes between 1985 and 1991" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: collor_confiscation (881..1893) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_04_counting_bills.mp4"
            mode="fullbleed"
            kicker="MARCH 16, 1990 · COLLOR PLAN I"
            markerNote="President Fernando Collor froze 80% of financial liquidity overnight."
          />
          <ContrastPenTag text="Bank withdrawals capped at 50,000 Cruzados Novos!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={222}>
              <SafeKicker label="COLLOR PLAN I · LIQUIDITY CONFISCATION (M4)" tone="red" left={88} top={112} />
              <MarkerDonutChart
                title="Share of Brazil's Money Supply Frozen for 18 Months (Mar 1990)"
                subtitle="BANCO CENTRAL WORKING PAPER #163 · DEPOSITS ABOVE NCz$ 50,000"
                slices={[
                  { label: "Frozen in Central Bank (18m)", value: 80, displayValue: "~80%", isRed: true },
                  { label: "Accessible Cash / Cap", value: 20, displayValue: "~20%" },
                ]}
                centerLabel="80%"
                centerSub="LOCKED"
                x={200}
                y={192}
                width={1520}
                height={680}
                startFrame={-24}
              />
              <SourceBadge tag="BCB WP #163" text="Roughly three-quarters of M4 liquidity seized overnight" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames + S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={223}>
            <SafeKicker label="PRIMARY ARCHIVE · BANCO CENTRAL WORKING PAPER #163" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="BANCO CENTRAL DO BRASIL · WORKING PAPER #163"
              filingMeta="COLLOR PLAN I IMPACT · MARCH 1990 MACRO RECORD"
              excerptLines={[
                {
                  text: "1. March 16, 1990 decree blocked roughly 80% of financial assets for 18 months.",
                  highlightPhrase: "blocked roughly 80% of financial assets",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "2. Monthly consumer inflation (IPCA) hit an all-time record of 82.39% in March 1990.",
                  highlightPhrase: "all-time record of 82.39%",
                  highlightColor: "yellow",
                  highlightFrame: 32,
                },
                {
                  text: "3. Real GDP contracted -4.35% in 1990 as factories could not meet payroll.",
                  highlightPhrase: "GDP contracted -4.35%",
                  highlightColor: "red",
                  highlightFrame: 52,
                },
              ]}
              marginNote="Confiscating savings broke payrolls — NOT inflation!"
              x={180}
              y={204}
              width={1320}
              startFrame={0}
            />
            <SourceBadge tag="IBGE / BCB" text="Deepest recession in modern Brazilian history" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_05_factory_line.mp4"
          mode="split"
          side="left"
          kicker="ALL-TIME MONTHLY INFLATION RECORD"
          markerNote="March 1990 hit 82.39% in just 31 days."
        >
          <SafeKicker label="MARCH 1990 PEAK" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="SINGLE-MONTH IPCA" sub="Record monthly inflation in Brazil" accent="ink" width={500}>
              82.4%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="AND real GDP crashed -4.35% that year!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames + S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={226}>
            <SafeKicker label="THE BRUTAL VERDICT ON SHOCK FREEZES" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                1990 RECESSION (-4.35%) → 1993 REBOUND (2,477%)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                WHY DID ALL 6 FAIL?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Meet the invisible trap economists call inertial inflation.
              </div>
            </div>
            <ForensicStamp
              topLabel="THE CULPRIT"
              text="INERTIAL MEMORY"
              subLabel="Backward-indexed contracts"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: inertial_memory (1893..2755) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_04_counting_bills.mp4"
            mode="fullbleed"
            kicker="THE ECONOMIC MECHANISM · INERTIAL INFLATION"
            markerNote="Every contract in Brazil carried automatic backward-looking resets."
          />
          <ContrastPenTag text="Last month's inflation auto-copies into next month!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames + S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={232}>
              <SafeKicker label="THE STAGGERED RESET CLOCK · WHY FREEZES BREAK" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="Why Freezing Prices on a Random Tuesday Triggers Chaos"
                subtitle="STAGGERED BACKWARD-LOOKING INDEXATION ACROSS 150M CONTRACTS"
                layout="loop"
                nodes={[
                  { id: "rent", label: "RENT RESETS", sub: "1st of Month (+40%)" },
                  { id: "wages", label: "WAGES RESET", sub: "15th of Month (+40%)" },
                  { id: "power", label: "POWER BILLS", sub: "25th of Month (+40%)" },
                  { id: "freeze", label: "RANDOM FREEZE", sub: "Locks Winners vs Losers!", isRed: true },
                ]}
                edges={[
                  { from: "rent", to: "wages", label: "STAGGERED" },
                  { from: "wages", to: "power", label: "CATCH-UP" },
                  { from: "power", to: "freeze", label: "SNAP FREEZE!", isRed: true },
                  { from: "freeze", to: "rent", label: "BLACK MARKET", isRed: true },
                ]}
                x={120}
                y={184}
                width={1680}
                height={700}
                startFrame={-24}
              />
              <SourceBadge tag="ARIDA & LARA RESENDE" text="Staggered contracts make sudden freezes mathematically unfair" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={234}>
            <SafeKicker label="FROZEN TUESDAY · WINDFALL VS UNDERWATER" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FREEZE DAY SNAPSHOT"
              subHeader="WHY SHELVES EMPTIED EVERY TIME"
              items={[
                { label: "Seller Who Hiked Yesterday", price: "+40% WINDFALL" },
                { label: "Supplier Scheduled Tomorrow", price: "-40% LOSS!" },
                { label: "Result on Grocery Shelves", price: "EMPTY AISLES" },
                { label: "Moment Freeze Lifts", price: "CATCH-UP SURGE" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              footer="YOU CAN'T FREEZE AN UNSYNCHRONIZED ECONOMY"
              x={480}
              y={182}
              width={960}
              rotationDeg={0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_05_factory_line.mp4"
          mode="split"
          side="right"
          kicker="LESSON LEARNED BY 1993"
          markerNote="Freeze controls only delay the explosion — they never cure inertia."
        >
          <SafeKicker label="WHAT CAME NEXT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="BEFORE TOUCHING MONEY" sub="Spot the hidden fiscal bomb first" accent="ink" width={500}>
              PHASE 1
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next: the 9% budget illusion nobody saw →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={236}>
            <SafeKicker label="CHAPTER 03 · THE HIDDEN BUDGET TRAP" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                MAY 1993 · FOURTH FINANCE MINISTER IN 8 MONTHS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                FIX THE{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>BUDGET</span>
                </RedPenWrap>{" "}
                FIRST
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Why stopping inflation overnight would have bankrupted Brazil!
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT CHAPTER"
              text="GUARDIA EFFECT"
              subLabel="9% GDP hidden hole"
              x={1280}
              y={324}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
