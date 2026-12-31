import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep09Ui";
import { buildBeatSfx, getBeat, getEp09Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp09Chapter("ch02");
const B1 = getBeat(CH02, "pin_factory_1776"); // 0..873
const B2 = getBeat(CH02, "amazon_machine"); // 873..1628
const B3 = getBeat(CH02, "doctrine_keep_retail"); // 1628..2679

const S1 = sliceSubShots(B1, 145); // [125, 125, 125, 125, 125, 124, 124]
const S2 = sliceSubShots(B2, 145); // [126, 126, 126, 126, 126, 125]
const S3 = sliceSubShots(B3, 145); // [132, 132, 132, 131, 131, 131, 131, 131]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](125) + S1[2](125) + S1[5](124) = 374
 * B2: S2[0](126) + S2[2](126) + S2[4](126) = 378
 * B3: S3[0](132) + S3[3](131) + S3[6](131) = 394
 * Total = 1146f (42.8% of 2679f).
 */
export const brollDurationFrames = 1146;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep09Ch02PinFactoryScale: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[1].startFrame + 32, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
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
          { startFrame: 840, endFrame: 858, fadeFrames: 5 },
          { startFrame: 1592, endFrame: 1612, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: pin_factory_1776 (0..873) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_01_conveyor_boxes.mp4"
          startFrom={24}
          mode="fullbleed"
          kicker="CHAPTER 02 · THE PIN FACTORY ON STEROIDS"
          markerNote="Watch Adam Smith's jaw hit the warehouse floor."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={42}>
            <SafeKicker label="BOOK I · CHAPTER I · 1776" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="THE WEALTH OF NATIONS · BOOK I, CH. I"
              filingMeta="DIVISION OF LABOR · THE PIN MANUFACTORY (1776)"
              excerptLines={[
                {
                  text: "A lone untrained worker could scarce make one pin in a day, and certainly could not make twenty.",
                  highlightPhrase: "not make twenty",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Divided into 18 distinct operations across 10 workers, they produced 48,000 pins a day.",
                  highlightPhrase: "48,000 pins a day",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="4,800 pins per worker — 240×+ solo output!"
              x={88}
              y={235}
              width={1020}
              rotationDeg={-0.9}
              startFrame={0}
            />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep09/wealth_of_nations_book_cutout.png"
              stackCount={4}
              multiplierBadge="240×+"
              cutoutWidth={360}
              x={1160}
              y={210}
              width={660}
              height={660}
            />
            <SourceBadge tag="BOOK I · CH. I" text="Smith (1776) — Division of Labor Pin Factory" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_03_antique_books.mp4"
          startFrom={18}
          mode="split"
          side="left"
          kicker="18 SPECIALIZED STEPS"
          markerNote="Ten workers beat 2,400 solo craftsmen."
        >
          <SafeKicker label="1776 PRODUCTIVITY LEAP" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="DAILY FACTORY OUTPUT" sub="4,800 pins per specialized worker" accent="red" width={490}>
              48,000
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Specialization crushes unit cost." left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      {/* Explicit leftPrefix="" for non-dollar unit count! */}
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={44}>
              <SafeKicker label="THE 240× DIVISION OF LABOR LEAP" tone="ink" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="10 SPECIALIZED WORKERS (18 STEPS)"
                leftValue={48000}
                leftPrefix=""
                leftSuffix=" pins"
                leftDecimals={0}
                leftSub="4,800 pins per worker each day"
                unitCount={60}
                unitShape="box"
                rightEyebrow="1 SOLO CRAFTSMAN"
                rightStat="<= 20"
                rightSub="240×+ productivity leap"
                rightCutoutSrc="media/ep09/adam_smith_bust_cutout.png"
                startFrame={0}
                slamFrame={20}
                x={88}
                y={220}
                width={1740}
                height={605}
              />
              <SourceBadge tag="1776 TEXT" text="Wealth of Nations, Book I, Ch. I" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={45}>
            <SafeKicker label="WHY SMITH LOVED SCALE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.72)" }}>
                18 DISTINCT OPERATIONS · 10 WORKERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 138, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={12} padX={18} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>240×+</span>
                </RedPenWrap>{" "}
                OUTPUT
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 28 }}>
                Higher output per worker = lower real prices for households.
              </div>
            </div>
            <ForensicStamp
              topLabel="SMITH'S RULE #1"
              text="SCALE = GOOD"
              subLabel="When earned via lower unit costs"
              x={1290}
              y={340}
              width={520}
              startFrame={18}
              rotationDeg={-3}
            />
            <SourceBadge tag="DIVISION OF LABOR" text="Book I, Chapter I — Productivity Core" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_02_freight_highway.mp4"
          mode="fullbleed"
          kicker="FAST FORWARD 250 YEARS"
          markerNote="Now scale that pin factory to global shipping."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={47}>
            <SafeKicker label="PER-WORKER DAILY OUTPUT (1776)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Pins Produced Per Worker Per Day (Smith's 1776 Audit)"
              subtitle="Dividing 18 tasks multiplied per-worker output by at least 240×"
              data={[
                { label: "Solo Worker", value: 20, displayValue: "<= 20" },
                { label: "18-Step Team", value: 4800, displayValue: "4,800", isRed: true },
              ]}
              x={88}
              y={215}
              width={1180}
              height={600}
              seed={47}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="WORKFORCE SCALE" sub="Now multiply by 1.58M staff" accent="ink" width={480}>
                1.58M
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SCALE BRIDGE" text="10 pin-makers (1776) -> 1,576,000 Amazon staff (FY25)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: amazon_machine (873..1628) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_08_container_port.mp4"
          startFrom={16}
          mode="fullbleed"
          kicker="AMZN FY2025 FORM 10-K · PHYSICAL SCALE"
          markerNote="$357 billion in warehouses, jets, and robotics."
          badgeText="$357.0B"
          badgeSub="Net Property & Equipment (FY25)"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={52}>
              <SafeKicker label="THE PLANETARY FULFILLMENT LEDGER" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="AMAZON LOGISTICS MACHINE"
                subHeader="FY2025 SEC FORM 10-K · AUDITED"
                items={[
                  { label: "Global Employees", price: "1,576,000" },
                  { label: "Net Property & Equip.", price: "$357.0B" },
                  { label: "Fulfillment Expense", price: "$109.1B" },
                  { label: "Worldwide Shipping", price: "$102.7B" },
                  { label: "COMBINED LOGISTICS", price: "$211.8B" },
                ]}
                circleIndex={4}
                circleStartFrame={16}
                printStartFrame={-20}
                footer="Moving ~6.9B U.S. parcels per year"
                framesPerLine={1}
                x={120}
                y={205}
                width={690}
                rotationDeg={-1.5}
              />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/nbe/prime_box_cutout.png"
                backgroundWord="SCALE"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={540}
                x={920}
                y={190}
                width={880}
                height={700}
                rotationDeg={2.2}
              />
              <SourceBadge tag="FY2025 10-K" text="Consolidated Statements of Operations & Balance Sheet" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_01_conveyor_boxes.mp4"
          startFrom={48}
          mode="split"
          side="right"
          kicker="EVERY SCANNER & BELT"
          markerNote="Division of labor at planetary speed."
        >
          <SafeKicker label="ANNUAL LOGISTICS SPEND" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="FY25 FULFILL + SHIP" sub="$109.1B fulfillment + $102.7B shipping" accent="red" width={490}>
              $211.8B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="6.9B U.S. parcels / year!" left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={54}>
            <SafeKicker label="THE $211.8B PHYSICAL ENGINE" tone="ink" left={88} top={112} />
            <MarkerWaterfallChart
              title="Amazon FY2025 Physical Logistics Cost Bridge ($ Billions)"
              subtitle="Audited Form 10-K: fulfillment centers + global last-mile shipping"
              steps={[
                { label: "Fulfillment", delta: 109.1, displayValue: "$109.1B", kind: "start" },
                { label: "Shipping", delta: 102.7, displayValue: "+$102.7B", kind: "positive" },
                { label: "Total Logistics", delta: 211.8, displayValue: "$211.8B", kind: "total", isRed: true },
              ]}
              x={88}
              y={210}
              width={1180}
              height={600}
              seed={54}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="U.S. PARCEL VOLUME" sub="Pitney Bowes Parcel Index (2025)" accent="ink" width={480}>
                6.9B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="10-K + PITNEY BOWES" text="FY25 10-K Item 8 & Pitney Bowes Shipping Index" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_02_freight_highway.mp4"
          startFrom={30}
          mode="fullbleed"
          kicker="PITNEY BOWES PARCEL INDEX"
          markerNote="Next-day logistics across an entire continent."
          badgeText="6.9B"
          badgeSub="Estimated U.S. parcels delivered/yr"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={56}>
            <SafeKicker label="THE CONSUMER TEST" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 2.6, color: "rgba(255,255,255,0.86)" }}>
                SMITH&rsquo;S ABSOLUTE NORTH STAR · BOOK IV, CH. VIII
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08, marginTop: 20 }}>
                &ldquo;Consumption is the sole end and purpose of all production.&rdquo;
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 28 }}>
                Now check Amazon&rsquo;s actual retail profit margins in the 10-K.
              </div>
            </div>
            <div style={{ position: "absolute", right: 96, top: 245, width: 520, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, padding: "28px 32px", boxShadow: "0 24px 48px rgba(17,17,17,0.38)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8, borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingBottom: 12 }}>
                AMZN FY2025 RETAIL AUDIT
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 20 }}>
                <span>North America Margin</span>
                <span>6.9%</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.red, marginTop: 14 }}>
                <span>International Margin</span>
                <span>2.9%</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: NBE_FONTS.mono, fontSize: 24, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 14, borderTop: "1.5px solid rgba(17,17,17,0.18)", paddingTop: 14 }}>
                <span>Logistics Spend</span>
                <span>$211.8B</span>
              </div>
            </div>
            <SourceBadge tag="BOOK IV · CH. VIII" text="The Wealth of Nations (1776)" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: doctrine_keep_retail (1628..2679) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          startFrom={20}
          mode="fullbleed"
          kicker="VERDICT #1 · CONSUMER AUDIT"
          markerNote="Place Book IV right next to the 10-K earnings sheet."
        />
      </Sequence>

      {/* EP09 Scoped Innovation Bet (#1): DoctrineAuditDossier — KEEP INTACT */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={62}>
              <div style={{ position: "absolute", left: 130, top: 152 }}>
                <DoctrineAuditDossier
                  dossierTag="VERDICT #1 · 1776 CONSUMER TEST × AMZN FY2025 FORM 10-K"
                  treatiseRef="BOOK IV · CHAPTER VIII · 1776"
                  treatiseTitle="THE WEALTH OF NATIONS"
                  quoteLead="Consumption is the sole end and purpose of all "
                  quoteEmphasis="production."
                  quoteTail=" The interest of the producer ought to be attended to only so far as it promotes that of the consumer."
                  treatiseNote="Smith judged logistics scale by one metric: does it slash prices and friction for everyday households?"
                  bridgeLabel="PASSES TEST"
                  filingRef="SEC FORM 10-K · FY2025"
                  filingTitle="AMAZON RETAIL SEGMENTS"
                  filingRows={[
                    { label: "North America Op. Margin", value: "6.9%", tone: "ink", highlight: true },
                    { label: "International Op. Margin", value: "2.9%", tone: "ink" },
                    { label: "Fulfillment + Shipping", value: "$211.8B", tone: "muted" },
                    { label: "U.S. Parcels / Year (est.)", value: "6.9B", tone: "muted" },
                  ]}
                  bottomMetricLabel="INTERNATIONAL RETAIL MARGIN"
                  bottomMetricValue="2.9%"
                  verdictLabel="KEEP INTACT"
                  verdictTone="ink"
                  footerCaption="Razor-thin retail margins backed by $211.8B of division-of-labor logistics."
                  startFrame={0}
                  stampFrame={30}
                />
              </div>
              <SourceBadge tag="INNOVATION EXHIBIT" text="Book IV, Ch. VIII × AMZN FY2025 Segment Margins" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={63}>
            <SafeKicker label="RAZOR-THIN RETAIL MARGINS (FY2025)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Amazon FY2025 Operating Margin by Segment (%)"
              subtitle="Retail operates on thin 2.9%–6.9% margins — far below AWS cloud"
              data={[
                { label: "Int'l Retail", value: 2.9, displayValue: "2.9%" },
                { label: "N. America", value: 6.9, displayValue: "6.9%" },
                { label: "Total AMZN", value: 11.2, displayValue: "11.2%" },
                { label: "AWS Cloud", value: 35.4, displayValue: "35.4%", isRed: true },
              ]}
              x={88}
              y={215}
              width={1180}
              height={600}
              seed={63}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="N. AMERICA RETAIL" sub="Just $29.6B on $426.3B sales" accent="ink" width={480}>
                6.9%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SEGMENT NOTE" text="AMZN FY2025 Form 10-K — Segment Operating Income" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_07_cargo_ship.mp4"
          mode="fullbleed"
          kicker="GLOBAL DISTRIBUTION MACHINE"
          markerNote="2.9% international margin — slashing shopper friction."
          badgeText="2.9%"
          badgeSub="International Retail Margin"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={65}>
            <SafeKicker label="WHY CEO SMITH DEFENDS FULFILLMENT" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="CEO AUDIT VERDICT #1 · LOGISTICS"
              filingMeta="SMITH'S DIVISION OF LABOR TEST — PASSED"
              excerptLines={[
                {
                  text: "Every warehouse scanner, conveyor belt, and delivery route is Smith's pin factory at planetary speed.",
                  highlightPhrase: "pin factory at planetary speed",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Breaking up low-margin physical logistics would raise unit costs and punish consumers first.",
                  highlightPhrase: "punish consumers first",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="Verdict #1: Keep fulfillment completely intact."
              x={88}
              y={235}
              width={1120}
              rotationDeg={-0.6}
              startFrame={0}
            />
            <ForensicStamp
              topLabel="CEO VERDICT #1"
              text="KEEP INTACT"
              subLabel="Logistics passes the consumer test"
              x={1290}
              y={340}
              width={520}
              startFrame={20}
              rotationDeg={-2.8}
            />
            <SourceBadge tag="VERDICT #1" text="Logistics Network — Preserved" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={66}>
            <SafeKicker label="UNDERNEATH THE CARDBOARD BOX" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/nbe/prime_box_cutout.png"
              hiddenCutoutSrc="media/nbe/rubber_stamp_cutout.png"
              revealFrame={22}
              cutoutWidth={520}
              x={120}
              y={190}
              width={860}
              height={700}
              rotationDeg={-2}
            />
            <div style={{ position: "absolute", left: 1080, top: 270 }}>
              <HeroMetricCard tag="VERDICT #1 · LOGISTICS" sub="Division of labor at global scale" accent="ink" width={520}>
                PASSED
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CHAPTER 02" text="Keep warehouses & shipping unified" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep09/broll/broll_01_conveyor_boxes.mp4"
          startFrom={72}
          mode="fullbleed"
          kicker="PLANETARY SPEED"
          markerNote="Now Smith rides the elevator up to the boardroom."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={68}>
            <SafeKicker label="SCOREBOARD · 1 OF 3 TESTS COMPLETE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 108, top: 280, maxWidth: 1660 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.75)" }}>
                VERDICT #1 LOCKED · MOVING TO CORPORATE STRUCTURE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 90, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.06, marginTop: 20 }}>
                Fulfillment stays intact. Next: AWS &amp; the joint-stock test.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, marginTop: 28 }}>
                Wait until Smith reads Amazon&rsquo;s corporate charter.
              </div>
            </div>
            <SourceBadge tag="NEXT · CHAPTER 03" text="Book V, Ch. I — The 4 Joint-Stock Exceptions" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
