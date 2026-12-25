import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerLineChart } from "../../../components/nbe/MarkerCharts";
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

const CH06 = getEp13Chapter("ch06");
const B1 = getBeat(CH06, "printing_logistics");
const B2 = getBeat(CH06, "ipca_cliff_chart");
const B3 = getBeat(CH06, "annual_collapse");

const S1 = sliceSubShots(B1, 145); // [128, 128, 128, 127, 127, 127, 127, 127]
const S2 = sliceSubShots(B2, 145); // [141, 141, 141, 141, 140, 140, 140, 140]
const S3 = sliceSubShots(B3, 145); // [137, 136, 136, 136, 136, 136]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](128) + S1[4](127) + S1[7](127) = 382
 * B2: S2[0](141) + S2[4](140) = 281
 * B3: S3[0](137) + S3[3](136) = 273
 * Total = 936f (31.6% of 2960f).
 */
export const brollDurationFrames = 936;

const MONTHLY_IPCA_1994 = [
  {
    name: "IBGE Monthly IPCA (1994)",
    isRed: true,
    points: [
      { label: "Jan", value: 41.31, displayValue: "41.3%" },
      { label: "Feb", value: 40.27, displayValue: "40.3%" },
      { label: "Mar", value: 42.75, displayValue: "42.8%" },
      { label: "Apr", value: 42.68, displayValue: "42.7%" },
      { label: "May", value: 44.03, displayValue: "44.0%" },
      { label: "Jun", value: 47.43, displayValue: "47.4%" },
      { label: "Jul", value: 6.84, displayValue: "6.84%" },
      { label: "Aug", value: 1.86, displayValue: "1.86%" },
    ],
  },
];

export const Ep13Ch06JulyFirstCliff: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[5].startFrame + 8, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 24 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 996, endFrame: 1014, fadeFrames: 5 },
          { startFrame: 2120, endFrame: 2138, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: printing_logistics (0..1019) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_11_printing_press.mp4"
            mode="fullbleed"
            kicker="4-MONTH LOGISTICAL SPRINT · CASA DA MOEDA"
            markerNote="Normally designing a national currency takes 2 years — Brazil had 4 months."
          />
          <ContrastPenTag text="Adapted the 1989 200-Cruzados engraving plate to save time!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2400}
            worldHeight={1350}
            keyframes={[
              { frame: 0, fx: 960, fy: 600, zoom: 1.0 },
              { frame: 120, fx: 1360, fy: 640, zoom: 1.08 },
            ]}
          >
            <SafeKicker label="THE 4-MONTH MINT SPRINT · BCB REAL PLAN ARCHIVE" tone="red" left={160} top={150} />
            <ThermalReceipt
              header="EMERGENCY CURRENCY PRINT"
              subHeader="4 SECURITY PRINTERS · SPRING 1994"
              items={[
                { label: "Brazil (Casa da Moeda)", price: "R$ 1 / R$ 100" },
                { label: "Germany (Giesecke)", price: "R$ 5 NOTES" },
                { label: "England (Thomas De La Rue)", price: "R$ 10 NOTES" },
                { label: "France (François-Charles)", price: "R$ 50 NOTES" },
              ]}
              circleIndex={0}
              circleStartFrame={18}
              footer="REUSED 1989 200-CRUZADOS PLATE TO BEAT THE CLOCK"
              x={220}
              y={250}
              width={860}
              rotationDeg={-1.0}
            />
            <ForensicStamp
              topLabel="BCB ARCHIVE"
              text="4 MONTHS FLAT"
              subLabel="vs 24m standard"
              x={1240}
              y={340}
              width={560}
              startFrame={20}
              rotationDeg={-2.5}
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={613}>
            <SafeKicker label="GLOBAL PRINTING COALITION · 4 NATIONS" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="APRIL–JUNE 1994 AIRLIFT"
              subHeader="ARMORED TRUCKS & PLANES NATIONWIDE"
              items={[
                { label: "Fresh Banknotes Shipped", price: "940 MILLION+" },
                { label: "New Coins Minted", price: "688 MILLION" },
                { label: "Vault Staging Start", price: "APRIL 1994" },
                { label: "Public Launch Date", price: "JULY 1, 1994" },
              ]}
              circleIndex={0}
              circleStartFrame={16}
              footer="LARGEST PEACETIME CURRENCY DISTRIBUTION IN LATIN AMERICA"
              x={460}
              y={178}
              width={1000}
              rotationDeg={0.7}
            />
            <SourceBadge tag="BANCO CENTRAL DO BRASIL" text="Official Real Plan Archive — Currency Distribution" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={614}>
            <SafeKicker label="THE PHYSICAL CASH WAVE · APRIL–JUNE 1994" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="NEW REAL BANKNOTES STAGED"
              leftValue={940}
              leftSuffix="M"
              leftSub="Printed in Brazil, Germany, England & France in 4 months"
              unitCount={80}
              unitShape="ticket"
              rightEyebrow="NEW COINS DISTRIBUTED"
              rightStat="688M COINS"
              rightSub="Armored trucks & planes filled bank vaults before July 1"
              rightCutoutSrc="media/ep13/empty_cash_till_cutout.png"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_11_printing_press.mp4"
          mode="split"
          side="left"
          kicker="ARMORED DISTRIBUTION · APRIL 1994"
          markerNote="Moving 1.6 billion bills and coins across 5,000+ cities."
        >
          <SafeKicker label="ZERO CASH SHORTAGE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="TOTAL PIECES MOVED" sub="940M notes + 688M coins ready Day 1" accent="red" width={500}>
              1.63B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Every bank branch opened July 1 fully stocked!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={616}>
            <SafeKicker label="LAW 9,069 · BANNING SHORT-TERM INDEXATION" tone="red" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              x={720}
              y={260}
              cutoutWidth={460}
              rotationDeg={-4}
              callouts={[
                {
                  fromX: 520,
                  fromY: 360,
                  toX: 730,
                  toY: 430,
                  label: "1 R$ = 1 URV = CR$ 2,750",
                  noteX: 110,
                  noteY: 295,
                  curveOffset: -45,
                  startFrame: 6,
                },
                {
                  fromX: 1350,
                  fromY: 535,
                  toX: 1165,
                  toY: 470,
                  label: "Banned <12m contract indexation!",
                  noteX: 1395,
                  noteY: 495,
                  curveOffset: -28,
                  startFrame: 16,
                },
              ]}
            />
            <SourceBadge tag="LAW 9,069" text="Killed automatic monthly price escalation legally" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={617}>
            <SafeKicker label="FRIDAY, JULY 1, 1994 · THE SWITCH FLIPS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 230, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                THE GHOST RULER BECOMES PHYSICAL PAPER CASH
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 68, paddingLeft: 24, fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={8} padX={16} padY={8} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>R$ 1.00</span>
                </RedPenWrap>
                <span>= CR$ 2,750</span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper }}>
                Now trace IBGE's official monthly inflation line!
              </div>
            </div>
            <ForensicStamp
              topLabel="LAUNCH DAY"
              text="URV → REAL"
              subLabel="July 1, 1994"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_03_brazil_plaza.mp4"
          mode="split"
          side="right"
          kicker="BRAZIL WAKES UP TO A NEW CURRENCY"
          markerNote="No frozen banks, no lines of empty shelves — just calm tags."
        >
          <SafeKicker label="DAY ONE ON THE STREETS" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="JUNE 1994 PEAK" sub="Monthly inflation right before launch" accent="red" width={500}>
              47.43%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Watch what happened over the next 60 days!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: ipca_cliff_chart (1019..2143) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_03_brazil_plaza.mp4"
            mode="fullbleed"
            kicker="IBGE OFFICIAL MONTHLY IPCA · JANUARY – AUGUST 1994"
            markerNote="Six months above 40% per month — then one sheer vertical drop."
          />
          <ContrastPenTag text="Jan 41.3% → Mar 42.8% → May 44.0% → Jun 47.4%!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={622}>
            <SafeKicker label="STATUTORY ANCHOR · LAW 9,069 (JULY 1, 1994)" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="BANCO CENTRAL DO BRASIL · LAW 9,069"
              filingMeta="MONETARY CONVERSION & DE-INDEXATION STATUTE · JUL 1, 1994"
              excerptLines={[
                {
                  text: "1. The virtual URV converted 1:1 into physical Brazilian Reais at CR$ 2,750.",
                  highlightPhrase: "converted 1:1 into physical Brazilian Reais",
                  highlightColor: "yellow",
                  highlightFrame: 10,
                },
                {
                  text: "2. Automatic contract indexation shorter than 12 months was legally prohibited.",
                  highlightPhrase: "shorter than 12 months was legally prohibited",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
                {
                  text: "3. Monthly IBGE IPCA plunged from 47.43% in June to 1.86% by August 1994.",
                  highlightPhrase: "47.43% in June to 1.86% by August",
                  highlightColor: "red",
                  highlightFrame: 42,
                },
              ]}
              marginNote="Zero price freezes — inertia vanished overnight!"
              x={180}
              y={204}
              width={1320}
              startFrame={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* THE MONEY SHOT: 1994 Monthly IPCA Cliff Line Chart */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={623}>
              <SafeKicker label="THE 60-DAY INFLATION CLIFF · IBGE MONTHLY IPCA" tone="red" left={88} top={112} />
              <MarkerLineChart
                title="Brazil's Monthly Consumer Inflation Fell Off a Cliff in July 1994 (%)"
                subtitle="IBGE OFFICIAL MONTHLY IPCA (BCB SGS 433) · JAN – AUG 1994"
                series={MONTHLY_IPCA_1994}
                annotation={{ pointIndex: 5, text: "Jun Peak: 47.4%" }}
                x={120}
                y={192}
                width={1680}
                height={700}
                startFrame={-8}
              />
              <SourceBadge tag="IBGE / BCB SGS 433" text="July 1st switch broke inertial hyperinflation cleanly" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={624}>
            <SafeKicker label="AUGUST 1994 LANDING · -96.1% IN 60 DAYS" tone="red" left={88} top={112} />
            <MarkerLineChart
              title="From 47.43% Per Month Down to 1.86% — Zero Price Controls"
              subtitle="IBGE OFFICIAL MONTHLY IPCA · JULY CARRYOVER (6.84%) → AUGUST LANDING (1.86%)"
              series={MONTHLY_IPCA_1994}
              annotation={{ pointIndex: 5, text: "Jul 1 Switch → -96% in 60 Days!" }}
              x={120}
              y={192}
              width={1680}
              height={700}
              startFrame={-32}
            />
            <SourceBadge tag="IBGE OFFICIAL" text="96.1% drop in monthly inflation in just 60 days" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_11_printing_press.mp4"
          mode="split"
          side="left"
          kicker="JULY CARRYOVER → AUGUST STABILITY"
          markerNote="July's 6.84% was transition math; August proved inflation was dead."
        >
          <SafeKicker label="60-DAY COLLAPSE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="AUGUST 1994 MONTHLY IPCA" sub="Down from 47.43% in June" accent="ink" width={500}>
              1.86%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="A 96% collapse without freezing one price!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={626}>
            <SafeKicker label="HISTORIC MONETARY TURNAROUND" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                JUNE 47.43% → JULY 6.84% → AUGUST 1.86%
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 136, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                -96% IN 60 DAYS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Now zoom out to the full-year inflation cliff!
              </div>
            </div>
            <ForensicStamp
              topLabel="IBGE VERIFIED"
              text="INERTIA BROKEN"
              subLabel="Zero empty shelves"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={627}>
            <SafeKicker label="IBGE 1994 MONTHLY LEDGER · THE EXACT RECEIPT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="IBGE 1994 IPCA TAPE"
              subHeader="OFFICIAL MONTHLY CONSUMER INFLATION"
              items={[
                { label: "Jan – May 1994 Avg", price: "42.2% / MO" },
                { label: "June 1994 Peak", price: "47.43% / MO" },
                { label: "July 1994 (Carryover)", price: "6.84% / MO" },
                { label: "August 1994 Landing", price: "1.86% / MO!" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="FIRST STABLE MONTHLY INFLATION IN A GENERATION"
              x={480}
              y={180}
              width={960}
              rotationDeg={-0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={628}>
            <SafeKicker label="ZOOM OUT · MULTI-YEAR RESULTS (1993–1997)" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                DID IT STICK BEYOND ONE SUMMER?
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                2,477% → 5.2%
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Four digits collapsed straight into single digits!
              </div>
            </div>
            <ForensicStamp
              topLabel="1993 → 1997"
              text="-99.8% DROP"
              subLabel="IBGE Annual IPCA"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: annual_collapse (2143..2960) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_03_brazil_plaza.mp4"
            mode="fullbleed"
            kicker="FULL-YEAR ANNUAL IPCA · 1993 – 1997"
            markerNote="Stores stayed stocked, banks stayed open, savings stayed untouched."
          />
          <ContrastPenTag text="2,477% (1993) → 22.4% (1995) → 5.2% (1997)!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={632}>
              <SafeKicker label="FULL-YEAR CONSUMER INFLATION COLLAPSE (IBGE)" tone="red" left={88} top={112} />
              <MarkerChart
                title="Annual IPCA Inflation After Plano Real: 2,477% → 5.2% (%)"
                subtitle="BCB SGS SERIES 433 · ANNUAL CONSUMER INFLATION 1993–1997"
                data={[
                  { label: "1993", value: 2477.15, displayValue: "2,477%", isRed: true },
                  { label: "1995", value: 22.41, displayValue: "22.4%" },
                  { label: "1996", value: 9.56, displayValue: "9.6%" },
                  { label: "1997", value: 5.22, displayValue: "5.2%" },
                ]}
                x={140}
                y={192}
                width={1640}
                height={700}
                startFrame={-24}
              />
              <SourceBadge tag="IBGE / BCB" text="Single-digit annual inflation achieved within 24 months" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={633}>
            <SafeKicker label="PLANO REAL SCORECARD · ZERO COLLOR-STYLE TRAUMA" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="1994 OUTCOME AUDIT"
              subHeader="NO FREEZE · NO CONFISCATION · NO RECESSION"
              items={[
                { label: "Grocery Store Shelves", price: "100% FULL" },
                { label: "Commercial Bank Doors", price: "STAYED OPEN" },
                { label: "Family Bank Savings", price: "$0 SEIZED" },
                { label: "1997 Annual Inflation", price: "5.22% IPCA!" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              footer="TRUST RESTORED THROUGH TRANSPARENCY, NOT COERCION"
              x={480}
              y={180}
              width={960}
              rotationDeg={0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_03_brazil_plaza.mp4"
          mode="split"
          side="right"
          kicker="EVEN THE IMF DOUBTED IT IN 1993"
          markerNote="Skeptical a transparent, voluntary plan could break 4-digit inflation."
        >
          <SafeKicker label="THE IMF SIDELINES" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="1993–1994 IMF LOAN" sub="Brazil pulled it off with zero IMF bailout" accent="ink" width={500}>
              $0 IMF
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Wait — it WASN'T free! Look at the hidden bill →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={635}>
            <SafeKicker label="ARCHIVAL NOTE · INTERNATIONAL SKEPTICISM" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="HISTORICAL RECORD · IMF & WASHINGTON CONSENSUS (1993)"
              filingMeta="SKEPTICISM TOWARD NON-FREEZE DUAL-UNIT STABILIZATION"
              excerptLines={[
                {
                  text: "1. In late 1993, the IMF withheld a standby accord, skeptical of Brazil's gradual plan.",
                  highlightPhrase: "withheld a standby accord",
                  highlightColor: "yellow",
                  highlightFrame: 10,
                },
                {
                  text: "2. Brazil relied on its own $42.9B FX reserve war chest and public transparency.",
                  highlightPhrase: "own $42.9B FX reserve war chest",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="Success proved real — but carried a steep 1995–98 price tag!"
              x={180}
              y={220}
              width={1320}
              startFrame={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={636}>
            <SafeKicker label="CHAPTER 07 · THE HIDDEN BILL" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                NO MAGIC WAND · EVERY STABILIZATION CARRIES A PRICE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                THE{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>REAL</span>
                </RedPenWrap>{" "}
                COST
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                53% interest rates, import floods & a $45B reserve burn →
              </div>
            </div>
            <ForensicStamp
              topLabel="FINAL CHAPTER"
              text="THE 1999 SAVE"
              subLabel="Why it lasted 30+ yrs"
              x={1280}
              y={316}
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
