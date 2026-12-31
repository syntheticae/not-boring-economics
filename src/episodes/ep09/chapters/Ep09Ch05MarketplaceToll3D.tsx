import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerLineChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SmithMarketplaceDiorama } from "../../../components/nbe/SmithMarketplaceDiorama";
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
} from "../components/ep09Ui";
import { buildBeatSfx, getBeat, getEp09Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp09Chapter("ch05");
const B1 = getBeat(CH05, "diorama_3d"); // 0..704
const B2 = getBeat(CH05, "fee_escalation"); // 704..1700
const B3 = getBeat(CH05, "dealers_conspiracy"); // 1700..2869

const S1 = sliceSubShots(B1, 145); // [141, 141, 141, 141, 140]
const S2 = sliceSubShots(B2, 145); // [143, 143, 142, 142, 142, 142, 142]
const S3 = sliceSubShots(B3, 145); // [130×8, 129]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[1](141) + S1[3](141) = 282
 * B2: S2[0](143) + S2[3](142) + S2[6](142) = 427
 * B3: S3[1](130) + S3[3](130) + S3[6](130) + S3[8](129) = 519
 * Total = 1228f (42.8% of 2869f).
 */
export const brollDurationFrames = 1228;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep09Ch05MarketplaceToll3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 8, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 36 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[5].startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 672, endFrame: 690, fadeFrames: 5 },
          { startFrame: 1666, endFrame: 1684, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diorama_3d (0..704) ==================== */}
      {/* Bright Studio 3D Still F1 (frame 65 inside S1[0]) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <SmithMarketplaceDiorama
              mode="umpire_vs_trader"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · UMPIRE VS. TRADER TRAP"
              subtitle="3P Sellers Pay Referral, FBA & Ad Tolls Into the Umpire's Vault Next to the 1P House Store"
              startFrame={0}
              sweepDurationFrames={S1[0].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="CHAPTER 05 · THE TOLLBOOTH SQUEEZE (3D)" tone="red" left={88} top={112} />
          <SourceBadge tag="TRACK 3 · 3D" text="Book V, Ch. II Incentive Model × AMZN 10-K" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_01_conveyor_boxes.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="NO CARTOON VILLAIN NEEDED"
          markerNote="Incentives warp automatically inside the structure."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={143}>
            <SafeKicker label="THE THREE-LAYER MERCHANT TOLL" tone="ink" left={88} top={112} />
            <MarkerFlowDiagram
              title="How the Marketplace Tollbooth Compounds Automatically"
              subtitle="Outside merchants source goods, then pay three escalating fees to stay on Page 1"
              layout="loop"
              nodes={[
                { id: "m", label: "3P SELLERS", sub: "61% of Paid Units" },
                { id: "f", label: "FBA + REFERRAL", sub: "$172.2B/yr (FY25)" },
                { id: "a", label: "AD AUCTIONS", sub: "$68.6B/yr (FY25)", isRed: true },
                { id: "v", label: "UMPIRE VAULT", sub: "Competes via 1P", isRed: true },
              ]}
              edges={[
                { from: "m", to: "f", label: "FULFILL + FEE" },
                { from: "f", to: "a", label: "PAGE-1 BIDS", isRed: true },
                { from: "a", to: "v", label: "$240.8B/YR", isRed: true },
                { from: "v", to: "m", label: "1P RIVAL" },
              ]}
              x={88}
              y={205}
              width={1740}
              height={640}
              seed={143}
            />
            <SourceBadge tag="INCENTIVE LOOP" text="Referral Commissions + FBA + Sponsored Ads" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_11_hundreds_fan.mp4"
          startFrom={16}
          mode="split"
          side="left"
          kicker="PAYING TO STAY VISIBLE"
          markerNote="Three tolls before a seller keeps a dime."
        >
          <SafeKicker label="THE TOLL STACK" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="MARKETPLACE TOLLS" sub="Referral + FBA + Sponsored Ads" accent="red" width={490}>
              3 TOLLS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Coins flow straight to the umpire!" left={88} bottom={128} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <SmithMarketplaceDiorama
              mode="umpire_vs_trader"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · HOUSE BRAND VS. TENANTS"
              subtitle="Inside One Roof: Marketplace Rule-Maker Sells Shoulder-to-Shoulder Against Its Own Tenants"
              startFrame={0}
              sweepDurationFrames={S1[4].durationFrames}
              zoomScale={1.06}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="CLOSE-UP · UMPIRE'S VAULT (3D)" tone="ink" left={88} top={112} />
          <SourceBadge tag="NEXT · Q3 2026 10-Q" text="Live 90-day revenue acceleration" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: fee_escalation (704..1700) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_10_cash_counting.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="Q3 2026 FORM 10-Q · 90 DAYS ALONE"
          markerNote="$46.5B seller fees + $19.6B ads in ONE quarter."
          badgeText="$66.1B"
          badgeSub="Q3 2026 3P + Ads (90 Days)"
        />
      </Sequence>

      {/* Explicit leftPrefix="$" per EP07/EP08 guardrail! */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={152}>
              <SafeKicker label="Q3 2026 10-Q · TOLLS CATCH UP TO 1P" tone="red" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="Q3 2026 3P FEES + ADS (90 DAYS)"
                leftValue={66.1}
                leftPrefix="$"
                leftSuffix="B"
                leftDecimals={1}
                leftSub="$46.5B 3P services + $19.6B advertising"
                unitCount={50}
                unitShape="coin"
                rightEyebrow="Q3 2026 1P ONLINE STORE"
                rightStat="$68.5B"
                rightSub="3P + Ads hit 96.6% of 1P retail!"
                startFrame={0}
                slamFrame={6}
                x={88}
                y={220}
                width={1740}
                height={605}
              />
              <SourceBadge tag="Q3 2026 10-Q" text="AMZN 0001018724-26-000040 (Oct 30, 2026)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={153}>
            <SafeKicker label="THE 90-DAY REVENUE TABLE" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="AMAZON Q3 2026 (90 DAYS)"
              subHeader="SEC FORM 10-Q · OCT 30, 2026"
              items={[
                { label: "3P Seller Services", price: "$46.5B" },
                { label: "Advertising Services", price: "$19.6B" },
                { label: "Combined 3P + Ads", price: "$66.1B" },
                { label: "1P Online Stores", price: "$68.5B" },
                { label: "3P+Ads / 1P Ratio", price: "96.6%" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              printStartFrame={-20}
              footer="Tolls nearly equal entire 1P store!"
              framesPerLine={1}
              x={140}
              y={210}
              width={700}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 960, top: 270 }}>
              <HeroMetricCard tag="3P+ADS VS. 1P RETAIL" sub="Up from 89.4% in FY2025!" accent="red" width={520}>
                96.6%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Three Months Ended Sept 30, 2026" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_12_laptop_desk.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="MARKETPLACE PULSE SELLER AUDIT"
          markerNote="Over 50% of typical seller revenue now goes to Amazon."
          badgeText="50%+"
          badgeSub="Typical Seller Fee + FBA + Ad Burden"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={155}>
              <SafeKicker label="THE 5-YEAR SELLER TAKE-RATE CLIMB" tone="red" left={88} top={112} />
              <MarkerLineChart
                title="Typical Amazon Seller Revenue Paid to Amazon (%)"
                subtitle="Marketplace Pulse estimates: referral commissions + FBA + sponsored ads"
                series={[
                  {
                    name: "Fee + FBA + Ad Take-Rate",
                    isRed: true,
                    points: [
                      { label: "5 Yrs Ago", value: 40, displayValue: "~40%" },
                      { label: "Midpoint", value: 45, displayValue: "~45%" },
                      { label: "Recent", value: 50, displayValue: "50%+" },
                    ],
                  },
                ]}
                annotation={{ pointIndex: 2, seriesIndex: 0, text: "Crossed 50%!" }}
                x={88}
                y={210}
                width={1220}
                height={610}
                seed={155}
              />
              <div style={{ position: "absolute", left: 1360, top: 270 }}>
                <HeroMetricCard tag="SELLER TAKE-RATE" sub="Up from ~40% five years earlier" accent="red" width={460}>
                  50%+
                </HeroMetricCard>
              </div>
              <SourceBadge tag="MARKETPLACE PULSE" text="Independent seller fee + FBA + ad study" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={156}>
            <SafeKicker label="ACTIVE GLOBAL SELLERS NARROWED" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Estimated Active Global Amazon Sellers (Millions)"
              subtitle="Marketplace Pulse — higher fee & ad pressure thinned active merchant ranks"
              data={[
                { label: "2021 Peak", value: 2.4, displayValue: "2.40M" },
                { label: "Late 2025", value: 1.65, displayValue: "1.65M", isRed: true },
              ]}
              x={88}
              y={215}
              width={1160}
              height={600}
              seed={156}
            />
            <ForensicStamp
              topLabel="2021 -> LATE 2025"
              text="-31% SELLERS"
              subLabel="Fewer active merchants, higher tolls"
              x={1300}
              y={330}
              width={520}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="MARKETPLACE PULSE" text="Global Active Seller Count Trend" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_02_freight_highway.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="THE SQUEEZE IN REAL TIME"
          markerNote="2.4M active sellers narrowed to ~1.65M."
        />
      </Sequence>

      {/* ==================== BEAT 3: dealers_conspiracy (1700..2869) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={161}>
            <SafeKicker label="BOOK I · CHAPTER XI · 1776" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="THE WEALTH OF NATIONS · BOOK I, CH. XI"
              filingMeta="ADAM SMITH'S BLUNTEST WARNING (1776)"
              excerptLines={[
                {
                  text: "To widen the market and to narrow the competition, is always the interest of the dealers.",
                  highlightPhrase: "narrow the competition",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Any proposal from this order ought never to be adopted till after long and suspicious examination.",
                  highlightPhrase: "suspicious examination",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="Smith knew every incumbent tries to narrow rivals."
              x={88}
              y={235}
              width={980}
              rotationDeg={-0.6}
              startFrame={0}
            />
            <div
              style={{
                position: "absolute",
                left: 1180,
                top: 190,
                width: 640,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Img
                src={staticFile("media/ep09/adam_smith_bust_cutout.png")}
                style={{
                  width: 390,
                  height: "auto",
                  filter:
                    "drop-shadow(8px 0 0 #FDFDFB) drop-shadow(-8px 0 0 #FDFDFB) drop-shadow(0 8px 0 #FDFDFB) drop-shadow(0 -8px 0 #FDFDFB) drop-shadow(0 20px 30px rgba(17,17,17,0.22))",
                }}
              />
            </div>
            <ForensicStamp
              topLabel="BOOK I · CHAPTER XI"
              text="DEALER TRAP"
              subLabel="Widen market · Narrow rivals"
              x={1220}
              y={685}
              width={540}
              startFrame={16}
              rotationDeg={-2.2}
            />
            <SourceBadge tag="BOOK I · CH. XI" text="Smith (1776) — Interest of the Dealers" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          startFrom={16}
          mode="fullbleed"
          kicker="FTC + 17 STATE ATTORNEYS GENERAL"
          markerNote="Targeting anti-discounting & Prime-fulfillment tying (disputed)."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={163}>
            <SafeKicker label="LEGAL DOCKET · 10-K & 10-Q DISCLOSURES" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="REGULATORY DISCLOSURES"
              subHeader="AMZN FY25 10-K & Q3 2026 10-Q"
              items={[
                { label: "2023 FTC + 17 AGs Suit", price: "ACTIVE" },
                { label: "Q3 2025 FTC Charge", price: "$2.5B" },
                { label: "2026 Ad-Auction Suit", price: "22 AGs" },
                { label: "Amazon Legal Stance", price: "DISPUTED" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              printStartFrame={-20}
              footer="All claims vigorously disputed in court"
              framesPerLine={1}
              x={120}
              y={215}
              width={720}
              rotationDeg={-1.3}
            />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/gavel_cutout.png"
              cutoutWidth={440}
              x={920}
              y={195}
              width={860}
              height={690}
              callouts={[
                {
                  fromX: 600,
                  fromY: 250,
                  toX: 450,
                  toY: 230,
                  label: "Anti-discounting rules",
                  noteX: 550,
                  noteY: 180,
                  startFrame: 12,
                },
                {
                  fromX: 615,
                  fromY: 470,
                  toX: 465,
                  toY: 430,
                  label: "Prime-FBA tying claims",
                  noteX: 540,
                  noteY: 500,
                  startFrame: 24,
                },
              ]}
            />
            <SourceBadge tag="LEGAL NOTE" text="AMZN FY25 10-K & Q3 2026 10-Q Item 1 Legal" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_11_hundreds_fan.mp4"
          startFrom={28}
          mode="split"
          side="right"
          kicker="Q3 2025 FORM 10-K CHARGE"
          markerNote="Booked in Amazon's audited FY25 filing."
        >
          <SafeKicker label="FTC SETTLEMENT CHARGE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="FY2025 10-K ITEM 8" sub="Plus 2023 & 2026 lawsuits (disputed)" accent="red" width={490}>
              $2.5B
            </HeroMetricCard>
          </div>
          <SourceBadge tag="AUDITED 10-K" text="Q3 2025 FTC settlement charge" left={88} bottom={68} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={165}>
            <SafeKicker label="SET ASIDE COURTROOM POLITICS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 270, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.72)" }}>
                SMITH&rsquo;S 1776 STRUCTURAL LAW STILL STANDS
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 18 }}>
                Never let the rule-maker play inside the match.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                Town square vs. private toll road.
              </div>
            </div>
            <ForensicStamp
              topLabel="1776 PRINCIPLE"
              text="NO DUAL HAT"
              subLabel="Umpire != competing player"
              x={1290}
              y={340}
              width={520}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="BOOK V · CH. II" text="Applies regardless of any courtroom outcome" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={166}>
            <SafeKicker label="THE TYPICAL $100 SELLER ORDER" tone="ink" left={88} top={112} />
            <MarkerWaterfallChart
              title="Where $100 of Typical 3P Seller Revenue Goes (Est.)"
              subtitle="Marketplace Pulse — referral, fulfillment & ad tolls cross 50%"
              steps={[
                { label: "Gross Sale", delta: 100, displayValue: "$100", kind: "start" },
                { label: "Fees+FBA+Ads", delta: -50, displayValue: "-$50+", kind: "negative", isRed: true },
                { label: "Before COGS", delta: 50, displayValue: "<$50", kind: "total" },
              ]}
              x={88}
              y={210}
              width={1180}
              height={600}
              seed={166}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="BEFORE PRODUCT COST" sub="Sellers still pay inventory & freight" accent="red" width={480}>
                &lt;$50
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MARKETPLACE PULSE" text="Illustrative $100 order based on >50% fee study" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_08_container_port.mp4"
          startFrom={44}
          mode="fullbleed"
          kicker="PRIVATE TOLL ROAD"
          markerNote="When fees climb faster than volume, competition narrows."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={168}>
            <SafeKicker label="HOLD ON · TEST THE COUNTER-ARGUMENT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 110, top: 280, maxWidth: 1680 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, letterSpacing: 3, color: "rgba(255,255,255,0.88)" }}>
                BEFORE ANYONE CHEERS FOR A BLUNT BREAKUP...
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 94, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 22 }}>
                An honest Adam Smith audit must steelman Amazon&rsquo;s defense.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 52, fontWeight: 700, color: "#FFFFFF", marginTop: 32 }}>
                Because Amazon holds ZERO royal monopoly charter.
              </div>
            </div>
            <SourceBadge tag="NEXT · CHAPTER 06" text="Why Smith wouldn't swing a sledgehammer" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_07_cargo_ship.mp4"
          startFrom={34}
          mode="fullbleed"
          kicker="ZERO ROYAL CHARTER"
          markerNote="Under 10% of total U.S. retail spending."
        />
      </Sequence>
    </AbsoluteFill>
  );
};
