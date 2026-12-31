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
import { NBE_COLORS } from "../../../design/tokens";
import { type BeatSpec, type SubBeatSpec, buildBeatBlooms, buildBeatSfx, getBeat, getEp26Chapter } from "./chapterHelpers";

const CH06 = getEp26Chapter("ch06");
const B1 = getBeat(CH06, "peer_comparison_setup"); // 0..535 (535f)
const B2 = getBeat(CH06, "cmg_vs_sbux_bars"); // 535..1172 (637f)
const B3 = getBeat(CH06, "mcd_debt_contrast"); // 1172..1756 (584f)
const B4 = getBeat(CH06, "caffeine_habit_moat"); // 1756..2375 (619f)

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

const S1 = splitLeadBroll(B1, 150, 3); // [150, 129, 128, 128]
const S2 = splitLeadBroll(B2, 150, 4); // [150, 122, 122, 122, 121]
const S3 = splitLeadBroll(B3, 150, 4); // [150, 109, 109, 108, 108]
const S4 = splitLeadBroll(B4, 150, 4); // [150, 118, 117, 117, 117]

/**
 * 4 unique allocated Ch06 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch05 or Ch07:
 * S1[0](150, broll_09_portafilter_lock) + S2[0](150, broll_11_fanning_hundreds)
 * + S3[0](150, broll_10_financial_towers) + S4[0](150, broll_12_counting_cash)
 * = 600f (25.3% of 2375f).
 */
export const brollDurationFrames = 600;

export const Ep26Ch06PeerComparison: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_peer_comparison_setup (0..535) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_09_portafilter_lock.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · WHY RIVALS CAN'T COPY THE COFFEE VAULT"
          badgeText="THE PEER TEST"
          badgeSub="If 0% customer float is such an obvious superpower, why can't Chipotle or McDonald's copy it?"
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="SBUX vs PEERS"
            sublabel="Audited 10-K showdown!"
            position="top-right"
            stickerSize={192}
            startFrame={10}
            durationFrames={128}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={601}>
              <SafeKicker label="AUDITED FORM 10-K SHOWDOWN · STORED-VALUE FLOAT" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 204 }}>
                <EditorialBarChart
                  title="THE *$1.68B* FLOAT GAP JUMPS OFF THE PAGE"
                  subtitle="Audited prepaid card & loyalty float across three restaurant giants (Latest Form 10-K)"
                  rows={[
                    {
                      label: "Starbucks (SBUX · FY26 Note 11)",
                      value: 1678.7,
                      displayValue: "$1.68B",
                      isRed: true,
                      note: "9.6× Chipotle cards",
                    },
                    {
                      label: "Chipotle (CMG · FY25 Gift Cards)",
                      value: 174.6,
                      displayValue: "$175M",
                      note: "Post-holiday peak",
                    },
                    {
                      label: "McDonald's (MCD · FY25 10-K)",
                      value: 8.0,
                      displayValue: "$0 FLOAT",
                      note: "No material wallet",
                    },
                  ]}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={610}
                  startFrame={-12}
                  rowStaggerFrames={8}
                  barDurationFrames={14}
                  seed={601}
                />
              </div>
              <SourceBadge
                tag="SEC 10-K AUDIT"
                text="SBUX FY26 ($1,678.7M) · CMG FY25 ($174.6M cards) · MCD FY25 ($0 Material Float)"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={602}>
            <SafeKicker label="COMBINED PREPAID CARD POOL · THREE GIANTS" tone="red" />
            <MarkerDonutChart
              title="STARBUCKS CAPTURES *90.6%* OF THE PEER FLOAT"
              subtitle="Share of combined audited card/stored-value float across SBUX ($1,678.7M), CMG ($174.6M) & MCD ($0)"
              slices={[
                { label: "Starbucks Stored-Value Float", value: 1678.7, displayValue: "90.6% ($1.68B)", isRed: true },
                { label: "Chipotle Gift Card Liability", value: 174.6, displayValue: "9.4% ($174.6M)" },
              ]}
              centerLabel="90.6%"
              centerSub="SBUX SHARE"
              x={88}
              y={182}
              width={1660}
              height={670}
              startFrame={-8}
              seed={602}
            />
            <SourceBadge
              tag="THREE-CHAIN POOL"
              text="$1,678.7M SBUX vs $174.6M CMG vs $0 MCD (Latest Audited Form 10-Ks)"
              right={88}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={603}>
            <SafeKicker label="MASSIVE APPS · TOTALLY DIFFERENT BALANCE SHEETS" tone="ink" />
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
              <HeroMetricCard tag="STARBUCKS (SBUX)" sub="36M active Rewards · 0% float!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={12}>
                  $1.68B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="CHIPOTLE (CMG)" sub="$11.9B sales · tiny card float!" accent="ink" width={510}>
                $175M
              </HeroMetricCard>
              <HeroMetricCard tag="MCDONALD'S (MCD)" sub="$26.9B rev · zero card wallet!" accent="light" width={510}>
                $0
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep26/green_coffee_cup_cutout.png"
              tag="FORM 10-K PEER AUDIT · SBUX vs CMG vs MCD"
              caption="SBUX holds $1,678.7M in 0% float (9.6x CMG's $174.6M gift cards); MCD discloses zero material prepaid wallet."
              left={88}
              bottom={84}
              width={1744}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_cmg_vs_sbux_bars (535..1172) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_11_fanning_hundreds.mp4"
          mode="fullbleed"
          kicker="PEER #1 · CHIPOTLE MEXICAN GRILL (CMG FY2025 FORM 10-K)"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="PREPAID FLOAT GAP ($M)"
            unitLabel="SBUX FY26 vs CMG FY25"
            bars={[
              { label: "SBUX Stored-Value Float", value: 1678.7, displayValue: "$1,678.7M", isRed: true },
              { label: "CMG Total Unearned Rev", value: 240.4, displayValue: "$240.4M" },
              { label: "CMG Gift Cards (Dec 31)", value: 174.6, displayValue: "$174.6M", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={132}
          />
          <ContrastPenTag
            text="$11.9B digital powerhouse — yet tiny gift card float!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={605}>
              <SafeKicker label="CMG FY2025 FORM 10-K · UNEARNED REVENUE & BREAKAGE" tone="ink" />
              <PnLStatement
                filingTag="SEC EDGAR · PEER BALANCE SHEET AUDIT"
                title="CHIPOTLE vs STARBUCKS FLOAT LEDGER"
                period="CMG FY25 vs SBUX FY26"
                unitNote="Latest Audited Annual Form 10-K Filings"
                valueColLabel="CHIPOTLE"
                pctColLabel="STARBUCKS"
                rows={[
                  { label: "Total Annual Net Revenue", value: "$11.93B", pct: "$37.91B" },
                  { label: "GAAP Operating Margin", value: "16.2%", pct: "9.7%" },
                  { label: "Prepaid Gift Card Float (Stored Value)", value: "$174.6M", pct: "$1,678.7M", highlightRed: true },
                  { label: "Annual Gift Card Breakage Revenue", value: "$27.9M", pct: "$222.2M", isTotal: true, highlightRed: true },
                ]}
                activeRowIndex={3}
                circleRowIndex={3}
                circleStartFrame={8}
                x={120}
                y={190}
                width={1680}
                startFrame={-24}
                framesPerRow={5}
                footnote="Sources: SBUX FY26 10-K (Notes 1 & 11) and CMG FY25 10-K ($240.4M total unearned rev; $174.6M gift cards)."
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={606}>
            <SafeKicker label="FORGOTTEN CARD JACKPOT · SBUX vs CMG BREAKAGE" tone="red" />
            <MarkerSplitBar
              title="ANNUAL *BREAKAGE* REVENUE: *$222M* vs *$28M*"
              subtitle="Audited FY26 Starbucks ($222.2M) vs FY25 Chipotle ($27.9M) gift card breakage — an 8.0× chasm"
              segments={[
                { label: "Starbucks Breakage (88.8%)", value: 222.2, displayValue: "$222.2M (8×)", isRed: true },
                { label: "Chipotle (11.2%)", value: 27.9, displayValue: "$27.9M" },
              ]}
              x={88}
              y={214}
              width={1744}
              height={410}
              startFrame={-8}
              seed={606}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "SBUX BREAKAGE (FY26)", value: "$222.2M / YR", accent: true },
                { label: "CMG BREAKAGE (FY25)", value: "$27.9M / YR" },
                { label: "STARBUCKS MULTIPLIER", value: "8.0× LARGER", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={607}>
            <SafeKicker label="POST-HOLIDAY PEAK vs EVERYDAY HABIT · 9.6× FLOAT GAP" tone="red" />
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
                label="GIFT CARD FLOAT · CHIPOTLE → STARBUCKS"
                fromValue="$175M CMG"
                toValue="$1.68B SBUX"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={86}
              />
              <HeroMetricCard tag="FLOAT MULTIPLE" sub="Even after CMG's Dec 31 holiday peak!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={16} color="#FFFFFF">
                  9.6× BIGGER
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              items={[
                { label: "CMG GIFT CARDS (DEC 31)", value: "$174.6M" },
                { label: "CMG TOTAL UNEARNED", value: "$240.4M (7.0× LESS)" },
                { label: "SBUX GLOBAL FLOAT", value: "$1,678.7M (9.6× CARDS)", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={608}>
            <SafeKicker label="NEARLY TEN TO ONE · EVEN WITH CHIPOTLE'S MOBILE LANES" tone="ink" />
            <ForensicStamp
              topLabel="SBUX vs CMG · PREPAID CARD FLOAT"
              text="NEARLY 10 TO 1"
              subLabel="$1,678.7M STARBUCKS vs $174.6M CHIPOTLE GIFT CARDS"
              x={470}
              y={292}
              width={980}
              rotationDeg={-3.2}
              startFrame={8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "CMG ANNUAL SALES", value: "$11.93B (DIGITAL)" },
                { label: "CMG CARD FLOAT", value: "1.5% OF SALES" },
                { label: "SBUX CARD FLOAT", value: "9.6× BIGGER POOL", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_mcd_debt_contrast (1172..1756) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_10_financial_towers.mp4"
          mode="fullbleed"
          kicker="PEER #2 · MCDONALD'S CORP (MCD FY2025 FORM 10-K)"
          badgeText="$26.9B REV · $0 FLOAT"
          badgeSub="Global fast-food titan with huge loyalty traffic — yet zero material prepaid card float on its balance sheet."
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/burger_cutout.png"
            label="MCD FY25 10-K"
            sublabel="$0 prepaid wallet float!"
            position="top-right"
            stickerSize={192}
            startFrame={10}
            durationFrames={128}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={609}>
              <SafeKicker label="BALANCE SHEET CONTRAST · BOND DEBT vs FREE FLOAT" tone="red" />
              <ComparisonScaleBoard
                leftEyebrow="MCDONALD'S (MCD FY25 10-K)"
                leftValue={40}
                leftPrefix="$"
                leftSuffix="B DEBT"
                leftSub="No prepaid card float — pays $1.58B/yr (~4.0% avg) in corporate debt interest expense"
                unitCount={40}
                unitShape="coin"
                rightEyebrow="STARBUCKS PREPAID VAULT"
                rightStat="$1.68B @ 0%"
                rightSub="Free customer float funded at 0.00% — saving $64M–$91M/yr in debt coupons!"
                rightCutoutSrc="media/ep26/green_coffee_cup_cutout.png"
                startFrame={-4}
                slamFrame={12}
                x={88}
                y={192}
                width={1744}
                height={730}
              />
              <SourceBadge
                tag="CAPITAL STRUCTURE"
                text="MCD $39.97B Debt ($1,582M Interest) vs SBUX $1.68B @ 0% Customer Float"
                right={88}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={610}>
            <SafeKicker label="MCDONALD'S INTEREST TAB · $1.58 BILLION EVERY YEAR" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="ANNUAL *INTEREST* EXPENSE PAID TO LENDERS"
                subtitle="Audited annual corporate interest expense (MCD FY25 vs SBUX FY26 vs SBUX Card Float)"
                rows={[
                  {
                    label: "McDonald's Interest Expense ($39.97B Debt)",
                    value: 1582.0,
                    displayValue: "$1.58B / YR",
                    isRed: true,
                    note: "~4.0% avg cost",
                  },
                  {
                    label: "Starbucks Interest Expense ($13.28B Debt)",
                    value: 531.3,
                    displayValue: "$531M / YR",
                    note: "3.83% eff. rate",
                  },
                  {
                    label: "Starbucks Interest on $1.68B Card Float",
                    value: 12.0,
                    displayValue: "$0 / YR",
                    note: "0.00% paid!",
                  },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={610}
                startFrame={-10}
                rowStaggerFrames={8}
                barDurationFrames={14}
                seed={610}
              />
            </div>
            <SourceBadge
              tag="DEBT COST GAP"
              text="MCD Pays $1,582M Interest/Yr · SBUX Pays $0 on $1,678.7M Customer Float"
              right={88}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={611}>
            <SafeKicker label="TWO DIFFERENT WAYS TO FUND A GLOBAL EMPIRE" tone="ink" />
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
                label="MCDONALD'S ANNUAL DEBT INTEREST BILL"
                fromValue="$39.97B DEBT"
                toValue="$1.58B / YR"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={86}
              />
              <HeroMetricCard tag="MCD PREPAID WALLET" sub="250M loyalty goal — zero wallet!" accent="light" width={510}>
                $0 FLOAT
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_fries_cutout.png"
              items={[
                { label: "MCD FY25 REVENUE", value: "$26.89B (46.1% OP)" },
                { label: "MCD TOTAL DEBT", value: "$39.97B", accent: true },
                { label: "MCD INTEREST EXPENSE", value: "$1.58B / YEAR", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={612}>
            <SafeKicker label="BIG QUESTION · WHY CAN'T BURGERS OR BURRITOS COPY THIS?" tone="red" />
            <ForensicStamp
              topLabel="CHAPTER 06 · THE BEHAVIORAL MOAT"
              text="WHY ONLY COFFEE?"
              subLabel="DAILY CAFFEINE RITUAL vs OCCASIONAL LUNCH"
              x={470}
              y={292}
              width={980}
              rotationDeg={-2.8}
              startFrame={6}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/burger_cutout.png"
              items={[
                { label: "BURRITO / BURGER", value: "WEEKLY APPLE PAY TAP" },
                { label: "8:00 AM ESPRESSO", value: "5 DAYS A WEEK RITUAL", accent: true },
                { label: "THE RESULT", value: "WALLED-APP FLOAT MOAT", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_caffeine_habit_moat (1756..2375) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_12_counting_cash.mp4"
          mode="fullbleed"
          kicker="THE BEHAVIORAL MOAT · DAILY CAFFEINE vs OCCASIONAL LUNCH"
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1060}
            y={240}
            width={680}
            height={300}
            label="5× / WEEK CAFFEINE HABIT"
            startFrame={10}
            durationFrames={124}
            seed={614}
          />
          <ContrastPenTag
            text="Burritos are weekly — caffeine hits at 8 AM, 5 days a week!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={615}>
              <SafeKicker label="THE HABIT SHOWDOWN · BURGER vs 8:00 AM COFFEE" tone="ink" />
              <CutoutStage
                mode="peel-reveal"
                cutoutSrc="media/nbe/burger_cutout.png"
                hiddenCutoutSrc="media/ep26/green_coffee_cup_cutout.png"
                revealFrame={26}
                x={88}
                y={168}
                width={1744}
                height={630}
                cutoutWidth={330}
                rotationDeg={-3}
                startFrame={0}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep26/vault_wheel_cutout.png"
                items={[
                  { label: "BURGER / BURRITO", value: "TAP APPLE PAY & LEAVE" },
                  { label: "MORNING ESPRESSO", value: "5 DAYS / WEEK HABIT", accent: true },
                  { label: "FLOAT CAPTURED", value: "$1.68B WALLED APP", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={616}>
            <SafeKicker label="ANATOMY OF A CAFFEINE DEPOSIT MOAT" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              callouts={[
                {
                  fromX: 540,
                  fromY: 390,
                  toX: 775,
                  toY: 420,
                  label: "8:00 AM, 5× a week\ncaffeine ritual!",
                  noteX: 110,
                  noteY: 310,
                  curveOffset: -28,
                  startFrame: 6,
                },
                {
                  fromX: 1360,
                  fromY: 390,
                  toX: 1145,
                  toY: 430,
                  label: "Preload $30–$50\nfor bonus Stars!",
                  noteX: 1380,
                  noteY: 310,
                  curveOffset: 28,
                  startFrame: 16,
                },
              ]}
              x={790}
              y={215}
              width={1920}
              height={820}
              cutoutWidth={340}
              rotationDeg={-2}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/burger_cutout.png"
              items={[
                { label: "DRIVE-THRU FREQUENCY", value: "WEEKEND / OCCASIONAL" },
                { label: "REWARDS SHARE OF U.S.", value: "~60% COMPANY SALES", accent: true },
                { label: "STARBUCKS CARD SHARE", value: "~42% U.S. TRANSACTIONS", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={617}>
            <SafeKicker label="THE FLYWHEEL · WHY PREPAID FLOAT STICKS" tone="red" />
            <MarkerFlowDiagram
              title="HOW A *DAILY HABIT* BUILDS A *SHADOW VAULT*"
              subtitle="High purchase frequency + reload bonuses convert checking cash into idle app balances"
              layout="horizontal"
              nodes={[
                { id: "c1", label: "8 AM HABIT", sub: "5 days / week", isRed: true },
                { id: "c2", label: "BONUS STARS", sub: "+25 on $50 load" },
                { id: "c3", label: "IDLE CASH", sub: "$1.68B balance", isRed: true },
                { id: "c4", label: "0% MOAT", sub: "Unmatched by peers" },
              ]}
              edges={[
                { from: "c1", to: "c2", label: "App Nudge" },
                { from: "c2", to: "c3", label: "$15.1B/yr", isRed: true },
                { from: "c3", to: "c4", label: "9.6× CMG", isRed: true },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-24}
              seed={617}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
              items={[
                { label: "ACTIVE U.S. REWARDS", value: "36 MILLION MEMBERS", accent: true },
                { label: "RELOAD BONUS TIERS", value: "+10 ($30) · +25 ($50)" },
                { label: "PEER ADVANTAGE", value: "9.6× CMG · $0 AT MCD", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={618}>
            <SafeKicker label="WAIT — BEFORE YOU CALL STARBUCKS A REAL BANK" tone="red" />
            <ForensicStamp
              topLabel="FINAL CHAPTER · REALITY CHECK"
              text="NOT A BANK"
              subLabel="ZERO CHARTER · ZERO FDIC · UNSECURED CREDITOR"
              x={470}
              y={292}
              width={980}
              rotationDeg={-3.0}
              startFrame={8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "BANK CHARTER", value: "NONE (NO LOANS)" },
                { label: "FDIC INSURANCE", value: "$0 COVERAGE", accent: true },
                { label: "UP NEXT · CH 07", value: "THE FINE PRINT", accent: true },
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
