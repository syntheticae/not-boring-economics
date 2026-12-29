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
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS } from "../../../design/tokens";
import { FloatYieldLedgerBoard } from "../../../components/nbe/FloatYieldLedgerBoard";
import { type BeatSpec, type SubBeatSpec, buildBeatBlooms, buildBeatSfx, getBeat, getEp26Chapter } from "./chapterHelpers";

const CH07 = getEp26Chapter("ch07");
const B1 = getBeat(CH07, "not_a_real_bank"); // 0..625 (625f)
const B2 = getBeat(CH07, "cfpb_risk_warning"); // 625..1240 (615f)
const B3 = getBeat(CH07, "margin_reality_check"); // 1240..1862 (622f)
const B4 = getBeat(CH07, "closing_takeaway"); // 1862..2397 (535f)

function splitLeadBroll(beat: BeatSpec, leadBrollFrames: number, restCount: number): SubBeatSpec[] {
  const lead = Math.min(leadBrollFrames, beat.durationFrames);
  const rem = Math.max(0, beat.durationFrames - lead);
  const out: SubBeatSpec[] = [{ id: `${beat.id}_s01`, startFrame: 0, durationFrames: lead }];
  const base = Math.floor(rem / restCount);
  const extra = rem - base * restCount;
  let cursor = lead;
  for (let i = 0; i < restCount; i++) {
    const dur = base + (i < extra ? 1 : 0);
    out.push({ id: `${beat.id}_s${String(i + 2).padStart(2, "0")}`, startFrame: cursor, durationFrames: dur });
    cursor += dur;
  }
  return out;
}

const S1 = splitLeadBroll(B1, 151, 4); // [151, 119, 119, 118, 118]
const S2 = splitLeadBroll(B2, 151, 4); // [151, 116, 116, 116, 116]
const S3 = splitLeadBroll(B3, 151, 4); // [151, 118, 118, 118, 117]
const S4 = splitLeadBroll(B4, 151, 3); // [151, 128, 128, 128]

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch06:
 * S1[0](151, broll_14_glass_banks_sky) + S2[0](151, broll_13_cash_hands_bright)
 * + S3[0](151, broll_16_desk_notes_coffee) + S4[0](151, broll_15_morning_cup)
 * = 604f (25.2% of 2397f).
 */
export const brollDurationFrames = 604;

export const Ep26Ch07LimitsAndReality: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_not_a_real_bank (0..625) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_14_glass_banks_sky.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · WHY STARBUCKS STILL ISN'T A REAL BANK"
          badgeText="NOT THE NEXT JPMORGAN"
          badgeSub="Flip over your Starbucks Card and read the legal fine print — there is no bank charter behind that barcode."
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/marble_bank_cutout.png"
            label="NO BANK CHARTER"
            sublabel="No Fed window · No loans!"
            position="top-right"
            stickerSize={192}
            startFrame={10}
            durationFrames={130}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={701}>
              <SafeKicker label="CHARTERED BANK vs COFFEE RETAILER · LEGAL REALITY" tone="ink" />
              <ComparisonScaleBoard
                leftEyebrow="FDIC-INSURED U.S. BANK"
                leftValue={250}
                leftPrefix="$"
                leftSuffix="K FDIC"
                leftSub="Can originate mortgages, issue auto loans & tap Federal Reserve lending windows under bank charter"
                unitCount={25}
                unitShape="box"
                rightEyebrow="STARBUCKS CORP (NO CHARTER)"
                rightStat="$0 FDIC"
                rightSub="Cannot make loans or tap the Fed — holds prepaid cash as an unsecured retail liability!"
                rightCutoutSrc="media/ep26/green_coffee_cup_cutout.png"
                startFrame={-4}
                slamFrame={12}
                x={88}
                y={192}
                width={1744}
                height={730}
              />
              <SourceBadge
                tag="REGULATORY BOUNDARY"
                text="No Bank Charter · No Mortgages · No Auto Loans · No Fed Discount Window"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={702}>
            <SafeKicker label="OFFICIAL STARBUCKS CARD TERMS · WORD FOR WORD" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="STARBUCKS CARD TERMS & CONDITIONS · OFFICIAL AGREEMENT"
              filingMeta="STARBUCKS.COM/TERMS/MANAGE-GIFT-CARDS · PRIMARY LEGAL DISCLOSURE"
              excerptLines={[
                {
                  text: "Your Starbucks Card balance is nonrefundable and may not be redeemed for cash except where required by law.",
                  highlightPhrase: "nonrefundable and may not be redeemed for cash",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "The dollar value on your Starbucks Card is not insured by the Federal Deposit Insurance Corporation (FDIC), nor does it earn interest.",
                  highlightPhrase:
                    "not insured by the Federal Deposit Insurance Corporation (FDIC), nor does it earn interest",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Zero FDIC. Zero interest. Nonrefundable!"
              x={140}
              y={196}
              width={1640}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "CASH REFUNDABLE?", value: "NO (STORE CREDIT)" },
                { label: "INTEREST EARNED", value: "0.00% APY", accent: true },
                { label: "FDIC PROTECTION", value: "$0 INSURED", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={703}>
            <SafeKicker label="THE THREE-LINE BARGAIN · PRINTED ON THE CARD" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 230,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="LEGAL CLAUSE 1" sub="Cannot cash out at an ATM!" accent="light" width={510}>
                NO REFUND
              </HeroMetricCard>
              <HeroMetricCard tag="LEGAL CLAUSE 2" sub="You earn zero yield on float!" accent="ink" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={12} color="#FF625B">
                  0.00%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="LEGAL CLAUSE 3" sub="Zero federal deposit backstop!" accent="light" width={510}>
                NO FDIC
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="STARBUCKS CARD TERMS · UNCHARTERED RETAILER"
              caption="Legally an unsecured corporate liability — nonrefundable, 0.00% APY, and zero FDIC deposit insurance coverage."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={704}>
            <SafeKicker label="SBUX BALANCE SHEET · FLOAT SHARE OF CORPORATE CASH" tone="red" />
            <MarkerDonutChart
              title="PREPAID FLOAT = *45.6%* OF CORPORATE CASH"
              subtitle="SBUX FY26 stored-value liability ($1,678.7M) compared against total cash & cash equivalents ($3,679.9M)"
              slices={[
                {
                  label: "Customer Float Equivalent (45.6%, Uninsured)",
                  value: 1678.7,
                  displayValue: "45.6% ($1.68B)",
                  isRed: true,
                },
                {
                  label: "Other Corporate Cash Reserves (54.4%)",
                  value: 2001.2,
                  displayValue: "54.4% ($2.00B)",
                },
              ]}
              centerLabel="45.6%"
              centerSub="OF CASH"
              x={88}
              y={182}
              width={1660}
              height={670}
              startFrame={-8}
              seed={704}
            />
            <SourceBadge
              tag="SBUX FY26 10-K"
              text="Cash $3,679.9M (+$184.3M STI = $3.86B) · Stored Value Float $1,678.7M (0% FDIC)"
              right={88}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_cfpb_risk_warning (625..1240) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_13_cash_hands_bright.mp4"
          mode="fullbleed"
          kicker="CFPB ISSUE SPOTLIGHT · NON-BANK PAYMENT APP RISK"
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="DEPOSIT PROTECTION GAP"
            unitLabel="FDIC vs NON-BANK APP"
            bars={[
              { label: "FDIC Insured Bank Limit", value: 250, displayValue: "$250,000" },
              { label: "Starbucks Card FDIC Cover", value: 10, displayValue: "$0 COVER", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={8}
            durationFrames={132}
          />
          <ContrastPenTag
            text="CFPB warning: non-bank balances carry real issuer risk!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={706}>
              <SafeKicker label="CONSUMER FINANCIAL PROTECTION BUREAU · JUNE 2023 SPOTLIGHT" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="CONSUMER FINANCIAL PROTECTION BUREAU (CFPB) · ISSUE SPOTLIGHT"
                filingMeta="ANALYSIS OF DEPOSIT INSURANCE COVERAGE ON FUNDS STORED THROUGH PAYMENT APPS"
                excerptLines={[
                  {
                    text: "Funds stored on non-bank payment and retail apps generally lack direct FDIC pass-through coverage and can be lost if the issuer fails.",
                    highlightPhrase: "lack direct FDIC pass-through coverage",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Unlike insured bank depositors made whole up to $250,000, prepaid cardholders stand in corporate bankruptcy as unsecured creditors.",
                    highlightPhrase: "unsecured creditors",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Behind $13.3B of senior debt in line!"
                x={140}
                y={196}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "INSURED BANK COLLAPSE", value: "FDIC MAKES WHOLE ($250K)" },
                  { label: "RETAILER DISTRESS", value: "UNSECURED CREDITOR", accent: true },
                  { label: "SENIOR DEBT AHEAD", value: "$13.28B BONDS FIRST", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={707}>
            <SafeKicker label="BANKRUPTCY WATERFALL · WHERE YOUR APP BALANCE STANDS" tone="red" />
            <MarkerFlowDiagram
              title="DISTRESS PRIORITY: *LENDERS FIRST*, *CARDS BEHIND*"
              subtitle="Why prepaid retail balances are legally unsecured corporate claims — not insured deposits"
              layout="horizontal"
              nodes={[
                { id: "q1", label: "SECURED", sub: "1st in line" },
                { id: "q2", label: "BONDHOLDERS", sub: "$13.3B senior debt" },
                { id: "q3", label: "CARDHOLDERS", sub: "Unsecured queue!", isRed: true },
                { id: "q4", label: "NO FDIC", sub: "Zero federal shield", isRed: true },
              ]}
              edges={[
                { from: "q1", to: "q2", label: "Paid First" },
                { from: "q2", to: "q3", label: "Behind Debt", isRed: true },
                { from: "q3", to: "q4", label: "Issuer Risk", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={707}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "SBUX SENIOR DEBT", value: "$13.28B CARRYING" },
                { label: "PREPAID CARDHOLDERS", value: "UNSECURED CREDITORS", accent: true },
                { label: "FDIC COVERAGE", value: "$0.00 (0% INSURED)", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={708}>
            <SafeKicker label="THE CREDITOR STACK · $13.28B BONDS vs $1.68B CARDS" tone="ink" />
            <MarkerSplitBar
              title="STANDING BEHIND *$13.28B* IN SENIOR DEBT"
              subtitle="Audited FY26 SBUX carrying debt ($13,276.9M) vs stored-value cardholders ($1,678.7M unsecured)"
              segments={[
                { label: "Institutional Bondholders (88.8% — Ahead)", value: 13276.9, displayValue: "$13.28B SENIOR DEBT" },
                { label: "Cardholders (11.2%)", value: 1678.7, displayValue: "$1.68B", isRed: true },
              ]}
              x={88}
              y={214}
              width={1744}
              height={410}
              startFrame={-8}
              seed={708}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "WHAT YOU GIVE UP", value: "FDIC SAFETY + 4% YIELD", accent: true },
                { label: "WHAT YOU GET BACK", value: "FASTER SCAN + BONUS STARS" },
                { label: "WHO WINS THE SPREAD", value: "STARBUCKS TREASURY", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={709}>
            <SafeKicker label="THE UNSPOKEN TRADE AT THE ESPRESSO COUNTER" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="WHAT YOU TRADE FOR CHECKOUT SPEED"
                fromValue="FDIC + 4% APY"
                toValue="BONUS STARS"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={86}
              />
              <HeroMetricCard tag="CREDITOR STATUS" sub="Behind institutional bondholders!" accent="light" width={510}>
                UNSECURED
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              items={[
                { label: "3-MO T-BILL YIELD", value: "4.32% RISK-FREE" },
                { label: "APP BALANCE YIELD", value: "0.00% + STARS", accent: true },
                { label: "CFPB GUIDANCE", value: "DON'T PARK LARGE CASH", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_margin_reality_check (1240..1862) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_16_desk_notes_coffee.mp4"
          mode="fullbleed"
          kicker="REALITY CHECK · FLOAT CANNOT RESCUE STORE OPERATIONS"
          badgeText="MARGINS STILL RULE"
          badgeSub="When U.S. store traffic dipped -4% in FY25, GAAP operating margin nearly halved despite $1.75B in free float."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="14.95% → 7.90%"
            sublabel="Margin nearly halved!"
            position="top-right"
            stickerSize={192}
            startFrame={10}
            durationFrames={130}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={711}>
              <SafeKicker label="SBUX AUDITED 10-K · THREE-YEAR GAAP OPERATING MARGIN" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <StagedMarkerLineChart
                  title="STORE TRAFFIC SLUMP *HALVED* OPERATING MARGIN"
                  subtitle="Starbucks consolidated GAAP operating margin (%) across FY2024–FY2026 (Audited Form 10-K)"
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={665}
                  maxValue={18}
                  series={[
                    {
                      name: "SBUX GAAP Operating Margin (%)",
                      isRed: true,
                      revealStartFrame: 2,
                      revealDurationFrames: 36,
                      points: [
                        { label: "FY2024 ($5.41B Op Inc)", value: 14.95, displayValue: "14.95%" },
                        { label: "FY2025 (-4% U.S. Txns)", value: 7.9, displayValue: "7.90%" },
                        { label: "FY2026 (+6.2% Comps)", value: 9.74, displayValue: "9.74%" },
                      ],
                    },
                  ]}
                  calloutText="Even $1.75B FY25 float couldn't stop margin halving!"
                  calloutFrame={30}
                  seed={711}
                />
              </div>
              <SourceBadge
                tag="SBUX FY26 10-K"
                text="Operating Income: $5,408.8M (14.95%) → $2,936.6M (7.90%) → $3,691.1M (9.74%)"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={712}>
            <SafeKicker label="NOTE 11 FOOTNOTE · CHINA JV CARVE-OUT vs ORGANIC GROWTH" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="EX-CHINA, *ORGANIC* FLOAT GREW *+7.2%*"
                subtitle="SBUX Note 11 stored-value liability reconciliation (FY25 ending → FY26 post-China JV vs ex-China organic)"
                rows={[
                  { label: "FY2025 Global Stored-Value Float", value: 1751.7, displayValue: "$1,751.7M" },
                  {
                    label: "Q3 FY26 China Retail JV Carve-Out (Boyu 60%)",
                    value: 199.7,
                    displayValue: "-$199.7M",
                    isRed: true,
                    note: "Divested balances",
                  },
                  { label: "FY2026 Reported Headline Global Float", value: 1678.7, displayValue: "$1,678.7M" },
                  {
                    label: "FY2026 Organic Float (Ex-China Carve-Out)",
                    value: 1878.4,
                    displayValue: "$1,878.4M",
                    isRed: true,
                    note: "+7.2% YoY organic!",
                  },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={630}
                startFrame={-10}
                rowStaggerFrames={8}
                barDurationFrames={14}
                seed={712}
              />
            </div>
            <SourceBadge
              tag="NOTE 11 RECON"
              text="Headline -$73.0M from -$199.7M China JV · Organic Ex-China +$126.7M (+7.2%)"
              right={88}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={713}>
            <SafeKicker label="FY26 NOTE 11 ROLLFORWARD · EXACT SEC AUDIT TRAIL" tone="ink" />
            <PnLStatement
              filingTag="SBUX FY2026 FORM 10-K · NOTE 11 ROLLFORWARD"
              title="STORED VALUE & LOYALTY RECONCILIATION"
              period="FISCAL YEAR ENDED SEP 27, 2026"
              unitNote="(USD in millions)"
              valueColLabel="AMOUNT"
              pctColLabel="DRIVER"
              rows={[
                { label: "Beginning Balance (FY2025 Ending)", value: "$1,751.7M", pct: "Start Pool" },
                { label: "Card Activations, Reloads & Stars Earned", value: "+$15,130.7M", pct: "Gross Inflow" },
                { label: "Redemptions & Breakage Recognized", value: "($14,995.1M)", pct: "Net +$135.6M" },
                { label: "China Retail Divestiture (Boyu 60% JV) & FX", value: "($208.6M)", pct: "-$199.7M JV", highlightRed: true },
                {
                  label: "Ending Stored-Value Liability (Ex-China +7.2%)",
                  value: "$1,678.7M",
                  pct: "Core Rising!",
                  isTotal: true,
                  highlightRed: true,
                },
              ]}
              activeRowIndex={3}
              circleRowIndex={4}
              circleStartFrame={18}
              x={120}
              y={182}
              width={1680}
              startFrame={-8}
              framesPerRow={7}
              footnote="Source: Starbucks Corp. FY2026 Form 10-K (Note 11, filed Nov 12, 2026). Organic ex-China float rose +$126.7M (+7.2%)."
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={714}>
            <SafeKicker label="THE DOUBLE VERDICT · ENGINE STRONG, STORES STILL MATTER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 230,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 36,
              }}
            >
              <HeroMetricCard tag="FY25 MARGIN SLUMP" sub="14.95% → 7.90% when traffic fell!" accent="light" width={510}>
                7.90%
              </HeroMetricCard>
              <HeroMetricCard tag="CHINA JV CARVE-OUT" sub="One-time regional divestiture!" accent="ink" width={510}>
                -$199.7M
              </HeroMetricCard>
              <HeroMetricCard tag="ORGANIC EX-CHINA" sub="Core U.S. deposit engine climbing!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={14} color="#FFFFFF">
                  +7.2% YoY
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep26/vault_wheel_cutout.png"
              tag="FY26 REBOUND · FLOAT HELPS, OPERATIONS WIN"
              caption="GAAP margin rebounded to 9.74% (+6.2% comps) and organic ex-China float climbed +7.2% to $1,878.4M."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_closing_takeaway (1862..2397) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_15_morning_cup.mp4"
          mode="fullbleed"
          kicker="THE FINAL TAKEAWAY · BEFORE YOU TAP +$50 RELOAD"
          brightness={1.05}
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={150}
            y={530}
            width={760}
            height={130}
            label="MORE THAN TOMORROW'S ESPRESSO"
            startFrame={10}
            durationFrames={124}
            seed={715}
          />
          <ContrastPenTag
            text="Pause next time your app offers bonus Stars for $50!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={716}>
              <SafeKicker label="THE COMPLETE AUDIT · STARBUCKS' ZERO-COST CREDIT LINE" tone="red" />
              <div style={{ position: "absolute", left: 130, top: 204 }}>
                <FloatYieldLedgerBoard
                  width={1660}
                  startFrame={-28}
                  stampFrame={14}
                  headline="Your *$50 Reload* Funds a *$1.68B* Zero-Cost Vault"
                  stampLabel="0% INTEREST · ZERO FDIC · $222M BREAKAGE"
                  stampSub="AUDITED SBUX FY2026 FORM 10-K"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={717}>
            <SafeKicker label="WHAT ACTUALLY CROSSES THE COUNTER" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              backgroundWord="0% CREDIT"
              x={88}
              y={158}
              width={1744}
              height={640}
              cutoutWidth={410}
              rotationDeg={-4}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              items={[
                { label: "CREDIT LINE EXTENDED", value: "$1.68B @ 0.00%", accent: true },
                { label: "DEPOSIT INSURANCE", value: "$0 FDIC PROTECTION", accent: true },
                { label: "ANNUAL BREAKAGE BONUS", value: "$222.2M ZERO COGS" },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={718}>
            <SafeKicker label="NOT BORING ECONOMICS · EPISODE 26 AUDIT COMPLETE" tone="ink" />
            <ForensicStamp
              topLabel="BIGGEST UNCHARTERED COFFEE VAULT"
              text="$1.68B @ 0%"
              subLabel="NO CHARTER · NO FDIC · 85% OF U.S. BANKS SMALLER"
              x={450}
              y={288}
              width={1020}
              rotationDeg={-2.8}
              startFrame={8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "PRIMARY FILINGS", value: "SBUX FY26 · CMG & MCD FY25" },
                { label: "BANKING & RISK", value: "FDIC Q3 2026 · CFPB 2023", accent: true },
                { label: "VERDICT", value: "0% CORPORATE CREDIT LINE", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
