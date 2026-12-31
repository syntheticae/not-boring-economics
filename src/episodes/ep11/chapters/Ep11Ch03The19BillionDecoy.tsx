import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep11Ui";
import { FranchiseFeeSplitCard } from "../components/FranchiseFeeSplitCard";
import { buildBeatSfx, getBeat, getEp11Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp11Chapter("ch03");
const B1 = getBeat(CH03, "headline_mirage");
const B2 = getBeat(CH03, "fee_engine_revealed");
const B3 = getBeat(CH03, "folio_split_card");

const S1 = sliceSubShots(B1, 145); // [145, 145, 145, 145, 144, 144, 144]
const S2 = sliceSubShots(B2, 145); // [138x8, 137x3]
const S3 = sliceSubShots(B3, 145); // [136, 135, 135, 135, 135]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](145) + S1[3](145) + S1[6](144) = 434
 * B2: S2[1](138) + S2[4](138) + S2[7](138) + S2[10](137) = 551
 * B3: S3[0](136) + S3[3](135) = 271
 * Total = 1256f (39.2% of 3203f).
 */
export const brollDurationFrames = 1256;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep11Ch03The19BillionDecoy: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 34, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 982, endFrame: 1000, fadeFrames: 5 },
          { startFrame: 2497, endFrame: 2515, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: headline_mirage (0..1012) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_12_office_finance.mp4"
            mode="fullbleed"
            kicker="MARRIOTT FY2025 FORM 10-K · ITEM 8"
            markerNote="$26.19B headline revenue hides a massive accounting decoy."
          />
          <ContrastPenTag text="73.3% of Marriott's revenue is pass-through!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={312}>
            <SafeKicker label="MARRIOTT FY2025 INCOME STATEMENT" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="MAR FY2025 REVENUE AUDIT"
              subHeader="SEC FORM 10-K · CONSOLIDATED"
              items={[
                { label: "Reported Total Revenue", price: "$26,186M" },
                { label: "Cost Reimbursements (73.3%)", price: "$19,204M" },
                { label: "Ex-Reimb. True Revenue", price: "$6,982M" },
                { label: "Operating Income", price: "$4,141M" },
              ]}
              strikeIndex={1}
              strikeStartFrame={18}
              circleIndex={2}
              circleStartFrame={30}
              footer="STRIP THE $19.2B DECOY → 59.3% OPERATING MARGIN"
              x={540}
              y={176}
              width={840}
              rotationDeg={-1.2}
            />
            <SourceBadge tag="MAR FY25 10-K" text="Item 8 Consolidated Statements of Income" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={313}>
              <SafeKicker label="REVENUE COMPOSITION · FY2025" tone="red" left={88} top={112} />
              <MarkerDonutChart
                title="Three-Quarters of Headline Revenue Is Pass-Through"
                subtitle="MARRIOTT FY2025 FORM 10-K · $26,186M TOTAL REVENUE"
                slices={[
                  { label: "Cost Reimbursements (Pass-Through)", value: 19204, displayValue: "$19.20B (73.3%)" },
                  { label: "Gross Franchise & Mgmt Fees", value: 5438, displayValue: "$5.44B (20.8%)", isRed: true },
                  { label: "Owned, Leased & Other", value: 1544, displayValue: "$1.54B (5.9%)" },
                ]}
                centerLabel="73.3%"
                centerSub="PASS-THROUGH"
                x={140}
                y={184}
                width={1580}
                height={700}
                startFrame={0}
              />
              <SourceBadge tag="MAR FY25 10-K" text="Reimbursed costs are hotel-owner payroll & marketing pools" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_01_hotel_room.mp4"
          mode="split"
          side="left"
          kicker="WHY GAAP COUNTS IT AS REVENUE"
          markerNote="Hotel owners reimburse Marriott for staff & Bonvoy pool."
        >
          <SafeKicker label="THE PASS-THROUGH BLOCK" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="COST REIMBURSEMENTS · FY25" sub="73.3% of GAAP top line" accent="ink" width={490}>
              $19.20B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="In one pocket — straight out the other!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={315}>
            <SafeKicker label="REIMBURSEMENTS ACTUALLY LOST MONEY" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT FY2025 FORM 10-K · COST REIMBURSEMENTS"
              filingMeta="SEC ACCESSION 0001048286-26-000007 · ITEM 8"
              excerptLines={[
                { text: "Cost reimbursement revenue reported in FY2025: $19,204 million." },
                { text: "Reimbursed expenses incurred in FY2025: $19,503 million — a net loss of -$299M.", highlightPhrase: "net loss of -$299M", highlightColor: "red", highlightFrame: 14 },
                { text: "Same pattern at Hilton: $7,085M reimbursements vs $7,550M expenses (-$465M net).", highlightPhrase: "-$465M net", highlightColor: "red", highlightFrame: 28 },
              ]}
              marginNote="Zero profit margin — pure accounting fog!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.5}
            />
            <SourceBadge tag="MAR & HLT 10-Ks" text="GAAP gross-up makes margins look artificially low" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={316}>
            <SafeKicker label="PASS-THROUGH NET RESULT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                $19,204M IN — $19,503M OUT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={14} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>-$299M</span>
                </RedPenWrap>{" "}
                NET LOSS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Almost three-quarters of GAAP revenue made negative money.
              </div>
            </div>
            <ForensicStamp
              topLabel="ACCOUNTING DECOY"
              text="STRIP IT OUT"
              subLabel="Reveal the real engine"
              x={1280}
              y={316}
              width={540}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="MAR FY25 10-K" text="Cost Reimbursements -$299M Net" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_08_dollar_bills.mp4"
            mode="fullbleed"
            kicker="NOW LOOK AT THE OTHER 27%"
            markerNote="Erase the $19.2B fog — watch the real profit machine appear."
          />
          <ContrastPenTag text="Ex-reimbursement revenue: $6.98B → $4.14B OpInc!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: fee_engine_revealed (1012..2527) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={321}>
            <SafeKicker label="GAAP MIRAGE vs. TRUE FEE ENGINE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 120, top: 184 }}>
              <PaperVsCashReconciler
                filingTag="SEC FORM 10-K · MARRIOTT INTERNATIONAL · FY2025"
                leftTitle="HEADLINE GAAP"
                leftSubtitle="WITH $19.2B PASS-THROUGH"
                leftRows={[
                  { label: "Total GAAP Revenue", value: "$26.19B", tone: "ink" },
                  { label: "Cost Reimbursements", value: "$19.20B", tone: "strike" },
                  { label: "Operating Income", value: "$4.14B", tone: "muted" },
                ]}
                leftTotalLabel="HEADLINE GAAP MARGIN"
                leftTotalValue="15.8%"
                bridgeLabel="STRIP DECOY"
                rightTitle="TRUE FEE ENGINE"
                rightSubtitle="EX-REIMBURSEMENT ECONOMICS"
                rightRows={[
                  { label: "Ex-Reimb. Revenue", value: "$6.98B", tone: "ink", highlight: true },
                  { label: "Gross Fees (Off Top)", value: "$5.44B", tone: "red", highlight: true },
                  { label: "G&A + D&A Overhead", value: "-$1.08B", tone: "muted" },
                  { label: "Operating Income", value: "$4.14B", tone: "red", highlight: true },
                ]}
                rightTotalLabel="EX-REIMB. OP MARGIN"
                rightTotalValue="59.3%"
                stampLabel="SOFTWARE MARGIN"
                footerCaption="Erase $19.20B pass-through noise → Marriott operates at a 59.3% fee margin."
                startFrame={4}
                stampFrame={32}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_07_credit_card.mp4"
          mode="split"
          side="right"
          kicker="THREE HIGH-MARGIN FEE STREAMS"
          markerNote="Franchise, Base Mgmt & Incentive Fees = $5.44B."
        >
          <SafeKicker label="THE $5.44B FEE ENGINE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FRANCHISE FEES ALONE" sub="Biggest single profit pillar" accent="red" width={490}>
              $3.33B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="+ $1.32B base + $791M incentive!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={323}>
              <SafeKicker label="MARRIOTT FY2025 PROFIT WATERFALL" tone="red" left={88} top={112} />
              <MarkerWaterfallChart
                title="From $5.44B Gross Fees to $4.14B Operating Income"
                subtitle="MARRIOTT FY2025 FORM 10-K ($ MILLIONS)"
                steps={[
                  { label: "Franchise", delta: 3325, displayValue: "$3,325M", kind: "start" },
                  { label: "Base Mgmt", delta: 1322, displayValue: "+$1,322M", kind: "positive" },
                  { label: "Incentive", delta: 791, displayValue: "+$791M", kind: "positive" },
                  { label: "Owned Net", delta: 218, displayValue: "+$218M", kind: "positive" },
                  { label: "G&A+D&A+Reimb", delta: -1515, displayValue: "-$1,515M", kind: "negative" },
                  { label: "Op. Income", delta: 4141, displayValue: "$4,141M", kind: "total", isRed: true },
                ]}
                x={120}
                y={192}
                width={1680}
                height={700}
                startFrame={0}
              />
              <SourceBadge tag="MAR FY25 10-K" text="Gross Fees $5,438M + Owned Net $218M - Overhead/Reimb Net = $4,141M" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={324}>
            <SafeKicker label="THE 51 OWNED HOTELS PROVE THE POINT" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT FY2025 FORM 10-K · OWNED & LEASED SEGMENT"
              filingMeta="ITEM 8 · DIRECT REAL ESTATE VS. ASSET-LIGHT FEES"
              excerptLines={[
                { text: "Owned, leased & other revenue totaled $1,679M — but direct operating costs consumed $1,461M.", highlightPhrase: "$1,461M", highlightColor: "red", highlightFrame: 12 },
                { text: "Net direct profit from Marriott's own buildings: just $218M (only 5.3% of Operating Income).", highlightPhrase: "just $218M", highlightColor: "red", highlightFrame: 26 },
                { text: "Meanwhile, pure intangible fee contracts delivered $5,438M with $870M G&A and $213M D&A." },
              ]}
              marginNote="That is why Marriott refuses to own buildings!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={0.6}
            />
            <SourceBadge tag="MAR FY25 10-K" text="Owned/Leased $1,679M rev - $1,461M cost = $218M net" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_02_glass_towers.mp4"
          mode="split"
          side="left"
          kicker="IP VALUED AT 9.8× ITS REAL ESTATE"
          markerNote="Look at the asset side of Marriott's balance sheet."
        >
          <SafeKicker label="BRANDS VS. BRICKS" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="BRANDS + GOODWILL + CONTRACTS" sub="9.8× its $1.95B physical PP&E" accent="red" width={490}>
              $19.24B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Software balance sheet wearing a hotel logo!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={326}>
            <SafeKicker label="INTANGIBLE MOAT VS. CONCRETE · FY2025" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="BRANDS, GOODWILL & CONTRACTS (MAR)"
              leftValue={19.24}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={2}
              leftSub="Intangible IP & franchise agreements (FY25 10-K)"
              unitCount={80}
              unitShape="card"
              rightEyebrow="PHYSICAL PROPERTY & EQUIPMENT"
              rightStat="$1.95B"
              rightSub="9.8× more value in trademarks & contracts than concrete!"
              rightCutoutSrc="media/ep11/hotel_keycard_cutout.png"
              startFrame={4}
              slamFrame={26}
              x={88}
              y={180}
              width={1744}
              height={760}
            />
            <SourceBadge tag="MAR FY25 10-K" text="Brands/Goodwill/Contracts $19,243M vs Net PP&E $1,954M" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={327}>
            <SafeKicker label="THE OVERHEAD ADVANTAGE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                10,000 HOTELS · TINY CORPORATE FOOTPRINT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $870M G&amp;A ·{" "}
                <RedPenWrap mode="underline" startFrame={14} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$213M</span>
                </RedPenWrap>{" "}
                D&amp;A
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Running $5.44B in pure fee streams with SaaS-like fixed costs.
              </div>
            </div>
            <ForensicStamp
              topLabel="FY2025 NET INCOME"
              text="$2.60 BILLION"
              subLabel="37.3% ex-reimb. net margin"
              x={1280}
              y={316}
              width={540}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="MAR FY25 10-K" text="G&A $870M · D&A $213M · Net Income $2,601M" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_05_hotel_pool.mp4"
          mode="split"
          side="right"
          kicker="ZERO ROOM-REPAIR BILLS"
          markerNote="When a storm hits a resort roof, corporate writes $0."
        >
          <SafeKicker label="RISK ASYMMETRY" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MARRIOTT EX-REIMB MARGIN" sub="Matches elite software firms" accent="ink" width={490}>
              59.3%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Hotels behave like software when you skip the bricks!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={329}>
            <SafeKicker label="FEE STRUCTURE BREAKDOWN · FY2025" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="MARRIOTT FEE LEDGER"
              subHeader="FY2025 FORM 10-K ($ MILLIONS)"
              items={[
                { label: "Franchise Fees (Royalties+Card)", price: "$3,325M" },
                { label: "Base Management Fees", price: "$1,322M" },
                { label: "Incentive Management Fees", price: "$791M" },
                { label: "TOTAL GROSS FEE REVENUE", price: "$5,438M" },
                { label: "Owned / Leased Net Profit", price: "$218M" },
              ]}
              circleIndex={3}
              circleStartFrame={22}
              footer="FRANCHISE + BASE = 85.5% TIED TO TOP-LINE REVENUE"
              x={540}
              y={170}
              width={840}
              rotationDeg={1.0}
            />
            <SourceBadge tag="MAR FY25 10-K" text="85.5% of gross fees sit ahead of hotel profitability" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={330}>
            <SafeKicker label="WHY BASE & FRANCHISE FEES ARE KING" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT FY2025 FORM 10-K · REVENUE RECOGNITION"
              filingMeta="HOW FRANCHISE & BASE FEES PROTECT CORPORATE CASH"
              excerptLines={[
                { text: "Franchise fees ($3,325M) and base management fees ($1,322M) are tied to gross room revenues.", highlightPhrase: "gross room revenues", highlightColor: "red", highlightFrame: 12 },
                { text: "Even if rising wages or debt erase a landlord's profit, Marriott's top-line cut still clears.", highlightPhrase: "top-line cut still clears", highlightColor: "red", highlightFrame: 26 },
                { text: "Only incentive management fees ($791M — 14.5% of fees) depend on hotel operating profit." },
              ]}
              marginNote="Top-line royalties = recession armor!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[10].startFrame} durationInFrames={S2[10].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_04_resort_towers.mp4"
            mode="fullbleed"
            kicker="FOLLOW ONE NIGHT'S HOTEL BILL"
            markerNote="Watch what happens to your $190.33 folio at checkout."
          />
          <ContrastPenTag text="Trace a single $190.33 room receipt →" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: folio_split_card (2527..3203) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_05_hotel_pool.mp4"
            mode="fullbleed"
            kicker="ONE KEYCARD · TWO ASYMMETRIC LEDGERS"
            markerNote="Same building, same guest — radically different economics."
          />
          <ContrastPenTag text="Watch the front-desk fee fork in action!" left={88} bottom={124} fontSize={44} />
        </AbsoluteFill>
      </Sequence>

      {/* HERO INNOVATION BET: FranchiseFeeSplitCard (16:9 showcase) */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={332}>
              <SafeKicker label="THE FRONT-DESK FORK · AUDITED FY2025 ECONOMICS" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 140, top: 204 }}>
                <FranchiseFeeSplitCard
                  filingTag="SEC FORM 10-K · MAR vs. HST · FY2025"
                  folioHeader="GUEST FOLIO · U.S./CAN AVG"
                  folioPrice="$190.33"
                  folioSub="Paid at the front desk"
                  franchisorTitle="BRAND FRANCHISOR (MARRIOTT)"
                  franchisorBadge="FIRST CUT OFF TOP"
                  franchisorHeadline="59.3%"
                  ownerTitle="BUILDING LANDLORD (HOST HOTELS)"
                  ownerBadge="PAYS WALLS, DEBT & CAPEX"
                  ownerHeadline="14.0%"
                  stampLabel="FIRST CUT TAKEN"
                  footerCaption="One $190.33 room swipe forks into a 59.3% fee tollbooth and a 14.0% real-estate slog."
                  startFrame={4}
                  stampFrame={30}
                  width={1640}
                />
              </div>
              <SourceBadge tag="AUDITED 10-Ks" text="MAR $5.44B Gross Fees (59.3% Ex-Reimb) vs HST $10.64B PP&E (14.0%)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
            <DarkLedgerGrid opacity={0.75} />
            <MotionHold seed={333}>
              <SafeKicker label="THE ASYMMETRY VERDICT" tone="ink" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                  MARRIOTT EX-REIMB. vs. HOST HOTELS LANDLORD
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  59.3% vs. 14.0%
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  Same front desk — over four times the operating margin.
                </div>
              </div>
              <ForensicStamp
                topLabel="MARGIN MULTIPLE"
                text="4.2× WIDER"
                subLabel="Without buying a single brick"
                x={1280}
                y={316}
                width={540}
                startFrame={16}
                rotationDeg={-3}
              />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_07_credit_card.mp4"
          mode="split"
          side="left"
          kicker="NOW SOLVE THE HIGHWAY PUZZLE"
          markerNote="If franchising prints 59% margins, why launch 37 different brands?"
        >
          <SafeKicker label="THE NEXT QUESTION" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MARRIOTT OPEN BRANDS" sub="From Ritz-Carlton to Fairfield" accent="red" width={490}>
              37 FLAGS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Not for travelers — for a contract loophole!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={335}>
            <SafeKicker label="CHAPTER 3 AUDIT CLOSED" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="REVENUE DECOY STRIPPED"
              subHeader="MARRIOTT FY2025 KEY TAKEAWAYS"
              items={[
                { label: "Pass-Through Decoy (73.3%)", price: "-$299M NET" },
                { label: "Gross Franchise & Mgmt Fees", price: "$5,438M" },
                { label: "True Ex-Reimb. Margin", price: "59.3%" },
                { label: "Next Mystery: Why 37 Logos?", price: "CH. 4 →" },
              ]}
              circleIndex={2}
              circleStartFrame={18}
              footer="SOURCE: MARRIOTT FY2025 FORM 10-K"
              x={540}
              y={180}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
