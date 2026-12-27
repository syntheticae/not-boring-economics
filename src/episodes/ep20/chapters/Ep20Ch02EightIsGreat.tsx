import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep20Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp20Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp20Chapter("ch02");
const B1 = getBeat(CH02, "goodharts_law_quota"); // 0..976 (976f)
const B2 = getBeat(CH02, "fake_account_receipt"); // 976..2121 (1145f)
const B3 = getBeat(CH02, "fees_vs_fines_ratio"); // 2121..3237 (1116f)

const S1 = sliceSubShots(B1, 140); // 7 shots: [140, 140, 140, 139, 139, 139, 139]
const S2 = sliceSubShots(B2, 130); // 9 shots: [128, 128, 127, 127, 127, 127, 127, 127, 127]
const S3 = sliceSubShots(B3, 140); // 8 shots: [140, 140, 140, 140, 139, 139, 139, 139]

/**
 * 9 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](140, broll_13) + S1[3](139, broll_15) + S1[6](139, broll_04)
 * + S2[1](128, broll_17) + S2[3](127, broll_05) + S2[6](127, broll_14)
 * + S3[0](140, broll_16) + S3[3](140, broll_07) + S3[6](139, broll_10)
 * = 1219f (37.7% of 3237f).
 */
export const brollDurationFrames = 1219;

export const Ep20Ch02EightIsGreat: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: goodharts_law_quota (0..976) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · THE 'EIGHT IS GREAT' MACHINE"
          badgeText="8 PRODUCTS / HOME"
          badgeSub="Checking, savings, debit, credit, mortgage, auto, wealth — eight per household."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="CROSS-SELL QUOTA"
            sublabel="8 accounts per family!"
            position="top-right"
            startFrame={10}
            durationFrames={116}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={211}>
            <SafeKicker label="GOODHART'S LAW · INCENTIVE CHAIN" tone="red" />
            <MarkerFlowDiagram
              title="How a Cross-Sell Slogan Mutated Into Fraud"
              subtitle="CHARLES GOODHART (1975): WHEN A MEASURE BECOMES A TARGET, IT CEASES TO BE A GOOD MEASURE"
              layout="horizontal"
              nodes={[
                { id: "n1", label: "8 IS GREAT", sub: "Target: 8 products/home" },
                { id: "n2", label: "DAILY QUOTA", sub: "Hit numbers or get fired" },
                { id: "n3", label: "3.5M PHANTOM", sub: "Pin-less fake accounts", isRed: true },
                { id: "n4", label: "$1.95T CAP", sub: "7.3-yr Fed freeze", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "Pressure" },
                { from: "n2", to: "n3", label: "Gaming", isRed: true },
                { from: "n3", to: "n4", label: "Backfire", isRed: true },
              ]}
              x={88}
              y={192}
              width={1744}
              height={660}
              startFrame={-36}
            />
            <SourceBadge tag="MECHANISM" text="U.S. average was < 3 products per household" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={212}>
            <SafeKicker label="THE RETAIL QUOTA REALITY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                When a Measure Becomes a{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Survival Quota,</span>
                </RedPenWrap>{" "}
                People Game It.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Branch staff faced hourly check-ins — miss the target and risk losing your job!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="HOUSEHOLD PRODUCTS · AVG VS. QUOTA"
                fromValue="3 AVG / HOME"
                toValue="8 QUOTA"
                flipFrame={18}
                flipDuration={14}
                tone="red"
                width={500}
                fontSize={64}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/rubber_stamp_cutout.png"
              tag="PRESSURE COOKER"
              caption="Fake emails, unauthorized credit cards, and temporary $1 transfers hit daily targets."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="BOARDROOM QUOTAS VS. BRANCH REALITY"
          badgeText="DAILY SCORECARDS"
          badgeSub="Regional managers ranked branches every afternoon on new account openings."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={214}>
            <SafeKicker label="PRIMARY EVIDENCE · INDEPENDENT BOARD REPORT" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="WELLS FARGO INDEPENDENT DIRECTORS REPORT · CFPB"
              filingMeta="APRIL 2017 BOARD INVESTIGATION & AUGUST 2017 EXPANDED REVIEW"
              excerptLines={[
                {
                  text: "Expanded third-party review identified approximately 3.5 million",
                  highlightPhrase: "approximately 3.5 million",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "potentially unauthorized deposit and credit-card accounts opened",
                  highlightPhrase: "potentially unauthorized",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "between January 2009 and September 2016 under sales-goal pressure.",
                },
              ]}
              marginNote="Up from 2.0M in the 2016 filing!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="PRIMARY SOURCE" text="Wells Fargo Sales Practices Investigation Report (2017)" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={215}>
            <SafeKicker label="THE INTERNAL CLEANUP · 2011–2016" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Wells Fargo Fired 5,300 Front-Line Staff — While Keeping the Quota.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Removing the tellers without removing the target just restarted the cycle!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 226 }}>
              <HeroMetricCard tag="EMPLOYEES TERMINATED" sub="Low-level branch staff (2011–2016)" accent="ink" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color={NBE_COLORS.red}>
                  <span>5,300</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/gavel_cutout.png"
              tag="GOVERNANCE FAILURE"
              caption="Regulators cited systemic incentive breakdown — not 'a few bad apples.'"
              left={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_04.mp4"
          mode="fullbleed"
          kicker="NOW CHECK THE ACTUAL DOLLAR PAYOFF"
          badgeText="HOW MUCH DID IT EARN?"
          badgeSub="Open the consumer fee refund receipt — the dollar sum is tiny."
        />
      </Sequence>

      {/* ==================== BEAT 2: fake_account_receipt (976..2121) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={220}>
              <SafeKicker label="THE PHANTOM FEE RECEIPT · CFPB AUDIT" tone="red" />
              <ThermalReceipt
                header="WELLS FARGO PHANTOM FEE AUDIT"
                subHeader="CFPB & STANFORD CLOSER LOOK SERIES"
                items={[
                  { label: "INITIAL FEE REFUNDS (2016)", price: "$2.6M" },
                  { label: "EXPANDED FEE REFUNDS (2017)", price: "$6.1M" },
                  { label: "AVG FEE PER AFFECTED ACCOUNT", price: "~$25" },
                  { label: "WELLS FARGO FY16 NET INCOME", price: "$21.9B" },
                  { label: "SHARE OF ONE DAY'S PROFIT", price: "< 1 HOUR" },
                ]}
                circleIndex={0}
                circleStartFrame={8}
                printStartFrame={-45}
                x={88}
                y={204}
                width={800}
                rotationDeg={-1.2}
                footer="SOURCE: CFPB CONSENT ORDER (2016) · STANFORD GSB"
              />
              <div style={{ position: "absolute", right: 88, top: 232 }}>
                <HeroMetricCard tag="INITIAL REFUNDED FEES" sub="Across ~3.5M fake accounts" accent="red" width={490}>
                  <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                    <span>$2.6M</span>
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <SourceBadge tag="STANFORD GSB" text="Total fee gain < $6M vs $88B+ annual bank revenue" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_17.mp4"
          mode="fullbleed"
          kicker="DUMMY EMAILS & TEMPORARY TRANSFERS"
          badgeText="ZERO REAL DEMAND"
          badgeSub="Fake accounts sat empty or held $1 moved from a customer's real checking account."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={222}>
            <SafeKicker label="THE UNAUTHORIZED CARD ANATOMY" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/card_cutout.png"
              noteColor="#FAFAF7"
              arrowColor={NBE_COLORS.red}
              callouts={[
                { fromX: 430, fromY: 420, toX: 640, toY: 465, label: "Opened without consent", noteX: 92, noteY: 345, startFrame: 6 },
                { fromX: 1470, fromY: 425, toX: 1270, toY: 470, label: "Avg ~$25 junk fee!", noteX: 1310, noteY: 345, startFrame: 12 },
              ]}
              x={620}
              y={290}
              cutoutWidth={680}
              rotationDeg={-3}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <SourceBadge tag="CFPB (2016)" text="565,000+ unauthorized credit card applications filed" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="THE BILLION-DOLLAR FINE WAVE BEGINS"
          badgeText="$185M → $7.9B+"
          badgeSub="What looked like a $185M slap on the wrist snowballed across four agencies."
        >
          <BrollFloatingStatChartNBE
            title="ESCALATING PENALTIES"
            unitLabel="USD MILLIONS"
            bars={[
              { label: "2016 CFPB/OCC", value: 185, displayValue: "$185M" },
              { label: "2018 CFPB/OCC", value: 1000, displayValue: "$1.0B" },
              { label: "2020 DOJ/SEC", value: 3000, displayValue: "$3.0B", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S2[4]: BEAT 2 MIDPOINT (~50% of Ch02) — MarkerWaterfallChart of Fines Escalation! */}
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={224}>
              <SafeKicker label="THE REGULATORY FINE WATERFALL (2016–2022)" tone="red" />
              <MarkerWaterfallChart
                title="How $2.6M in Fake Fees Snowballed Into $7.9B in Cash Penalties"
                subtitle="MAJOR FEDERAL ENFORCEMENT SETTLEMENTS (USD BILLIONS) — BEFORE THE ASSET CAP"
                steps={[
                  { label: "2016 CFPB", delta: 0.185, displayValue: "+$0.19B", kind: "start" },
                  { label: "2018 OCC", delta: 1.0, displayValue: "+$1.00B", kind: "positive" },
                  { label: "2020 DOJ/SEC", delta: 3.0, displayValue: "+$3.00B", kind: "positive" },
                  { label: "2022 CFPB", delta: 3.7, displayValue: "+$3.70B", kind: "positive" },
                  { label: "TOTAL FINES", delta: 7.885, displayValue: "$7.89B", kind: "total", isRed: true },
                ]}
                x={88}
                y={192}
                width={1744}
                height={660}
                startFrame={-36}
              />
              <SourceBadge tag="ENFORCEMENT" text="CFPB (2016, 2018, 2022) · DOJ & SEC (2020)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={225}>
            <SafeKicker label="CASH FINES WERE ONLY THE WARMUP" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 960 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                A $20B-a-Year Bank Can Absorb Cash Fines.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Write a check, take a one-time charge, move on — until the Fed changed the weapon!
              </div>
            </div>
            <ThermalReceipt
              header="CASH FINES VS. ANNUAL PROFIT"
              subHeader="WHY FINES ALONE DON'T STOP MEGABANKS"
              items={[
                { label: "2016–2022 MAJOR FINES", price: "$7.89B" },
                { label: "WFC 2017 ANNUAL PROFIT", price: "$22.18B" },
                { label: "FINE AS % OF 7-YR PROFIT", price: "~6.5%" },
              ]}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-40}
              x={1120}
              y={224}
              width={712}
              rotationDeg={1.2}
              footer="SOURCE: WFC FORM 10-K · DOJ / CFPB"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_14.mp4"
          mode="fullbleed"
          kicker="DOJ & SEC · FEBRUARY 2020 SETTLEMENT"
          badgeText="$3.0B CRIMINAL & CIVIL"
          badgeSub="Wells Fargo admitted collecting millions of fake accounts across over a decade."
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={88}
            y={758}
            width={560}
            height={78}
            startFrame={8}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={227}>
            <SafeKicker label="PRIMARY RECORD · U.S. DEPARTMENT OF JUSTICE" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="U.S. DEPARTMENT OF JUSTICE · PRESS RELEASE 20-217"
              filingMeta="FEBRUARY 21, 2020 · DEFERRED PROSECUTION AGREEMENT"
              excerptLines={[
                {
                  text: "Wells Fargo agreed to pay $3 billion to resolve potential criminal",
                  highlightPhrase: "$3 billion",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "and civil liability stemming from 2002–2016 cross-sell sales practices",
                  highlightPhrase: "2002–2016 cross-sell sales practices",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "that pressured employees to meet unrealistic volume targets.",
                },
              ]}
              marginNote="14 years of quota distortion!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="DOJ (2020)" text="justice.gov/opa/pr/wells-fargo-agrees-pay-3-billion" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={228}>
            <SafeKicker label="THE ASYMMETRY SCORECARD" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                $2.6 Million In.{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>$7.9 Billion</span>
                </RedPenWrap>{" "}
                Out — Before Growth Even Froze.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Now compare those cash penalties to what Janet Yellen dropped on her final day!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/vault_clamp_cutout.png"
              tag="FEB 2, 2018 · YELLEN'S FINAL DAY"
              caption="Fed Chair Janet Yellen signed the unprecedented $1.95T growth freeze."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: fees_vs_fines_ratio (2121..3237) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_16.mp4"
          mode="fullbleed"
          kicker="WHY CASH FINES FAILED TO CHANGE BEHAVIOR"
          badgeText="COST OF DOING BUSINESS?"
          badgeSub="Wall Street treats one-off cash fines as temporary bruises. A cap hits compounding."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={231}>
            <SafeKicker label="FEES COLLECTED VS. CASH FINES PAID" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="INITIAL FAKE ACCOUNT FEES"
              leftValue={2.6}
              leftPrefix="$"
              leftSuffix="M"
              leftDecimals={1}
              leftSub="CFPB initial consumer refund figure"
              unitCount={25}
              unitShape="coin"
              rightEyebrow="MAJOR FEDERAL CASH FINES"
              rightStat="$7.89B"
              rightSub="Over 3,000× the fake fees — still tiny next to the cap!"
              rightCutoutSrc="media/nbe/gavel_cutout.png"
              startFrame={-18}
              slamFrame={10}
              x={88}
              y={184}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={232}>
            <SafeKicker label="THE MULTIPLIER THAT BROKE THE MODEL" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Cash Fines Hit One Quarter. An Asset Cap Hits{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Every Year.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Every quarter under the cap erased compounding that rivals kept forever!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="ONE-OFF FINES VS. 7-YR PROFIT GAP"
                fromValue="$7.9B FINES"
                toValue="$172B GAP"
                flipFrame={18}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={64}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/deposit_stack_cutout.png"
              tag="COMPOUNDING PENALTY"
              caption="Lost balance-sheet growth cost 20× more than every government fine combined."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="THE FINANCIAL DISTRICT REALIZED WHAT HAPPENED"
          badgeText="UNPRECEDENTED WEAPON"
          badgeSub="Instead of another fine, the Fed bolted a steel roof onto Wells Fargo's balance sheet."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/vault_clamp_cutout.png"
            label="NUCLEAR OPTION"
            sublabel="Hard $1.95T wall!"
            position="top-right"
            startFrame={10}
            durationFrames={116}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S3[4]: ~75% sampled still — MarkerChart comparing Fines vs Compliance vs Foregone Profit */}
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={234}>
              <SafeKicker label="THE TRUE COST STACK · CASH VS. COMPOUNDING" tone="red" />
              <MarkerChart
                title="Fines Were Pocket Change Next to the Asset Cap"
                subtitle="DIRECT PENALTIES VS. 2018–2024 CUMULATIVE PROFIT GAP BEHIND UNCAPPED RIVALS ($B)"
                data={[
                  { label: "Fake Fees", value: 0.003, displayValue: "$2.6M" },
                  { label: "Cash Fines", value: 7.9, displayValue: "$7.9B" },
                  { label: "vs. BofA Gap", value: 66.1, displayValue: "$66.1B" },
                  { label: "vs. JPM Gap", value: 171.9, displayValue: "$171.9B", isRed: true },
                ]}
                x={88}
                y={192}
                width={1744}
                height={660}
                startFrame={-36}
              />
              <SourceBadge tag="SEC 10-K" text="Cumulative 2018–2024 Net Income: WFC $120.1B vs BAC $186.3B vs JPM $292.1B" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={235}>
            <SafeKicker label="FEBRUARY 2, 2018 · THE FLOOR DROPS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                One Sentence Turned a Mega-Bank Into a Frozen Statue.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                How does an &ldquo;asset cap&rdquo; force a bank to reject customer cash?
              </div>
            </div>
            <ForensicStamp
              topLabel="FEDERAL RESERVE · FEB 2, 2018"
              text="ASSET CAP"
              subLabel="MAX CONSOLIDATED ASSETS: $1.95 TRILLION"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.red}
            />
            <CutoutSpecimenStrip
              src="media/ep20/marble_bank_cutout.png"
              tag="CHAPTER 03 · ACCOUNTING MECHANICS"
              caption="Next: the 10-second balance-sheet identity that turned an asset cap into a deposit wall."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="OPENING THE BALANCE-SHEET T-ACCOUNT"
          badgeText="ASSETS = LIABILITIES + EQUITY"
          badgeSub="Every $1 of cash you deposit adds $1 straight to the bank's asset total."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={237}>
            <SafeKicker label="THE HYDRAULIC CLAMP LOCKS SHUT" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep20/vault_clamp_cutout.png"
              callouts={[
                { fromX: 460, fromY: 410, toX: 675, toY: 460, label: "Hard $1.95T roof", noteX: 110, noteY: 340, startFrame: 6 },
                { fromX: 1450, fromY: 430, toX: 1240, toY: 470, label: "2018–2025 lock", noteX: 1310, noteY: 340, startFrame: 12 },
              ]}
              x={640}
              y={230}
              cutoutWidth={640}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <SourceBadge tag="NEXT · CH03" text="Why an asset cap is secretly a deposit cap" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
