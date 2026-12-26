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
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep17Ui";
import { buildBeatSfx, getBeat, getEp17Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp17Chapter("ch03");
const B1 = getBeat(CH03, "eighty_two_percent_fintech"); // 0..977 (977f)
const B2 = getBeat(CH03, "interchange_waterfall"); // 977..2005 (1028f)
const B3 = getBeat(CH03, "gpv_includes_tips"); // 2005..2733 (728f)

const S1 = sliceSubShots(B1, 142); // 7 shots: [140, 140, 140, 140, 139, 139, 139]
const S2 = sliceSubShots(B2, 140); // 8 shots: [129, 129, 129, 129, 128, 128, 128, 128]
const S3 = sliceSubShots(B3, 140); // 6 shots: [122, 122, 121, 121, 121, 121]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](140, broll_09_pie_coffee) + S1[4](139, broll_12_cash_twenties)
 * + S2[0](129, broll_13_cash_counting) + S2[4](128, broll_02_pourover_drip)
 * + S3[0](122, broll_15_dollar_macro) + S3[3](121, broll_07_pastry_case)
 * = 779f (28.5% of 2733f).
 */
export const brollDurationFrames = 779;

export const Ep17Ch03TheFiveBillionTollbooth: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 961, endFrame: 977, fadeFrames: 5 },
          { startFrame: 1989, endFrame: 2005, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: eighty_two_percent_fintech (0..977) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_09_pie_coffee.mp4"
            mode="fullbleed"
            kicker="CHAPTER 03 · GADGET VENDOR ON THE COUNTER, PAYMENT BANK IN THE 10-K"
            markerNote="Software subscriptions aren't even the main revenue line inside Toast's $6.15B empire."
          />
          <ContrastPenTag text="81.9% of Toast's revenue comes from card payment fees!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={71}>
              <SafeKicker label="TOAST FY2025 REVENUE MIX ($6,153M TOTAL)" tone="ink" />
              <MarkerDonutChart
                title="81.9% of Toast Is a Payment Tollbooth"
                subtitle="TOAST, INC. FY2025 FORM 10-K · REVENUE BY SEGMENT ($ IN MILLIONS)"
                slices={[
                  { label: "Fintech Solutions ($5,037M)", value: 5037, displayValue: "81.9%", isRed: true },
                  { label: "SaaS Subscriptions ($936M)", value: 936, displayValue: "15.2%" },
                  { label: "Hardware & Services ($180M)", value: 180, displayValue: "2.9%" },
                ]}
                centerLabel="$6.15B"
                centerSub="FY25 REVENUE"
                x={88}
                y={196}
                width={1140}
                height={660}
                startFrame={-12}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="FINTECH SOLUTIONS LINE" sub="$5,037M out of $6,153M!" accent="red">
                  $5.04B
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={72}>
            <SafeKicker label="GROSS PAYMENT VOLUME SURGE ($126B → $225B TTM)" tone="red" />
            <MarkerChart
              title="Annual Card Dollars Swiped Across Toast Screens"
              subtitle="GROSS PAYMENT VOLUME (GPV, $ BILLIONS) · FY23–FY25 10-K + Q3 2026 TTM 10-Q"
              data={[
                { label: "FY2023", value: 126.1, displayValue: "$126.1B" },
                { label: "FY2024", value: 159.1, displayValue: "$159.1B" },
                { label: "FY2025", value: 195.1, displayValue: "$195.1B", isRed: true },
                { label: "TTM Q3'26", value: 225.0, displayValue: "$225.0B", isRed: true },
              ]}
              maxValue={255}
              x={88}
              y={198}
              width={1080}
              height={660}
              startFrame={-28}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="TRAILING 12M SWIPE VOLUME" sub="Quarter-trillion-dollar meal highway!" accent="ink">
                $225B
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={73}>
            <SafeKicker label="GADGET DISGUISE vs. PAYMENT REALITY" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/nbe/card_cutout.png"
              backgroundWord="$195B"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={520}
            />
            <div style={{ position: "absolute", right: 88, top: 276 }}>
              <HeroMetricCard tag="FY2025 CARD SWIPES" sub="Every tap clips an automatic percentage!" accent="red">
                $195.1B
              </HeroMetricCard>
            </div>
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_12_cash_twenties.mp4"
            mode="fullbleed"
            kicker="FROM CASH REGISTERS TO DIGITAL SWIPE RAILS"
            markerNote="Cash in a drawer paid zero basis points to Boston software companies."
          />
          <ContrastPenTag text="Digital touchscreens route every meal onto percentage rails!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames + S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={75}>
            <SafeKicker label="SCALE OF TOAST'S PAYMENT HIGHWAY" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="TRAILING 12-MONTH CARD VOLUME (Q3 2026)"
              leftPrefix="$"
              leftValue={225}
              leftSuffix="B"
              leftSub="Processed across ~189,000 restaurant locations (~$1.19M GPV per restaurant)"
              unitCount={60}
              unitShape="card"
              rightEyebrow="FY25 FINTECH TOP LINE"
              rightStat="$5,037M"
              rightSub="81.9% of Toast's entire corporate revenue!"
              rightCutoutSrc="media/nbe/card_cutout.png"
              startFrame={-12}
              slamFrame={14}
              y={184}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: interchange_waterfall (977..2005) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_13_cash_counting.mp4"
            mode="fullbleed"
            kicker="ANATOMY OF A $100 DINNER SWIPE ON TOAST"
            markerNote="Using audited FY2025 ratios ($5,037M rev & $3,891M cost across $195.1B GPV)."
          />
          <ContrastPenTag text="Who actually pockets the $2.58 swipe fee?" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames + S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={81}>
              <SafeKicker label="AUDITED PER-$100 SWIPE WATERFALL (258 BPS → 59 BPS)" tone="red" />
              <MarkerWaterfallChart
                title="Where the $2.58 Fee Goes on Every $100 Card Swipe"
                subtitle="TOAST FY2025 FORM 10-K · $5,037M FINTECH REV − $3,891M RAIL COST = $1,146M GP"
                steps={[
                  { label: "Gross Take", delta: 2.58, displayValue: "$2.58", kind: "start" },
                  { label: "Issuing Banks", delta: -1.58, displayValue: "-$1.58", kind: "negative", isRed: true },
                  { label: "Card Networks", delta: -0.41, displayValue: "-$0.41", kind: "negative", isRed: true },
                  { label: "Toast Net GP", delta: 0.59, displayValue: "$0.59", kind: "total", isRed: true },
                ]}
                x={88}
                y={198}
                width={1120}
                height={660}
                startFrame={-14}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="TOAST NET FINTECH SPREAD" sub="59 bps × $195.1B = $1,146M GP!" accent="red">
                  $0.59
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 940, fy: 540, zoom: 1.01 },
            { frame: S2[3].durationFrames - 6, fx: 980, fy: 540, zoom: 1.03 },
          ]}
        >
          <SafeKicker label="EVERY $100 DINNER BILL · THREE HANDS IN THE TILL" tone="ink" />
          <ThermalReceipt
            header="$100.00 DINNER CHECK AUDIT"
            subHeader="FY25 FORM 10-K RATIO SPLIT"
            items={[
              { label: "Restaurant Nets", price: "$97.42" },
              { label: "Card Banks + Visa/MC", price: "$1.99" },
              { label: "Toast Net Fintech GP", price: "$0.59" },
              { label: "Gross Fintech Take", price: "2.58%" },
            ]}
            circleIndex={2}
            circleStartFrame={8}
            printStartFrame={-45}
            x={116}
            y={204}
            width={580}
            rotationDeg={-1.5}
          />
          <MarkerSplitBar
            title="Inside the $2.58 Gross Payment Fee"
            subtitle="77.2% PASS-THROUGH INTERCHANGE vs. 22.8% TOAST GROSS PROFIT"
            segments={[
              { label: "Card Banks & Networks ($1.99)", value: 77.2, displayValue: "199 BPS" },
              { label: "Toast Net Spread ($0.59)", value: 22.8, displayValue: "59 BPS", isRed: true },
            ]}
            x={760}
            y={284}
            width={1040}
            height={360}
            startFrame={-12}
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_02_pourover_drip.mp4"
            mode="fullbleed"
            kicker="59 BASIS POINTS × $195.1 BILLION OF COFFEE & TACOS"
            markerNote="59 cents per hundred sounds invisible on one order — until 164,000 counters swipe all day."
          />
          <ContrastPenTag text="59 bps compounds into $1,146,000,000 of fintech GP!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames + S2[6].durationFrames + S2[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={85}>
            <SafeKicker label="PENNIES PER SWIPE · BILLIONS AT NATIONAL SCALE" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="FY2025 FINTECH GROSS PROFIT ($0.59 PER $100)"
              leftPrefix="$"
              leftValue={1146}
              leftSuffix="M"
              leftSub="$5,037M Fintech revenue minus $3,891M interchange & processing cost"
              unitCount={64}
              unitShape="coin"
              rightEyebrow="BANK & NETWORK TOLL"
              rightStat="$3,891M"
              rightSub="Passed straight to card-issuing banks & Visa/Mastercard rails"
              rightCutoutSrc="media/nbe/card_cutout.png"
              startFrame={-12}
              slamFrame={16}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: gpv_includes_tips (2005..2733) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_15_dollar_macro.mp4"
            mode="fullbleed"
            kicker="ITEM 7 MD&A · WHAT COUNTS INSIDE 'GROSS PAYMENT VOLUME'?"
            markerNote="Read the exact definition of GPV inside Toast's SEC Form 10-K."
          />
          <ContrastPenTag text="GPV = total dollars swiped — food, tax, AND digital tip!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames + S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={91}>
              <SafeKicker label="THE SMOKING-GUN DEFINITION INSIDE ITEM 7 MD&A" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="SEC FORM 10-K · TOAST, INC. · ITEM 7 (KEY BUSINESS METRICS)"
                filingMeta="GROSS PAYMENT VOLUME (GPV) & FINTECH REVENUE MECHANISM"
                excerptLines={[
                  {
                    text: "Gross Payment Volume (GPV) is defined as the sum of total dollars processed",
                    highlightPhrase: "sum of total dollars processed",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "through the Toast payments network across all live restaurant locations.",
                  },
                  {
                    text: "As our customers process more GPV, we earn higher financial technology revenue.",
                    highlightPhrase: "process more GPV, we earn higher financial technology revenue",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Every digital tip inflates total dollars processed!"
                startFrame={-8}
                x={140}
                y={220}
                width={1620}
                rotationDeg={-0.4}
              />
              <SourceBadge tag="ITEM 7 MD&A" text="CASH TIP JARS GENERATED $0 GPV — DIGITAL TIP BUTTONS EXPAND CARD GPV" left={140} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_07_pastry_case.mp4"
            mode="fullbleed"
            kicker="CASH JAR ($0 FEE) vs. DIGITAL 25% TILE (258 BPS TOLL)"
            markerNote="Replacing glass cash jars with touchscreen tiles pulled billions in tips onto card rails."
          />
          <ContrastPenTag text="Every 25% tap automatically scales up percentage tolls!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={94}>
            <SafeKicker label="HOW DIGITAL TIPS EXPAND THE FEE BASE" tone="ink" />
            <MarkerFlowDiagram
              title="Cash Tip Jar vs. Touchscreen Tip Prompt"
              subtitle="ILLUSTRATIVE FEE SCALING WHEN TIPS MOVE FROM COINS TO CARD GPV"
              layout="horizontal"
              nodes={[
                { id: "t1", label: "MEAL + TAX", sub: "$100.00 TAB" },
                { id: "t2", label: "+20% SCREEN TIP", sub: "+$20.00 CARD", isRed: true },
                { id: "t3", label: "TOTAL GPV", sub: "$120.00 SWIPE" },
                { id: "t4", label: "RAIL TOLL +20%", sub: "$3.10 GROSS", isRed: true },
              ]}
              edges={[
                { from: "t1", to: "t2", label: "SWIVEL" },
                { from: "t2", to: "t3", label: "SUMMED" },
                { from: "t3", to: "t4", label: "2.58%", isRed: true },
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

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={95}>
            <SafeKicker label="ALIGNED INCENTIVES BEHIND THE GLASS" tone="light" />
            <ThermalReceipt
              header="GPV FEE SCALING PROOF"
              subHeader="ILLUSTRATIVE $100 CHECK + 20% TIP"
              items={[
                { label: "No-Tip Card Fee (2.58%)", price: "$2.58" },
                { label: "With $20 Cash Jar Tip", price: "$2.58" },
                { label: "With $20 Screen Tip ($120)", price: "$3.10" },
                { label: "Extra Percentage Toll", price: "+20.0%" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={160}
              y={210}
              width={630}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="ITEM 7 GPV MECHANISM"
              text="TIPS FEED GPV"
              subLabel="BIGGER DIGITAL TIPS = BIGGER CARD TOLLS"
              startFrame={8}
              x={940}
              y={390}
              width={790}
              rotationDeg={-4}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
