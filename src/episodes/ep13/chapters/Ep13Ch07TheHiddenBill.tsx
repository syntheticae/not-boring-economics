import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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

const CH07 = getEp13Chapter("ch07");
const B1 = getBeat(CH07, "the_peg_cost");
const B2 = getBeat(CH07, "tripod_1999");
const B3 = getBeat(CH07, "closing_takeaway");

const S1 = sliceSubShots(B1, 145); // [134, 133, 133, 133, 133, 133, 133, 133]
const S2 = sliceSubShots(B2, 145); // [133, 133, 133, 133, 133, 133]
const S3 = sliceSubShots(B3, 145); // [126, 126, 126, 125, 125, 125, 125]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](134) + S1[4](133) = 267
 * B2: S2[0](133) + S2[4](133) = 266
 * B3: S3[0](126) + S3[3](125) + S3[6](125) = 376
 * Total = 909f (33.2% of 2741f).
 */
export const brollDurationFrames = 909;

export const Ep13Ch07TheHiddenBill: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 22 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 1042, endFrame: 1060, fadeFrames: 5 },
          { startFrame: 1840, endFrame: 1858, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: the_peg_cost (0..1065) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_12_cargo_port.mp4"
            mode="fullbleed"
            kicker="THE HIDDEN BILL · 1994 – 1998 TRADE & RATE SHOCK"
            markerNote="The URV wasn't a magic wand — Brazil paid a steep stabilization cost."
          />
          <ContrastPenTag text="Strong Real + 53% rates flooded ports with cheap imports!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={712}>
            <SafeKicker label="EXCHANGE-RATE OVERSHOOT · EARLY REAL STRENGTH" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="THE STRONG-REAL SQUEEZE"
              subHeader="BANCO CENTRAL FX LEDGER · 1994–1996"
              items={[
                { label: "FX Reserves (Jun 1994)", price: "$42.9 BILLION" },
                { label: "Early Exchange Rate", price: "R$ 0.83 / USD!" },
                { label: "1995 Overnight Selic", price: "53.1% / YEAR" },
                { label: "1996 Overnight Selic", price: "27.4% / YEAR" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              footer="BRUTALLY HIGH RATES KEPT FOREIGN CAPITAL FLOWING IN"
              x={480}
              y={178}
              width={960}
              rotationDeg={-0.8}
            />
            <SourceBadge tag="BCB SELIC SERIES" text="Tight monetary policy cooled consumer booms post-launch" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={713}>
              <SafeKicker label="THE RATE COST · ANNUAL OVERNIGHT SELIC (%)" tone="red" left={88} top={112} />
              <MarkerChart
                title="Banco Central Held Brutally High Interest Rates to Defend the Real (%)"
                subtitle="BCB OFFICIAL ANNUALIZED SELIC RATE · 1995–1997"
                data={[
                  { label: "1995 Selic", value: 53.08, displayValue: "53.1%", isRed: true },
                  { label: "1996 Selic", value: 27.41, displayValue: "27.4%" },
                  { label: "1997 Selic", value: 24.77, displayValue: "24.8%" },
                ]}
                x={160}
                y={192}
                width={1600}
                height={700}
                startFrame={-24}
              />
              <SourceBadge tag="BANCO CENTRAL" text="Real interest rates stayed >20% to anchor capital inflows" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={714}>
            <SafeKicker label="THE IMPORT FLOOD · TRADE BALANCE REVERSAL" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="Brazil's Trade Swing: +$10.4B Surplus (1994) vs -$3.3B Deficit (1995)"
              subtitle="OFFICIAL MERCHANDISE TRADE BALANCE · $13.7B SINGLE-YEAR SWING"
              segments={[
                { label: "1994 Trade Surplus (+$10.4B)", value: 10.4, displayValue: "+$10.4B" },
                { label: "1995 Deficit Flip (-$3.3B)", value: 3.3, displayValue: "-$3.3B", isRed: true },
              ]}
              x={140}
              y={270}
              width={1640}
              height={420}
              startFrame={-20}
            />
            <SourceBadge tag="MDIC / BCB" text="Strong R$ 0.83/$1 rate made foreign goods dirt cheap" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_12_cargo_port.mp4"
          mode="split"
          side="left"
          kicker="CHEAP IMPORTS FLOODED STORE SHELVES"
          markerNote="Great for shoppers' prices — brutal for domestic factories."
        >
          <SafeKicker label="1-YEAR TRADE SWING" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="1994 → 1995 TRADE SHIFT" sub="+$10.4B surplus to -$3.3B deficit" accent="ink" width={500}>
              -$13.7B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="A strong FX peg has a ticking expiration date!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={716}>
            <SafeKicker label="THREE GLOBAL CONTAGION WAVES · 1995–1998" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                MEXICO (1995) → ASIA (1997) → RUSSIA DEFAULT (1998)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $45B+ BURNED
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Defending the tight currency band drained reserves in 6 months!
              </div>
            </div>
            <ForensicStamp
              topLabel="LATE 1998"
              text="BAND CRACKED"
              subLabel="Emergency pivot needed"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={717}>
            <SafeKicker label="EMERGING-MARKET STORM TIMELINE · 1995–1998" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="GLOBAL CONTAGION SHOCKS"
              subHeader="PRESSURE ON BRAZIL'S FX BAND"
              items={[
                { label: "1995 · Mexico Tequila Crisis", price: "FIRST SHOCK" },
                { label: "1997 · Asian Financial Crisis", price: "RATE SPIKE" },
                { label: "Aug 1998 · Russia Default", price: "CAPITAL FLIGHT" },
                { label: "H2 1998 · Reserves Lost", price: ">$45 BILLION!" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="A FIXED EXCHANGE BAND COULD NOT SURVIVE GLOBAL CONTAGION"
              x={480}
              y={178}
              width={960}
              rotationDeg={0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={718}>
            <SafeKicker label="JANUARY 1999 · THE TOUGHEST CALL OF THE DECADE" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                WOULD FLOATING THE REAL BRING BACK HYPERINFLATION?
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                LET IT FLOAT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Meet the 3-pillar institution that saved the Real!
              </div>
            </div>
            <ForensicStamp
              topLabel="1999 PIVOT"
              text="MACRO TRIPOD"
              subLabel="Float · Target · Fiscal"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: tripod_1999 (1065..1863) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_12_cargo_port.mp4"
            mode="fullbleed"
            kicker="JANUARY 1999 · RELEASING THE EXCHANGE-RATE BAND"
            markerNote="Banco Central stopped burning reserves and rebuilt its monetary anchor."
          />
          <ContrastPenTag text="Free float + Inflation Targeting + Fiscal Rules!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={722}>
            <SafeKicker label="THE 1998 RESERVE BLEED VS 1999 POLICY PIVOT" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="FX RESERVES BURNED (LATE 1998)"
              leftValue={45}
              leftPrefix="$"
              leftSuffix="B+"
              leftSub="Spent defending a rigid exchange band after Russia's default"
              unitCount={45}
              unitShape="coin"
              rightEyebrow="JAN 1999 NEW ANCHOR"
              rightStat="FREE FLOAT"
              rightSub="Paired with formal inflation targeting & primary surplus rules"
              rightCutoutSrc="media/nbe/rubber_stamp_cutout.png"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={723}>
              <SafeKicker label="THE 1999 MACROECONOMIC TRIPOD (TRIPÉ MACROECONÔMICO)" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="Three Pillars That Kept the Brazilian Real Alive for 30+ Years"
                subtitle="BANCO CENTRAL DO BRASIL · ADOPTED JANUARY – JULY 1999"
                layout="triangle"
                nodes={[
                  { id: "float", label: "FLOATING REAL", sub: "Absorbs Global FX Shocks" },
                  { id: "target", label: "INFLATION TARGET", sub: "Formal BCB Anchor", isRed: true },
                  { id: "fiscal", label: "FISCAL RULES", sub: "Primary Surplus Discipline" },
                ]}
                edges={[
                  { from: "float", to: "target", label: "CREDIBILITY", isRed: true },
                  { from: "target", to: "fiscal", label: "BACKS TARGET" },
                  { from: "fiscal", to: "float", label: "STABILIZES FX" },
                ]}
                x={140}
                y={184}
                width={1640}
                height={700}
                startFrame={-24}
              />
              <SourceBadge tag="BCB ARCHIVE" text="Replaced the fragile 1994 FX peg with durable institutions" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={724}>
            <SafeKicker label="INSTITUTIONAL LEGACY · WHY THE REAL SURVIVED" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="BANCO CENTRAL DO BRASIL · 1999 MONETARY REGIME"
              filingMeta="THE MACROECONOMIC TRIPOD · 30-YEAR TRACK RECORD"
              excerptLines={[
                {
                  text: "1. January 1999: Brazil abandoned its rigid FX band and let the Real float freely.",
                  highlightPhrase: "let the Real float freely",
                  highlightColor: "yellow",
                  highlightFrame: 10,
                },
                {
                  text: "2. Mid-1999: Formal Inflation Targeting anchored public expectations without a peg.",
                  highlightPhrase: "Formal Inflation Targeting",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
                {
                  text: "3. Over 30 years later, the Real remains Brazil's longest-lived modern currency.",
                  highlightPhrase: "longest-lived modern currency",
                  highlightColor: "red",
                  highlightFrame: 42,
                },
              ]}
              marginNote="Temporary URV broke inertia; the 1999 Tripod kept it dead!"
              x={180}
              y={204}
              width={1320}
              startFrame={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_02_rio_bay.mp4"
          mode="split"
          side="right"
          kicker="THIRTY YEARS LATER · STILL STANDING"
          markerNote="Before 1994, currencies lasted 19 months. The Real passed 30 years."
        >
          <SafeKicker label="30-YEAR LONGEVITY" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="2025 ANNUAL IPCA" sub="Instead of 2,477% in 1993" accent="red" width={500}>
              4.3%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="From 19-month currencies to 30+ years of stability!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={726}>
            <SafeKicker label="THE LASTING LESSON OF BRAZIL'S GHOST CURRENCY" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                1993 (2,477%) VS 2025 (4.3%) · 30+ YEARS OF THE REAL
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                A COORDINATION FIX
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                The URV didn't cheat fiscal math — it synced 150M minds!
              </div>
            </div>
            <ForensicStamp
              topLabel="VERDICT"
              text="30+ YRS STRONG"
              subLabel="1994 – Present"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: closing_takeaway (1863..2741) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_12_cargo_port.mp4"
            mode="fullbleed"
            kicker="THIRTY-YEAR SCORECARD · 1993 VS 2025"
            markerNote="One bold 122-day virtual ruler changed Brazil's economic history."
          />
          <ContrastPenTag text="From 2,477% chaos to ~4.3% modern stability!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={732}>
              <SafeKicker label="THE 30-YEAR VERDICT · ANNUAL INFLATION (%)" tone="red" left={88} top={112} />
              <MarkerChart
                title="Brazil Annual Consumer Inflation: 1993 Hyperinflation vs 2025 (%)"
                subtitle="IBGE OFFICIAL IPCA · BEFORE PLANO REAL VS 31 YEARS LATER"
                data={[
                  { label: "1993 Peak", value: 2477.15, displayValue: "2,477%", isRed: true },
                  { label: "1997 Post-Real", value: 5.22, displayValue: "5.2%" },
                  { label: "2025 IPCA", value: 4.3, displayValue: "4.3%" },
                ]}
                x={160}
                y={192}
                width={1600}
                height={700}
                startFrame={-24}
              />
              <SourceBadge tag="IBGE IPCA" text="Forensic economic history — never financial advice" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={733}>
            <SafeKicker label="THREE-LINE FORENSIC RECEIPT · WHY IT WORKED" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FINAL FORENSIC VERDICT"
              subHeader="NOT BORING ECONOMICS · EP13 RECEIPT"
              items={[
                { label: "1. Fiscal Honesty (FSE)", price: "PLUGGED 9% HOLE" },
                { label: "2. Virtual URV (122d)", price: "SYNCED 150M MINDS" },
                { label: "3. 1999 Macro Tripod", price: "MADE IT LAST 30Y+" },
                { label: "4. Price Freezes Used", price: "LITERALLY ZERO!" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="COORDINATION + CREDIBILITY BEAT COERCION EVERY TIME"
              x={460}
              y={178}
              width={1000}
              rotationDeg={-0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_12_cargo_port.mp4"
          mode="split"
          side="left"
          kicker="150 MILLION PEOPLE · ONE SHARED RULER"
          markerNote="Agreed on stable prices BEFORE holding a single fresh banknote."
        >
          <SafeKicker label="THE CORE INSIGHT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MONEY'S TWO JOBS" sub="Fix the ruler first — print paper second" accent="ink" width={500}>
              150M SYNC
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next episode: a public company's 10-K audit →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={735}>
            <SafeKicker label="THE GHOST CURRENCY TAKEAWAY" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep13/empty_cash_till_cutout.png"
              x={680}
              y={290}
              cutoutWidth={560}
              rotationDeg={-2}
              callouts={[
                {
                  fromX: 500,
                  fromY: 365,
                  toX: 700,
                  toY: 430,
                  label: "Never cheated fiscal math (FSE first!)",
                  noteX: 110,
                  noteY: 295,
                  curveOffset: -45,
                  startFrame: 6,
                },
                {
                  fromX: 1350,
                  fromY: 535,
                  toX: 1195,
                  toY: 465,
                  label: "Solved a 150M coordination trap",
                  noteX: 1395,
                  noteY: 495,
                  curveOffset: -28,
                  startFrame: 16,
                },
              ]}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={736}>
            <SafeKicker label="NOT BORING ECONOMICS · SUBSCRIBE FOR RECEIPTS" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                NEXT EPISODE · COMPANY FORENSICS TRACK 1
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18, marginBottom: 34 }}>
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>ECONOMICS</span>
                </RedPenWrap>{" "}
                WITH RECEIPTS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF" }}>
                Next up: a public Form 10-K hiding a billion-dollar engine!
              </div>
            </div>
            <ForensicStamp
              topLabel="EPISODE 14"
              text="10-K AUDIT NEXT"
              subLabel="Subscribe for receipts"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_12_cargo_port.mp4"
          mode="split"
          side="right"
          kicker="NOT BORING ECONOMICS · EPISODE 13"
          markerNote="Official sources & BCB/IBGE links listed below."
        >
          <SafeKicker label="FORENSIC HISTORY · ZERO ADVICE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="SUBSCRIBE" sub="New forensic receipt every week" accent="light" width={500}>
              NBE #13
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="See you inside the next 10-K filing →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
