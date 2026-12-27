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
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { AssetCapCeilingBoard } from "../components/AssetCapCeilingBoard";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep20Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp20Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp20Chapter("ch07");
const B1 = getBeat(CH07, "post_cap_breakout_2026"); // 0..1033 (1033f)
const B2 = getBeat(CH07, "markets_and_loans_blitz"); // 1033..2221 (1188f)
const B3 = getBeat(CH07, "goodhart_verdict_ep21_tease"); // 2221..3245 (1024f)

const S1 = sliceSubShots(B1, 132); // 8 shots: [130, 129, 129, 129, 129, 129, 129, 129]
const S2 = sliceSubShots(B2, 135); // 9 shots: [132, 132, 132, 132, 132, 132, 132, 132, 132]
const S3 = sliceSubShots(B3, 130); // 8 shots: [128, 128, 128, 128, 128, 128, 128, 128]

/**
 * 10 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](130, broll_10) + S1[3](129, broll_15) + S1[5](129, broll_01) + S1[7](129, broll_02)
 * + S2[0](132, broll_18) + S2[3](132, broll_08) + S2[6](132, broll_11)
 * + S3[0](128, broll_04) + S3[3](128, broll_13) + S3[6](128, broll_12)
 * = 1297f (40.0% of 3245f).
 */
export const brollDurationFrames = 1297;

export const Ep20Ch07Unshackled2026: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[6].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 16, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: post_cap_breakout_2026 (0..1033) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · JUNE 3, 2025 — THE CAP COMES OFF"
          badgeText="13 CONSENT ORDERS CLOSED"
          badgeSub="After 7 years and 4 months, the Federal Reserve terminated Wells Fargo's asset ceiling."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/marble_bank_cutout.png"
            label="JUNE 3, 2025"
            sublabel="Unshackled at last!"
            position="top-right"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={711}>
            <SafeKicker label="THE DAY THE SPRING UNCOILED" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Growth Cap Gone.{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>+$323 Billion</span>
                </RedPenWrap>{" "}
                Added in 15 Months.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                $2,000 staff bonuses — and an immediate, audited balance-sheet sprint!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="WFC ASSETS · 2024 → Q3 2026"
                fromValue="$1.93T ('24)"
                toValue="$2.25T (Q3'26)"
                flipFrame={16}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/deposit_stack_cutout.png"
              tag="AUDITED Q3 2026 10-Q"
              caption="Assets jumped +$219B in 2025 ($2.15T) and another +$104B by Sep 2026 ($2.25T)."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={712}>
            <div style={{ position: "absolute", left: 88, top: 112 }}>
              <AssetCapCeilingBoard
                stampLabel="CAP LIFTED JUN 2025"
                headline="THE INSTANT THE $1.95T CAP LIFTED, WELLS FARGO SURGED +$323B IN 15 MONTHS"
                startFrame={-36}
                stampFrame={6}
                width={1744}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_15.mp4"
          mode="fullbleed"
          kicker="REMAINING GOVERNANCE PROVISIONS STILL ACTIVE"
          badgeText="CAP GONE · CONTROLS STAY"
          badgeSub="The FY2025 Form 10-K confirms the growth cap ended while governance rules remain active."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={714}>
            <SafeKicker label="THE 15-MONTH SPRINT RECEIPT" tone="red" />
            <ThermalReceipt
              header="POST-CAP BREAKOUT LEDGER"
              subHeader="WFC FY2025 10-K & Q3 2026 10-Q"
              items={[
                { label: "FY2024 TOTAL ASSETS", price: "$1,929.9B" },
                { label: "FY2025 TOTAL ASSETS (+11.3%)", price: "$2,148.6B" },
                { label: "Q3 2026 TOTAL ASSETS", price: "$2,253.3B" },
                { label: "15-MONTH EXPANSION", price: "+$323.4B" },
                { label: "EMPLOYEE BONUS PAID", price: "$2,000 EACH" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-40}
              x={88}
              y={204}
              width={780}
              rotationDeg={-1.1}
              footer="SOURCE: SEC EDGAR 0000072971-26-000133 & 000327"
            />
            <div style={{ position: "absolute", right: 88, top: 244 }}>
              <HeroMetricCard tag="15-MONTH BREAKOUT" sub="June 2025 → September 2026" accent="red" width={490}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>+$323B</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_01.mp4"
          mode="fullbleed"
          kicker="DEPOSITS RUSHED BACK ONTO THE LEDGER"
          badgeText="$1.50T DEPOSITS"
          badgeSub="Up +$131B from 2024's $1.37T as corporate treasurers returned to Wells Fargo."
        >
          <BrollFloatingStatChartNBE
            title="WFC POST-CAP ASSETS"
            unitLabel="SEC 10-K / 10-Q"
            bars={[
              { label: "FY2024 (Capped)", value: 1.93, displayValue: "$1.93T" },
              { label: "FY2025 (Lifted)", value: 2.15, displayValue: "$2.15T" },
              { label: "Q3 2026", value: 2.25, displayValue: "$2.25T", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={10}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S1[6]: ~25% sampled still (811f) — StagedMarkerLineChart of WFC Breakout Curve! */}
      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={716}>
              <SafeKicker label="POST-CAP BREAKOUT · 2022–Q3 2026" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 190 }}>
                <StagedMarkerLineChart
                  title="The Compressed Balance-Sheet Spring Snapped Open"
                  subtitle="WELLS FARGO AUDITED TOTAL ASSETS ($T) · FY2022 → Q3 2026 (SEC FORM 10-K / 10-Q)"
                  surface="cream"
                  width={1744}
                  height={670}
                  maxValue={2.5}
                  calloutText="+$323.4B IN 15 MONTHS!"
                  calloutFrame={8}
                  series={[
                    {
                      name: "Wells Fargo Total Assets",
                      isRed: true,
                      revealStartFrame: 0,
                      revealDurationFrames: 18,
                      points: [
                        { label: "2022", value: 1.88, displayValue: "$1.88T" },
                        { label: "2023", value: 1.93, displayValue: "$1.93T" },
                        { label: "2024", value: 1.93, displayValue: "$1.93T" },
                        { label: "2025", value: 2.15, displayValue: "$2.15T" },
                        { label: "Q3 '26", value: 2.25, displayValue: "$2.25T" },
                      ],
                    },
                  ]}
                />
              </div>
              <SourceBadge tag="Q3 2026 10-Q" text="Wells Fargo expanded more in 15 months than in the prior 7 years" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_02.mp4"
          mode="fullbleed"
          kicker="WHERE DID WELLS FARGO DEPLOY +$323B?"
          badgeText="LOANS + WALL ST. TRADING"
          badgeSub="Open the Q3 2026 Form 10-Q to trace every single dollar of fresh capacity."
        />
      </Sequence>

      {/* ==================== BEAT 2: markets_and_loans_blitz (1033..2221) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_18.mp4"
          mode="fullbleed"
          kicker="Q3 2026 FORM 10-Q · WALL STREET MARKETS BLITZ"
          badgeText="$200B TRADING ASSETS"
          badgeSub="Trading assets excluding derivatives leaped +$61.6B above 2024's full-year average."
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/deposit_stack_cutout.png"
            label="WALL ST. PUSH"
            sublabel="M&A Rank 12th → 8th!"
            position="top-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={721}>
            <SafeKicker label="Q3 2026 FORM 10-Q · DEPLOYMENT LEDGER" tone="ink" />
            <PnLStatement
              filingTag="WELLS FARGO · Q3 2026 FORM 10-Q (SEP 30, 2026)"
              title="Where the +$323B of Free Capacity Went"
              period="AUDITED QUARTERLY FILING"
              rows={[
                { label: "Total Consolidated Assets", value: "$2,253.3B", pct: "+16.8% vs '24" },
                { label: "Total Deposits", value: "$1,502.7B", pct: "+9.5% vs '24" },
                { label: "Total Loans Outstanding", value: "$1,033.4B", pct: "Crossed $1T!" },
                { label: "Trading Assets (Excl. Derivatives)", value: "$200.0B", pct: "+$61.6B vs '24", highlightRed: true, isTotal: true },
              ]}
              circleRowIndex={3}
              circleStartFrame={12}
              startFrame={-28}
              x={88}
              y={210}
              width={1120}
              footnote="Source: WFC Q3 2026 Form 10-Q (SEC Accession 0000072971-26-000327)"
            />
            <div style={{ position: "absolute", right: 88, top: 235 }}>
              <HeroMetricCard tag="TOTAL LOANS (Q3 '26)" sub="Crossed $1 trillion post-cap" accent="red" width={480}>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={10} color="#FFFFFF">
                  <span>$1.03T</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={722}>
            <SafeKicker label="MARKETS & TRADING BLITZ · 2024 AVG VS. Q3 2026" tone="red" />
            <MarkerChart
              title="Trading Assets (Excl. Derivatives) Surged +44% After Cap Lift"
              subtitle="WELLS FARGO TRADING INVENTORY ($ BILLIONS) — FY2024 AVG VS. Q3 2026 10-Q"
              data={[
                { label: "FY24 Avg", value: 138.45, displayValue: "$138.5B" },
                { label: "Q3 2026", value: 200.01, displayValue: "$200.0B", isRed: true },
              ]}
              maxValue={240}
              x={88}
              y={192}
              width={1744}
              height={660}
              startFrame={-36}
            />
            <SourceBadge tag="WALL ST. DEALING" text="U.S. M&A advisory rank climbed from 12th to 8th in 2025" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_08.mp4"
          mode="fullbleed"
          kicker="CHASING WALL STREET TRADING & M&A"
          badgeText="12TH → 8TH IN U.S. M&A"
          badgeSub="Fast markets expansion comes with a margin trade-off right inside the Q3 10-Q."
        >
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={88}
            y={772}
            width={560}
            height={54}
            startFrame={8}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* S2[4]: ~50% midpoint of Ch07 (1622f) — MarkerDonutChart of Big-Four U.S. Megabanks Q3 2026! */}
      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={724}>
              <SafeKicker label="U.S. BIG-FOUR MEGABANK SHARE · 2026 SCOREBOARD" tone="red" />
              <MarkerDonutChart
                title="Even at $2.25T, Wells Fargo Still Sits 4th — Less Than Half of JPM"
                subtitle="CONSOLIDATED ASSETS ($ TRILLIONS) — Q3 2026 10-Q (WFC, JPM, BAC) & FY25 10-K (C)"
                centerLabel="#4"
                centerSub="U.S. RANK"
                slices={[
                  { label: "JPMorgan Chase", value: 5.09, displayValue: "$5.09T" },
                  { label: "Bank of America", value: 3.43, displayValue: "$3.43T" },
                  { label: "Citigroup", value: 2.66, displayValue: "$2.66T" },
                  { label: "Wells Fargo", value: 2.25, displayValue: "$2.25T", isRed: true },
                ]}
                x={88}
                y={192}
                width={1744}
                height={660}
                startFrame={-36}
              />
              <SourceBadge tag="Q3 2026 10-Q" text="WFC's own Q3 2026 filing notes it remains 4th in U.S. consolidated assets" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={725}>
            <SafeKicker label="THE GROWTH TRADE-OFF · NET INTEREST MARGIN" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Faster Markets Growth Pulled Margin{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color="#FFFFFF">
                  <span>Slightly Lower.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Taxable-equivalent NIM eased from 2.61% to 2.43% as markets assets scaled!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="TAXABLE-EQUIVALENT NIM (Q3 '26)"
                fromValue="2.61% NIM"
                toValue="2.43% NIM"
                flipFrame={16}
                flipDuration={14}
                tone="ink"
                width={500}
                fontSize={64}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/marble_bank_cutout.png"
              tag="VOLUME VS. MARGIN"
              caption="Lower-yielding trading inventory fills new balance-sheet room faster than retail branches."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="A PERMANENT COMPETITIVE HEAD START"
          badgeText="WFC $2.25T VS. JPM $5.09T"
          badgeSub="Seven lost compounding years aren't erased in 15 months — JPM is now over 2.2× larger."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={727}>
            <SafeKicker label="PRIMARY FILING · WFC Q3 2026 FORM 10-Q" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="WELLS FARGO & COMPANY · Q3 2026 FORM 10-Q"
              filingMeta="FILED NOVEMBER 2026 · PERIOD ENDED SEPTEMBER 30, 2026"
              excerptLines={[
                {
                  text: "Total consolidated assets reached $2.25 trillion, placing Wells Fargo",
                  highlightPhrase: "$2.25 trillion",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "fourth largest among U.S. bank holding companies by total assets,",
                  highlightPhrase: "fourth largest among U.S. bank holding companies",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "while taxable-equivalent NIM stood at 2.43% vs. 2.61% a year earlier.",
                },
              ]}
              marginNote="Less than half of JPM's $5.09T!"
              x={140}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="SEC EDGAR" text="Q3 2026 Form 10-Q (WFC & JPM)" left={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={728}>
            <SafeKicker label="THE 2026 SIZE GAP · WFC VS. JPM" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="WELLS FARGO Q3 2026 ASSETS"
              leftValue={2.25}
              leftPrefix="$"
              leftSuffix="T"
              leftDecimals={2}
              leftSub="4th in U.S. banking after 15-month surge"
              unitCount={44}
              unitShape="box"
              rightEyebrow="JPMORGAN Q3 2026 ASSETS"
              rightStat="$5.09T"
              rightSub="Over 2.26× Wells Fargo's entire balance sheet!"
              rightCutoutSrc="media/ep20/marble_bank_cutout.png"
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

      {/* ==================== BEAT 3: goodhart_verdict_ep21_tease (2221..3245) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_04.mp4"
          mode="fullbleed"
          kicker="THE COMPLETE TEN-YEAR FORENSIC RECEIPT"
          badgeText="ONE DECADE · ONE SHEET"
          badgeSub="Put every audited number from 2016 to 2026 on a single forensic receipt."
        />
      </Sequence>

      {/* S3[1]: ~75% sampled still (2433f) — DeskCameraCanvas 10-Year Verdict Receipt! */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 980, fy: 540, zoom: 1.0 },
              { frame: 70, fx: 1380, fy: 600, zoom: 1.07 },
              { frame: 127, fx: 1480, fy: 630, zoom: 1.03 },
            ]}
          >
            <SafeKicker label="THE TEN-YEAR FORENSIC RECEIPT (2016–2026)" tone="red" left={160} top={148} />
            <ThermalReceipt
              header="WELLS FARGO DECADE RECEIPT"
              subHeader="THE FULL COST OF 'EIGHT IS GREAT'"
              items={[
                { label: "INITIAL FAKE FEES CHASED", price: "$2.6M" },
                { label: "FEDERAL CASH FINES PAID", price: "$7.9B+" },
                { label: "YEARS PINNED AT $1.95T CAP", price: "7.3 YEARS" },
                { label: "CUMULATIVE PROFIT GAP (VS PEERS)", price: "$66B–$172B" },
                { label: "POST-CAP 15-MO REBOUND", price: "+$323B" },
              ]}
              circleIndex={3}
              circleStartFrame={12}
              printStartFrame={-40}
              x={180}
              y={260}
              width={720}
              rotationDeg={-1.2}
              footer="ALL FIGURES AUDITED VIA SEC EDGAR & FED ORDERS"
            />
            <div style={{ position: "absolute", left: 1020, top: 280 }}>
              <HeroMetricCard tag="GOODHART'S LAW · PROVEN IN $B" sub="Bad quota → 10-year balance-sheet scar" accent="red" width={510}>
                <RedPenWrap mode="circle" startFrame={16} padX={14} padY={10} color="#FFFFFF">
                  <span>10 YRS</span>
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={732}>
            <SafeKicker label="THE CORE ECONOMIC LESSON" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 76, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Goodhart&apos;s Law Isn&apos;t an{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Academic Footnote.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Turn a flawed metric into a survival quota — and your balance sheet pays for a decade!
              </div>
            </div>
            <ThermalReceipt
              header="THREE FORENSIC RULES"
              subHeader="NOT BORING ECONOMICS · EP20"
              items={[
                { label: "1. BAD QUOTAS CORRUPT DATA", price: "3.5M FAKE" },
                { label: "2. ASSET CAPS = DEPOSIT CAPS", price: "-1.1% WFC" },
                { label: "3. RISKS MIGRATE NEXT DOOR", price: "2.2% SPILL" },
              ]}
              circleIndex={1}
              circleStartFrame={10}
              printStartFrame={-40}
              x={1160}
              y={220}
              width={672}
              rotationDeg={1.2}
              footer="FORENSIC ACCOUNTING ONLY — NOT FINANCIAL ADVICE"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_13.mp4"
          mode="fullbleed"
          kicker="INCENTIVE DESIGN · FROM QUOTAS TO MARKET DESIGN"
          badgeText="EVERY METRIC HAS CONSEQUENCES"
          badgeSub="Incentives can break a $2 trillion bank — or solve life-and-death shortages."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={734}>
            <SafeKicker label="THE FINAL STAMP · EPISODE 20 VERDICT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 820 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                $2.6M in Fake Fees. A Decade of Lost Compounding.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Every audited SEC filing confirms the math — zero guesswork, all receipts!
              </div>
            </div>
            <ForensicStamp
              topLabel="EPISODE 20 · CASE CLOSED"
              text="GOODHART'S LAW"
              subLabel="$2.6M FEES → 7.3 YRS FROZEN → $66B–$172B GAP"
              startFrame={6}
              x={980}
              y={254}
              width={780}
              rotationDeg={-3.5}
              color={NBE_COLORS.ink}
            />
            <CutoutSpecimenStrip
              src="media/ep20/vault_clamp_cutout.png"
              tag="ALL SOURCES LINKED BELOW"
              caption="WFC, JPM, BAC & C 10-K/10-Q filings, Federal Reserve orders, and Ruan & Vij (2024)."
              right={88}
              bottom={132}
              width={620}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={735}>
            <SafeKicker label="NEXT EPISODE · MARKET DESIGN PUZZLE (EP21)" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/gavel_cutout.png"
              callouts={[
                { fromX: 430, fromY: 420, toX: 650, toY: 465, label: "Cash prices illegal!", noteX: 90, noteY: 345, startFrame: 6 },
                { fromX: 1470, fromY: 425, toX: 1260, toY: 470, label: "Nobel swap algorithm!", noteX: 1310, noteY: 345, startFrame: 12 },
              ]}
              x={620}
              y={270}
              cutoutWidth={680}
              startFrame={-8}
              stickerBorderPx={0}
            />
            <SourceBadge tag="NEXT · EP21" text="You can't legally buy a kidney — so Nobel economists built a swap market!" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="NOT BORING ECONOMICS · SUBSCRIBE FOR RECEIPTS"
          badgeText="NEXT: KIDNEY SWAP MARKET"
          badgeSub="How Alvin Roth's matching algorithm builds life-saving trades without a single dollar."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={737}>
            <SafeKicker label="NOT BORING ECONOMICS · SUBSCRIBE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Economics With{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Receipts.</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 26 }}>
                Hit subscribe — full SEC 10-K &amp; Fed links are right in the description!
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/marble_bank_cutout.png"
              tag="EPISODE 20 COMPLETE"
              caption="Next episode: The Nobel-winning kidney exchange market design."
              right={88}
              bottom={132}
              width={620}
            />
            <SourceBadge tag="DISCLAIMER" text="Educational forensic analysis only · Zero financial advice" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
