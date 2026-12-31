import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep08Ui";
import { buildBeatSfx, getBeat, getEp08Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp08Chapter("ch02");
const B1 = getBeat(CH02, "reconciler_bet"); // 0..977
const B2 = getBeat(CH02, "spacex_footnote"); // 977..2083
const B3 = getBeat(CH02, "q2_whiplash"); // 2083..2843

const S1 = sliceSubShots(B1, 145); // [140, 140, 140, 140, 139, 139, 139]
const S2 = sliceSubShots(B2, 145); // [139, 139, 138, 138, 138, 138, 138, 138]
const S3 = sliceSubShots(B3, 145); // [127, 127, 127, 127, 126, 126]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](140) + S1[4](139) = 279
 * B2: S2[0](139) + S2[3](138) + S2[6](138) = 415
 * B3: S3[0](127) + S3[3](127) = 254
 * Total = 948f (33.3% of 2843f).
 */
export const brollDurationFrames = 948;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep08Ch02PaperProfitMirage: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 32, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 24, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 22 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B2.startFrame + S2[1].startFrame + 20, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 940, endFrame: 958, fadeFrames: 5 },
          { startFrame: 2045, endFrame: 2064, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: reconciler_bet (0..977) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_08_audit_desk.mp4"
          mode="fullbleed"
          kicker="CHAPTER 02 · THE $127B PAPER MIRAGE"
          markerNote="The illusion that fooled half the headlines."
        />
      </Sequence>

      {/* EP08 INNOVATION BET (Isolated Hero Still @ frame 140 + 100 = 240) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={42}>
              <SafeKicker label="GAAP INCOME VS. OPERATING CASH · 9M 2026" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 150, top: 195 }}>
                <PaperVsCashReconciler startFrame={0} stampFrame={56} />
              </div>
              <SourceBadge tag="Q3 2026 10-Q" text="Consolidated Statements of Income & Cash Flows" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Second beat of Innovation Bet: locked settled state with spotlight on -$126.8B & -$4.8B */}
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={43}>
            <SafeKicker label="63% NON-CASH ADJUSTMENT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 150, top: 195 }}>
              <PaperVsCashReconciler startFrame={-70} stampFrame={-10} />
            </div>
            <ContrastPenTag text="63% never touched a bank account!" right={96} top={112} tone="red" fontSize={40} />
            <SourceBadge tag="SEC EDGAR" text="Less: Gain on debt & equity securities (-$126,755M)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={44}>
            <SafeKicker label="CASH FLOW STATEMENT · LINE 05" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="CASH RECONCILIATION"
              subHeader="9M 2026 · IN $ BILLIONS"
              footer="PAPER GAIN REMOVED LINE BY LINE"
              framesPerLine={1}
              items={[
                { label: "GAAP Net Income", price: "$201.2B" },
                { label: "Non-Cash Equity Gain", price: "-$126.8B" },
                { label: "Depreciation & Other", price: "+$52.7B" },
                { label: "Operating Cash Flow", price: "$127.1B" },
                { label: "Less: CapEx (PP&E)", price: "-$132.0B" },
                { label: "REAL FREE CASH FLOW", price: "-$4.8B" },
              ]}
              circleIndex={5}
              circleStartFrame={16}
              x={140}
              y={205}
              width={690}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", left: 960, top: 265 }}>
              <HeroMetricCard tag="PAPER SHARE OF PROFIT" sub="Backed out as non-cash" accent="red" width={500}>
                63.0%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CASH FLOW STMT" text="GOOGL Q3 2026 10-Q, p. 8" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_05_cash_fan.mp4"
          mode="fullbleed"
          kicker="PAPER VS. GREENBACKS"
          markerNote="You can't wire paper gains to utilities."
          badgeText="$0 CASH"
          badgeSub="From $126.8B markup"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={46}>
            <SafeKicker label="PROFIT COMPOSITION" tone="ink" left={88} top={112} />
            <MarkerSplitBar
              title="Headline Profit vs. Cash Reality (9M 2026)"
              subtitle="$126.8B non-cash equity markup vs. $74.4B remaining GAAP net income"
              segments={[
                { label: "Non-Cash Equity Markup", value: 126.8, displayValue: "$126.8B", isRed: true },
                { label: "Remaining Net Income", value: 74.4, displayValue: "$74.4B" },
              ]}
              x={88}
              y={230}
              width={1180}
              height={470}
            />
            <ForensicStamp
              topLabel="FORENSIC FILTER"
              text="NON-CASH"
              subLabel="Stripped straight out on Page 8"
              x={1310}
              y={330}
              width={500}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="TRACK 1 · 10-Q" text="Alphabet Q3 2026 Form 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={47}>
            <SafeKicker label="THE $127B QUESTION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 245, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.12 }}>
                Where did{" "}
                <span style={{ display: "inline-block", margin: "0 16px" }}>
                  <RedPenWrap mode="circle" startFrame={6} padX={14} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>$127.3B</span>
                  </RedPenWrap>
                </span>{" "}
                of paper gains come from?
              </div>
            </div>
            <ForensicStamp
              topLabel="OPEN FOOTNOTE"
              text="NOTE 3 · SPACEX"
              subLabel="Buried under Marketable Securities"
              x={110}
              y={525}
              width={660}
              startFrame={4}
              rotationDeg={-2.2}
            />
            <div style={{ position: "absolute", left: 1220, top: 500 }}>
              <HeroMetricCard tag="RESTRICTED EQUITY" sub="Subject to short-term sale lock" accent="red" width={520} startFrame={4}>
                $75.2B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NEXT · NOTE 3" text="Q3 2026 10-Q Marketable Securities" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: spacex_footnote (977..2083) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_09_boardroom_audit.mp4"
          mode="fullbleed"
          kicker="OPEN NOTE 3 · FORM 10-Q"
          markerNote="Buried inside Marketable Securities."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={52}>
              <SafeKicker label="PRIMARY FILING DISCLOSURE · NOTE 3" tone="red" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="ALPHABET INC. · Q3 2026 FORM 10-Q · NOTE 3"
                filingMeta="Marketable & Non-Marketable Equity Securities · Filed Oct 29, 2026"
                excerptLines={[
                  {
                    text: "Includes $75.2 billion of SpaceX shares subject to short-term restrictions on the ability to sell.",
                    highlightPhrase: "$75.2 billion of SpaceX shares",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                  {
                    text: "Non-marketable equity securities reached $135.2 billion — including $88.8 billion in cumulative upward adjustments over $48.6 billion original cost.",
                    highlightPhrase: "$88.8 billion in cumulative upward adjustments",
                    highlightColor: "red",
                    highlightFrame: 44,
                  },
                ]}
                marginNote="Locked stock — can't pay chip bills!"
                x={140}
                y={245}
                width={1600}
                rotationDeg={-0.8}
              />
              <SourceBadge tag="SEC EDGAR · NOTE 3" text="Accession 0001652044-26-000084" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={53}>
            <SafeKicker label="RESTRICTED LIQUIDITY TRAP" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="CASH & SECURITIES AUDIT"
              subHeader="AS OF SEP 30, 2026 (NOTE 3)"
              footer="NOT ALL $265B IS FREE CASH"
              framesPerLine={1}
              items={[
                { label: "Total Cash & Mkt. Sec.", price: "$265.1B" },
                { label: "Marketable Securities", price: "$208.8B" },
                { label: "Restricted SpaceX Stock", price: "$75.2B" },
                { label: "Private Stakes (Carrying)", price: "$135.2B" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={140}
              y={225}
              width={680}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", left: 960, top: 270 }}>
              <HeroMetricCard tag="RESTRICTED SPACEX" sub="Subject to short-term sale lock" accent="red" width={500}>
                $75.2B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOTE 3 · 10-Q" text="SpaceX stock sits inside $208.8B marketable line" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_07_dollar_calculator.mp4"
          mode="split"
          side="right"
          kicker="NON-MARKETABLE STAKES"
          markerNote="Private holdings repriced upwards."
        >
          <SafeKicker label="COST VS. MARKUP" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="PRIVATE EQUITY STAKES" sub="$48.6B cost + $88.8B markups" accent="ink" width={480}>
              $135.2B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Up from $68.7B in Dec 2025" left={88} bottom={125} tone="red" fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={55}>
            <SafeKicker label="PRIVATE PORTFOLIO MARKUP" tone="red" left={88} top={112} />
            <MarkerChart
              title="Alphabet Non-Marketable Stakes: Cost vs. Carrying Value"
              subtitle="Note 3 measurement alternative ($ billions, Sep 30, 2026)"
              data={[
                { label: "Initial Cost", value: 48.6, displayValue: "$48.6B" },
                { label: "Cumulative Markups", value: 88.8, displayValue: "+$88.8B", isRed: true },
                { label: "Carrying Value", value: 135.2, displayValue: "$135.2B" },
              ]}
              x={88}
              y={215}
              width={1160}
              height={595}
              seed={55}
            />
            <ForensicStamp
              topLabel="ACCOUNTING RULE"
              text="ASC 321"
              subLabel="Unrealized markups hit headline profit"
              x={1310}
              y={330}
              width={500}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="NOTE 3 · GAAP" text="Observable price changes flow into Net Income" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={56}>
            <SafeKicker label="THE U.S. GAAP MECHANISM" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 230, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                When a private holding reprices or lists,
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>the markup hits Net Income immediately.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ThermalReceipt
              header="WHAT YOU CAN'T PAY WITH PAPER"
              subHeader="OPERATIONAL REALITY CHECK"
              footer="CASH BILLS DEMAND CASH"
              framesPerLine={1}
              items={[
                { label: "Electric utility bill", price: "CASH ONLY" },
                { label: "AI chip foundry bill", price: "CASH ONLY" },
                { label: "Concrete & cooling", price: "CASH ONLY" },
                { label: "Restricted SpaceX stock", price: "LOCKED" },
              ]}
              circleIndex={3}
              circleStartFrame={18}
              x={110}
              y={525}
              width={700}
            />
            <ForensicStamp
              topLabel="LOCKED SECURITIES · NOTE 3"
              text="$75.2B LOCKED"
              subLabel="SpaceX shares restricted from sale"
              x={940}
              y={565}
              width={560}
              startFrame={10}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="ASC 321 RULE" text="Paper valuation ≠ spendable liquidity" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_12_power_grid.mp4"
          mode="fullbleed"
          kicker="TRY PAYING POWER BILLS"
          markerNote="Utilities don't take locked stock."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={58}>
            <SafeKicker label="THE QUARTERLY SIDE EFFECT" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="PAPER GAIN SWING (2026)"
              subHeader="Q2 SURGE → Q3 SNAPBACK"
              footer="OPERATING INCOME KEPT RISING"
              framesPerLine={1}
              items={[
                { label: "Q2 2026 Net Income", price: "$112.2B" },
                { label: "Q3 Equity Dip", price: "-$8.7B" },
                { label: "Q3 2026 Net Income", price: "$26.5B" },
                { label: "Q3 Real Operating Profit", price: "$40.6B" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={600}
              y={220}
              width={720}
              rotationDeg={1.4}
            />
            <ContrastPenTag text="Net income dropped 76% in 90 days!" left={96} top={400} tone="red" fontSize={38} />
            <SourceBadge tag="Q2 & Q3 10-Q" text="Alphabet 2026 quarterly filings" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: q2_whiplash (2083..2843) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_08_audit_desk.mp4"
          startFrom={24}
          mode="fullbleed"
          kicker="QUARTERLY EARNINGS WHIPLASH"
          markerNote="Watch how wild the headline swings."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={62}>
              <SafeKicker label="THE Q2 → Q3 HEADLINE WHIPLASH" tone="red" left={88} top={112} />
              <MarkerChart
                title="Q2 vs. Q3 2026: GAAP Net Income vs. Real Operating Profit"
                subtitle="Paper markups distorted headline earnings by $85B across one quarter"
                data={[
                  { label: "Q2 Net Income", value: 112.2, displayValue: "$112.2B", isRed: true },
                  { label: "Q3 Net Income", value: 26.5, displayValue: "$26.5B" },
                  { label: "Q3 Real OpInc", value: 40.6, displayValue: "$40.6B" },
                ]}
                x={88}
                y={215}
                width={1180}
                height={595}
                seed={62}
              />
              <div style={{ position: "absolute", left: 1320, top: 270 }}>
                <HeroMetricCard tag="Q3 EQUITY SWING" sub="Paper valuations dipped" accent="ink" width={480}>
                  -$8.7B
                </HeroMetricCard>
              </div>
              <SourceBadge tag="Q2 & Q3 10-Q" text="Real operating profit rose to $40.6B in Q3" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={63}>
            <SafeKicker label="SIGNAL VS. NOISE" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="Q3 2026 SANITY CHECK"
              subHeader="HEADLINE VS. CORE ENGINE"
              footer="CORE ADS & CLOUD GREW"
              framesPerLine={1}
              items={[
                { label: "Q3 Headline Net Income", price: "$26.5B" },
                { label: "Q3 Equity Mark-to-Market", price: "-$8.7B" },
                { label: "Q3 Real Operating Profit", price: "$40.6B" },
                { label: "Q3 Operating Cash Flow", price: "$42.3B" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={140}
              y={220}
              width={690}
              rotationDeg={-1.5}
            />
            <div style={{ position: "absolute", left: 960, top: 275 }}>
              <HeroMetricCard tag="Q3 CORE PROFIT" sub="Up while headline fell 76%" accent="light" width={500}>
                $40.6B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Operating income excludes equity revaluations" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_07_dollar_calculator.mp4"
          startFrom={16}
          mode="fullbleed"
          kicker="FORENSIC RULE #1"
          markerNote="Always audit the cash flow sheet."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={65}>
            <SafeKicker label="LESSON ONE · FORENSIC ACCOUNTING" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 250, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 72, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.1 }}>
                Paper profit is a story.
                <div style={{ marginTop: 26 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>Operating cash is reality.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="9M 2026 REAL OCF"
              text="$127.1B"
              subLabel="Real cash generated before CapEx"
              x={110}
              y={565}
              width={600}
              startFrame={18}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="NEXT · CH03" text="Where did all $127.1B of real cash go?" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={66}>
            <SafeKicker label="COMING UP · THE AI FURNACE" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="WAIT — IF OCF WAS $127.1B..."
              subHeader="WHY IS FREE CASH FLOW NEGATIVE?"
              footer="TURN TO INVESTING ACTIVITIES"
              framesPerLine={1}
              items={[
                { label: "Operating Cash Flow", price: "+$127.1B" },
                { label: "Property & Equipment", price: "-$132.0B" },
                { label: "NET RESULT", price: "-$4.8B" },
              ]}
              circleIndex={1}
              circleStartFrame={14}
              x={580}
              y={245}
              width={760}
              rotationDeg={-1.0}
            />
            <SourceBadge tag="CH02 → CH03" text="Q3 2026 10-Q · Investing Cash Flows" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
