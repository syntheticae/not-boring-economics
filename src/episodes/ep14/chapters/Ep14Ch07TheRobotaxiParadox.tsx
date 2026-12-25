import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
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

const CH07 = getEp14Chapter("ch07");
const B1 = getBeat(CH07, "asset_light_flip"); // 0..635 (635f)
const B2 = getBeat(CH07, "autonomous_squeeze"); // 635..1943 (1308f)
const B3 = getBeat(CH07, "closing_takeaway"); // 1943..2717 (774f)

const S1 = sliceSubShots(B1, 145); // 5 shots: [127,127,127,127,127]
const S2 = sliceSubShots(B2, 145); // 10 shots: [131,131,131,131,131,131,131,131,130,130]
const S3 = sliceSubShots(B3, 145); // 6 shots: [129,129,129,129,129,129]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](127, broll_17_forest_highway) + S1[3](127, broll_12_autumn_freeway)
 * + S2[0](131, broll_03_aerial_interstate) + S2[5](131, broll_15_white_bg_cash)
 * + S3[0](129, broll_18_cab_street_blur) + S3[3](129, broll_04_takeout_bags)
 * Total = 774f (28.5% of 2717f).
 */
export const brollDurationFrames = 774;

export const Ep14Ch07TheRobotaxiParadox: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[6].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 617, endFrame: 635, fadeFrames: 5 },
          { startFrame: 1925, endFrame: 1943, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: asset_light_flip (0..635) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_17_forest_highway.mp4"
            mode="fullbleed"
            kicker="CHAPTER 07 · ITEM 1A RISK FACTORS · THE ROBOTAXI CLOCK"
            markerNote="For 15 years, owning zero cars was Uber's greatest superpower."
          />
          <ContrastPenTag text="Fragmented human drivers made the middleman king!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={701}>
              <SafeKicker label="WHY FRAGMENTED SUPPLY NEEDED UBER (2010–2025)" tone="red" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="Q3 2026 MONTHLY USERS"
                leftValue={215}
                leftSuffix="M"
                leftDecimals={0}
                leftSub="Global riders & diners opening one single app"
                unitCount={64}
                unitShape="dot"
                rightEyebrow="HUMAN DRIVER FLEET"
                rightStat="MILLIONS"
                rightSub="No solo driver can build global dispatch or $1M insurance"
                rightCutoutSrc="media/ep14/rideshare_car_cutout.png"
                startFrame={-12}
                slamFrame={14}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={702}>
            <SafeKicker label="PRIMARY FILING EXCERPT · ITEM 1A AUTONOMOUS RISK" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="UBER TECHNOLOGIES, INC. · FY2025 FORM 10-K & Q3 '26 10-Q"
              filingMeta="ITEM 1A · RISK FACTORS — AUTONOMOUS VEHICLE COMPETITION"
              excerptLines={[
                {
                  text: "If autonomous vehicle developers deploy commercial robotaxi networks directly to consumers,",
                  highlightPhrase: "deploy commercial robotaxi networks directly",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "well-capitalized competitors could reduce demand for human-driven rides on our platform.",
                  highlightPhrase: "well-capitalized competitors",
                  highlightColor: "yellow",
                  highlightFrame: 12,
                },
                {
                  text: "Uber partners with multiple AV developers while holding minority stakes (Aurora, Waabi).",
                  highlightPhrase: "partners with multiple AV developers",
                  highlightColor: "yellow",
                  highlightFrame: 20,
                },
              ]}
              marginNote="Self-driving fleets aren't fragmented part-timers — they're trillion-dollar giants!"
              x={210}
              y={210}
              width={1500}
              rotationDeg={-0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_12_autumn_freeway.mp4"
          mode="split"
          side="left"
          kicker="215 MILLION MONTHLY ACTIVE CONSUMERS"
          markerNote="Uber's defense isn't owning cars — it's owning daily demand."
        >
          <SafeKicker label="Q3 2026 DEMAND MOAT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="Q3 2026 MAPCs (+14%)" sub="Up from 202M in FY2025" accent="ink" width={500}>
              215M USERS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Nobody wants 10 separate city taxi apps!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={704}>
            <SafeKicker label="WHEN SUPPLY CONSOLIDATES INTO TECH GIANTS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 246, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                ALPHABET&apos;S WAYMO &amp; TESLA DON&apos;T LACK SOFTWARE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                EQUATION INVERTED
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Run the Form 10-K math if robotaxis bypass Uber directly →
              </div>
            </div>
            <ForensicStamp
              topLabel="TRILLION-DOLLAR"
              text="AV FLEET GIANTS"
              subLabel="Concentrated supply"
              x={1260}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: autonomous_squeeze (635..1943) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_03_aerial_interstate.mp4"
            mode="fullbleed"
            kicker="THE TWO-FRONT ROBOTAXI SQUEEZE"
            markerNote="Direct robotaxis hit BOTH revenue take-rate AND captive insurance float!"
          />
          <ContrastPenTag text="Threat #1: 30.4% Mobility cut · Threat #2: $13.7B Float Vault!" left={88} bottom={124} fontSize={40} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={706}>
              <SafeKicker label="ANATOMY OF THE DOUBLE ROBOTAXI SQUEEZE" tone="red" left={88} top={112} />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep14/waymo_robotaxi_cutout.png"
                x={700}
                y={275}
                cutoutWidth={510}
                rotationDeg={-2}
                callouts={[
                  {
                    fromX: 485,
                    fromY: 355,
                    toX: 690,
                    toY: 425,
                    label: "1. Loses 30.4% ride cut",
                    noteX: 110,
                    noteY: 295,
                    curveOffset: -42,
                    startFrame: 6,
                  },
                  {
                    fromX: 1380,
                    fromY: 535,
                    toX: 1225,
                    toY: 470,
                    label: "2. Self-insured → caps float!",
                    noteX: 1395,
                    noteY: 495,
                    curveOffset: -28,
                    startFrame: 16,
                  },
                ]}
              />
              <SourceBadge tag="10-K FORWARD MATH" text="If fleet owners carry their own commercial liability, captive reserve additions shrink" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={707}>
            <SafeKicker label="THE HIDDEN FLOAT COROLLARY NOBODY TALKS ABOUT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 242, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                IF SELF-DRIVING MAKERS SELF-INSURE THEIR FLEETS:
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $13.7B FLOAT CAPS OUT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Less human mileage insured = less fresh reserve cash flowing in!
              </div>
            </div>
            <ForensicStamp
              topLabel="SECOND HIT"
              text="FLOAT CEILING"
              subLabel="+$2.66B/yr OCF at stake"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={708}>
            <SafeKicker label="TWO PILLARS EXPOSED TO DIRECT ROBOTAXIS ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="What Direct Robotaxis Challenge Inside Uber's 10-K ($B)"
              subtitle="FY2025 MOBILITY GAAP REVENUE ($29.66B) + Q3 2026 CAPTIVE INSURANCE VAULT ($13.71B)"
              data={[
                { label: "Mobility Rev", value: 29.66, displayValue: "$29.66B", isRed: true },
                { label: "Insurance Float", value: 13.71, displayValue: "$13.71B", isRed: true },
                { label: "Delivery Rev (Safe)", value: 17.27, displayValue: "$17.27B" },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="PORTFOLIO HEDGE" text="Delivery ($90.9B bookings) & Uber One give Uber a cushion pure ride-hail lacks" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={709}>
            <SafeKicker label="WHY UBER SOLD IN-HOUSE AV R&D FOR EQUITY STAKES" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="UBER AV EQUITY PORTFOLIO"
              subHeader="NOTE 4 & NOTE 5 · MINORITY STAKES"
              items={[
                { label: "Old In-House ATG R&D Burn", price: "SOLD / EXITED" },
                { label: "Minority Stakes Held", price: "AURORA · WAABI" },
                { label: "FY25 Aurora Mark-to-Market", price: "-$802M PAPER" },
                { label: "Strategic Marketplace Goal", price: "AGGREGATE" },
              ]}
              printStartFrame={-45}
              circleIndex={3}
              circleStartFrame={12}
              footer="NOTE 5: -$802M AURORA UNREALIZED LOSS OFFSET BY OTHER STAKES"
              x={520}
              y={180}
              width={880}
              rotationDeg={-0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_15_white_bg_cash.mp4"
          mode="split"
          side="right"
          kicker="NOTE 5 EQUITY INVESTMENT VOLATILITY"
          markerNote="Absorbed -$802M unrealized mark loss on Aurora in FY2025."
        >
          <SafeKicker label="MINORITY AV STAKES" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="AURORA MARK LOSS (FY25)" sub="Offset by +$799M Didi & +$621M Grab" accent="light" width={500}>
              -$802M
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Cheaper than burning $2B/yr building cars alone!" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={711}>
              <SafeKicker label="UBER'S AGGREGATOR BET · MULTI-FLEET UTILIZATION" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="Uber's Autonomous Counter-Bet: Aggregate 10 Rival Fleets"
                subtitle="NO SINGLE ROBOTAXI WINS EVERY CITY · IDLE $150K CARS BLEED MONEY OFF-PEAK"
                layout="horizontal"
                nodes={[
                  { id: "fleets", label: "10 AV BRANDS", sub: "Waymo · Aurora · Waabi" },
                  { id: "uber", label: "UBER NETWORK", sub: "215M monthly users", isRed: true },
                  { id: "util", label: "24/7 UTILIZATION", sub: "Peak + airport demand", isRed: true },
                ]}
                edges={[
                  { from: "fleets", to: "uber", label: "Plug into app", isRed: true },
                  { from: "uber", to: "util", label: "Fill empty hours", isRed: true },
                ]}
                x={140}
                y={190}
                width={1640}
                height={660}
                startFrame={-28}
              />
              <SourceBadge tag="UTILIZATION MATH" text="Expensive robotaxi hardware needs high hourly utilization to earn positive ROI" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={712}>
            <SafeKicker label="THE AGGREGATOR ENDGAME" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                IF 10 AUTONOMOUS BRANDS SPLIT THE GLOBE:
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 42, marginBottom: 42 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>215M</span>
                </RedPenWrap>{" "}
                DEMAND GATE
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper }}>
                Hotels still pay Booking.com to fill empty rooms!
              </div>
            </div>
            <ForensicStamp
              topLabel="UBER'S BET"
              text="HOTEL ANALOGY"
              subLabel="Demand beats hardware"
              x={1260}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={713}>
            <SafeKicker label="BUYING TIME WITH $10.8B IN SHARE BUYBACKS ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Uber Share Repurchases Funded by Asset-Light FCF ($B)"
              subtitle="SEC FORM 10-K FY2025 ($6.52B) + Q3 2026 FORM 10-Q ($4.28B IN 9M 2026)"
              data={[
                { label: "FY25 Buybacks", value: 6.52, displayValue: "$6.52B" },
                { label: "9M '26 Buybacks", value: 4.28, displayValue: "$4.28B" },
                { label: "21-Month Total", value: 10.8, displayValue: "$10.80B", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="CASH FLOW P. 85" text="$9.76B FY25 FCF + $7.61B 9M 2026 FCF funds massive capital return" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={714}>
            <SafeKicker label="TWO POSSIBLE FUTURES · MONOPOLY vs FRAGMENTED AV" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="ROBOTAXI SCENARIO MATRIX"
              subHeader="10-YEAR MARKETPLACE ECONOMICS"
              items={[
                { label: "If 1–2 Giants Win Direct", price: "TAKE-RATE SQUEEZE" },
                { label: "If 10 Fleets Fragment Cities", price: "AGGREGATE" },
                { label: "Delivery + 46M Uber One", price: "HABIT SHIELD" },
                { label: "Annual FCF War Chest", price: "~$10B / YEAR" },
              ]}
              printStartFrame={-45}
              circleIndex={1}
              circleStartFrame={12}
              footer="RACING THE AUTONOMOUS CLOCK WITH $10B/YR OF FREE CASH FLOW"
              x={500}
              y={180}
              width={920}
              rotationDeg={0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: closing_takeaway (1943..2717) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_18_cab_street_blur.mp4"
            mode="fullbleed"
            kicker="FINAL FORENSIC VERDICT · YOUR $30 UBER RECEIPT"
            markerNote="Three ledgers sit underneath every backseat ride."
          />
          <ContrastPenTag text="73.1% Earners · $13.7B Insurance Vault · $9.8B Cash Engine!" left={88} bottom={124} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={716}>
            <SafeKicker label="THE COMPLETE $30 RIDE FORENSIC RECEIPT" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="NOT BORING ECONOMICS"
              subHeader="EPISODE 14 · UBER FORM 10-K & 10-Q VERDICT"
              items={[
                { label: "1. Earners Pass-Through (73.1%)", price: "$21.93" },
                { label: "2. Real GAAP EBIT Slice (2.9%)", price: "$0.86" },
                { label: "3. Captive Insurance Float Vault", price: "$13.71B" },
                { label: "4. FY25 Annual Free Cash Flow", price: "$9.76B" },
              ]}
              printStartFrame={-45}
              circleIndex={2}
              circleStartFrame={12}
              footer="FORENSIC BUSINESS EXPLANATION · NEVER FINANCIAL ADVICE"
              x={490}
              y={180}
              width={940}
              rotationDeg={-0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={717}>
            <SafeKicker label="THREE LEDGERS UNDERNEATH ONE APP" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                MARKETPLACE + CAPTIVE INSURER + HABIT SUBSCRIPTION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $193.5B · $13.7B · 46M
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Every primary SEC filing URL is linked in the description below.
              </div>
            </div>
            <ForensicStamp
              topLabel="SEC EDGAR"
              text="100% AUDITED"
              subLabel="SEC EDGAR Form 10-K/10-Q"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_04_takeout_bags.mp4"
          mode="split"
          side="left"
          kicker="COMING NEXT ON NOT BORING ECONOMICS"
          markerNote="We audit official state prison commissary price sheets!"
        >
          <SafeKicker label="EPISODE 15 PREVIEW · EVERYDAY PARADOX" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="NEXT EPISODE · ARCHIVE" sub="Why instant ramen replaced cigarettes" accent="light" width={500}>
              RAMEN MONEY
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Hard currency behind bars — backed by commissary receipts!" left={88} bottom={124} fontSize={32} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={719}>
            <SafeKicker label="NEXT EPISODE DOSSIER · OFFICIAL ARCHIVES" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="UP NEXT · EPISODE 15"
              subHeader="OFFICIAL DOC COMMISSARY & ACADEMIC STUDY"
              items={[
                { label: "Old Prison Monetary Standard", price: "TOBACCO BANNED" },
                { label: "New Divisible Instant Unit", price: "RAMEN" },
                { label: "Cafeteria Deflation Shock", price: "CALORIE ANCHOR" },
                { label: "Primary Evidence Source", price: "DOC SHEETS" },
              ]}
              printStartFrame={-45}
              circleIndex={1}
              circleStartFrame={10}
              footer="SUBSCRIBE IF YOU LIKE YOUR ECONOMICS WITH RECEIPTS"
              x={510}
              y={180}
              width={900}
              rotationDeg={0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={720}>
            <SafeKicker label="NOT BORING ECONOMICS · SUBSCRIBE FOR RECEIPTS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 252, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                PRIMARY FILINGS · ZERO HYPE · ZERO FINANCIAL ADVICE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                ECONOMICS WITH RECEIPTS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Subscribe so you don&apos;t miss the Prison Ramen audit!
              </div>
            </div>
            <ForensicStamp
              topLabel="EPISODE 14"
              text="CASE CLOSED"
              subLabel="Sources in description"
              x={1280}
              y={324}
              width={520}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
