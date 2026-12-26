import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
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
} from "../components/ep15Ui";
import { buildBeatSfx, getBeat, getEp15Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp15Chapter("ch04");
const B1 = getBeat(CH04, "captive_wage_math"); // 0..879 (879f)
const B2 = getBeat(CH04, "seven_zero_wage_states"); // 879..1664 (785f)
const B3 = getBeat(CH04, "family_remittance_gap"); // 1664..2441 (777f)

const S1 = sliceSubShots(B1, 145); // 7 shots: [126, 126, 126, 126, 125, 125, 125]
const S2 = sliceSubShots(B2, 145); // 6 shots: [131, 131, 131, 131, 131, 130]
const S3 = sliceSubShots(B3, 145); // 6 shots: [130, 130, 130, 129, 129, 129]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](126, broll_12_one_dollar_macro) + S1[4](125, broll_07_kitchen_prep_tray)
 * + S2[0](131, broll_03_fresh_noodles) + S2[4](131, broll_14_warehouse_shelves)
 * + S3[0](130, broll_09_counting_dollars_white) + S3[4](129, broll_10_counting_twenties)
 * Total = 772f (31.6% of 2441f).
 */
export const brollDurationFrames = 772;

export const Ep15Ch04TheFourHourNoodle: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 863, endFrame: 879, fadeFrames: 5 },
          { startFrame: 1648, endFrame: 1664, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: captive_wage_math (0..879) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_12_one_dollar_macro.mp4"
            mode="fullbleed"
            kicker="CHAPTER 04 · CONVERTING 59 CENTS INTO PRISON LABOR HOURS"
            markerNote="Outside, 59 cents is pocket change. Inside, check the hourly wage table."
          />
          <ContrastPenTag text="Over 1.2M incarcerated people — ~65% hold institutional jobs!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={401}>
            <SafeKicker label="ACLU & UCHICAGO CLINIC CAPTIVE LABOR AUDIT (2022)" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="INCARCERATED WORKFORCE SHARE"
              leftValue={65}
              leftPrefix=""
              leftSuffix="% WORK"
              leftDecimals={0}
              leftSub="Cooking, laundry, janitorial, plumbing & grounds across 1.2M+ people"
              unitCount={65}
              unitShape="box"
              rightEyebrow="AVG REGULAR HOURLY WAGE"
              rightStat="14¢–63¢"
              rightSub="ACLU national survey lower-to-upper average: 13¢–52¢/hr"
              rightCutoutSrc="media/ep15/noodle_brick_cutout.png"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={402}>
              <SafeKicker label="PRIMARY INSTITUTIONAL REPORT · ACLU & PPI WAGE SURVEYS" tone="ink" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="ACLU & UCHICAGO GLOBAL HUMAN RIGHTS CLINIC (JUNE 2022)"
                filingMeta="'CAPTIVE LABOR: EXPLOITATION OF INCARCERATED WORKERS' + PPI SURVEY"
                excerptLines={[
                  {
                    text: "More than 65 percent of over 1.2 million incarcerated people work regular institutional jobs.",
                    highlightPhrase: "More than 65 percent",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Regular non-industry prison support jobs pay between $0.14 and $0.63 per hour nationwide.",
                    highlightPhrase: "$0.14 and $0.63 per hour",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                  {
                    text: "ACLU's 50-state survey measured average minimum-to-maximum regular pay at $0.13 to $0.52/hr.",
                    highlightPhrase: "$0.13 to $0.52/hr",
                    highlightColor: "red",
                    highlightFrame: 20,
                  },
                ]}
                marginNote="Wages have barely budged in decades while canteen food prices climbed."
                x={210}
                y={210}
                width={1500}
                rotationDeg={0.4}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={403}>
            <SafeKicker label="NATIONAL REGULAR PRISON PAY BAND" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                NON-INDUSTRY JANITORIAL, KITCHEN & LAUNDRY PAY
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$0.14</span>
                </RedPenWrap>{" "}
                TO $0.63/HR
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                Compare that to the $7.25 federal minimum wage outside!
              </div>
            </div>
            <ForensicStamp
              topLabel="PPI WAGE TABLE"
              text="50× WAGE GAP"
              subLabel="Before deductions & court fees"
              x={1260}
              y={320}
              width={550}
              startFrame={8}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_07_kitchen_prep_tray.mp4"
          mode="fullbleed"
          kicker="DAILY INSTITUTIONAL MAINTENANCE · ACLU LOWER BAND"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="AVG REGULAR BASE WAGE" sub="13¢ minimum to 52¢ maximum avg" accent="red" width={500}>
              13¢–52¢
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Now divide one 59¢ soup by 14¢ an hour →" left={88} bottom={96} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={405}>
            <SafeKicker label="HOURLY WAGE BENCHMARKS SIDE BY SIDE ($/HR)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Hourly Wage Comparison: Outside Federal Floor vs. Regular Prison Jobs"
              subtitle="PRISON POLICY INITIATIVE & ACLU (2022) · REGULAR NON-INDUSTRY SUPPORT JOBS"
              data={[
                { label: "7 Zero-Pay States", value: 0.0, displayValue: "$0.00" },
                { label: "Avg Prison Low", value: 0.14, displayValue: "$0.14", isRed: true },
                { label: "Avg Prison High", value: 0.63, displayValue: "$0.63" },
                { label: "Federal Min Wage", value: 7.25, displayValue: "$7.25" },
              ]}
              x={140}
              y={192}
              width={1580}
              height={690}
              startFrame={-28}
            />
            <SourceBadge tag="ACLU & PPI WAGE DATA" text="7 states pay $0.00/hr for most regular jobs (TX, FL, AR, GA, AL, MS, SC)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={406}>
            <SafeKicker label="THE LABOR-TIME EXCHANGE EQUATION" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                $0.59 RAMEN STICKER ÷ $0.14 HOURLY WAGE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                4.2 HOURS = 1 SOUP
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Half a workday of mopping corridors for a single block of dry noodles!
              </div>
            </div>
            <ForensicStamp
              topLabel="TIME COST"
              text="252 MINUTES"
              subLabel="For 380 calories of wheat"
              x={1260}
              y={322}
              width={550}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: seven_zero_wage_states (879..1664) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_03_fresh_noodles.mp4"
            mode="fullbleed"
            kicker="84 HOURS FOR A 20-SOUP LOCKER STASH"
          />
          <ContrastPenTag text="Outside at $7.25/hr, 59¢ takes less than 5 minutes of work!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={411}>
              <SafeKicker label="WORK HOURS NEEDED TO EARN SOUP AT $0.14/HR" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="LABOR-HOUR CONVERSION"
                subHeader="AT $0.14 / HR REGULAR INSTITUTIONAL PAY"
                items={[
                  { label: "Outside @ $7.25/hr (1 Soup)", price: "0.08 HR" },
                  { label: "Inside @ $0.14/hr (1 Soup)", price: "4.2 HRS" },
                  { label: "2-Soup Sweatshirt Trade", price: "8.4 HRS" },
                  { label: "20-Soup Locker Reserve", price: "84 HRS!" },
                ]}
                circleIndex={3}
                circleStartFrame={8}
                printStartFrame={-45}
                footer="OVER TWO FULL 40-HOUR WORKWEEKS FOR 20 PACKS OF RAMEN"
                x={520}
                y={184}
                width={880}
                rotationDeg={-0.7}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={412}>
            <SafeKicker label="SEVEN ZERO-WAGE STATES · ACLU 50-STATE AUDIT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 236, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)", marginBottom: 44 }}>
                TX · FL · AR · GA · AL · MS · SC REGULAR JOBS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$0.00</span>
                </RedPenWrap>{" "}
                / HOUR
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper }}>
                Zero hours of mopping floors buys a soup at the canteen window!
              </div>
            </div>
            <ForensicStamp
              topLabel="7 U.S. STATES"
              text="UNPAID LABOR"
              subLabel="Outside wires fund the canteen"
              x={1260}
              y={320}
              width={550}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={413}>
            <SafeKicker label="HOURS OF WORK TO BUY 1 RAMEN PACK BY STATE" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Work Hours Required to Buy One Ramen Packet Across Settings"
              subtitle="OUTSIDE MIN WAGE ($0.35 / $7.25) vs. SUNBELT ($0.59 / $0.14) vs. FL @ $0.14 EQUIV"
              data={[
                { label: "Outside ($7.25/hr)", value: 0.1, displayValue: "0.08 hr" },
                { label: "Prison @ $0.63/hr", value: 0.9, displayValue: "0.9 hrs" },
                { label: "Sunbelt @ $0.14/hr", value: 4.2, displayValue: "4.2 hrs", isRed: true },
                { label: "FL $1.06 @ $0.14 eq.", value: 7.6, displayValue: "7.6 hrs", isRed: true },
              ]}
              x={140}
              y={192}
              width={1580}
              height={690}
              startFrame={-28}
            />
            <SourceBadge tag="FLORIDA REALITY" text="Florida actually pays $0.00/hr for most regular jobs — infinite work hours!" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_14_warehouse_shelves.mp4"
          mode="fullbleed"
          kicker="EXTERNAL INFLOW · WHO ACTUALLY FUNDS THE MONEY SUPPLY?"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="ZERO-PAY REGULAR STATES" sub="TX, FL, AR, GA, AL, MS & SC" accent="ink" width={500}>
              7 STATES
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Relatives back home subsidize canteen calories!" left={88} bottom={96} fontSize={40} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={415}>
            <SafeKicker label="HARD EARNED COMMODITY RESERVE" tone="red" left={88} top={112} />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep15/noodle_brick_cutout.png"
              hiddenCutoutSrc="media/ep15/ramen_pack_cutout.png"
              revealFrame={16}
              x={680}
              y={235}
              cutoutWidth={520}
            />
            <ContrastPenTag text="Scarcity + survival calories = rock-hard yard purchasing power!" left={470} bottom={118} fontSize={40} tone="ink" />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: family_remittance_gap (1664..2441) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_09_counting_dollars_white.mp4"
            mode="fullbleed"
            kicker="STEPHEN RAHER (PPI, 2018) · 3-STATE COMMISSARY LEDGER AUDIT"
          />
          <ContrastPenTag text="$947/yr average canteen spend vs. only $180–$660/yr in prison wages!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={421}>
            <SafeKicker label="ANNUAL CANTEEN SPEND vs. ANNUAL PRISON WAGES" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="AVG ANNUAL COMMISSARY SPEND"
              leftValue={947}
              leftPrefix="$"
              leftSuffix="/YR"
              leftDecimals={0}
              leftSub="Stephen Raher (PPI 2018) audit across IL, MA & WA facilities"
              unitCount={54}
              unitShape="ticket"
              rightEyebrow="TYPICAL ANNUAL PRISON WAGE"
              rightStat="$180–$660"
              rightSub="Families wire outside cash to bridge the annual deficit"
              rightCutoutSrc="media/ep15/ramen_pack_cutout.png"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={422}>
              <SafeKicker label="WHERE EVERY COMMISSARY DOLLAR ACTUALLY GOES" tone="ink" left={88} top={112} />
              <MarkerDonutChart
                title="Share of Annual Prison Commissary Spending by Category"
                subtitle="PRISON POLICY INITIATIVE ('THE COMPANY STORE', 2018) · $947/YR AVERAGE SPEND"
                slices={[
                  { label: "Food & Beverages (Led by Ramen & Protein)", value: 72, displayValue: "72%", isRed: true },
                  { label: "Hygiene, Postage, Apparel & Electronics", value: 28, displayValue: "28%" },
                ]}
                centerLabel="72%"
                centerSub="FOOD & DRINK"
                x={180}
                y={196}
                width={1520}
                height={680}
                startFrame={-28}
              />
              <SourceBadge tag="PPI REPORT 2018" text="Food & beverages accounted for ~70%–75% of all audited commissary sales" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={423}>
            <SafeKicker label="PRIMARY ARCHIVE · 'THE COMPANY STORE' (MAY 2018)" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="STEPHEN RAHER · PRISON POLICY INITIATIVE (MAY 2018)"
              filingMeta="FULL COMMISSARY SALES LEDGERS · ILLINOIS, MASSACHUSETTS & WASHINGTON"
              excerptLines={[
                {
                  text: "Incarcerated people spent an average of $947 per person per year at prison commissaries.",
                  highlightPhrase: "$947 per person per year",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Annual spending substantially exceeded typical annual prison earnings of $180 to $660.",
                  highlightPhrase: "exceeded typical annual prison earnings of $180 to $660",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Food and beverages made up over 70 percent of total sales — funded largely by families.",
                  highlightPhrase: "Food and beverages made up over 70 percent",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="Commissaries aren't luxury gift shops — they function as paid grocery supplementation."
              x={210}
              y={210}
              width={1500}
              rotationDeg={-0.3}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep15/broll/broll_10_counting_twenties.mp4"
          mode="fullbleed"
          kicker="OUTSIDE FAMILY REMITTANCE PIPELINE · FOOD SHARE"
        >
          <div style={{ position: "absolute", left: 88, top: 244, zIndex: 30 }}>
            <HeroMetricCard tag="COMMISSARY FOOD & DRINK" sub="Of $947 average annual canteen spend" accent="red" width={500}>
              &gt;70% FOOD
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Now step inside the 3D commissary mint →" left={88} bottom={96} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={425}>
            <SafeKicker label="CHAPTER 05 · INSIDE THE 3D MONOPOLY COMMISSARY MINT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                ONE WINDOW CONTROLS BOTH GROCERIES AND BASE MONEY
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                THE CLOSED-LOOP MINT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 45, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Put the entire captive currency flow into three dimensions →
              </div>
            </div>
            <ForensicStamp
              topLabel="3D MONETARY MODEL"
              text="1 ISSUING WINDOW"
              subLabel="20–24 bag limit · up to 35.6% cut"
              x={1250}
              y={322}
              width={560}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
