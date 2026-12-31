import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp26Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp26Chapter("ch03");
const B1 = getBeat(CH03, "cost_of_funds_gap"); // 0..671 (671f)
const B2 = getBeat(CH03, "sbux_debt_comparison"); // 671..1232 (561f)
const B3 = getBeat(CH03, "interest_saved_ledger"); // 1232..1828 (596f)
const B4 = getBeat(CH03, "working_capital_engine"); // 1828..2244 (416f)

const S1 = sliceSubShots(B1, 168); // [168, 168, 168, 167]
const S2 = sliceSubShots(B2, 145); // [141, 140, 140, 140]
const S3 = sliceSubShots(B3, 150); // [149, 149, 149, 149]
const S4 = sliceSubShots(B4, 145); // [139, 139, 138]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02 or Ch04:
 * S1[0](168, broll_14_glass_banks_sky) + S2[0](141, broll_11_fanning_hundreds)
 * + S3[0](149, broll_12_counting_cash) + S3[3](149, broll_13_cash_hands_bright)
 * + S4[1](139, broll_15_morning_cup)
 * = 746f (33.2% of 2244f).
 */
export const brollDurationFrames = 746;

export const Ep26Ch03ZeroPercentMath: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.18, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: cost_of_funds_gap (0..671) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_14_glass_banks_sky.mp4"
          playbackRate={0.95}
          mode="fullbleed"
          kicker="CHAPTER 03 · THE ZERO-PERCENT FUNDING ADVANTAGE"
          badgeText="WHAT REAL CAPITAL COSTS"
          badgeSub="Commercial banks can't raise $1.7B with birthday lattes — real deposits demand yields, FDIC fees & reserves."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="BANK REALITY"
            sublabel="Yields + FDIC + Reserves!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={146}
            seed={2641}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2642}>
            <SafeKicker label="COST OF CAPITAL · COMMERCIAL BANK vs. COFFEE FLOAT" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="REGULATED BANK CAPITAL"
              leftValue={4.32}
              leftDecimals={2}
              leftSuffix="% T-BILL"
              leftSub="Banks pay CD/savings interest, buy FDIC insurance, and lock reserves behind federal capital rules"
              unitCount={30}
              unitShape="coin"
              rightEyebrow="STARBUCKS COFFEE FLOAT"
              rightStat="0.00%"
              rightSub="Zero interest paid, zero FDIC premiums, zero reserve locks — funded with birthday Stars!"
              rightCutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="FDIC DEC 2026" text="Savings 0.43% · 12-Mo CD 1.84% · 3-Mo Treasury 4.32%" right={88} bottom={76} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2643}>
            <SafeKicker label="THREE DEPOSIT COSTS A CHARTERED BANK CAN'T DODGE" tone="red" />
            <MarkerFlowDiagram
              title="WHY *REAL DEPOSITS* GET EXPENSIVE FAST"
              subtitle="Every chartered U.S. lender absorbs three mandatory costs that Starbucks' prepaid app skips"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "b1", label: "DEPOSIT YIELD", sub: "1.84% 12-Mo CD" },
                { id: "b2", label: "FDIC PREMIUM", sub: "Deposit insurance" },
                { id: "b3", label: "RESERVE LOCK", sub: "Capital rules" },
                { id: "b4", label: "SBUX FLOAT", sub: "0.00% · Zero rules", isRed: true },
              ]}
              edges={[
                { from: "b1", to: "b2", label: "Pays Savers" },
                { from: "b2", to: "b3", label: "Regulated" },
                { from: "b3", to: "b4", label: "Bypassed!", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={2643}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "FDIC 12-MO CD AVG", value: "1.84%" },
                { label: "3-MO U.S. TREASURY", value: "4.32%" },
                { label: "STARBUCKS CARD FLOAT", value: "0.00% INTEREST", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2644}>
            <SafeKicker label="FUNDING RATE COMPARISON · DEC 2026 BENCHMARKS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 196 }}>
              <EditorialBarChart
                title="FUNDING RATE LADDER: *0.00%* vs. *THE MARKET*"
                subtitle="Starbucks prepaid float vs. FDIC national deposit rates (Dec 21, 2026) and SBUX Note 9 debt"
                rows={[
                  { label: "Starbucks Prepaid Card & Stars Float", value: 0.14, displayValue: "0.00%", isRed: true, note: "No coupons!" },
                  { label: "U.S. National 12-Month Bank CD (FDIC)", value: 1.84, displayValue: "1.84%", note: "Dec 2026 avg" },
                  { label: "Starbucks Effective Debt Rate ($13.3B)", value: 3.83, displayValue: "3.83%", note: "Note 9 avg" },
                  { label: "3-Month U.S. Treasury Bill Yield", value: 4.32, displayValue: "4.32%", note: "FRED benchmark" },
                  { label: "Starbucks Newest Senior Bonds (May '35)", value: 5.4, displayValue: "5.40%", isRed: true, note: "4.80%–5.40% range" },
                ]}
                surface="cream"
                framed={false}
                width={1744}
                height={640}
                startFrame={2}
                rowStaggerFrames={7}
                barDurationFrames={15}
                seed={2644}
              />
            </div>
            <SourceBadge tag="FDIC + NOTE 9" text="FDIC National Rates Dec 21, 2026 · SBUX FY26 Form 10-K" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: sbux_debt_comparison (671..1232) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_11_fanning_hundreds.mp4"
          mode="fullbleed"
          kicker="SBUX CORPORATE BOND DESK · FORM 10-K NOTE 9"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="SBUX BORROWING COST"
            unitLabel="FY26 NOTE 9"
            bars={[
              { label: "Prepaid Card Float", value: 0.18, displayValue: "0.00%", isRed: true },
              { label: "Effective Debt ($13.3B)", value: 3.83, displayValue: "3.83%" },
              { label: "Newest Bond (May '35)", value: 5.4, displayValue: "5.40%", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={8}
            durationFrames={120}
          />
          <ContrastPenTag
            text="Wall Street charges 3.83%–5.40% — your app charges 0%!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2645}>
              <SafeKicker label="AUDITED SEC FILING · NOTE 9 DEBT LEDGER" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="STARBUCKS CORPORATION · FY2026 FORM 10-K · NOTE 9 (DEBT)"
                filingMeta="20 SENIOR NOTES OUTSTANDING · FISCAL YEAR ENDED SEPT 27, 2026"
                excerptLines={[
                  {
                    text: "Total carrying debt reached $13,276.9 million ($13.3B), generating $531.3 million in annual FY2026 interest expense.",
                    highlightPhrase: "$13,276.9 million ($13.3B)",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Weighted-average effective interest rate across all borrowings stood at 3.83%, while recent 2030–2035 senior notes carry 4.80%–5.40% coupons.",
                    highlightPhrase: "3.83%",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Bondholders demand real coupons!"
                x={140}
                y={200}
                width={1460}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "CARRYING DEBT (BS)", value: "$13.28 BILLION" },
                  { label: "FY26 INTEREST EXPENSE", value: "$531.3 MILLION" },
                  { label: "EFFECTIVE RATE (NOTE 9)", value: "3.83% (4.8–5.4% NEW)", accent: true },
                ]}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2646}>
            <SafeKicker label="MARGINAL BORROWING COST · NEWEST LONG-TERM BONDS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <StagedMarkerLineChart
                title="NEWEST SBUX BONDS CLIMBED TO *5.40%*"
                subtitle="Stated coupons on Starbucks' newest senior notes vs. weighted-average debt rate (SBUX FY26 10-K, Note 9)"
                surface="ink"
                framed={false}
                width={1744}
                height={560}
                maxValue={6.0}
                series={[
                  {
                    name: "SBUX Senior Debt Yield (%)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 24,
                    points: [
                      { label: "Avg Debt", value: 3.83, displayValue: "3.83%" },
                      { label: "May '30", value: 4.8, displayValue: "4.80%" },
                      { label: "Feb '31", value: 4.9, displayValue: "4.90%" },
                      { label: "Feb '34", value: 5.0, displayValue: "5.00%" },
                      { label: "May '35", value: 5.4, displayValue: "5.40%" },
                    ],
                  },
                ]}
                calloutText="Prepaid coffee float? Still 0.00%!"
                calloutFrame={6}
                seed={2646}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "WEIGHTED AVG DEBT", value: "3.83% EFFECTIVE" },
                { label: "NEWEST SENIOR BONDS", value: "4.80% → 5.40%", accent: true },
                { label: "PREPAID CARD FLOAT", value: "0.00% COST", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2647}>
            <SafeKicker label="NO COUPONS · NO BANKERS · ZERO INTEREST" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="ANNUAL INTEREST PAID ON YOUR PREPAID APP BALANCE"
                fromValue="5.40% BOND"
                toValue="0.00% FLOAT"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={86}
              />
              <HeroMetricCard tag="NO UNDERWRITERS" sub="Wall Street charges 5.4% — you charge 0%!" accent="light" width={500}>
                <RedPenWrap mode="circle" padY={10} startFrame={16}>0.00%</RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              items={[
                { label: "NEW SENIOR BONDS", value: "4.80%–5.40%" },
                { label: "COFFEE APP FLOAT", value: "0.00% INTEREST", accent: true },
                { label: "BANKING FEES PAID", value: "$0.00", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: interest_saved_ledger (1232..1828) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_12_counting_cash.mp4"
          mode="fullbleed"
          kicker="DOLLAR-FOR-DOLLAR SAVINGS · AVOIDED BORROWING COST"
          badgeText="$64.2M–$90.6M SAVED"
          badgeSub="Holding $1.68B at 0.00% instead of issuing corporate debt avoids $64.2M to $90.6M in annual interest."
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={470}
            y={224}
            width={980}
            height={350}
            label="$64.2M/YR @ 3.83% · UP TO $90.6M @ 5.40%"
            startFrame={10}
            durationFrames={128}
            seed={2648}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2649}>
              <SafeKicker label="THE AVOIDED-INTEREST WATERFALL · $1,678.7M FLOAT" tone="red" />
              <MarkerWaterfallChart
                title="AVOIDED ANNUAL INTEREST ON *$1.68B* FLOAT"
                subtitle="Annual financing cost avoided vs. SBUX average debt (3.83%), 3-Mo T-bill (4.32%), and newest notes (5.40%)"
                surface="cream"
                steps={[
                  { label: "At 3.83% Avg", delta: 64.2, displayValue: "$64.2M", kind: "start" },
                  { label: "T-Bill Gap", delta: 8.3, displayValue: "+$8.3M", kind: "positive" },
                  { label: "New Note Gap", delta: 18.1, displayValue: "+$18.1M", kind: "positive" },
                  { label: "At 5.40% Peak", delta: 90.6, displayValue: "$90.6M", kind: "total", isRed: true },
                ]}
                x={88}
                y={184}
                width={1180}
                height={650}
                startFrame={4}
                seed={2649}
              />
              <div style={{ position: "absolute", right: 88, top: 220, width: 510 }}>
                <HeroMetricCard tag="AT SBUX AVG DEBT (3.83%)" sub="Saved every single year in cash!" accent="ink" width={500}>
                  $64.2M/YR
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="AT MARGINAL BOND RATES"
                caption="Priced against Starbucks' newest 4.80%–5.40% senior bonds, avoided interest jumps to $80.6M–$90.6M/yr."
                right={88}
                bottom={156}
                width={560}
              />
              <SourceBadge tag="NOTE 9 + 11" text="$1,678.7M × 3.83% = $64.2M · × 5.40% = $90.6M / Yr" right={88} bottom={76} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2650}>
            <SafeKicker label="THE SEATTLE TREASURY RECEIPT · WALL STREET BYPASS" tone="red" />
            <ThermalReceipt
              header="AVOIDED INTEREST LEDGER"
              subHeader="$1,678.7M FLOAT AT MARKET BENCHMARKS"
              items={[
                { label: "At 1.84% (12-Mo FDIC CD)", price: "$30.9M / YR", sublabel: "Retail deposit floor" },
                { label: "At 3.83% (SBUX Avg Debt)", price: "$64.2M / YR", sublabel: "Note 9 effective rate" },
                { label: "At 4.32% (3-Mo T-Bill)", price: "$72.5M / YR", sublabel: "Risk-free benchmark" },
                { label: "At 4.80%–5.40% (New Notes)", price: "$80.6M–$90.6M", sublabel: "Marginal bond cost" },
              ]}
              footer="STAYS IN SEATTLE INSTEAD OF WALL STREET BONDHOLDERS"
              circleIndex={3}
              circleStartFrame={18}
              x={108}
              y={188}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard tag="NEW-BOND BENCHMARK" sub="Kept inside Seattle headquarters!" accent="red" width={510}>
                <RedPenWrap mode="underline" padY={10} color="#FFFFFF" startFrame={12}>$80M–$91M</RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep26/vault_wheel_cutout.png"
              tag="WALL STREET BYPASS"
              caption="Every dollar parked in Starbucks cards replaces debt that would otherwise pay 3.83% to 5.40% to bondholders."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge tag="SBUX 10-K" text="Note 9 Senior Notes · Note 11 Stored Value ($1,678.7M)" right={88} bottom={76} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_13_cash_hands_bright.mp4"
          mode="fullbleed"
          kicker="SEATTLE HEADQUARTERS vs. WALL STREET BONDHOLDERS"
          badgeText="KEPT IN SEATTLE"
          badgeSub="$64.2M to $90.6M in annual financing expenses stay in-house rather than wiring out as bond coupons."
          brightness={1.03}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="$64M–$91M"
            sublabel="Avoided every year!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={128}
            seed={2651}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: working_capital_engine (1828..2244) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2652}>
            <SafeKicker label="BALANCE SHEET WEIGHT · NEARLY HALF OF ALL CORPORATE CASH" tone="red" />
            <MarkerSplitBar
              title="PREPAID FLOAT = *45.6%* OF STARBUCKS' CASH"
              subtitle="SBUX FY2026 Balance Sheet cash ($3,679.9M) vs. Note 11 stored value float ($1,678.7M)"
              surface="cream"
              segments={[
                { label: "Customer Prepaid Float ($1,678.7M)", value: 45.6, displayValue: "45.6% ($1.68B)", isRed: true },
                { label: "Other Unrestricted Cash ($2,001.2M)", value: 54.4, displayValue: "54.4% ($2.00B)" },
              ]}
              x={88}
              y={216}
              width={1744}
              height={420}
              startFrame={4}
              seed={2652}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "CASH ON BALANCE SHEET", value: "$3,679.9M" },
                { label: "CASH + SHORT-TERM INV.", value: "$3,864.2M (43.4%)" },
                { label: "FY26 INTEREST INCOME", value: "$145.0M EARNED", accent: true },
              ]}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_15_morning_cup.mp4"
          mode="fullbleed"
          kicker="WORKING CAPITAL FLOAT · UPFRONT CASH RESERVOIR"
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="$145.0M / YR"
            sublabel="SBUX interest income!"
            position="top-right"
            stickerSize={204}
            startFrame={8}
            durationFrames={118}
            seed={2653}
          />
          <ContrastPenTag
            text="SBUX earns treasury yield — while paying you 0.00%!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2654}>
            <SafeKicker label="THE YIELD ASYMMETRY · WAIT FOR THE BIGGER PRIZE" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="TREASURY YIELD EARNED BY SBUX vs. YOUR RETURN"
                fromValue="YOU EARN: 0.00%"
                toValue="SBUX: $145.0M/YR"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={74}
              />
              <HeroMetricCard tag="ONLY HALF THE MACHINE" sub="What happens when you lose your card?" accent="light" width={500}>
                BREAKAGE
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "SBUX INTEREST INCOME", value: "$145.0M (FY26)" },
                { label: "YOUR APP YIELD", value: "0.00%", accent: true },
                { label: "NEXT CHAPTER", value: "$222.2M FORGOTTEN CARDS", accent: true },
              ]}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
