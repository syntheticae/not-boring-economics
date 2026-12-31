import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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

const CH06 = getEp14Chapter("ch06");
const B1 = getBeat(CH06, "uber_one_lockin"); // 0..988 (988f)
const B2 = getBeat(CH06, "journey_ads_layer"); // 988..1684 (696f)
const B3 = getBeat(CH06, "peer_showdown"); // 1684..2691 (1007f)

const S1 = sliceSubShots(B1, 145); // 7 shots: [142,141,141,141,141,141,141]
const S2 = sliceSubShots(B2, 145); // 5 shots: [140,139,139,139,139]
const S3 = sliceSubShots(B3, 145); // 7 shots: [144,144,144,144,144,144,143]

/**
 * 6 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](142, broll_14_cafe_counter) + S1[4](141, broll_04_takeout_bags)
 * + S2[0](140, broll_10_yellow_cab_bokeh) + S2[3](139, broll_03_aerial_interstate)
 * + S3[0](144, broll_08_downtown_towers) + S3[4](144, broll_07_one_dollar_macro)
 * Total = 850f (31.6% of 2691f).
 */
export const brollDurationFrames = 850;

export const Ep14Ch06UberOneVsRivals: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.32, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 970, endFrame: 988, fadeFrames: 5 },
          { startFrame: 1666, endFrame: 1684, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: uber_one_lockin (0..988) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_14_cafe_counter.mp4"
            mode="fullbleed"
            kicker="CHAPTER 06 · THE CROSS-PLATFORM HABIT FLYWHEEL"
            markerNote="Operating profit doubled from $2.80B to $5.57B in FY2025."
          />
          <ContrastPenTag text="46 million paying Uber One subscribers across 30+ countries!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={601}>
            <SafeKicker label="UBER ONE SUBSCRIPTION ENGINE · DEC 2025" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                PAYING SUBSCRIBERS ACROSS 30+ COUNTRIES
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 128, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 42, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>46M</span>
                </RedPenWrap>{" "}
                MEMBERS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper }}>
                One membership locking together morning rides &amp; dinner delivery.
              </div>
            </div>
            <ForensicStamp
              topLabel="ITEM 1 & 7"
              text="HABIT LOCK-IN"
              subLabel="Zero extra ad-spend CAC"
              x={1260}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={602}>
              <SafeKicker label="DUAL-PRODUCT SPEND MULTIPLIER · ITEM 7 CLUE" tone="red" left={88} top={112} />
              <CutoutStage
                mode="stack-multiply"
                cutoutSrc="media/ep14/rideshare_car_cutout.png"
                stackCount={3}
                multiplierBadge=">3.0× SPEND"
                x={680}
                y={275}
                cutoutWidth={520}
              />
              <ContrastPenTag text="Rides + Eats users spend >3× single-product users!" left={490} bottom={116} fontSize={42} tone="ink" />
              <SourceBadge tag="UBER 10-K ITEM 7" text="Multi-product consumers spend over 3x as much as single-product consumers" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={603}>
            <SafeKicker label="PRIMARY FILING EXCERPT · MULTI-PRODUCT CAC ADVANTAGE" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="UBER TECHNOLOGIES, INC. · FY2025 FORM 10-K"
              filingMeta="ITEM 1 & ITEM 7 · PLATFORM SYNERGIES & UBER ONE"
              excerptLines={[
                {
                  text: "Uber One reached approximately 46 million members across more than 30 countries by Dec 2025.",
                  highlightPhrase: "46 million members",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
                {
                  text: "Consumers who actively use both Mobility and Delivery spend over 3x single-product consumers.",
                  highlightPhrase: "spend over 3x single-product consumers",
                  highlightColor: "yellow",
                  highlightFrame: 12,
                },
                {
                  text: "Only roughly 1 in 5 consumers in dual-product markets currently uses both offerings.",
                  highlightPhrase: "1 in 5 consumers",
                  highlightColor: "red",
                  highlightFrame: 20,
                },
              ]}
              marginNote="80% internal cross-sell runway — without paying Google or Meta for new installs!"
              x={210}
              y={210}
              width={1500}
              rotationDeg={-0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_04_takeout_bags.mp4"
          mode="split"
          side="left"
          kicker="80% UNUSED CROSS-SELL RUNWAY"
          markerNote="4 out of 5 eligible users still only tap Rides OR Eats."
        >
          <SafeKicker label="ZERO-CAC INTERNAL FUNNEL" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="CURRENT DUAL PENETRATION" sub="1 in 5 eligible consumers use both" accent="ink" width={500}>
              ~20% ONLY
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Pure margin leverage every time a rider orders dinner!" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={605}>
            <SafeKicker label="DUAL-PRODUCT CROSS-SELL RUNWAY (%)" tone="ink" left={88} top={112} />
            <MarkerSplitBar
              title="Eligible Uber Consumers Using Both Mobility + Delivery"
              subtitle="SEC FORM 10-K ITEM 1 · 80% INTERNAL EXPANSION HEADROOM AT NEAR-ZERO AD COST"
              segments={[
                { label: "Using Both Rides + Eats (>3x Spend)", value: 20, displayValue: "20%", isRed: true },
                { label: "Single-Product Users (Internal Runway)", value: 80, displayValue: "80%" },
              ]}
              x={140}
              y={260}
              width={1640}
              height={420}
              startFrame={-28}
            />
            <SourceBadge tag="CAC ADVANTAGE" text="Pure-play single-app rivals must pay external ad networks for every user" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={606}>
            <SafeKicker label="NOW BOLT ON A HIGH-MARGIN AD TOLLBOOTH" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.88)" }}>
                13.57 BILLION CAPTIVE TRIP SCREENS PER YEAR
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                JOURNEY ADS + EATS ADS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Turning captive backseat attention into software-grade margin!
              </div>
            </div>
            <ForensicStamp
              topLabel="AIRPORT SHARE"
              text="15% AIRPORTS"
              subLabel="High-intent travelers"
              x={1280}
              y={316}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: journey_ads_layer (988..1684) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_09_airport_taxiway.mp4"
            mode="fullbleed"
            kicker="UBER JOURNEY ADS & SPONSORED EATS LISTINGS"
            markerNote="15% of all Mobility Gross Bookings start or end at an airport."
          />
          <ContrastPenTag text="Airport travelers = highest-CPM audience in mobile ads!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={608}>
              <SafeKicker label="AIRPORT MOBILITY CONCENTRATION (FY2025)" tone="red" left={88} top={112} />
              <MarkerDonutChart
                title="Share of Mobility Gross Bookings Starting or Ending at Airports"
                subtitle="SEC FORM 10-K ITEM 1 · ~$14.6B OF HIGH-SPENDING AIRPORT RIDES IN FY2025"
                slices={[
                  { label: "Airport Trips (~$14.6B Bookings)", value: 15, displayValue: "15%", isRed: true },
                  { label: "Everyday Urban & Commute Rides", value: 85, displayValue: "85%" },
                ]}
                centerLabel="15%"
                centerSub="AIRPORT RIDES"
                x={180}
                y={196}
                width={1520}
                height={680}
                startFrame={-28}
              />
              <SourceBadge tag="UBER 10-K ITEM 1" text="15% of Mobility Gross Bookings start or end at an airport" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={609}>
            <SafeKicker label="SEGMENT ADJUSTED EBITDA ENGINE ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Uber FY2025 Segment Adjusted EBITDA — Mobility & Delivery ($B)"
              subtitle="SEC FORM 10-K ITEM 7 · DELIVERY EBITDA SURGED +45% YOY TO $3.57B"
              data={[
                { label: "Mobility (+19%)", value: 7.9, displayValue: "$7.90B", isRed: true },
                { label: "Delivery (+45%)", value: 3.57, displayValue: "$3.57B", isRed: true },
              ]}
              x={220}
              y={192}
              width={1480}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="SEGMENT NOTE 18" text="Sponsored restaurant listings supercharged Delivery profit margins" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_03_aerial_interstate.mp4"
          mode="split"
          side="right"
          kicker="DELIVERY PROFITABILITY BREAKOUT"
          markerNote="Ads + Uber One pushed Delivery Adjusted EBITDA up +45%."
        >
          <SafeKicker label="DELIVERY ADJUSTED EBITDA" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FY25 DELIVERY (+45% YOY)" sub="Up from $2.46B in FY2024" accent="red" width={500}>
              $3.57B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Now stack Uber against Lyft & DoorDash's 10-Ks →" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={611}>
            <SafeKicker label="THREE LAYER MOAT · WHY SCALE COMPOUNDS" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="UBER PROFIT STACK"
              subHeader="FY2025 MARGIN ACCELERATORS"
              items={[
                { label: "Layer 1 · 46M Uber One Subs", price: ">3× SPEND" },
                { label: "Layer 2 · Journey & Eats Ads", price: "HIGH MARGIN" },
                { label: "Layer 3 · $13.7B Float Vault", price: "+$743M YIELD" },
                { label: "FY25 GAAP Operating Margin", price: "10.7%!" },
              ]}
              printStartFrame={-45}
              circleIndex={3}
              circleStartFrame={12}
              footer="WHAT HAPPENS WITHOUT THOSE THREE LAYERS? ASK LYFT"
              x={520}
              y={180}
              width={880}
              rotationDeg={0.7}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: peer_showdown (1684..2691) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_08_downtown_towers.mp4"
            mode="fullbleed"
            kicker="3-WAY SEC FORM 10-K SHOWDOWN · UBER vs LYFT vs DOORDASH"
            markerNote="Same roads. Same restaurants. Completely different margins."
          />
          <ContrastPenTag text="Lyft posted a -$188M GAAP operating loss in FY2025!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={613}>
              <SafeKicker label="FY2025 GAAP OPERATING MARGIN SHOWDOWN (%)" tone="red" left={88} top={112} />
              <MarkerChart
                title="FY2025 Audited GAAP Operating Margin — Uber vs DoorDash vs Lyft (%)"
                subtitle="PRIMARY SEC FORM 10-K FILINGS · UBER (+10.7%) vs DOORDASH (+5.3%) vs LYFT (-3.0%)"
                data={[
                  { label: "Uber ($52.0B)", value: 10.7, displayValue: "+10.7%", isRed: true },
                  { label: "DoorDash ($13.7B)", value: 5.3, displayValue: "+5.3%" },
                  { label: "Lyft ($6.3B)", value: 0.4, displayValue: "-3.0% LOSS" },
                ]}
                x={160}
                y={192}
                width={1600}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="LYFT & DASH 10-K" text="Lyft EBIT -$(188.4)M on $6.32B rev · DoorDash EBIT +$723M on $13.72B rev" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={614}>
            <SafeKicker label="LYFT FY2025 FORM 10-K · THE SCALE SQUEEZE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                1/8TH UBER&apos;S REVENUE ($6.32B) · ZERO FOOD DELIVERY
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 42, marginBottom: 44 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={18} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>-$188M</span>
                </RedPenWrap>{" "}
                OP LOSS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.paper }}>
                While carrying $2.18B of insurance reserves (37.9% of liabilities)!
              </div>
            </div>
            <ForensicStamp
              topLabel="LYFT FY25 10-K"
              text="-3.0% MARGIN"
              subLabel="Insurance crush without Eats"
              x={1260}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={615}>
            <SafeKicker label="THREE-COMPANY AUDITED 10-K COMPARISON" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FY2025 PEER 10-K TABLE"
              subHeader="AUDITED GAAP REVENUE & OPERATING MARGIN"
              items={[
                { label: "Uber ($52.0B Rev · +$5.57B EBIT)", price: "+10.7%" },
                { label: "DoorDash ($13.7B · +$723M EBIT)", price: "+5.3%" },
                { label: "Lyft ($6.3B Rev · -$188M Loss)", price: "-3.0%" },
                { label: "Lyft Insurance / Liabilities", price: "37.9%" },
              ]}
              printStartFrame={-45}
              circleIndex={0}
              circleStartFrame={12}
              footer="UBER BEAT DOORDASH OPERATING MARGIN TWO-TO-ONE"
              x={490}
              y={180}
              width={940}
              rotationDeg={-0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep14/broll/broll_07_one_dollar_macro.mp4"
          mode="split"
          side="left"
          kicker="TWO-TO-ONE MARGIN LEAD OVER DOORDASH"
          markerNote="Uber 10.7% GAAP operating margin vs DoorDash 5.3%."
        >
          <SafeKicker label="MULTI-PRODUCT LEVERAGE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="UBER vs DOORDASH MARGIN" sub="10.7% vs 5.3% GAAP EBIT" accent="red" width={500}>
              2.0× EDGE
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="One threat in Item 1A could flip this whole machine →" left={88} bottom={124} fontSize={34} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={617}>
            <SafeKicker label="FY2025 GAAP REVENUE SCALE ($B)" tone="ink" left={88} top={112} />
            <MarkerChart
              title="FY2025 Audited GAAP Revenue — Uber vs DoorDash vs Lyft ($B)"
              subtitle="SEC FORM 10-K FILINGS · UBER IS 3.8× DOORDASH AND 8.2× LYFT"
              data={[
                { label: "Uber", value: 52.02, displayValue: "$52.02B", isRed: true },
                { label: "DoorDash", value: 13.72, displayValue: "$13.72B" },
                { label: "Lyft", value: 6.32, displayValue: "$6.32B" },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="SEC EDGAR" text="Global two-sided density lowers dispatch wait times and insurance cost per mile" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={618}>
            <SafeKicker label="CHAPTER 07 · THE ROBOTAXI PARADOX" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 252, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                ITEM 1A RISK FACTORS · AUTONOMOUS FLEETS
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                SUPERPOWER OR TRAP?
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                What happens to Uber&apos;s $13.7B float when cars drive themselves? →
              </div>
            </div>
            <ForensicStamp
              topLabel="ITEM 1A"
              text="WAYMO & TESLA"
              subLabel="The existential math"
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
