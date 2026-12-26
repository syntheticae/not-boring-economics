import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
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

const CH06 = getEp17Chapter("ch06");
const B1 = getBeat(CH06, "toast_capital_10k"); // 0..1343 (1343f)
const B2 = getBeat(CH06, "profit_flip_2023_2026"); // 1343..1894 (551f)
const B3 = getBeat(CH06, "pos_turf_war_peers"); // 1894..2767 (873f)

const S1 = sliceSubShots(B1, 138); // 10 shots: [135x3, 134x7]
const S2 = sliceSubShots(B2, 140); // 4 shots: [138, 138, 138, 137]
const S3 = sliceSubShots(B3, 130); // 7 shots: [125x5, 124x2]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](135, broll_06_kitchen_wok) + S1[4](134, broll_13_cash_counting) + S1[8](134, broll_14_hundred_bills)
 * + S2[0](138, broll_17_laptop_typing)
 * + S3[0](125, broll_10_diner_lunch) + S3[4](125, broll_11_shared_plates)
 * = 791f (28.6% of 2767f).
 */
export const brollDurationFrames = 791;

export const Ep17Ch06ToastCapitalAndPeers: React.FC = () => {
  const peerPanSpan = S3[1].durationFrames + S3[2].durationFrames + S3[3].durationFrames; // 375f 3-station spatial desk pan

  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 1327, endFrame: 1343, fadeFrames: 5 },
          { startFrame: 1878, endFrame: 1894, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: toast_capital_10k (0..1343) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_06_kitchen_wok.mp4"
            mode="fullbleed"
            kicker="CHAPTER 06 · NOTE 4 OF TOAST'S FY2025 FORM 10-K"
            markerNote="Traditional banks hate lending to independent bistros — paper tax returns look shaky."
          />
          <ContrastPenTag text="Toast doesn't guess last April's sales — it sees tonight's rush live!" left={88} bottom={120} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames + S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={131}>
              <SafeKicker label="NOTE 4 · TOAST CAPITAL WORKING-CAPITAL LOANS" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="SEC FORM 10-K · TOAST, INC. · ITEM 7 & NOTE 4 (TOAST CAPITAL)"
                filingMeta="UTAH FDIC-INSURED INDUSTRIAL BANK ORIGINATION & DAILY SWIPE SERVICING"
                excerptLines={[
                  {
                    text: "Toast Capital markets restaurant loans up to $300,000 originated by a third-party",
                    highlightPhrase: "restaurant loans up to $300,000",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "FDIC-insured Utah industrial bank partner, earning origination and servicing fees",
                  },
                  {
                    text: "while automatically deducting a fixed percentage of daily card transactions.",
                    highlightPhrase: "automatically deducting a fixed percentage of daily card transactions",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="First in line on every swipe before the bank payout!"
                startFrame={-8}
                x={140}
                y={220}
                width={1620}
                rotationDeg={-0.4}
              />
              <SourceBadge tag="NOTE 4 CREDIT RISK" text="FY25 CREDIT-LOSS EXPENSE: $91M · OFF-BALANCE-SHEET RESERVE: $46M" left={140} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={133}>
            <SafeKicker label="HOW DAILY SWIPE LENDING BEATS PAPER UNDERWRITING" tone="ink" />
            <MarkerFlowDiagram
              title="The Toast Capital Daily-Skim Lending Loop"
              subtitle="TOAST FY2025 FORM 10-K · EMBEDDED INSIDE FINANCIAL TECHNOLOGY SOLUTIONS"
              layout="horizontal"
              nodes={[
                { id: "l1", label: "LIVE POS DATA", sub: "EVERY TICKET" },
                { id: "l2", label: "UTAH BANK", sub: "UP TO $300K" },
                { id: "l3", label: "DAILY SWIPES", sub: "AUTO % CUT", isRed: true },
                { id: "l4", label: "SERVICING FEE", sub: "FINTECH REV", isRed: true },
              ]}
              edges={[
                { from: "l1", to: "l2", label: "SCORE" },
                { from: "l2", to: "l3", label: "NEXT DAY" },
                { from: "l3", to: "l4", label: "FIRST CUT", isRed: true },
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

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_13_cash_counting.mp4"
            mode="fullbleed"
            kicker="FORTRESS BALANCE SHEET · DECEMBER 31, 2025"
            markerNote="Even after $91M in credit-loss expense and a $46M reserve, Toast carries zero bank debt."
          />
          <ContrastPenTag text="$1.99B cash & securities · $0 long-term bank debt!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames + S1[6].durationFrames + S1[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={136}>
            <SafeKicker label="AUDITED FY2025 BALANCE SHEET & CASH FLOW FORTRESS" tone="ink" />
            <PnLStatement
              filingTag="TOAST, INC. · FY2025 FORM 10-K (BALANCE SHEET & CASH FLOWS)"
              title="Liquidity, Debt & Free Cash Flow Audit"
              period="AS OF DEC 31, 2025 ($M)"
              rows={[
                { label: "Cash & Cash Equivalents", value: "$1,353M" },
                { label: "Short-Term Marketable Securities", value: "$638M" },
                { label: "Total Liquid Cash & Securities", value: "$1,991M", isSubtotal: true },
                { label: "Long-Term Bank Debt Outstanding", value: "$0M" },
                { label: "FY2025 Free Cash Flow ($661M OCF − $53M CapEx)", value: "+$608M", isTotal: true, highlightRed: true },
              ]}
              activeRowIndex={4}
              circleRowIndex={4}
              circleStartFrame={14}
              startFrame={-24}
              framesPerRow={6}
              x={104}
              y={196}
              width={1060}
              footnote="Note 4 Toast Capital credit-loss expense ($91M) is fully absorbed before $608M FCF."
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="CASH + MARKETABLE SECURITIES" sub="Zero long-term bank debt on books!" accent="ink">
                $1.99B
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_14_hundred_bills.mp4"
            mode="fullbleed"
            kicker="$661M OPERATING CASH FLOW − $53M CAPEX = $608M FCF"
            markerNote="Hardware loss-leaders are funded straight out of recurring swipe & software cash flow."
          />
          <ContrastPenTag text="Self-funding flywheel throwing off $608M in free cash!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={139}>
            <SafeKicker label="CREDIT RISK vs. CASH GENERATION" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="FY2025 FREE CASH FLOW GENERATED"
              leftPrefix="$"
              leftValue={608}
              leftSuffix="M"
              leftSub="$661M operating cash flow minus $53M capital expenditures & capitalized software"
              unitCount={56}
              unitShape="coin"
              rightEyebrow="LONG-TERM BANK DEBT"
              rightStat="$0"
              rightSub="Backed by $1.99B in cash & marketable securities"
              rightCutoutSrc="media/nbe/card_cutout.png"
              startFrame={-12}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: profit_flip_2023_2026 (1343..1894) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_17_laptop_typing.mp4"
            mode="fullbleed"
            kicker="THE GAAP NET-PROFIT INFLECTION (2023 → 9M 2026)"
            markerNote="Watch what happens to GAAP net income once 164,000+ counters lock into the rail."
          />
          <ContrastPenTag text="From -$246M net loss to +$449M net profit in 9M 2026!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames + S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={142}>
              <SafeKicker label="AUDITED GAAP NET INCOME INFLECTION (FY23 → 9M 2026)" tone="red" />
              <MarkerLineChart
                title="Toast GAAP Net Income Flip ($M)"
                subtitle="TOAST FY2025 FORM 10-K + Q3 2026 FORM 10-Q (NINE MONTHS ENDED SEPT 30, 2026)"
                series={[
                  {
                    name: "GAAP Net Income ($M)",
                    isRed: true,
                    points: [
                      { label: "FY2023", value: -246, displayValue: "-$246M" },
                      { label: "FY2024", value: 19, displayValue: "+$19M" },
                      { label: "FY2025", value: 342, displayValue: "+$342M" },
                      { label: "9M 2026", value: 449, displayValue: "+$449M" },
                    ],
                  },
                ]}
                annotation={{ pointIndex: 3, seriesIndex: 0, text: "+$449M in 9M '26!" }}
                x={88}
                y={196}
                width={1100}
                height={660}
                startFrame={-12}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="9M 2026 GAAP NET PROFIT" sub="+$695M swing vs. FY2023 loss!" accent="red">
                  +$449M
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={144}>
            <SafeKicker label="OPERATING LEVERAGE AT SCALE" tone="light" />
            <ThermalReceipt
              header="GAAP NET INCOME LADDER"
              subHeader="SEC FORM 10-K & Q3 2026 10-Q"
              items={[
                { label: "FY2023 Net Loss", price: "-$246M" },
                { label: "FY2024 Net Income", price: "+$19M" },
                { label: "FY2025 Net Income", price: "+$342M" },
                { label: "9M 2026 Net Income", price: "+$449M" },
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
              topLabel="COHORT HARVEST UNLOCKED"
              text="+$695M SWING"
              subLabel="RECURRING BLADES OUTRUN THE HARDWARE BAIT"
              startFrame={8}
              x={940}
              y={390}
              width={790}
              rotationDeg={-4}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: pos_turf_war_peers (1894..2767) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_10_diner_lunch.mp4"
            mode="fullbleed"
            kicker="THE $500B+ COUNTERTOP POS TURF WAR (FY2025 10-K PEERS)"
            markerNote="Toast isn't alone — Block (Square), Shift4 (SkyTab), and Fiserv (Clover) run the same war."
          />
          <ContrastPenTag text="Compare all four FY2025 SEC Form 10-K filings side by side →" left={88} bottom={120} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* 3-Station Spatial Desk Camera Pan across Square (XYZ), Shift4 (FOUR), and Fiserv (FISV) — zero station bleed */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={peerPanSpan}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={5600}
            worldHeight={1080}
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 95, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 130, fx: 2800, fy: 540, zoom: 1.0 },
              { frame: 235, fx: 2800, fy: 540, zoom: 1.0 },
              { frame: 270, fx: 4640, fy: 540, zoom: 1.0 },
              { frame: peerPanSpan - 1, fx: 4640, fy: 540, zoom: 1.0 },
            ]}
          >
            {/* Station 1 (fx=960, viewport 0..1920): Block, Inc. / Square (NYSE: XYZ) */}
            <SafeKicker label="PEER #1 · BLOCK, INC. / SQUARE (NYSE: XYZ · FY25 10-K)" tone="ink" left={108} top={116} />
            <ThermalReceipt
              header="BLOCK, INC. (SQUARE)"
              subHeader="FY2025 FORM 10-K (CIK 1512673)"
              items={[
                { label: "Square Seller GPV", price: "$259.6B" },
                { label: "Active Global Sellers", price: ">4.5M" },
                { label: "Total Net Revenue", price: "$24.19B" },
                { label: "GAAP Operating Income", price: "$1.71B" },
              ]}
              circleIndex={0}
              circleStartFrame={10}
              printStartFrame={-45}
              x={116}
              y={214}
              width={640}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 890, top: 270 }}>
              <HeroMetricCard tag="SQUARE SELLER GPV (FY25)" sub="4.5M+ sellers + Square Loans!" accent="ink" width={500}>
                $259.6B
              </HeroMetricCard>
            </div>

            {/* Station 2 (fx=2800, viewport 1840..3760): Shift4 Payments (NYSE: FOUR / SkyTab) */}
            <SafeKicker label="PEER #2 · SHIFT4 PAYMENTS / SKYTAB (NYSE: FOUR · FY25 10-K)" tone="red" left={1948} top={116} />
            <ThermalReceipt
              header="SHIFT4 PAYMENTS (SKYTAB)"
              subHeader="FY2025 FORM 10-K (CIK 1794669)"
              items={[
                { label: "Hardware Entry Wedge", price: "SKYTAB POS" },
                { label: "FY25 Gross Revenue", price: "$4.18B" },
                { label: "Gross Rev Less Net Fees", price: "$1.98B" },
                { label: "GAAP Operating Income", price: "$351M" },
              ]}
              circleIndex={1}
              circleStartFrame={135}
              printStartFrame={-45}
              x={1956}
              y={214}
              width={640}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 2730, top: 270 }}>
              <HeroMetricCard tag="SHIFT4 FY25 GROSS REVENUE" sub="Subsidized SkyTab stations lock dining & stadiums!" accent="red" width={500}>
                $4.18B
              </HeroMetricCard>
            </div>

            {/* Station 3 (fx=4640, viewport 3680..5600): Fiserv, Inc. (NYSE: FISV / Clover) */}
            <SafeKicker label="PEER #3 · FISERV, INC. / CLOVER (NYSE: FISV · FY25 10-K)" tone="ink" left={3788} top={116} />
            <ThermalReceipt
              header="FISERV, INC. (CLOVER POS)"
              subHeader="FY2025 FORM 10-K (CIK 0798354)"
              items={[
                { label: "Countertop Platform", price: "CLOVER" },
                { label: "Daily-Skim Cash Advance", price: "CLOVER CAP" },
                { label: "FY25 Total Revenue", price: "$21.19B" },
                { label: "GAAP Operating Income", price: "$5.82B" },
              ]}
              circleIndex={3}
              circleStartFrame={275}
              printStartFrame={-45}
              x={3796}
              y={214}
              width={640}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 4570, top: 270 }}>
              <HeroMetricCard tag="FISERV FY25 OPERATING PROFIT" sub="Clover terminals + $21.19B payment giant!" accent="ink" width={500}>
                $5.82B
              </HeroMetricCard>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_11_shared_plates.mp4"
            mode="fullbleed"
            kicker="FOUR GIANTS · ONE IDENTICAL COUNTERTOP FORMULA"
            markerNote="Subsidize the sleek counter glass — harvest the lifetime card-swipe & loan toll road."
          />
          <ContrastPenTag text="Every major POS platform wants your checkout screen!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames + S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={149}>
            <SafeKicker label="AUDITED FY2025 POS PLATFORM OPERATING INCOME & REVENUE" tone="ink" />
            <MarkerChart
              title="FY2025 Total Revenue Across Four Countertop Giants"
              subtitle="AUDITED SEC FORM 10-K FILINGS ($ BILLIONS) · TOST, FOUR, FISV & XYZ"
              data={[
                { label: "Shift4 (FOUR)", value: 4.18, displayValue: "$4.18B" },
                { label: "Toast (TOST)", value: 6.15, displayValue: "$6.15B", isRed: true },
                { label: "Fiserv (FISV)", value: 21.19, displayValue: "$21.19B" },
                { label: "Block (XYZ)", value: 24.19, displayValue: "$24.19B" },
              ]}
              maxValue={28}
              x={88}
              y={198}
              width={1080}
              height={660}
              startFrame={-28}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="TOST + XYZ COMBINED GPV" sub="$195.1B Toast + $259.6B Square!" accent="red">
                $455B
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
