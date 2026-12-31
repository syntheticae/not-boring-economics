import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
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
} from "../components/ep14Ui";
import { buildBeatSfx, getBeat, getEp14Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp14Chapter("ch04");
const B1 = getBeat(CH04, "negative_tax_line"); // 0..1048 (1048f)
const B2 = getBeat(CH04, "netherlands_allowance"); // 1048..1998 (950f)
const B3 = getBeat(CH04, "q3_2026_whiplash"); // 1998..2930 (932f)

const S1 = sliceSubShots(B1, 145); // 8 shots: [131,131,131,131,131,131,131,131]
const S2 = sliceSubShots(B2, 145); // 7 shots: [136,136,136,136,136,135,135]
const S3 = sliceSubShots(B3, 145); // 7 shots: [134,133,133,133,133,133,133]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](131, broll_13_laptop_hands) + S1[5](131, broll_06_hundreds_fan)
 * + S2[0](136, broll_08_downtown_towers) + S2[4](136, broll_05_counting_dollars)
 * + S3[0](134, broll_01_nyc_taxi) + S3[4](133, broll_11_scenic_drive)
 * Total = 801f (27.3% of 2930f).
 */
export const brollDurationFrames = 801;

export const Ep14Ch04TheFiveBillionTaxIllusion: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.32, durationFrames: 24 },
  ]);

  const reconcilerSpan = S1[2].durationFrames + S1[3].durationFrames; // 262f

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
          { startFrame: 1030, endFrame: 1048, fadeFrames: 5 },
          { startFrame: 1980, endFrame: 1998, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: negative_tax_line (0..1048) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_13_laptop_hands.mp4"
            mode="fullbleed"
            kicker="CHAPTER 04 · THE $4.35 BILLION TAX MIRAGE"
            markerNote="How did Uber earn $4.25B more net profit than pre-tax profit?"
          />
          <ContrastPenTag text="$5.57B operating profit → $10.05B GAAP net profit!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={401}>
            <SafeKicker label="FY2025 INCOME STATEMENT JUMP ($B)" tone="red" left={88} top={112} />
            <MarkerChart
              title="Uber FY2025 Operating Profit vs GAAP Net Income ($B)"
              subtitle="SEC FORM 10-K ITEM 8 · -$4.35B TAX BENEFIT LIFTED BOTTOM LINE ABOVE PRE-TAX PROFIT"
              data={[
                { label: "Operating Profit", value: 5.57, displayValue: "$5.57B" },
                { label: "Pre-Tax Profit", value: 5.8, displayValue: "$5.80B" },
                { label: "GAAP Net Income", value: 10.05, displayValue: "$10.05B", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="UBER 10-K P. 81" text="Benefit from income taxes: $(4,346) million in FY2025" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* Promoted PaperVsCashReconciler (S1[2] + S1[3] = 262f) */}
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={reconcilerSpan}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <SafeKicker label="PAPER GAAP PROFIT vs REAL CASH TAX FLOW" tone="ink" left={160} top={112} />
            <div style={{ position: "absolute", left: 160, top: 204 }}>
              <PaperVsCashReconciler
                filingTag="SEC FORM 10-K · UBER TECHNOLOGIES, INC. · FY2025"
                leftTitle="GAAP INCOME SHEET"
                leftSubtitle="INFLATED BY TAX SHIELD"
                leftRows={[
                  { label: "GAAP Operating Income", value: "$5.57B", tone: "ink" },
                  { label: "Tax Allowance Release", value: "+$4.35B", tone: "strike" },
                  { label: "Other Net Items", value: "+$0.13B", tone: "muted" },
                ]}
                leftTotalLabel="REPORTED NET INCOME"
                leftTotalValue="$10.05B"
                bridgeLabel="REAL CASH"
                rightTitle="CASH FLOW LEDGER"
                rightSubtitle="ACTUAL CASH REALITY"
                rightRows={[
                  { label: "Operating Cash Flow", value: "$10.10B", tone: "ink", highlight: true },
                  { label: "Cash Taxes Actually Paid", value: "-$0.35B", tone: "muted" },
                  { label: "New Equipment (CapEx)", value: "-$0.34B", tone: "red" },
                ]}
                rightTotalLabel="REAL FREE CASH FLOW"
                rightTotalValue="$9.76B"
                stampLabel="PAPER TAX BOOST"
                footerCaption="43% of FY25 GAAP net income came from a non-cash deferred tax benefit; actual cash taxes paid were $345M."
                startFrame={-20}
                stampFrame={16}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={404}>
            <SafeKicker label="TWO CONSECUTIVE NEGATIVE TAX BILLS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                FY2024 (-$5.76B) + FY2025 (-$4.35B) GAAP TAX BENEFITS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 42, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>+$10.1B</span>
                </RedPenWrap>{" "}
                BOOST
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper }}>
                Two-year accounting tailwind from unlocking old tax shields!
              </div>
            </div>
            <ForensicStamp
              topLabel="CASH TAXES"
              text="$345M PAID"
              subLabel="Supplemental cash flow p. 85"
              x={1260}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_06_hundreds_fan.mp4"
          mode="split"
          side="left"
          kicker="SUPPLEMENTAL CASH FLOW DISCLOSURE"
          markerNote="Cash taxes paid were just $345M across $52B of revenue."
        >
          <SafeKicker label="PAPER BENEFIT vs CASH PAID" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY25 CASH TAXES PAID" sub="vs +$4.35B GAAP tax benefit" accent="ink" width={500}>
              $345M
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Old ride-hail losses shielded billions in new profit!" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={406}>
            <SafeKicker label="GAAP TAX BENEFIT vs CASH TAXES PAID ($B)" tone="ink" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="2-YR GAAP TAX BENEFIT"
              leftValue={10.1}
              leftPrefix="+$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="FY24 (+$5.76B) + FY25 (+$4.35B) non-cash boosts"
              unitCount={56}
              unitShape="card"
              rightEyebrow="FY25 CASH TAXES PAID"
              rightStat="$0.35B"
              rightSub="Net Operating Loss carryforwards absorbed the bill"
              rightCutoutSrc="media/ep14/steel_vault_cutout.png"
              startFrame={-12}
              slamFrame={16}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={407}>
            <SafeKicker label="INCOME STATEMENT RECONCILIATION · FY2025" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="UBER FY2025 TAX BRIDGE"
              subHeader="CONSOLIDATED OPERATIONS ($ IN MILLIONS)"
              items={[
                { label: "Income From Operations", price: "$5,565M" },
                { label: "Income Before Taxes", price: "$5,800M" },
                { label: "GAAP Income Tax Benefit", price: "+$4,346M" },
                { label: "Bottom-Line Net Income", price: "$10,053M" },
              ]}
              printStartFrame={-45}
              circleIndex={2}
              circleStartFrame={12}
              footer="WHY DID THE IRS & EUROPE HAND UBER A TAX SHIELD?"
              x={520}
              y={180}
              width={880}
              rotationDeg={-0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: netherlands_allowance (1048..1998) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_08_downtown_towers.mp4"
            mode="fullbleed"
            kicker="GHOSTS OF THE 2014–2022 RIDE-HAIL PRICE WARS"
            markerNote="Tens of billions in startup losses created giant tax carryforwards."
          />
          <ContrastPenTag text="Old losses became a $10.95B deferred tax asset!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={409}>
              <SafeKicker label="PRIMARY FILING EXCERPT · NOTE 13 INCOME TAXES" tone="red" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="UBER TECHNOLOGIES, INC. · FY2025 FORM 10-K"
                filingMeta="NOTE 13 · DEFERRED TAX VALUATION ALLOWANCE RELEASE"
                excerptLines={[
                  {
                    text: "In FY2024, Uber released $7.92 billion of U.S. valuation allowances upon sustained profitability.",
                    highlightPhrase: "$7.92 billion of U.S. valuation allowances",
                    highlightColor: "yellow",
                    highlightFrame: 4,
                  },
                  {
                    text: "In FY2025, Uber released $5.0 billion of Netherlands deferred tax valuation allowances.",
                    highlightPhrase: "$5.0 billion of Netherlands",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                  {
                    text: "Deferred tax assets on the balance sheet rose to $10,945 million as of Dec 31, 2025.",
                    highlightPhrase: "$10,945 million",
                    highlightColor: "yellow",
                    highlightFrame: 20,
                  },
                ]}
                marginNote="GAAP forces companies to unlock blocked tax shields all at once once profits stick!"
                x={210}
                y={210}
                width={1500}
                rotationDeg={-0.5}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={410}>
            <SafeKicker label="TWO-STEP VALUATION ALLOWANCE UNLOCK ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Uber Deferred-Tax Valuation Allowance Releases ($B)"
              subtitle="SEC FORM 10-K NOTE 13 · U.S. SHIELD (FY24) + NETHERLANDS IP SHIELD (FY25)"
              data={[
                { label: "FY24 U.S. Release", value: 7.92, displayValue: "$7.92B" },
                { label: "FY25 Netherlands", value: 5.0, displayValue: "$5.00B", isRed: true },
                { label: "FY25 Balance DTA", value: 10.95, displayValue: "$10.95B", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="NOTE 13 · P. 107" text="Non-cash GAAP release inflates net income in the year unlocked" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={411}>
            <SafeKicker label="ACCOUNTING RULE TRAP · ONE-TIME CLIFF" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 246, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                YOU CAN ONLY UNLOCK THE VAULT ONCE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $10.95B DTA ASSET
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                What happens 12 months later when you lap that boost?
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT YEAR"
              text="HEADLINE TRAP"
              subLabel="Q3 2026 snap-back"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_05_counting_dollars.mp4"
          mode="split"
          side="right"
          kicker="DEFERRED TAX ASSETS ON BALANCE SHEET"
          markerNote="Real future cash tax savings — but booked upfront on paper."
        >
          <SafeKicker label="BALANCE SHEET ASSET" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="DEC 31, 2025 DTA" sub="Up from near-zero before FY2024" accent="light" width={500}>
              $10.95B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Fast-forward to Q3 2026 Form 10-Q →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={413}>
            <SafeKicker label="HOW VALUATION ALLOWANCES WORK" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="GAAP TAX SHIELD RULE"
              subHeader="ASC 740 VALUATION ALLOWANCE MECHANIC"
              items={[
                { label: "Phase 1 · Losing Money", price: "SHIELD BLOCKED" },
                { label: "Phase 2 · Steady Profits", price: "UNLOCK AT ONCE" },
                { label: "Year Unlocked (FY24/FY25)", price: "GIANT NET SPIKE" },
                { label: "Following Year (FY26 Drop)", price: "OPTICAL!" },
              ]}
              printStartFrame={-45}
              circleIndex={3}
              circleStartFrame={12}
              footer="HEADLINE ALGORITHMS FELL STRAIGHT INTO THE TRAP"
              x={520}
              y={180}
              width={880}
              rotationDeg={0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={414}>
            <SafeKicker label="NOVEMBER 4, 2026 · Q3 FORM 10-Q DROP" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                HEADLINE BOTS SCREAMED:
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.94, marginTop: 18 }}>
                &ldquo;PROFIT DOWN 92%!&rdquo;
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 24 }}>
                $6.63B → $512M net income... while real profit jumped +30%!
              </div>
            </div>
            <ForensicStamp
              topLabel="Q3 2026 10-Q"
              text="OPTICAL MIRAGE"
              subLabel="Read Operating Income!"
              x={1260}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: q3_2026_whiplash (1998..2930) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_01_nyc_taxi.mp4"
            mode="fullbleed"
            kicker="Q3 2026 FORM 10-Q · THE 92% HEADLINE WHIPLASH"
            markerNote="215M riders booked $59.8B in 90 days — nobody quit Uber!"
          />
          <ContrastPenTag text="Paper Net Income -92% vs Real Operating Profit +30%!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={416}>
              <SafeKicker label="Q3 2025 vs Q3 2026 DIVERGENCE ($B)" tone="red" left={88} top={112} />
              <MarkerLineChart
                title="Headline Net Profit (-92%) vs Real Operating Profit (+30%, $B)"
                subtitle="UBER Q3 2026 FORM 10-Q (ACCESSION 0001543151-26-000041) · THREE MONTHS ENDED SEP 30"
                series={[
                  {
                    name: "Real GAAP Operating Profit (+30%)",
                    isRed: true,
                    points: [
                      { label: "Q3 2024", value: 1.06, displayValue: "$1.06B" },
                      { label: "Q3 2025", value: 1.11, displayValue: "$1.11B" },
                      { label: "Q3 2026", value: 1.45, displayValue: "$1.45B" },
                    ],
                  },
                  {
                    name: "Paper GAAP Net Income (-92% lap)",
                    isRed: false,
                    points: [
                      { label: "Q3 2024", value: 2.61, displayValue: "$2.61B" },
                      { label: "Q3 2025", value: 6.63, displayValue: "$6.63B" },
                      { label: "Q3 2026", value: 0.51, displayValue: "$0.51B" },
                    ],
                  },
                ]}
                annotation={{ pointIndex: 2, seriesIndex: 0, text: "+30% Real EBIT!" }}
                x={140}
                y={186}
                width={1640}
                height={690}
                startFrame={-28}
              />
              <SourceBadge tag="Q3 2026 10-Q" text="Q3 2025 included $4.05B tax release + $1.43B equity markups" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={417}>
            <SafeKicker label="WHAT INFLATED Q3 2025 NET INCOME?" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="Q3 2025 vs Q3 2026 10-Q"
              subHeader="THREE MONTHS ENDED SEPTEMBER 30"
              items={[
                { label: "Q3 '25 Non-Cash Tax Release", price: "+$4,046M" },
                { label: "Q3 '25 Stock Markup Gains", price: "+$1,426M" },
                { label: "Q3 '26 Real EBIT (+30% YoY)", price: "$1,447M" },
                { label: "9M 2026 Free Cash Flow", price: "$7,613M!" },
              ]}
              printStartFrame={-45}
              circleIndex={2}
              circleStartFrame={12}
              footer="9M 2026 OPERATING PROFIT HIT $5.26B (+39% YOY)"
              x={520}
              y={180}
              width={880}
              rotationDeg={-0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={418}>
            <SafeKicker label="STRIP OUT THE PAPER NOISE · REAL Q3 2026" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                Q3 2026 OPERATING PROFIT ($1,113M → $1,447M)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                +30% REAL SURGE
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                $59.8B quarterly bookings · 9-month operating profit up +39%!
              </div>
            </div>
            <ForensicStamp
              topLabel="9M 2026 FCF"
              text="$7.61B CASH"
              subLabel="Real cash kept climbing"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_11_scenic_drive.mp4"
          mode="split"
          side="left"
          kicker="9-MONTH 2026 MOMENTUM"
          markerNote="Real operating profit reached $5.26B in the first 9 months of 2026."
        >
          <SafeKicker label="9M 2026 OPERATING PROFIT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="9M ENDED SEP 30, 2026" sub="+39% YoY real operating income" accent="ink" width={500}>
              $5.26B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Always separate paper taxes from operating cash!" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={420}>
            <SafeKicker label="9-MONTH OPERATING INCOME TRAJECTORY ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Uber 9-Month GAAP Operating Income — 9M 2025 vs 9M 2026 ($B)"
              subtitle="SEC FORM 10-Q FILED NOV 4, 2026 · +39% YEAR-OVER-YEAR OPERATING GROWTH"
              data={[
                { label: "9M 2025 EBIT", value: 3.79, displayValue: "$3.79B" },
                { label: "9M 2026 EBIT", value: 5.26, displayValue: "$5.26B", isRed: true },
                { label: "9M 2026 FCF", value: 7.61, displayValue: "$7.61B", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="9M 2026 Operating Cash Flow $7.91B minus $298M CapEx = $7.61B FCF" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={421}>
            <SafeKicker label="CHAPTER 05 · STEP INSIDE THE 3D FLOAT MACHINE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 252, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                PUTTING $61.8B OF ASSETS IN THREE DIMENSIONS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                3.1% PP&E · 96.7% FCF
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Why owning zero cars converts cash into $10.8B of buybacks →
              </div>
            </div>
            <ForensicStamp
              topLabel="3D DIORAMA"
              text="ZERO CARS OWNED"
              subLabel="Asset-light cash engine"
              x={1260}
              y={324}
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
