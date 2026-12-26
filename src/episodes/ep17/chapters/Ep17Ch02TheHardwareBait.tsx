import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart, MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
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

const CH02 = getEp17Chapter("ch02");
const B1 = getBeat(CH02, "four_hundred_million_cost"); // 0..768 (768f)
const B2 = getBeat(CH02, "kitchen_switching_moat"); // 768..1854 (1086f)
const B3 = getBeat(CH02, "eight_x_harvest"); // 1854..2997 (1143f)

const S1 = sliceSubShots(B1, 140); // 6 shots: [128, 128, 128, 128, 128, 128]
const S2 = sliceSubShots(B2, 140); // 8 shots: [136, 136, 136, 136, 136, 136, 135, 135]
const S3 = sliceSubShots(B3, 145); // 8 shots: [143, 143, 143, 143, 143, 143, 143, 142]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](128, broll_06_kitchen_wok) + S1[3](128, broll_05_grinder_dosing)
 * + S2[0](136, broll_11_shared_plates) + S2[4](136, broll_18_takeout_bags)
 * + S3[0](143, broll_10_diner_lunch) + S3[5](143, broll_04_dual_espresso)
 * = 814f (27.2% of 2997f).
 */
export const brollDurationFrames = 814;

export const Ep17Ch02TheHardwareBait: React.FC = () => {
  const betSpan = S3[2].durationFrames + S3[3].durationFrames; // 286f (frames 2140..2426)

  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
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
          { startFrame: 752, endFrame: 768, fadeFrames: 5 },
          { startFrame: 1838, endFrame: 1854, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: four_hundred_million_cost (0..768) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_06_kitchen_wok.mp4"
            mode="fullbleed"
            kicker="CHAPTER 02 · COMMERCIAL KITCHEN HARDWARE IS BRUTAL"
            markerNote="Spill-proof swivel screens, tap readers, handhelds, and grease-proof grill printers."
          />
          <ContrastPenTag text="Building & installing that kit cost Toast $400M in FY25!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={41}>
            <SafeKicker label="COMMERCIAL GRADE vs. LIVING-ROOM TABLETS" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep17/pos_tip_screen_cutout.png"
              backgroundWord="-122%"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={500}
            />
            <div style={{ position: "absolute", right: 88, top: 274 }}>
              <HeroMetricCard tag="FY25 HARDWARE & INSTALL COST" sub="$257M gear + $143M field install!" accent="ink">
                $400M
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={42}>
              <SafeKicker label="LINE 3 OF TOAST'S INCOME STATEMENT (FY2025)" tone="red" />
              <PnLStatement
                filingTag="SEC FORM 10-K · CONSOLIDATED OPERATIONS"
                title="Hardware + Professional Services Breakdown"
                period="FY2025 ($M)"
                rows={[
                  { label: "Hardware Revenue Billed", value: "$148M" },
                  { label: "Professional Installation Revenue", value: "$32M" },
                  { label: "Combined Hardware + Install Revenue", value: "$180M", isSubtotal: true },
                  { label: "Hardware + Professional Services Cost", value: "($400M)", highlightRed: true },
                  { label: "Net Hardware Subsidy (Gross Loss)", value: "-$220M", pct: "-122.2%", isTotal: true, highlightRed: true },
                ]}
                activeRowIndex={4}
                circleRowIndex={4}
                circleStartFrame={12}
                startFrame={-24}
                framesPerRow={6}
                x={104}
                y={196}
                width={1060}
                footnote="Toast charges restaurants less than 45 cents on the dollar for hardware & setup."
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="BILLED TO RESTAURANTS" sub="More than 55% subsidized up front!" accent="light">
                  $180M
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_05_grinder_dosing.mp4"
            mode="fullbleed"
            kicker="45 CENTS ON THE DOLLAR · DELIBERATE ENTRY SUBSIDY"
            markerNote="New coffee shops get industrial dual-screen registers for less than half what they cost."
          />
          <ContrastPenTag text="-122.2% gross margin on Toast's own hardware!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={45}>
            <SafeKicker label="WHAT TOAST SPENDS vs. WHAT CAFES PAY" tone="red" />
            <MarkerSplitBar
              title="Every $400 of Installed Counter Gear"
              subtitle="TOAST FY2025 FORM 10-K · RESTAURANT PAYMENT ($180M) vs. TOAST SUBSIDY ($220M)"
              segments={[
                { label: "Restaurant Pays ($180M)", value: 45, displayValue: "45%" },
                { label: "Toast Eats Subsidy (-$220M)", value: 55, displayValue: "55% LOSS", isRed: true },
              ]}
              x={120}
              y={270}
              width={1680}
              height={380}
              startFrame={-12}
            />
            <SourceBadge dark tag="FORM 10-K" text="HARDWARE GROSS MARGIN = -$220M / $180M = -122.2%" left={120} bottom={72} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={46}>
            <SafeKicker label="NOT A ONE-YEAR SUPPLY GLITCH" tone="ink" />
            <ThermalReceipt
              header="HARDWARE MARGIN VERDICT"
              subHeader="TOAST FY2025 FORM 10-K"
              items={[
                { label: "Hardware Cost", price: "$257M" },
                { label: "Field Install Cost", price: "$143M" },
                { label: "Total Billed to Cafes", price: "$180M" },
                { label: "Gross Margin", price: "-122.2%" },
              ]}
              circleIndex={3}
              circleStartFrame={10}
              printStartFrame={-45}
              x={160}
              y={210}
              width={620}
              rotationDeg={-1.5}
            />
            <ForensicStamp
              topLabel="DELIBERATE CUSTOMER ACQUISITION WEDGE"
              text="-$220M BAIT"
              subLabel="SELL THE RAZOR HANDLE BELOW COST"
              startFrame={8}
              x={940}
              y={390}
              width={780}
              rotationDeg={-4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: kitchen_switching_moat (768..1854) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_11_shared_plates.mp4"
            mode="fullbleed"
            kicker="FOUR STRAIGHT YEARS OF SUBSIDIZED TERMINALS"
            markerNote="Check Toast's FY2025 Form 10-K alongside its Q3 2026 Form 10-Q."
          />
          <ContrastPenTag text="Nearly $800M in hardware subsidies in 3.75 years!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={52}>
              <SafeKicker label="MULTI-YEAR HARDWARE + INSTALL SUBSIDY (FY23 → 9M 2026)" tone="red" />
              <MarkerChart
                title="Annual Hardware & Install Gross Loss ($M)"
                subtitle="AUDITED FY2025 FORM 10-K + Q3 2026 FORM 10-Q (ABSOLUTE LOSS MAGNITUDE)"
                data={[
                  { label: "FY2023", value: 181, displayValue: "-$181M" },
                  { label: "FY2024", value: 170, displayValue: "-$170M" },
                  { label: "FY2025", value: 220, displayValue: "-$220M", isRed: true },
                  { label: "9M 2026", value: 225, displayValue: "-$225M", isRed: true },
                ]}
                maxValue={270}
                x={88}
                y={198}
                width={1080}
                height={660}
                startFrame={-28}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="3.75-YEAR CUMULATIVE BAIT" sub="FY23 + FY24 + FY25 + 9M26!" accent="red">
                  -$796M
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={53}>
            <SafeKicker label="Q3 2026 FORM 10-Q · ACCELERATING COUNTERTOP GRAB" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="SEC FORM 10-Q · TOAST, INC. (NINE MONTHS ENDED SEPT 30, 2026)"
              filingMeta="ACCESSION 0001650164-26-000216 · CONDENSED CONSOLIDATED OPERATIONS"
              excerptLines={[
                {
                  text: "Nine-month hardware and professional services revenue totaled $172 million",
                },
                {
                  text: "against $397 million in hardware and professional services cost (-$225M net),",
                  highlightPhrase: "$397 million in hardware and professional services cost (-$225M net)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "onboarding ~25,000 net new restaurant locations in nine months to reach ~189,000.",
                  highlightPhrase: "reach ~189,000",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="The faster Toast grows, the bigger the hardware bait!"
              startFrame={-8}
              x={150}
              y={224}
              width={1600}
              rotationDeg={0.4}
            />
            <SourceBadge tag="SEC FORM 10-Q" text="PERIOD ENDED SEPTEMBER 30, 2026 · FILED NOV 2026" left={150} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={54}>
            <SafeKicker label="KING CAMP GILLETTE'S RAZOR-AND-BLADES PLAYBOOK" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              x={88}
              y={170}
              width={1744}
              height={760}
              cutoutWidth={520}
              callouts={[
                {
                  fromX: 430,
                  fromY: 260,
                  toX: 670,
                  toY: 320,
                  label: "Menus, staff timecards & delivery tablets wired in",
                  noteX: 108,
                  noteY: 215,
                  startFrame: 6,
                },
                {
                  fromX: 1290,
                  fromY: 540,
                  toX: 1060,
                  toY: 465,
                  label: "Grease-proof grill printers bolted to the kitchen line!",
                  noteX: 1165,
                  noteY: 575,
                  startFrame: 14,
                },
              ]}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_18_takeout_bags.mp4"
            mode="fullbleed"
            kicker="HEART SURGERY MID-FRIDAY DINNER RUSH"
            markerNote="Ripping out a restaurant's POS means retraining every server, cook, and driver at once."
          />
          <ContrastPenTag text="Once Toast claims the counter, restaurants rarely leave!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={56}>
            <SafeKicker label="THE KITCHEN SWITCHING-COST FORTRESS" tone="ink" />
            <MarkerFlowDiagram
              title="Five Systems Wired Into One Countertop Screen"
              subtitle="WHY REPLACING A RESTAURANT POS FEELS LIKE OPEN-HEART SURGERY"
              layout="horizontal"
              nodes={[
                { id: "k1", label: "MENU TREE", sub: "MODIFIERS" },
                { id: "k2", label: "GRILL KDS", sub: "LINE TICKETS" },
                { id: "k3", label: "PAYROLL", sub: "TIP POOLS" },
                { id: "k4", label: "LOCKED RAIL", sub: "100% SWIPES", isRed: true },
              ]}
              edges={[
                { from: "k1", to: "k2", label: "SYNC" },
                { from: "k2", to: "k3", label: "SHIFTS" },
                { from: "k3", to: "k4", label: "CAPTIVE", isRed: true },
              ]}
              x={110}
              y={202}
              width={1700}
              height={650}
              startFrame={-10}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames + S2[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={57}>
            <SafeKicker label="THE GILLETTE EQUATION IN ONE COMMERCIAL KITCHEN" tone="light" />
            <ThermalReceipt
              header="GILLETTE vs. TOAST PLAYBOOK"
              subHeader="LOSS-LEADER HARDWARE LOCK-IN"
              items={[
                { label: "1904 Razor Handle", price: "SOLD AT LOSS" },
                { label: "2025 Toast POS Screen", price: "-122.2% GM" },
                { label: "Switching Friction", price: "EXTREME" },
                { label: "Blade Harvest", price: "EVERY SWIPE" },
              ]}
              circleIndex={3}
              circleStartFrame={12}
              printStartFrame={-45}
              x={160}
              y={210}
              width={630}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", right: 110, top: 276 }}>
              <HeroMetricCard tag="ANNUAL RECURRING RUN-RATE (Q3 '26)" sub="Up from $2.05B ARR in Dec 2025!" accent="red">
                $2.50B
              </HeroMetricCard>
            </div>
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: eight_x_harvest (1854..2997) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_10_diner_lunch.mp4"
            mode="fullbleed"
            kicker="164,000 COUNTERS IN FY25 → 189,000 COUNTERS BY Q3 2026"
            markerNote="Once a restaurant counter locks in, two high-octane recurring profit streams switch on."
          />
          <ContrastPenTag text="SaaS subscriptions + Fintech swipe fees = $1.82B gross profit!" left={88} bottom={120} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={62}>
            <SafeKicker label="TOAST LOCATION FOOTPRINT EXPANSION" tone="ink" />
            <MarkerChart
              title="Live Restaurant Locations Powered by Toast"
              subtitle="SEC FORM 10-K & Q3 2026 FORM 10-Q · APPROXIMATELY 20%+ OF U.S. RESTAURANTS"
              data={[
                { label: "Dec 2023", value: 106, displayValue: "106K" },
                { label: "Dec 2024", value: 134, displayValue: "134K" },
                { label: "Dec 2025", value: 164, displayValue: "164K", isRed: true },
                { label: "Sep 2026", value: 189, displayValue: "189K", isRed: true },
              ]}
              maxValue={220}
              x={88}
              y={198}
              width={1080}
              height={660}
              startFrame={-28}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="Q3 2026 LIVE LOCATIONS" sub="+25,000 net counters in 9 months!" accent="ink">
                189K
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== SCOPED 1-BET R&D PROTOTYPE: RazorBladeLockInBoard (frames 2140..2426 = 286f) ==================== */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={betSpan}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: 88, top: 142 }}>
              <RazorBladeLockInBoard startFrame={-12} stampFrame={18} width={1744} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={65}>
            <SafeKicker label="TWO RECURRING GROSS-PROFIT ENGINES (FY2025)" tone="red" />
            <MarkerDonutChart
              title="Where Toast's $1,818M Recurring Gross Profit Comes From"
              subtitle="TOAST FY2025 FORM 10-K · EXCLUDING -$220M HARDWARE ACQUISITION BAIT"
              slices={[
                { label: "Fintech Solutions GP (22.8% GM)", value: 1146, displayValue: "$1,146M", isRed: true },
                { label: "Subscription SaaS GP (71.8% GM)", value: 672, displayValue: "$672M" },
              ]}
              centerLabel="$1.82B"
              centerSub="RECURRING GP"
              x={88}
              y={196}
              width={1140}
              height={660}
              startFrame={-12}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="SAAS GROSS MARGIN" sub="$672M gross profit on $936M SaaS!" accent="light">
                71.8%
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_04_dual_espresso.mp4"
            mode="fullbleed"
            kicker="8.26× ANNUAL PAYBACK ON HARDWARE SUBSIDY"
            markerNote="$1,818M in annual recurring gross profit vs. $220M in annual hardware losses."
          />
          <ContrastPenTag text="Every $1 lost on screens unlocks $8.26 in annual GP!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames + S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={67}>
            <SafeKicker label="THE RAZOR-AND-BLADES MULTIPLIER (FY2025)" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="RECURRING FINTECH + SAAS GROSS PROFIT"
              leftPrefix="$"
              leftValue={1818}
              leftSuffix="M"
              leftSub="$1,146M Fintech gross profit + $672M Subscription software gross profit"
              unitCount={64}
              unitShape="coin"
              rightEyebrow="HARDWARE BAIT COST"
              rightStat="-$220M"
              rightSub="8.3× annual recurring gross-profit coverage!"
              rightCutoutSrc="media/ep17/pos_tip_screen_cutout.png"
              startFrame={-12}
              slamFrame={14}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
