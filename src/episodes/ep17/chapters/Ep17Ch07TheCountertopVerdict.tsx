import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import { RazorBladeLockInBoard } from "../components/RazorBladeLockInBoard";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep17Ui";
import { buildBeatSfx, getBeat, getEp17Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp17Chapter("ch07");
const B1 = getBeat(CH07, "four_way_scoreboard"); // 0..727 (727f)
const B2 = getBeat(CH07, "the_silent_house"); // 727..1162 (435f)
const B3 = getBeat(CH07, "closing_takeaway"); // 1162..1907 (745f)

const S1 = sliceSubShots(B1, 130); // 6 shots: [122, 121, 121, 121, 121, 121]
const S2 = sliceSubShots(B2, 120); // 4 shots: [109, 109, 109, 108]
const S3 = sliceSubShots(B3, 130); // 6 shots: [125, 124, 124, 124, 124, 124]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](122, broll_05_grinder_dosing) + S1[3](121, broll_07_pastry_case)
 * + S2[0](109, broll_12_cash_twenties)
 * + S3[0](125, broll_09_pie_coffee) + S3[3](124, broll_01_cafe_barista)
 * = 601f (31.5% of 1907f).
 */
export const brollDurationFrames = 601;

export const Ep17Ch07TheCountertopVerdict: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.28, durationFrames: 22 },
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
          { startFrame: 711, endFrame: 727, fadeFrames: 5 },
          { startFrame: 1146, endFrame: 1162, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: four_way_scoreboard (0..727) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_05_grinder_dosing.mp4"
            mode="fullbleed"
            kicker="CHAPTER 07 · SCORE ALL FOUR PLAYERS AT THE COUNTER"
            markerNote="Baristas, restaurant owners, rushed buyers, and the silent tollbooth behind the glass."
          />
          <ContrastPenTag text="Who wins — and who absorbs the awkwardness?" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={161}>
            <SafeKicker label="PLAYERS #1 & #2 · BARISTAS AND RESTAURANT OWNERS" tone="ink" />
            <ThermalReceipt
              header="COUNTERTOP INSIDER SCORECARD"
              subHeader="WHY BOTH KEEP 25% TURNED ON"
              items={[
                { label: "Baristas & Counter Staff", price: "REAL RAISE" },
                { label: "Hardware Entry Discount", price: "55% OFF COST" },
                { label: "Toast Capital Next-Day Loan", price: "UP TO $300K" },
                { label: "Wall Menu Sticker Price", price: "KEPT LOW" },
              ]}
              circleIndex={1}
              circleStartFrame={8}
              printStartFrame={-45}
              x={150}
              y={208}
              width={640}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", right: 100, top: 276 }}>
              <HeroMetricCard tag="HARDWARE SUBSIDY GIFTED" sub="Owners pay $180M for $400M of gear!" accent="light">
                55% OFF
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={162}>
              <SafeKicker label="PLAYER #3 · THE CUSTOMER IN THE CHECKOUT LINE" tone="red" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep17/iced_coffee_cup_cutout.png"
                backgroundWord="+25%"
                backgroundWordColor={NBE_COLORS.red}
                x={88}
                y={170}
                width={1060}
                height={760}
                cutoutWidth={430}
              />
              <div style={{ position: "absolute", right: 88, top: 274 }}>
                <HeroMetricCard tag="12-SECOND COUNTER HANDOFF" sub="Social-pressure surcharge at the register!" accent="red">
                  20–25%
                </HeroMetricCard>
              </div>
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_07_pastry_case.mp4"
            mode="fullbleed"
            kicker="OFF-MENU PAYROLL SHIFTED TO THE TOUCHSCREEN"
            markerNote="Customers fund wage inflation one awkward tap at a time."
          />
          <ContrastPenTag text="Yet the biggest winner never steams a single cup of milk!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames + S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={164}>
            <SafeKicker label="FOUR-PLAYER INCENTIVE ALIGNMENT" tone="ink" />
            <MarkerSplitBar
              title="Who Absorbs Friction vs. Who Harvests the Rail"
              subtitle="EVERY INSIDER BENEFITS WHEN DEFAULT TIP TILES STAY HIGH"
              segments={[
                { label: "Staff (Wage Boost)", value: 25, displayValue: "WIN" },
                { label: "Owner (Low Menu + Loans)", value: 25, displayValue: "WIN" },
                { label: "Toast + Card Rails (GPV)", value: 35, displayValue: "BIG WIN", isRed: true },
                { label: "Buyer", value: 15, displayValue: "PAYS" },
              ]}
              x={110}
              y={272}
              width={1700}
              height={380}
              startFrame={-12}
            />
            <SourceBadge tag="VERDICT" text="THREE WINNERS BEHIND THE COUNTER · ONE AWKWARD TAPPER IN FRONT" left={110} bottom={72} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: the_silent_house (727..1162) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_12_cash_twenties.mp4"
            mode="fullbleed"
            kicker="PLAYER #4 · THE SILENT HOUSE BEHIND THE GLASS"
            markerNote="Card networks, issuing banks, and POS tollbooths collect on every single tap."
          />
          <ContrastPenTag text="$225B of trailing meals & digital tips on an automated toll road!" left={88} bottom={120} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames + S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: 88, top: 142 }}>
              <RazorBladeLockInBoard
                headline="THE COMPLETE FLYWHEEL: -$220M COUNTER BAIT → $225B TTM TOLL ROAD"
                stampLabel="$225B TTM RAIL"
                startFrame={-14}
                stampFrame={14}
                width={1744}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={174}>
            <SafeKicker label="THE AUTOMATED COUNTERTOP TOLL ROAD" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="TRAILING 12-MONTH SWIPE VOLUME (Q3 2026)"
              leftPrefix="$"
              leftValue={225}
              leftSuffix="B"
              leftSub="Food + tax + digital tips processed across ~189,000 Toast restaurant counters"
              unitCount={60}
              unitShape="card"
              rightEyebrow="9M 2026 NET PROFIT"
              rightStat="+$449M"
              rightSub="Backed by $1.99B cash and $0 long-term bank debt"
              rightCutoutSrc="media/ep17/pos_tip_screen_cutout.png"
              startFrame={-12}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: closing_takeaway (1162..1907) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_09_pie_coffee.mp4"
            mode="fullbleed"
            kicker="LOOK PAST THE AWKWARD 25% BUTTONS"
            markerNote="Next time a matte-black tablet swivels toward you after a $5 iced coffee..."
          />
          <ContrastPenTag text="You're staring at a -$220M loss leader bolting on a $5B tollbooth!" left={88} bottom={120} fontSize={41} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames + S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={181}>
            <SafeKicker label="EP17 FINAL FORENSIC SUMMARY · TOAST, INC. (NYSE: TOST)" tone="ink" />
            <MarkerChart
              title="The Four Numbers Behind Every Swivel Screen"
              subtitle="TOAST FY2025 FORM 10-K + Q3 2026 FORM 10-Q ($ IN MILLIONS)"
              data={[
                { label: "HW Subsidy", value: 220, displayValue: "-$220M" },
                { label: "Free Cash Flow", value: 608, displayValue: "+$608M" },
                { label: "Recurring GP", value: 1818, displayValue: "$1,818M", isRed: true },
                { label: "Fintech Rev", value: 5037, displayValue: "$5,037M", isRed: true },
              ]}
              x={88}
              y={198}
              width={1080}
              height={660}
              startFrame={-28}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="U.S. DINING FOOTPRINT" sub="164K FY25 → 189K Q3 2026!" accent="red">
                1 IN 5
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_01_cafe_barista.mp4"
            mode="fullbleed"
            kicker="UP NEXT ON NOT BORING ECONOMICS · EPISODE 18"
            markerNote="Thought Experiment: If AI creates universal abundance and money vanishes — who gets the beach house?"
          />
          <ContrastPenTag text="Next Episode: When AI makes everything free, who gets the beach house?" left={88} bottom={120} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames + S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={185}>
            <SafeKicker label="NOT BORING ECONOMICS · ECONOMICS WITH RECEIPTS" tone="red" />
            <MarkerFlowDiagram
              title="Up Next: Scarcity After Money Disappears"
              subtitle="EP17 SEC FORM 10-K VERDICT → EP18 POST-AI POSITIONAL GOODS THOUGHT EXPERIMENT"
              layout="horizontal"
              nodes={[
                { id: "e1", label: "EP17 VERDICT", sub: "-$220M POS BAIT", isRed: true },
                { id: "e2", label: "$5.04B TOLL", sub: "1 IN 5 CAFES" },
                { id: "e3", label: "NEXT: EP18", sub: "POST-AI WORLD" },
                { id: "e4", label: "BEACH HOUSE", sub: "WHO GETS IT?", isRed: true },
              ]}
              edges={[
                { from: "e1", to: "e2", label: "10-K" },
                { from: "e2", to: "e3", label: "SUBSCRIBE" },
                { from: "e3", to: "e4", label: "RECEIPTS", isRed: true },
              ]}
              x={110}
              y={202}
              width={1700}
              height={620}
              startFrame={-12}
            />
            <SourceBadge tag="SUBSCRIBE" text="PRIMARY SEC FILINGS & ACADEMIC ARCHIVES — NEVER FINANCIAL ADVICE" left={110} bottom={60} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
