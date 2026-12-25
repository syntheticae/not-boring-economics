import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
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

const CH02 = getEp14Chapter("ch02");
const B1 = getBeat(CH02, "gross_vs_revenue"); // 0..1023 (1023f)
const B2 = getBeat(CH02, "thirty_dollar_receipt"); // 1023..1921 (898f)
const B3 = getBeat(CH02, "real_operating_slice"); // 1921..2663 (742f)

const S1 = sliceSubShots(B1, 145); // 8 shots: [128,128,128,128,128,128,128,127]
const S2 = sliceSubShots(B2, 145); // 7 shots: [129,129,128,128,128,128,128]
const S3 = sliceSubShots(B3, 145); // 6 shots: [124,124,124,124,123,123]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](128, broll_10_yellow_cab_bokeh) + S1[4](128, broll_04_takeout_bags)
 * + S2[0](129, broll_07_one_dollar_macro) + S2[4](128, broll_14_cafe_counter)
 * + S3[0](124, broll_03_aerial_interstate) + S3[3](124, broll_05_counting_dollars)
 * Total = 761f (28.6% of 2663f).
 */
export const brollDurationFrames = 761;

export const Ep14Ch02TheThirtyDollarSplit: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 4, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.28, durationFrames: 20 },
    { frame: B1.startFrame + S1[5].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.32, durationFrames: 24 },
  ]);

  const deskSpan = S2[2].durationFrames + S2[3].durationFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 1005, endFrame: 1023, fadeFrames: 5 },
          { startFrame: 1903, endFrame: 1921, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: gross_vs_revenue (0..1023) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_10_yellow_cab_bokeh.mp4"
            mode="fullbleed"
            kicker="CHAPTER 02 · GROSS BOOKINGS vs GAAP REVENUE"
            markerNote="Two completely different numbers sit atop Item 7."
          />
          <ContrastPenTag text="$193.45B tapped by customers ≠ $52.02B Uber revenue!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={201}>
            <SafeKicker label="FY2025 GROSS BOOKINGS SPLIT ($193.45B TOTAL)" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="Where $193.45B of Customer Bookings Flows First"
              subtitle="SEC FORM 10-K ITEM 7 · 73.1% PASS-THROUGH NEVER COUNTS AS UBER GAAP REVENUE"
              segments={[
                { label: "Drivers, Couriers & Merchants ($141.44B)", value: 73.1, displayValue: "73.1%" },
                { label: "Uber GAAP Revenue ($52.02B)", value: 26.9, displayValue: "26.9%", isRed: true },
              ]}
              x={140}
              y={260}
              width={1640}
              height={420}
              startFrame={-28}
            />
            <SourceBadge tag="ASC 606 AGENT RULE" text="Uber acts as marketplace agent on $141.44B of earner payouts" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={202}>
            <SafeKicker label="PRIMARY FILING EXCERPT · ITEM 7 MD&A" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="UBER TECHNOLOGIES, INC. · FY2025 FORM 10-K"
              filingMeta="ITEM 7 · GROSS BOOKINGS & REVENUE MARGIN (FILED FEB 13, 2026)"
              excerptLines={[
                {
                  text: "FY2025 Gross Bookings reached $193,454 million across 13,567 million trips (+17% YoY).",
                  highlightPhrase: "$193,454 million",
                  highlightColor: "yellow",
                  highlightFrame: 4,
                },
                {
                  text: "Audited GAAP Revenue totaled $52,017 million (26.9% blended platform revenue margin).",
                  highlightPhrase: "$52,017 million",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Remaining $141,437 million (73.1%) flowed directly to drivers, couriers, and merchants.",
                  highlightPhrase: "$141,437 million (73.1%)",
                  highlightColor: "yellow",
                  highlightFrame: 20,
                },
              ]}
              marginNote="73.1¢ of every dollar exits before Uber's P&L even starts!"
              x={210}
              y={210}
              width={1500}
              rotationDeg={-0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={203}>
            <SafeKicker label="THE $141.4B PASS-THROUGH POOL" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                DRIVERS, COURIERS & RESTAURANTS (FY2025)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 42, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>73.1%</span>
                </RedPenWrap>{" "}
                EARNERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper }}>
                $141.44B paid out to independent drivers and restaurants.
              </div>
            </div>
            <ForensicStamp
              topLabel="GAAP RULE"
              text="NOT UBER REV"
              subLabel="Agent pass-through"
              x={1260}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_04_takeout_bags.mp4"
          mode="split"
          side="left"
          kicker="TWO GIANT ENGINES · MOBILITY + DELIVERY"
          markerNote="$97.5B Mobility rides alongside $90.9B Delivery orders."
        >
          <SafeKicker label="ALMOST EQUAL BOOKINGS SCALE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY25 DELIVERY BOOKINGS" sub="19.0% Delivery revenue margin" accent="light" width={500}>
              $90.86B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Mobility margin averages 30.4% vs 19.0% Delivery!" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={205}>
              <SafeKicker label="SEGMENT REVENUE MARGIN COMPARISON (%)" tone="red" left={88} top={112} />
              <MarkerChart
                title="Uber Revenue Margin by Segment (% of Gross Bookings, FY2025)"
                subtitle="SEC FORM 10-K ITEM 7 · MOBILITY ($97.5B) vs DELIVERY ($90.9B) vs BLENDED"
                data={[
                  { label: "Mobility ($97.5B)", value: 30.4, displayValue: "30.4%", isRed: true },
                  { label: "Blended ($193.5B)", value: 26.9, displayValue: "26.9%" },
                  { label: "Delivery ($90.9B)", value: 19.0, displayValue: "19.0%" },
                ]}
                x={160}
                y={192}
                width={1600}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="ITEM 7 SEGMENT TABLE" text="Freight added $5.09B bookings at near-100% gross principal accounting" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={206}>
            <SafeKicker label="THREE SEGMENTS · FY2025 GROSS BOOKINGS" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="UBER SEGMENT LEDGER"
              subHeader="FY2025 GROSS BOOKINGS & REVENUE ($B)"
              items={[
                { label: "Mobility ($97.50B Bookings)", price: "$29.66B" },
                { label: "Delivery ($90.86B Bookings)", price: "$17.27B" },
                { label: "Freight ($5.09B Bookings)", price: "$5.09B" },
                { label: "Total Audited GAAP Revenue", price: "$52.02B" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="26.9% BLENDED PLATFORM REVENUE MARGIN"
              x={520}
              y={180}
              width={880}
              rotationDeg={-0.9}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={207}>
            <SafeKicker label="NOW SCALE IT TO YOUR BACKSEAT RECEIPT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                PROPORTIONAL $30.00 PLATFORM TRANSACTION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $21.93 vs $8.07
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Is Uber&apos;s $8.07 slice pure Silicon Valley profit? Watch it vanish →
              </div>
            </div>
            <ForensicStamp
              topLabel="PROPORTIONAL"
              text="$30 AUDIT"
              subLabel="Scaled from FY25 10-K"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.8}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: thirty_dollar_receipt (1023..1921) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_07_one_dollar_macro.mp4"
            mode="fullbleed"
            kicker="PROPORTIONAL $30.00 CHECKOUT BREAKDOWN"
            markerNote="Scaled directly from Uber's audited FY2025 totals."
          />
          <ContrastPenTag text="$21.93 to earners · $8.07 recorded as Uber revenue!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={209}>
              <SafeKicker label="THE $30.00 WATERFALL BRIDGE TO OPERATING PROFIT" tone="red" left={88} top={112} />
              <MarkerWaterfallChart
                title="Where Every Dollar of a Proportional $30.00 Transaction Goes"
                subtitle="ILLUSTRATIVE PROPORTIONAL BREAKDOWN OF UBER FY2025 FORM 10-K ($193.45B BOOKINGS)"
                steps={[
                  { label: "Checkout", delta: 30.0, displayValue: "$30.00", kind: "start" },
                  { label: "Earners (73%)", delta: -21.93, displayValue: "-$21.93", kind: "negative" },
                  { label: "Cost of Rev", delta: -4.86, displayValue: "-$4.86", kind: "negative", isRed: true },
                  { label: "Ops & R&D", delta: -2.35, displayValue: "-$2.35", kind: "negative" },
                  { label: "Uber EBIT", delta: 0.86, displayValue: "$0.86", kind: "total", isRed: true },
                ]}
                x={120}
                y={192}
                width={1680}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="FY25 FORM 10-K" text="Cost of Revenue ($31.34B) + Operating Expenses ($15.11B) leave $5.57B EBIT" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Continuous 2-Shot DeskCameraCanvas (S2[2] + S2[3] = 256f) — 5600px world + fy=540 so top=116px (>=96px) & ZERO adjacent-station bleed! */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={deskSpan}>
        <DeskCameraCanvas
          worldWidth={5600}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
            { frame: Math.floor(deskSpan * 0.45), fx: 2800, fy: 540, zoom: 1.0 },
            { frame: deskSpan - 12, fx: 4640, fy: 540, zoom: 1.0 },
          ]}
        >
          {/* Station 1 (viewport 0..1920): $8.07 Revenue Teardown Receipt */}
          <SafeKicker label="DESK STATION 01 · INSIDE UBER'S $8.07 REVENUE SLICE" tone="red" left={520} top={116} />
          <ThermalReceipt
            header="UBER $8.07 REVENUE SLICE"
            subHeader="WHERE THE 26.9% TAKE ACTUALLY GOES"
            items={[
              { label: "Uber GAAP Revenue", price: "$8.07" },
              { label: "Cost of Revenue ($31.34B)", price: "-$4.86" },
              { label: "R&D, Support, Sales & G&A", price: "-$2.35" },
              { label: "Real GAAP Operating Profit", price: "$0.86!" },
            ]}
            circleIndex={1}
            circleStartFrame={8}
            printStartFrame={-45}
            footer="60% OF UBER REVENUE VANISHES INTO COST OF REVENUE"
            x={520}
            y={192}
            width={880}
            rotationDeg={-0.8}
          />

          {/* Station 2 (viewport 1840..3760, card 2120..3480 — >540px clear of neighbors!): Form 10-K Item 8 */}
          <SafeKicker label="DESK STATION 02 · FORM 10-K ITEM 8 EXPENSE LINES" tone="ink" left={2120} top={116} />
          <EvidenceHighlightCard
            sourceHeader="CONSOLIDATED STATEMENTS OF OPERATIONS · FY2025"
            filingMeta="UBER FORM 10-K · PAGE 81 ($ IN MILLIONS)"
            excerptLines={[
              {
                text: "Cost of revenue (excl. D&A): $31,338 million — led by insurance & payment costs.",
                highlightPhrase: "$31,338 million",
                highlightColor: "red",
                highlightFrame: 60,
              },
              {
                text: "Operations & support ($3,039M), Sales & marketing ($4,849M), R&D ($3,389M), G&A ($3,131M).",
                highlightPhrase: "Sales & marketing ($4,849M)",
                highlightColor: "yellow",
                highlightFrame: 78,
              },
              {
                text: "Total costs and expenses: $46,452 million — leaving $5,565 million income from operations.",
                highlightPhrase: "$5,565 million income from operations",
                highlightColor: "red",
                highlightFrame: 96,
              },
            ]}
            marginNote="$46.45B of real operating costs sit underneath $52.02B of revenue!"
            x={2120}
            y={208}
            width={1360}
            rotationDeg={0.4}
          />

          {/* Station 3 (viewport 3680..5600, content 4220..5060 — >740px clear of Station 2!) */}
          <SafeKicker label="DESK STATION 03 · NOT PURE SOFTWARE MARGIN" tone="red" left={4220} top={116} />
          <div style={{ position: "absolute", left: 4230, top: 236, width: 820, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Img
              src={staticFile("media/ep14/rideshare_car_cutout.png")}
              style={{ width: 620, filter: "drop-shadow(0 26px 40px rgba(17,17,17,0.24))" }}
            />
            <ContrastPenTag text="Every physical mile carries real-world liability!" top={390} fontSize={40} tone="red" />
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_16_takeout_fries.mp4"
          mode="split"
          side="right"
          kicker="OVERHEAD ACROSS 30+ COUNTRIES"
          markerNote="$15.11B in engineering, safety support, marketing & G&A."
        >
          <SafeKicker label="COST OF REVENUE MONSTER" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY2025 COST OF REVENUE" sub="$4.86 out of every $30.00" accent="red" width={500}>
              $31.34B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="60.2% of Uber's GAAP revenue disappears right here!" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={211}>
            <SafeKicker label="INSIDE THE $52.02B GAAP REVENUE PIE ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="How Uber's $52.02B GAAP Revenue Splits Into Costs & Profit ($B)"
              subtitle="SEC FORM 10-K ITEM 8 · FY2025 CONSOLIDATED INCOME STATEMENT"
              data={[
                { label: "Cost of Rev", value: 31.34, displayValue: "$31.34B", isRed: true },
                { label: "OpEx & D&A", value: 15.11, displayValue: "$15.11B" },
                { label: "GAAP EBIT", value: 5.57, displayValue: "$5.57B" },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="UBER 10-K P. 81" text="Operating profit margin = 10.7% of GAAP revenue (2.88% of Gross Bookings)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={212}>
            <SafeKicker label="SILICON VALLEY MYTH vs AUDITED REALITY" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 242, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                NOT AN 80%-MARGIN CLOUD SAAS APP
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $4.86 GONE INSTANTLY
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 24 }}>
                Before a single software engineer or marketer gets paid!
              </div>
            </div>
            <ForensicStamp
              topLabel="COST OF REV"
              text="60.2% OF REV"
              subLabel="$31.34B in FY2025"
              x={1260}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: real_operating_slice (1921..2663) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_03_aerial_interstate.mp4"
            mode="fullbleed"
            kicker="WHEN THE DUST SETTLES ON YOUR $30 FARE"
            markerNote="Real GAAP operating profit is 86 cents — under 3% of bookings."
          />
          <ContrastPenTag text="Not $10.00. Just 86 cents of operating profit per $30!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={214}>
              <SafeKicker label="THE 86-CENT BOTTOM LINE · PROPORTIONAL $30 FARE" tone="red" left={88} top={112} />
              <div
                style={{
                  position: "absolute",
                  left: 140,
                  top: 214,
                  width: 900,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  borderTop: `12px solid ${NBE_COLORS.red}`,
                  padding: "32px 42px 36px 42px",
                  boxShadow: "0 24px 48px rgba(17,17,17,0.18)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.muted, marginBottom: 38 }}>
                  UBER REAL OPERATING SLICE PER $30.00 BOOKING
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 132,
                    fontWeight: 700,
                    color: NBE_COLORS.red,
                    lineHeight: 0.92,
                    paddingLeft: 18,
                    paddingTop: 8,
                    marginBottom: 46,
                  }}
                >
                  <RedPenWrap mode="circle" startFrame={10} padX={20} padY={12} color={NBE_COLORS.red}>
                    <span>$0.86</span>
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: NBE_COLORS.ink }}>
                  2.88% of Gross Bookings · 10.7% of GAAP Revenue ($5.57B)
                </div>
              </div>
              <ForensicStamp
                topLabel="FY25 OPERATING"
                text="2.88% NET SLICE"
                subLabel="$5.57B on $193.45B"
                x={1160}
                y={308}
                width={600}
                startFrame={10}
                rotationDeg={-2.5}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={215}>
            <SafeKicker label="WHAT SWALLOWS $4.86 INSIDE COST OF REVENUE?" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep14/steel_vault_cutout.png"
              x={690}
              y={255}
              cutoutWidth={510}
              rotationDeg={-2}
              callouts={[
                {
                  fromX: 495,
                  fromY: 360,
                  toX: 705,
                  toY: 430,
                  label: "Not cloud servers or GPS maps!",
                  noteX: 105,
                  noteY: 295,
                  curveOffset: -42,
                  startFrame: 6,
                },
                {
                  fromX: 1360,
                  fromY: 535,
                  toX: 1185,
                  toY: 470,
                  label: "#1 hidden toll: Commercial Auto Insurance",
                  noteX: 1385,
                  noteY: 495,
                  curveOffset: -28,
                  startFrame: 16,
                },
              ]}
            />
            <SourceBadge tag="NOTE 1 · INSURANCE" text="Insurance expense is a primary driver of Mobility Cost of Revenue" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_05_counting_dollars.mp4"
          mode="split"
          side="left"
          kicker="THE HEAVIEST HIDDEN TOLL ON U.S. RIDES"
          markerNote="Every accepted passenger mile triggers commercial auto liability."
        >
          <SafeKicker label="NOT SILICON VALLEY SERVERS" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY25 RESERVE ADDITIONS" sub="Pulled out of trip fares in 1 year" accent="ink" width={500}>
              +$4.88B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="How Uber turned its worst cost into a $13.7B superpower →" left={88} bottom={124} fontSize={32} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={217}>
            <SafeKicker label="COST OF REVENUE CULPRIT CHECKLIST" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="COST OF REVENUE AUDIT"
              subHeader="$31.34B LINE ITEM · UBER FY2025 10-K"
              items={[
                { label: "Cloud Hosting & GPS Maps", price: "MINOR" },
                { label: "Card Processing & Fees", price: "ROUTINE" },
                { label: "Courier & Freight Payouts", price: "DELIVERY" },
                { label: "Commercial Auto Insurance", price: "INSURANCE" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-45}
              footer="CHAPTER 03 OPENS SCHEDULE II ON PAGE 122"
              x={520}
              y={180}
              width={880}
              rotationDeg={0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={218}>
            <SafeKicker label="CHAPTER 03 · THE CAPTIVE INSURANCE VAULT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                SCHEDULE II · PAGE 122 OF UBER&apos;S FORM 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                WARREN BUFFETT&apos;S PLAYBOOK
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Inside Uber&apos;s wholly-owned captive insurance subsidiary →
              </div>
            </div>
            <ForensicStamp
              topLabel="SCHEDULE II"
              text="$12.46B → $13.71B"
              subLabel="Captive float vault"
              x={1260}
              y={316}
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
