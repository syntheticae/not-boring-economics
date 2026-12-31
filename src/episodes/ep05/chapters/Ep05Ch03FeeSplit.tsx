import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE, type SfxCue } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import { PerforatedStubTeardown } from "../../../components/nbe/PerforatedStubTeardown";
import { ContrastPenTag, HeroMetricCard, SafeKicker, SourceBadge } from "../components/ep05Ui";
import { getBeat, getEp05Chapter } from "./chapterHelpers";

const CH03 = getEp05Chapter("ch03");
const B1 = getBeat(CH03, "checkout_stack"); // 0..863 (863f)
const B2 = getBeat(CH03, "eight_ninety_one"); // 863..1307 (444f)
const B3 = getBeat(CH03, "venue_rebate"); // 1307..2619 (1312f)

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch03:
 * B1 (140 + 145 + 140 + 148) + B2 (145) + B3 (145 + 140 + 145 + 150) = 1298f / 2619f (49.6%).
 */
export const brollDurationFrames = 1298;

// Beat 1: checkout_stack (0..863, 863f) -> B-roll = 573f
const Beat1CheckoutStack: React.FC = () => (
  <AbsoluteFill>
    {/* s01: 0..145 (145f) [DESK — PerforatedStubTeardown] */}
    <Sequence from={0} durationInFrames={145}>
      <GraphPaperDesk>
        <MultiAngleShotDirector durationFrames={145} entry="desk-settle" fromScale={1.0} toScale={1.028}>
          <SafeKicker label="CH 03 · FOLLOWING THE $45 FEE" tone="red" top={96} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingTop: 26,
            }}
          >
            <PerforatedStubTeardown
              faceLabel="ILLUSTRATIVE FACE VALUE"
              faceValue="$90"
              stubTag="CHECKOUT"
              revealTitle="WHO TAKES THE $45?"
              tearStartFrame={6}
              width={1180}
              playSfx
              rows={[
                { label: "Ticketmaster (FY25 avg)", amount: "$8.91", note: "$3.08B ÷ 346M fee-bearing" },
                { label: "Venue / Rebate / Other*", amount: "~$36.09", note: "*Residual on illustrative $45" },
                { label: "Total Check (Illustrative)", amount: "$135", note: "GAO: 13%–58% range", accent: true },
              ]}
              footerNote="Follow the $8.91 vs ~$36.09 →"
            />
          </div>
          <SourceBadge
            tag="BENCHMARK"
            text="ILLUSTRATIVE UPPER-RANGE (GAO: 13%–58%)"
            left={88}
            bottom={48}
          />
        </MultiAngleShotDirector>
      </GraphPaperDesk>
    </Sequence>

    {/* s02: 145..285 (140f) [B-ROLL fullbleed] */}
    <Sequence from={145} durationInFrames={140}>
      <SplitFootageDesk src="media/ep05/broll/broll_02_phone_buy.mp4" mode="fullbleed" startFrom={10}>
        <SafeKicker label="THE COMMON ASSUMPTION" tone="light" top={96} />
        <ContrastPenTag text="Does Ticketmaster keep all $45?" left={88} bottom={124} tone="red" fontSize={54} startFrame={12} />
        <SourceBadge tag="CHECKOUT" text="SERVICE · FACILITY · ORDER-PROCESSING FEES" left={88} bottom={48} dark />
      </SplitFootageDesk>
    </Sequence>

    {/* s03: 285..430 (145f) [B-ROLL split] */}
    <Sequence from={285} durationInFrames={145}>
      <SplitFootageDesk src="media/ep05/broll/broll_06_phone_hands.mp4" mode="split" side="left" startFrom={10}>
        <GraphPaperDesk vignette={false}>
          <SafeKicker label="READ THE 10-K" tone="ink" left={56} top={96} />
          <ThermalReceipt
            header="CHECKOUT MYTH CHECK"
            subHeader="LYV FY2025 FORM 10-K // ITEM 1"
            items={[
              { label: "Service Fee", price: "WHO?" },
              { label: "Facility Charge", price: "WHO?" },
              { label: "Order Processing", price: "WHO?" },
              { label: "10-K Reality", price: "SPLIT!" },
            ]}
            circleIndex={3}
            circleStartFrame={44}
            highlightIndex={3}
            highlightStartFrame={38}
            footer="NOT ONE POCKET — FOLLOW THE PIPE"
            x={160}
            y={186}
            width={640}
            framesPerLine={12}
            rotationDeg={-1.6}
          />
          <SourceBadge tag="LYV FY25 10-K" text="ITEM 1 BUSINESS DISCLOSURE" left={56} bottom={48} />
        </GraphPaperDesk>
      </SplitFootageDesk>
    </Sequence>

    {/* s04: 430..575 (145f) [DESK — Ticket volume MarkerSplitBar] */}
    <Sequence from={430} durationInFrames={145}>
      <GraphPaperDesk>
        <MultiAngleShotDirector durationFrames={145} entry="desk-settle" fromScale={1.0} toScale={1.03}>
          <SafeKicker label="TICKETMASTER VOLUME · FY2025" tone="ink" top={96} />
          <MarkerSplitBar
            title="FY2025 Ticketmaster Volume: 646M Total"
            subtitle="LYV FY2025 Form 10-K · $37.1B fee-bearing gross transaction value"
            x={140}
            y={260}
            width={1640}
            height={420}
            seed={109}
            segments={[
              { label: "Fee-Bearing (346M)", value: 346, displayValue: "53.6%", isRed: true },
              { label: "Non-Fee Box Office (300M)", value: 300, displayValue: "46.4%" },
            ]}
          />
          <SourceBadge tag="LYV FY25 10-K" text="346M FEE-BEARING + 300M NON-FEE = 646M TOTAL" left={88} bottom={48} />
        </MultiAngleShotDirector>
      </GraphPaperDesk>
    </Sequence>

    {/* s05: 575..715 (140f) [B-ROLL fullbleed] */}
    <Sequence from={575} durationInFrames={140}>
      <SplitFootageDesk src="media/ep05/broll/broll_02_phone_buy.mp4" mode="fullbleed" startFrom={85}>
        <SafeKicker label="DOMINANT TICKET PIPES" tone="light" top={96} />
        <div style={{ position: "absolute", left: 88, bottom: 142 }}>
          <HeroMetricCard tag="FY2025 TOTAL TICKETS" sub="346M fee-bearing + 300M non-fee box office" accent="ink" width={620}>
            <AnimatedNumberRoll to={646} suffix="M" startFrame={4} durationFrames={24} />
          </HeroMetricCard>
        </div>
        <ContrastPenTag text="Every pipe in the arena" left={88} bottom={64} tone="red" fontSize={46} startFrame={16} />
      </SplitFootageDesk>
    </Sequence>

    {/* s06: 715..863 (148f) [B-ROLL fullbleed] */}
    <Sequence from={715} durationInFrames={148}>
      <SplitFootageDesk src="media/ep05/broll/broll_06_phone_hands.mp4" mode="fullbleed" startFrom={48}>
        <SafeKicker label="FEE-BEARING GTV · FY2025" tone="red" top={96} />
        <div style={{ position: "absolute", left: 88, bottom: 138 }}>
          <HeroMetricCard tag="GROSS TRANSACTION VALUE" sub="Face value + fees on 346M fee-bearing tickets" accent="red" width={660}>
            $37.1B
          </HeroMetricCard>
        </div>
        <SourceBadge tag="LYV FY25 10-K" text="ITEM 7 TICKETING KPIs" left={88} bottom={48} dark />
      </SplitFootageDesk>
    </Sequence>
  </AbsoluteFill>
);

// Beat 2: eight_ninety_one (863..1307, 444f) -> B-roll = 145f
const Beat2EightNinetyOne: React.FC = () => (
  <BeatTransitionWrap kind="redMarker" durationFrames={12}>
    <AbsoluteFill>
      {/* s01: 0..150 (150f) [DESK — Required MarkerWaterfallChart] */}
      <Sequence from={0} durationInFrames={150}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={150} entry="desk-settle" fromScale={1.0} toScale={1.028}>
            <SafeKicker label="THE $8.91 MATH" tone="ink" top={96} />
            <MarkerWaterfallChart
              title="Where Does a $135 Checkout Actually Go?"
              subtitle="$3.081B ÷ 345.99M fee-bearing tickets = $8.91 | *$90→$135 illustrative"
              x={190}
              y={175}
              width={1540}
              height={690}
              seed={53}
              startFrame={4}
              steps={[
                { label: "Face Value", delta: 90, displayValue: "$90.00", kind: "start" },
                { label: "TM Avg (FY25)*", delta: 8.91, displayValue: "+$8.91", kind: "positive" },
                { label: "Venue/Other*", delta: 36.09, displayValue: "+$36.09", kind: "positive" },
                { label: "Checkout*", delta: 135, displayValue: "$135.00", kind: "total", isRed: true },
              ]}
            />
            <SourceBadge
              tag="BENCHMARK"
              text="ILLUSTRATIVE UPPER-RANGE (GAO: 13%–58%)"
              left={88}
              bottom={48}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s02: 150..295 (145f) [B-ROLL fullbleed] */}
      <Sequence from={150} durationInFrames={145}>
        <SplitFootageDesk src="media/ep05/broll/broll_09_accounting_desk.mp4" mode="fullbleed" startFrom={15}>
          <SafeKicker label="AUDITED TICKETMASTER TAKE" tone="red" top={96} />
          <div style={{ position: "absolute", left: 88, bottom: 138 }}>
            <HeroMetricCard tag="$3.081B ÷ 345.99M FEE-BEARING TICKETS" sub="Average Ticketmaster revenue per fee-bearing ticket" accent="light" width={720}>
              <AnimatedNumberRoll to={8.91} decimals={2} prefix="$" startFrame={4} durationFrames={22} />
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Wait a second..." left={88} bottom={60} tone="ink" fontSize={48} startFrame={56} />
        </SplitFootageDesk>
      </Sequence>

      {/* s03: 295..444 (149f) [DESK — SplitBar + ForensicStamp] */}
      <Sequence from={295} durationInFrames={149}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={149} entry="whip-left" punchAtFrame={46} punchBoost={0.032} fromScale={1.0} toScale={1.03}>
            <SafeKicker label="THE MISSING $36.09*" tone="red" top={96} />
            <MarkerSplitBar
              title="Inside an Illustrative $45 Checkout Add-On"
              subtitle="*Residual if fees hit $45 · GAO range: 13%–58% · avg 27%"
              x={140}
              y={230}
              width={1640}
              height={380}
              seed={141}
              segments={[
                { label: "TM Avg ($8.91)", value: 8.91, displayValue: "19.8%", isRed: true },
                { label: "Venue / Rebate / Other* (~$36.09)", value: 36.09, displayValue: "80.2%" },
              ]}
            />
            <ForensicStamp
              topLabel="FOLLOW THE RESIDUAL"
              text="WHERE IS $36?"
              subLabel="NOT ON TICKETMASTER'S TOP LINE"
              startFrame={42}
              x={1080}
              y={650}
              width={700}
              rotationDeg={-3.5}
            />
            <SourceBadge
              tag="BENCHMARK"
              text="ILLUSTRATIVE UPPER-RANGE (GAO: 13%–58%)"
              left={88}
              bottom={48}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

// Beat 3: venue_rebate (1307..2619, 1312f) -> B-roll = 580f
const Beat3VenueRebate: React.FC = () => (
  <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
    <AbsoluteFill>
      {/* s01: 0..145 (145f) [B-ROLL fullbleed] */}
      <Sequence from={0} durationInFrames={145}>
        <SplitFootageDesk src="media/ep05/broll/broll_07_stadium_arch.mp4" mode="fullbleed" startFrom={12}>
          <SafeKicker label="EXACT FILING QUOTE · ITEM 1" tone="red" top={96} />
          <ContrastPenTag text="Straight from the 2025 10-K" left={88} bottom={124} tone="ink" fontSize={54} startFrame={12} />
          <SourceBadge tag="LYV FY25 10-K" text="ACC. 0001335258-26-000009 · ITEM 1 BUSINESS" left={88} bottom={48} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s02: 145..295 (150f) [DESK — Required Verbatim EvidenceHighlightCard] */}
      <Sequence from={145} durationInFrames={150}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={150} entry="desk-settle" fromScale={1.0} toScale={1.028}>
            <SafeKicker label="VERBATIM SEC DISCLOSURE" tone="ink" top={96} />
            <EvidenceHighlightCard
              sourceHeader="LIVE NATION FY2025 FORM 10-K"
              filingMeta="ACC. 0001335258-26-000009 · ITEM 1 BUSINESS"
              x={260}
              y={195}
              width={1400}
              rotationDeg={-0.8}
              startFrame={0}
              excerptLines={[
                {
                  text: "Venues set the ticketing service fee to be charged on tickets and typically retain the majority of these fees.",
                  highlightPhrase: "typically retain the majority of these fees.",
                  highlightColor: "red",
                  highlightFrame: 22,
                },
              ]}
              marginNote="Read that again → venues keep most of it!"
            />
            <SourceBadge tag="SEC EDGAR" text="VERBATIM QUOTE · LIVE NATION FY2025 FORM 10-K" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s03: 295..435 (140f) [B-ROLL fullbleed] */}
      <Sequence from={295} durationInFrames={140}>
        <SplitFootageDesk src="media/ep05/broll/broll_10_cash_bills.mp4" mode="fullbleed" startFrom={10}>
          <SafeKicker label="THE SECRET MECHANISM" tone="red" top={96} />
          <div style={{ position: "absolute", left: 88, bottom: 138 }}>
            <HeroMetricCard tag="INDUSTRY PRACTICE" sub="Most service fees flow back to venues & promoters" accent="red" width={720}>
              FEE REBATES
            </HeroMetricCard>
          </div>
          <SourceBadge tag="MECHANISM" text="IN EXCHANGE FOR EXCLUSIVE MULTI-YEAR DEALS" left={88} bottom={48} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s04: 435..580 (145f) [DESK — Triangle Money Loop MarkerFlowDiagram] */}
      <Sequence from={435} durationInFrames={145}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={145} entry="desk-settle" fromScale={1.0} toScale={1.028}>
            <SafeKicker label="THE REBATE TRIANGLE" tone="ink" top={96} />
            <MarkerFlowDiagram
              title="How the Fee Rebate Locks Out Rivals"
              subtitle="Why venues keep setting higher fees — and signing exclusives"
              layout="triangle"
              x={140}
              y={170}
              width={1640}
              height={700}
              seed={161}
              startFrame={4}
              nodes={[
                { id: "fan", label: "CONCERT FAN", sub: "Pays $135* checkout" },
                { id: "tm", label: "TICKETMASTER", sub: "Keeps ~$8.91 avg", isRed: true },
                { id: "venue", label: "ARENA / VENUE", sub: "Retains majority" },
              ]}
              edges={[
                { from: "fan", to: "tm", label: "$45* add-on", isRed: true },
                { from: "tm", to: "venue", label: "Fee rebate", isRed: true },
                { from: "venue", to: "tm", label: "3–5 yr exclusive" },
              ]}
            />
            <SourceBadge tag="BENCHMARK" text="*$90→$135 ILLUSTRATIVE · QUOTE: LYV FY25 10-K" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s05: 580..725 (145f) [B-ROLL fullbleed] */}
      <Sequence from={580} durationInFrames={145}>
        <SplitFootageDesk src="media/ep05/broll/broll_07_stadium_arch.mp4" mode="fullbleed" startFrom={80}>
          <SafeKicker label="EXCLUSIVE LOCK-IN" tone="ink" top={96} />
          <div style={{ position: "absolute", left: 88, bottom: 142 }}>
            <HeroMetricCard tag="TYPICAL CONTRACT DURATION" sub="Exclusive venue deals keep rival ticketers outside" accent="ink" width={640}>
              3–5 YRS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Moat funded by the fee!" left={88} bottom={64} tone="red" fontSize={48} startFrame={16} />
        </SplitFootageDesk>
      </Sequence>

      {/* s06: 725..865 (140f) [DESK — CutoutStage z-depth-sandwich] */}
      <Sequence from={725} durationInFrames={140}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={140} entry="punch-zoom" fromScale={1.0} toScale={1.032}>
            <SafeKicker label="LOWER HEADLINE · HIGHER CHECKOUT" tone="red" top={96} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep05/concert_ticket_cutout.png"
              backgroundWord="REBATE"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={680}
              rotationDeg={-4}
              x={88}
              y={120}
              width={1744}
              height={840}
            />
            <SourceBadge
              tag="INCENTIVE"
              text="VENUE ADVERTISES LOWER FACE · COLLECTS FEE CASH BEHIND CURTAIN"
              left={88}
              bottom={48}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s07: 865..1015 (150f) [B-ROLL fullbleed] */}
      <Sequence from={865} durationInFrames={150}>
        <SplitFootageDesk src="media/ep05/broll/broll_10_cash_bills.mp4" mode="fullbleed" startFrom={82}>
          <SafeKicker label="TICKETMASTER PROFIT ENGINE" tone="red" top={96} />
          <div style={{ position: "absolute", left: 88, bottom: 138 }}>
            <HeroMetricCard tag="FY2025 TICKETING GAAP OI" sub="29.2% margin · 10.5× Concerts!" accent="red" width={680}>
              $899M
            </HeroMetricCard>
          </div>
          <SourceBadge tag="LYV FY25 10-K" text="ON ONLY $3.08B OF REVENUE" left={88} bottom={48} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s08: 1015..1160 (145f) [DESK — MarkerChart comparison] */}
      <Sequence from={1015} durationInFrames={145}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={145} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <SafeKicker label="10.5× OPERATING PROFIT" tone="red" top={96} />
            <MarkerChart
              title="FY2025 GAAP Operating Income ($M)"
              subtitle="LYV FY2025 Form 10-K · Concerts ($20.86B rev) vs Ticketing ($3.08B rev)"
              x={330}
              y={195}
              width={1260}
              height={680}
              seed={73}
              startFrame={4}
              maxValue={1060}
              data={[
                { label: "Concerts (0.4%)", value: 85.5, displayValue: "$85.5M" },
                { label: "Ticketing (29.2%)", value: 899, displayValue: "$899M", isRed: true },
              ]}
            />
            <SourceBadge tag="LYV FY25 10-K" text="$899M ÷ $85.5M = 10.5× ON ONE-SEVENTH THE REVENUE" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s09: 1160..1312 (152f) [DESK — Dark Ink Verdict Card] */}
      <Sequence from={1160} durationInFrames={152}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, borderTop: `12px solid ${NBE_COLORS.red}` }}>
          <MultiAngleShotDirector durationFrames={152} entry="desk-settle" punchAtFrame={22} punchBoost={0.036} fromScale={1.0} toScale={1.03}>
            <SafeKicker label="DIVISION SCOREBOARD · FY2025" tone="red" top={96} />
            <ThermalReceipt
              header="PROFIT SCOREBOARD"
              subHeader="LYV FY2025 FORM 10-K // GAAP OI"
              items={[
                { label: "Concerts ($20.86B rev)", price: "$85.5M", sublabel: "0.4% margin" },
                { label: "Ticketing ($3.08B rev)", price: "$899.0M", sublabel: "29.2% margin" },
              ]}
              circleIndex={1}
              circleStartFrame={18}
              highlightIndex={1}
              highlightStartFrame={14}
              footer="10.5× THE PROFIT OF CONCERTS"
              x={160}
              y={220}
              width={680}
              framesPerLine={10}
              rotationDeg={-1.8}
            />
            <ForensicStamp
              topLabel="AUDITED · FY2025 FORM 10-K"
              text="10.5× PROFIT"
              subLabel="ON ONE-SEVENTH THE REVENUE"
              startFrame={20}
              x={980}
              y={270}
              width={790}
              rotationDeg={-4}
            />
            <PhotoCutout
              src="media/ep05/gavel_cutout.png"
              x={1110}
              y={565}
              width={520}
              rotationDeg={3}
              startFrame={36}
            />
            <SourceBadge tag="UP NEXT" text="CH 04: SPONSORSHIP'S 58.2% MARGIN MACHINE" left={88} bottom={48} dark />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

const SFX_CUES: SfxCue[] = [
  { frame: 18, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 145, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: 285, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.26, durationFrames: 36 },
  { frame: 430, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 24 },
  { frame: 575, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 715, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  { frame: B2.startFrame, src: NBE_TRANSITION_SFX.redMarker, volume: 0.36, durationFrames: 24 },
  { frame: B2.startFrame + 150, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
  { frame: B2.startFrame + 295 + 42, src: "audio/sfx/sub_drop.wav", volume: 0.42, durationFrames: 48 },
  { frame: B3.startFrame, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.34, durationFrames: 22 },
  { frame: B3.startFrame + 145, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  { frame: B3.startFrame + 145 + 22, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 24 },
  { frame: B3.startFrame + 295, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.3, durationFrames: 34 },
  { frame: B3.startFrame + 435, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.28, durationFrames: 22 },
  { frame: B3.startFrame + 580, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: B3.startFrame + 725, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: B3.startFrame + 865, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.34, durationFrames: 34 },
  { frame: B3.startFrame + 1015, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 24 },
  { frame: B3.startFrame + 1160 + 20, src: "audio/sfx/chapter_sting.wav", volume: 0.34, durationFrames: 48 },
];

export const Ep05Ch03FeeSplit: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
    <CinemaAudioBedNBE
      voSrc={CH03.voSrc}
      bgmSrc={CH03.bgmSrc}
      totalFrames={CH03.durationFrames}
      sfxCues={SFX_CUES}
      bgmIntroVol={0.2}
      bgmUnderVoVol={0.11}
      bgmOutroVol={0.19}
    />
    <Sequence from={B1.startFrame} durationInFrames={B1.durationFrames}>
      <Beat1CheckoutStack />
    </Sequence>
    <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
      <Beat2EightNinetyOne />
    </Sequence>
    <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
      <Beat3VenueRebate />
    </Sequence>
  </AbsoluteFill>
);
