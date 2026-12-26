import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerLineChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import { HotellingLineArena } from "../components/HotellingLineArena";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep16Ui";
import { buildBeatSfx, getBeat, getEp16Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp16Chapter("ch02");
const B1 = getBeat(CH02, "one_mile_beach"); // 0..806 (806f)
const B2 = getBeat(CH02, "planner_vs_selfish"); // 806..1621 (815f)
const B3 = getBeat(CH02, "dead_center_nash"); // 1621..2984 (1363f)

const S1 = sliceSubShots(B1, 145); // 6 shots: [135, 135, 134, 134, 134, 134]
const S2 = sliceSubShots(B2, 145); // 6 shots: [136, 136, 136, 136, 136, 135]
const S3 = sliceSubShots(B3, 145); // 10 shots: [137, 137, 137, 136, 136, 136, 136, 136, 136, 136]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](135, broll_04_beach_coastline) + S1[3](134, broll_05_beach_swimmers)
 * + S2[0](136, broll_06_architect_sketch) + S2[4](136, broll_14_retail_walkway)
 * + S3[0](137, broll_02_intersection_top) + S3[5](136, broll_01_boulevard_aerial)
 * + S3[8](136, broll_03_suburban_roofs) = 950f (31.8% of 2984f).
 */
export const brollDurationFrames = 950;

export const Ep16Ch02The1929BeachTrap: React.FC = () => {
  const arenaPreviewSpan = S2[1].durationFrames + S2[2].durationFrames; // 272f (frames 942..1214)
  const arenaNashSpan = S3[1].durationFrames + S3[2].durationFrames; // 274f (frames 1758..2032)

  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 790, endFrame: 806, fadeFrames: 5 },
          { startFrame: 1605, endFrame: 1621, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: one_mile_beach (0..806) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_04_beach_coastline.mp4"
            mode="fullbleed"
            kicker="CHAPTER 02 · HOTELLING'S 1929 ONE-MILE BOARDWALK"
            markerNote="Strip away traffic lights and walk onto a straight 1.0-mile sunny beach."
          />
          <ContrastPenTag text="1,000 thirsty swimmers spread evenly from 0.0 to 1.0 mile" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={41}>
            <SafeKicker label="THE 1929 MODEL RULES · FIXED PRODUCT & FIXED PRICE" tone="ink" />
            <ThermalReceipt
              header="BOARDWALK LEMONADE RULES"
              subHeader="HOTELLING (1929) · LINEAR CITY"
              items={[
                { label: "Boardwalk Length", price: "1.00 MILE" },
                { label: "Uniform Crowd", price: "1,000 SWIMMERS" },
                { label: "Red vs. Blue Price", price: "$3.00" },
                { label: "Brand Loyalty", price: "0% (WALK CLOSER)" },
              ]}
              circleIndex={2}
              circleStartFrame={10}
              printStartFrame={-36}
              x={150}
              y={210}
              width={620}
              rotationDeg={-1.5}
            />
            <div style={{ position: "absolute", right: 110, top: 274 }}>
              <HeroMetricCard tag="IDENTICAL COLD LEMONADE" sub="Swimmers simply pick the closer cart!" accent="light">
                $3.00
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={42}>
            <SafeKicker label="UNIFORM DISTRIBUTION ALONG THE 1.0-MILE STRIP" tone="light" />
            <MarkerSplitBar
              title="1,000 Thirsty Swimmers Spread Evenly Across Four Quarters"
              subtitle="EVERY 0.25-MILE ZONE HOLDS EXACTLY 250 CUSTOMERS"
              segments={[
                { label: "0.00–0.25 mi", value: 25, displayValue: "250" },
                { label: "0.25–0.50 mi", value: 25, displayValue: "250", isRed: true },
                { label: "0.50–0.75 mi", value: 25, displayValue: "250" },
                { label: "0.75–1.00 mi", value: 25, displayValue: "250" },
              ]}
              x={120}
              y={270}
              width={1680}
              height={380}
              startFrame={-8}
            />
            <SourceBadge tag="RULE #1" text="WITH PRICES FROZEN AT $3.00, WALKING DISTANCE IS THE ONLY COST" left={120} bottom={72} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_05_beach_swimmers.mp4"
            mode="fullbleed"
            kicker="ZERO BRAND LOYALTY · PURE WALKING-DISTANCE MATH"
            markerNote="Nobody walks an extra 400 yards in hot sand for the exact same $3 cup."
          />
          <ContrastPenTag text="Every swimmer walks to whichever cart sits closer!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={44}>
            <SafeKicker label="TWO RIVAL SELLERS · ZERO PRODUCT DIFFERENCE" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep16/blue_storefront_cutout.png"
              backgroundWord="50 / 50"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={510}
            />
            <div style={{ position: "absolute", right: 88, top: 278 }}>
              <HeroMetricCard tag="CUSTOMER CHOICE RULE" sub="Closest vendor wins 100% of that towel!" accent="ink">
                NEAREST
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={45}>
            <SafeKicker label="NOW HAND THE MAP TO A SMART CITY PLANNER" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="SWIMMERS ON THE 1-MILE BOARDWALK"
              leftValue={1000}
              leftSub="Spread evenly from North Pier (0.00 mi) to South Pier (1.00 mi)"
              unitCount={60}
              unitShape="dot"
              rightEyebrow="PLANNER GOAL"
              rightStat="0.125 MI"
              rightSub="Cut everyone's average walk in the hot sun to 1/8 of a mile"
              startFrame={-10}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: planner_vs_selfish (806..1621) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_06_architect_sketch.mp4"
            mode="fullbleed"
            kicker="THE SOCIALLY OPTIMAL LAYOUT · 1/4 MILE & 3/4 MILE"
            markerNote="Park Red at 0.25 miles and Blue at 0.75 miles to minimize total walking."
          />
          <ContrastPenTag text="Each cart gets 50% of the beach — max walk is just 0.25 mi!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Scoped Innovation Bet Stage 1 Preview (frames 942..1214 = 272f) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={arenaPreviewSpan}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: 88, top: 154 }}>
              <HotellingLineArena
                headline="PLANNER IDEAL (1/4 & 3/4 MI) vs. THE TEMPTATION TO SLIDE INWARD"
                stampLabel="50/50 FAIR SPLIT"
                startFrame={-10}
                stampFrame={24}
                width={1744}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={48}>
            <SafeKicker label="THE PLANNER SCOREBOARD · UNBEATABLE FOR CUSTOMERS" tone="ink" />
            <MarkerChart
              title="Socially Optimal Spacing (0.25 mi & 0.75 mi)"
              subtitle="MARKET SHARE STAYS 50/50 WHILE WALKING DISTANCE HITS ITS MINIMUM"
              data={[
                { label: "Red Share", value: 50, displayValue: "50%" },
                { label: "Blue Share", value: 50, displayValue: "50%" },
                { label: "Max Walk", value: 25, displayValue: "0.25 MI" },
                { label: "Avg Walk", value: 12.5, displayValue: "0.125 MI", isRed: true },
              ]}
              maxValue={65}
              x={88}
              y={200}
              width={1080}
              height={660}
              startFrame={-8}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="AVERAGE ONE-WAY WALK" sub="Just 1/8 of a mile (~220 yards)!" accent="light">
                0.125 MI
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_14_retail_walkway.mp4"
            mode="fullbleed"
            kicker="WHY THE PEACEFUL LAYOUT COLLAPSES IN 5 MINUTES"
            markerNote="Neither vendor signed a treaty promising to stay parked at the quarter-mile post."
          />
          <ContrastPenTag text="What happens the second Red gets greedy?" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={50}>
            <SafeKicker label="CAPTIVE HINTERLAND vs. CONTESTED MIDDLE" tone="red" />
            <ThermalReceipt
              header="RED'S INWARD GAMBIT"
              subHeader="ROLLING FROM 0.25 MI → 0.49 MI"
              items={[
                { label: "Swimmers Behind Red (0–0.49)", price: "100% CAPTIVE" },
                { label: "Midpoint vs. Blue (0.75)", price: "0.62 MILE" },
                { label: "Red Stolen Market Share", price: "62.0% (+12%)" },
                { label: "Blue Remaining Share", price: "38.0% (-12%)" },
              ]}
              highlightIndex={2}
              highlightStartFrame={6}
              printStartFrame={-36}
              x={160}
              y={210}
              width={640}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", right: 110, top: 280 }}>
              <HeroMetricCard tag="RED'S TEMPORARY SPOILS" sub="Captive backs + stolen middle crowd!" accent="red">
                62% SHARE
              </HeroMetricCard>
            </div>
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: dead_center_nash (1621..2984) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_02_intersection_top.mp4"
            mode="fullbleed"
            kicker="INWARD LEAPFROG · BOTH RIVALS CONVERGE ON 0.50 MILE"
            markerNote="Blue refuses to bleed market share — so Blue rolls inward to fight back!"
          />
          <ContrastPenTag text="Both carts lock back-to-back at the exact halfway mark!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Scoped Innovation Bet Full Nash Lock Reveal (frames 1758..2032 = 274f; sampled @ f1790 & f1810) */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={arenaNashSpan}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: 88, top: 154 }}>
              <HotellingLineArena
                startFrame={-8}
                stampFrame={14}
                width={1744}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={54}>
            <SafeKicker label="THE SELFISH NASH SCOREBOARD · ZERO EXTRA SALES" tone="ink" />
            <MarkerLineChart
              title="Average Customer Walk Doubles as Rivals Slide Inward"
              subtitle="ONE-WAY CUSTOMER TRIP (MILES) AS CARTS MOVE FROM 0.25/0.75 TO 0.50/0.50"
              series={[
                {
                  name: "Average Walk (Miles)",
                  isRed: true,
                  points: [
                    { label: "0.25 / 0.75", value: 0.125, displayValue: "0.125 mi" },
                    { label: "0.35 / 0.65", value: 0.155, displayValue: "0.155 mi" },
                    { label: "0.45 / 0.55", value: 0.205, displayValue: "0.205 mi" },
                    { label: "0.50 / 0.50", value: 0.25, displayValue: "0.250 mi" },
                  ],
                },
                {
                  name: "Planner Ideal Floor",
                  points: [
                    { label: "0.25 / 0.75", value: 0.125 },
                    { label: "0.35 / 0.65", value: 0.125 },
                    { label: "0.45 / 0.55", value: 0.125 },
                    { label: "0.50 / 0.50", value: 0.125 },
                  ],
                },
              ]}
              fillGapBetweenFirstTwo
              annotation={{ pointIndex: 3, seriesIndex: 0, text: "2.0× travel penalty (+0 extra sales)" }}
              x={88}
              y={196}
              width={1100}
              height={660}
              startFrame={-10}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="EXTRA CUPS OF LEMONADE SOLD" sub="Still 50% / 50% — zero net gain!" accent="red">
                +0 CUPS
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={55}>
            <SafeKicker label="OUTER EDGE CUSTOMERS PAY THE FULL PRICE" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="PLANNER MAX EDGE TRIP (1/4 MILE)"
              leftValue={0.25}
              leftSuffix=" MI"
              leftDecimals={2}
              leftSub="Furthest swimmer at North or South Pier walks 440 yards"
              unitCount={40}
              unitShape="dot"
              rightEyebrow="NASH CLUSTER MAX TRIP"
              rightStat="0.50 MI"
              rightSub="Pier swimmers now trudge half a mile — double the distance!"
              startFrame={-10}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_01_boulevard_aerial.mp4"
            mode="fullbleed"
            kicker="HOTELLING'S VERDICT · 'EXCESSIVE SAMENESS'"
            markerNote="Unregulated spatial competition packs business districts far too tightly."
          />
          <ContrastPenTag text="Why leave the center if moving gives your rival 65% of town?" left={88} bottom={120} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={57}>
              <SafeKicker label="VERBATIM PRIMARY QUOTE · THE ECONOMIC JOURNAL (1929, P. 54–57)" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="HAROLD HOTELLING · THE ECONOMIC JOURNAL 39(153), PP. 54–57"
                filingMeta="PRINCIPLE OF MINIMUM DIFFERENTIATION ('EXCESSIVE SAMENESS')"
                excerptLines={[
                  {
                    text: "\"Our cities become uneconomically large and the business districts",
                  },
                  {
                    text: "within them are too concentrated. Methodist and Presbyterian",
                    highlightPhrase: "within them are too concentrated",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "churches are too much alike; cider is too homogeneous.\"",
                    highlightPhrase: "cider is too homogeneous",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Hotelling's famous 'apple cider' line!"
                startFrame={-8}
                x={150}
                y={224}
                width={1600}
                rotationDeg={-0.5}
              />
              <SourceBadge tag="PRIMARY ARCHIVE" text="HOTELLING (MARCH 1929) · JSTOR STABLE ID 2224214" left={150} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={58}>
            <SafeKicker label="BEYOND STREETS · PRODUCT & CULTURAL CONVERGENCE" tone="light" />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep16/red_storefront_cutout.png"
              stackCount={4}
              multiplierBadge="2.0× WALK"
              x={88}
              y={176}
              width={1060}
              height={740}
              cutoutWidth={380}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="DEAD-CENTER EQUILIBRIUM" sub="Neither seller can afford to move away!" accent="ink">
                LOCKED
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_03_suburban_roofs.mp4"
            mode="fullbleed"
            kicker="97 YEARS OF TEXTBOOK FAME — WITH ONE HIDDEN CATCH"
            markerNote="For 50 years, economists treated Hotelling's beach as ironclad law."
          />
          <ContrastPenTag text="Until 1979 — when three theorists unfroze the $3 price tag!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={60}>
            <SafeKicker label="CHAPTER 02 VERDICT · NASH SPATIAL LOCK" tone="red" />
            <ThermalReceipt
              header="1929 BEACH AUDIT SUMMARY"
              subHeader="PLANNER SPLIT vs. NASH CLUSTER"
              items={[
                { label: "Planner Avg Walk (1/4 & 3/4)", price: "0.125 MILE" },
                { label: "Nash Avg Walk (1/2 & 1/2)", price: "0.250 MILE" },
                { label: "Market Share Change", price: "50% → 50%" },
                { label: "Hidden Assumption", price: "FROZEN $3" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-38}
              x={170}
              y={210}
              width={630}
              rotationDeg={-1.3}
            />
            <ForensicStamp
              topLabel="HOTELLING (1929) · ECONOMIC JOURNAL"
              text="EXCESSIVE SAMENESS"
              subLabel="2.0× CUSTOMER TRAVEL FOR +0 EXTRA SALES"
              startFrame={8}
              x={950}
              y={390}
              width={790}
              rotationDeg={-5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
