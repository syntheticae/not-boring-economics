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
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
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

const CH04 = getEp17Chapter("ch04");
const B1 = getBeat(CH04, "default_nudge_math"); // 0..1167 (1167f)
const B2 = getBeat(CH04, "owner_wage_subsidy"); // 1167..2266 (1099f)
const B3 = getBeat(CH04, "ninety_nine_cent_revolt"); // 2266..3086 (820f)

const S1 = sliceSubShots(B1, 140); // 9 shots: [130x6, 129x3]
const S2 = sliceSubShots(B2, 140); // 8 shots: [138x3, 137x5]
const S3 = sliceSubShots(B3, 140); // 6 shots: [137x4, 136x2]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](130, broll_02_pourover_drip) + S1[4](130, broll_15_dollar_macro) + S1[7](129, broll_03_espresso_shot)
 * + S2[0](138, broll_01_cafe_barista) + S2[4](137, broll_08_bakery_counter)
 * + S3[0](137, broll_18_takeout_bags) + S3[3](137, broll_16_cafe_cup_table)
 * = 938f (30.4% of 3086f).
 */
export const brollDurationFrames = 938;

export const Ep17Ch04ChoiceArchitectureAndWages: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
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
          { startFrame: 1151, endFrame: 1167, fadeFrames: 5 },
          { startFrame: 2250, endFrame: 2266, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: default_nudge_math (0..1167) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_02_pourover_drip.mp4"
            mode="fullbleed"
            kicker="CHAPTER 04 · ILLUSTRATIVE $5.00 COFFEE & CHOICE ARCHITECTURE"
            markerNote="Ten years ago: a $5 paper bill and a 25-cent quarter dropped into a glass jar."
          />
          <ContrastPenTag text="Card networks collected 0.0% of that glass tip jar!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={101}>
            <SafeKicker label="2014 GLASS TIP JAR vs. 2025 SWIVEL TOUCHSCREEN" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep17/tip_jar_cutout.png"
              backgroundWord="0% FEE"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={430}
            />
            <div style={{ position: "absolute", right: 88, top: 274 }}>
              <HeroMetricCard tag="OLD CASH JAR PROCESSOR CUT" sub="Loose coins bypassed card rails 100%!" accent="light">
                $0.00
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames + S1[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={102}>
              <SafeKicker label="AMERICAN ECONOMIC JOURNAL: APPLIED ECONOMICS (2014)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="AEJ: APPLIED ECONOMICS · VOL. 6, NO. 3, PP. 1–19 (JULY 2014)"
                filingMeta="KAREEM HAGGAG & GIOVANNI PACI · 'DEFAULT TIPS' · 13M+ NYC TAXI RIDES"
                excerptLines={[
                  {
                    text: "Analyzing over 13 million New York City taxi credit-card touchscreen trips,",
                  },
                  {
                    text: "displaying higher default percentage suggestions increased average tip amounts",
                    highlightPhrase: "higher default percentage suggestions increased average tip amounts",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "by more than 10 percent through pure choice-architecture anchoring.",
                    highlightPhrase: "more than 10 percent",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Preset buttons rewire what feels 'normal' in 1 second!"
                startFrame={-8}
                x={140}
                y={220}
                width={1620}
                rotationDeg={-0.5}
              />
              <SourceBadge tag="DOI" text="10.1257/APP.6.3.1 · EMPIRICAL DEFAULT-OPTION ANCHORING PROOF" left={140} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_15_dollar_macro.mp4"
            mode="fullbleed"
            kicker="ILLUSTRATIVE $5.00 ICED COFFEE + 25% DEFAULT TILE"
            markerNote="Tap 25% in a rush: +$1.25 added instantly — card swipe jumps from $5.00 to $6.25."
          />
          <ContrastPenTag text="+25% card volume without brewing one extra drop!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames + S1[6].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: 88, top: 158 }}>
            <PriceTagFlipCompare
              leftTagLabel="OLD COUNTER CHECKOUT"
              leftItemTitle="ICED COFFEE + CASH JAR"
              leftBaseYear="$5.00"
              leftEndYear="+$0.25"
              leftDelta="$5.00 CARD"
              leftEquivLine="Card processor sees $5.00 (or $0 cash)"
              leftNote="Loose-change jar sits completely off the payment rail"
              gapRatio="+25% GPV"
              gapLabel="SAME CUP"
              rightTagLabel="SWIVEL SCREEN DEFAULT"
              rightItemTitle="ICED COFFEE + 25% TILE"
              rightBaseYear="$5.00"
              rightEndYear="+$1.25"
              rightDelta="$6.25 SWIPE"
              rightEquivLine="+25% higher Gross Payment Volume instantly"
              rightNote="Percentage fees clip the $5.00 coffee AND the $1.25 tip"
              rightFooterNote="Illustrative order · Haggag & Paci (2014) default effect"
              sourceLabel="ILLUSTRATIVE $5.00 ORDER · TOAST FY25 10-K GPV DEFINITION + AEJ (2014)"
              startFrame={-10}
              width={1744}
              playSfx={false}
            />
          </div>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_03_espresso_shot.mp4"
            mode="fullbleed"
            kicker="WAIT — OWNERS CONTROL THEIR OWN TABLET SETTINGS!"
            markerNote="Card fees clip ~2.6% off every tip too — so why don't cafe owners turn the prompt off?"
          />
          <ContrastPenTag text="Follow the hidden restaurant payroll math →" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={107}>
            <SafeKicker label="THE CAFE OWNER'S PUZZLE" tone="red" />
            <ThermalReceipt
              header="ADMIN SETTINGS REALITY"
              subHeader="WHO SETS THE 25% BUTTON?"
              items={[
                { label: "Can Owner Disable Tips?", price: "YES (1 CLICK)" },
                { label: "Card Fee on Tips", price: "~2.58%" },
                { label: "Do Cafes Keep It On?", price: "ALMOST ALL" },
                { label: "Hidden Reason", price: "PAYROLL" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              x={160}
              y={210}
              width={630}
              rotationDeg={-1.5}
            />
            <div style={{ position: "absolute", right: 110, top: 276 }}>
              <HeroMetricCard tag="FEDERAL TIPPED CASH FLOOR" sub="Frozen under U.S. DOL rules since 1991!" accent="red">
                $2.13/HR
              </HeroMetricCard>
            </div>
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: owner_wage_subsidy (1167..2266) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_01_cafe_barista.mp4"
            mode="fullbleed"
            kicker="MENU-BOARD STICKER SHOCK vs. CHECKOUT TIP SHIFTING"
            markerNote="Printing $6.25 for a plain iced coffee on the wall sign scares commuters next door."
          />
          <ContrastPenTag text="Keep the wall menu at $5.00 — shift payroll to the screen!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames + S2[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={112}>
              <SafeKicker label="U.S. DEPARTMENT OF LABOR WAGE BASELINE & CAFE PAYROLL MATH" tone="ink" />
              <MarkerChart
                title="How Checkout Tips Subsidize Barista Hourly Pay"
                subtitle="U.S. DOL FEDERAL TIPPED FLOOR ($2.13/HR SINCE 1991) vs. ILLUSTRATIVE CAFE RECRUITING PAY"
                data={[
                  { label: "1991 DOL Tipped", value: 2.13, displayValue: "$2.13/HR" },
                  { label: "Federal Min", value: 7.25, displayValue: "$7.25/HR" },
                  { label: "Cafe Base Pay", value: 16.5, displayValue: "$16.50/HR" },
                  { label: "With Screen Tips", value: 24.0, displayValue: "$24.00/HR", isRed: true },
                ]}
                maxValue={28}
                x={88}
                y={198}
                width={1080}
                height={660}
                startFrame={-28}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="JOB-POSTING HEADLINE PAY" sub="'Up to $24/hr including digital tips!'" accent="ink">
                  $24/HR
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={114}>
            <SafeKicker label="DRIP PRICING AT THE ESPRESSO COUNTER" tone="red" />
            <MarkerSplitBar
              title="What the Wall Sign Shows vs. What You Actually Pay"
              subtitle="ILLUSTRATIVE $6.25 TOTAL OUT-OF-POCKET SPLIT INTO TWO PSYCHOLOGICAL STEPS"
              segments={[
                { label: "Wall Menu Price ($5.00)", value: 80, displayValue: "$5.00 MENU" },
                { label: "Checkout Tip Screen (+$1.25)", value: 20, displayValue: "+$1.25 TIP", isRed: true },
              ]}
              x={120}
              y={272}
              width={1680}
              height={380}
              startFrame={-12}
            />
            <SourceBadge dark tag="WIN-WIN FOR INSIDERS" text="OWNER PROTECTS MENU TRAFFIC · STAFF GETS RAISE · TOAST GROWS GPV" left={120} bottom={72} />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_08_bakery_counter.mp4"
            mode="fullbleed"
            kicker="OFF-MENU WAGE SUBSIDY · ZERO MENU REPRINT NEEDED"
            markerNote="Owners hire baristas without hiking wall prices — customers absorb the awkwardness."
          />
          <ContrastPenTag text="Every party behind the counter wins when 25% stays on!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames + S2[6].durationFrames + S2[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={116}>
            <SafeKicker label="WHY NOBODY BEHIND THE COUNTER SWITCHES IT OFF" tone="red" />
            <MarkerFlowDiagram
              title="The Three-Way Countertop Incentive Lock"
              subtitle="WHY 20%–30% TIP TILES STAY SWITCHED ON ACROSS AMERICA"
              layout="horizontal"
              nodes={[
                { id: "w1", label: "$5.00 WALL SIGN", sub: "LOW STICKER" },
                { id: "w2", label: "25% SWIVEL", sub: "+$1.25 NUDGE", isRed: true },
                { id: "w3", label: "CAFE + STAFF", sub: "$24/HR PAY" },
                { id: "w4", label: "TOAST + BANKS", sub: "HIGHER GPV", isRed: true },
              ]}
              edges={[
                { from: "w1", to: "w2", label: "ORDER" },
                { from: "w2", to: "w3", label: "WAGES" },
                { from: "w3", to: "w4", label: "258 BPS", isRed: true },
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

      {/* ==================== BEAT 3: ninety_nine_cent_revolt (2266..3086) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_18_takeout_bags.mp4"
            mode="fullbleed"
            kicker="SUMMER 2024 · THE $0.99 ONLINE FEE BACKLASH"
            markerNote="Toast tested a visible $0.99 consumer fee on online orders over $10 — and diners revolted."
          />
          <ContrastPenTag text="Visible $0.99 fee sparked outrage — killed within weeks!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames + S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={122}>
              <SafeKicker label="VISIBLE FEE REVOLT vs. INVISIBLE PERCENTAGE TOLL" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="INVISIBLE 2.58% MERCHANT SWIPE TOLL (FY25 10-K)"
                leftPrefix="$"
                leftValue={5037}
                leftSuffix="M"
                leftSub="Collected quietly inside restaurant settlement payouts — zero buyer line item!"
                unitCount={64}
                unitShape="coin"
                rightEyebrow="VISIBLE $0.99 BUYER FEE"
                rightStat="KILLED"
                rightSub="Summer 2024 backlash forced Toast to scrap the visible fee in weeks"
                rightCutoutSrc="media/ep17/pos_tip_screen_cutout.png"
                startFrame={-12}
                slamFrame={14}
                y={184}
                height={760}
              />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_16_cafe_cup_table.mp4"
            mode="fullbleed"
            kicker="TAX SALIENCE LESSON · HIDE THE TOLL INSIDE THE RAIL"
            markerNote="Consumers fight a 99-cent receipt line tooth and nail — yet never see a 258-bps rail cut."
          />
          <ContrastPenTag text="Invisible percentage rails collect $5.04B without protest!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames + S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={125}>
            <SafeKicker label="SALIENCE ECONOMICS · VISIBLE LINE ITEM vs. EMBEDDED SPREAD" tone="ink" />
            <ThermalReceipt
              header="FEE SALIENCE EXPERIMENT"
              subHeader="COMPANY RELEASES (2024) + FY25 10-K"
              items={[
                { label: "Visible $0.99 Online Fee", price: "REVOLT" },
                { label: "Status by July 2024", price: "SCRAPPED" },
                { label: "Embedded 2.58% Card Rail", price: "$5,037M" },
                { label: "Customer Protests", price: "ZERO" },
              ]}
              strikeIndex={0}
              strikeStartFrame={8}
              circleIndex={2}
              circleStartFrame={16}
              printStartFrame={-45}
              x={150}
              y={210}
              width={640}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="BEHAVIORAL TAX SALIENCE"
              text="INVISIBLE TOLL"
              subLabel="$5.04B COLLECTED BEHIND THE RECEIPT"
              startFrame={10}
              x={940}
              y={390}
              width={790}
              rotationDeg={-4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
