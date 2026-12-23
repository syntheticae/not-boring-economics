import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE, type SfxCue } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { LiveTicketDiorama } from "../../../components/nbe/LiveTicketDiorama";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerLineChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { ContrastPenTag, HeroMetricCard, SafeKicker, SourceBadge } from "../components/ep05Ui";
import { getBeat, getEp05Chapter } from "./chapterHelpers";

const CH02 = getEp05Chapter("ch02");
const B1 = getBeat(CH02, "rev_scale"); // 0..963 (963f)
const B2 = getBeat(CH02, "profit_flip"); // 963..1551 (588f)
const B3 = getBeat(CH02, "three_year_trend"); // 1551..2703 (1152f)

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch02:
 * B1 (135 + 130 + 140 + 140) + B2 (145 + 150) + B3 (145 + 140 + 140) = 1265f / 2703f (46.8%).
 */
export const brollDurationFrames = 1265;

// Beat 1: rev_scale (0..963, 963f) -> B-roll = 545f
const Beat1RevScale: React.FC = () => (
  <AbsoluteFill>
    {/* s01: 0..135 (135f) [B-ROLL fullbleed] */}
    <Sequence from={0} durationInFrames={135}>
      <SplitFootageDesk src="media/ep05/broll/broll_05_live_band.mp4" mode="fullbleed" brightness={1.18} startFrom={5}>
        <SafeKicker label="CH 02 · THE CONCERT TRAP" tone="red" top={96} />
        <div style={{ position: "absolute", left: 88, bottom: 142 }}>
          <HeroMetricCard tag="GLOBAL LIVE PROMOTER" sub="World's largest concert promotion machine" accent="ink" width={620}>
            #1
          </HeroMetricCard>
        </div>
        <ContrastPenTag text="Look at the top line first..." left={88} bottom={64} tone="red" fontSize={48} startFrame={14} />
      </SplitFootageDesk>
    </Sequence>

    {/* s02: 135..265 (130f) [DESK — 10-K EvidenceHighlightCard] */}
    <Sequence from={135} durationInFrames={130}>
      <GraphPaperDesk>
        <MultiAngleShotDirector durationFrames={130} entry="desk-settle" fromScale={1.0} toScale={1.03}>
          <SafeKicker label="CONSOLIDATED REVENUE" tone="ink" top={96} />
          <EvidenceHighlightCard
            sourceHeader="LIVE NATION ENTERTAINMENT · FY2025 FORM 10-K"
            filingMeta="FILED FEB 19, 2026 · ACC. 0001335258-26-000009 · ITEM 8"
            x={260}
            y={215}
            width={1400}
            rotationDeg={-0.8}
            startFrame={0}
            excerptLines={[
              {
                text: "Total consolidated revenue reached $25.20 billion in FY2025.",
                highlightPhrase: "$25.20 billion",
                highlightColor: "red",
                highlightFrame: 10,
              },
              {
                text: "Up 8.8% from $23.16 billion the prior fiscal year.",
                highlightPhrase: "Up 8.8%",
                highlightColor: "red",
                highlightFrame: 28,
              },
            ]}
            marginNote="Now split it into 3 segments →"
          />
          <SourceBadge tag="LYV FY25 10-K" text="ITEM 8 CONSOLIDATED STATEMENTS OF OPERATIONS" left={88} bottom={48} />
        </MultiAngleShotDirector>
      </GraphPaperDesk>
    </Sequence>

    {/* s03: 265..395 (130f) [B-ROLL fullbleed] */}
    <Sequence from={265} durationInFrames={130}>
      <SplitFootageDesk src="media/ep05/broll/broll_07_stadium_arch.mp4" mode="fullbleed" startFrom={10}>
        <SafeKicker label="TOP-LINE RECORD" tone="light" top={96} />
        <div style={{ position: "absolute", left: 88, bottom: 132 }}>
          <HeroMetricCard tag="FY2025 CONSOLIDATED REVENUE" sub="+8.8% YoY vs $23.16B in FY2024" accent="light" width={680}>
            <AnimatedNumberRoll to={25.2} decimals={2} prefix="$" suffix="B" startFrame={4} durationFrames={26} />
          </HeroMetricCard>
        </div>
        <SourceBadge tag="LYV FY25 10-K" text="TOTAL REVENUE BEFORE SEGMENT SPLIT" right={88} bottom={48} dark />
      </SplitFootageDesk>
    </Sequence>

    {/* s04: 395..535 (140f) [B-ROLL split] */}
    <Sequence from={395} durationInFrames={140}>
      <SplitFootageDesk src="media/ep05/broll/broll_05_live_band.mp4" mode="split" side="left" brightness={1.18} startFrom={85}>
        <GraphPaperDesk vignette={false}>
          <SafeKicker label="3 REPORTABLE SEGMENTS" tone="ink" left={56} top={96} />
          <ThermalReceipt
            header="SEGMENT REVENUE"
            subHeader="LYV FY2025 FORM 10-K // $ BILLIONS"
            items={[
              { label: "Concerts", price: "$20.86B", sublabel: "82.8% of total" },
              { label: "Ticketing", price: "$3.08B", sublabel: "12.2% of total" },
              { label: "Sponsorship & Ads", price: "$1.33B", sublabel: "5.3% of total" },
              { label: "Eliminations", price: "-$0.07B", muted: true },
              { label: "Total Revenue", price: "$25.20B" },
            ]}
            circleIndex={0}
            circleStartFrame={46}
            footer="CONCERTS DWARFS EVERYTHING"
            x={160}
            y={182}
            width={640}
            framesPerLine={12}
            rotationDeg={-1.4}
          />
          <SourceBadge tag="LYV FY25 10-K" text="ITEM 8 SEGMENT FOOTNOTE" left={56} bottom={48} />
        </GraphPaperDesk>
      </SplitFootageDesk>
    </Sequence>

    {/* s05: 535..685 (150f) [DESK — Required MarkerChart: FY25 Segment Revenue $B] */}
    <Sequence from={535} durationInFrames={150}>
      <BeatTransitionWrap kind="paperTear" durationFrames={12}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={150} entry="desk-settle" fromScale={1.0} toScale={1.028}>
            <SafeKicker label="82.8% OF ALL REVENUE" tone="red" top={96} />
            <MarkerChart
              title="FY2025 Segment Revenue ($B)"
              subtitle="LYV FY2025 Form 10-K · Total $25.20B"
              x={330}
              y={195}
              width={1260}
              height={680}
              seed={29}
              startFrame={4}
              maxValue={24.5}
              data={[
                { label: "Concerts", value: 20.86, displayValue: "$20.86B", isRed: true },
                { label: "Ticketing", value: 3.08, displayValue: "$3.08B" },
                { label: "Sponsorship", value: 1.33, displayValue: "$1.33B" },
              ]}
            />
            <SourceBadge
              tag="LYV FY25 10-K"
              text="GROSS SEGMENTS BEFORE -$0.07B INTERSEGMENT ELIMINATIONS"
              left={88}
              bottom={48}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </BeatTransitionWrap>
    </Sequence>

    {/* s06: 685..825 (140f) [B-ROLL fullbleed] */}
    <Sequence from={685} durationInFrames={140}>
      <SplitFootageDesk src="media/ep05/broll/broll_07_stadium_arch.mp4" mode="fullbleed" startFrom={80}>
        <SafeKicker label="SEGMENT 2 · TICKETMASTER" tone="ink" top={96} />
        <div style={{ position: "absolute", left: 88, bottom: 142 }}>
          <HeroMetricCard tag="FY2025 TICKETING REVENUE" sub="Only 12.2% of consolidated sales" accent="ink" width={640}>
            $3.08B
          </HeroMetricCard>
        </div>
        <ContrastPenTag text="Tiny sales slice... huge profit!" left={88} bottom={64} tone="red" fontSize={46} startFrame={14} />
      </SplitFootageDesk>
    </Sequence>

    {/* s07: 825..963 (138f) [DESK — Sponsorship mix bar + cutout] */}
    <Sequence from={825} durationInFrames={138}>
      <GraphPaperDesk>
        <MultiAngleShotDirector durationFrames={138} entry="whip-left" fromScale={1.0} toScale={1.03}>
          <SafeKicker label="SEGMENT 3 · SPONSORSHIP & ADS" tone="red" top={96} />
          <MarkerSplitBar
            title="Sponsorship & Ads Is Barely 5.3% of Sales"
            subtitle="LYV FY2025 Form 10-K · Concerts $20.86B · Ticketing $3.08B · Ads $1.33B"
            x={140}
            y={245}
            width={1420}
            height={420}
            seed={57}
            segments={[
              { label: "Concerts ($20.86B)", value: 20.86, displayValue: "82.8%" },
              { label: "Tickets", value: 3.08, displayValue: "12.2%" },
              { label: "Ads", value: 1.33, displayValue: "5.3%", isRed: true },
            ]}
          />
          <PhotoCutout
            src="media/ep05/pa_speaker_cutout.png"
            x={1360}
            y={560}
            width={360}
            rotationDeg={-5}
            startFrame={10}
          />
          <SourceBadge tag="LYV FY25 10-K" text="WAIT UNTIL WE FLIP TO OPERATING PROFIT" left={88} bottom={48} />
        </MultiAngleShotDirector>
      </GraphPaperDesk>
    </Sequence>
  </AbsoluteFill>
);

// Beat 2: profit_flip (963..1551, 588f) -> B-roll = 295f
const Beat2ProfitFlip: React.FC = () => (
  <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
    <AbsoluteFill>
      {/* s01: 0..150 (150f) [DESK — Bright Studio 3D LiveTicketDiorama, global _diorama_3d = 1048] */}
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 88, top: 148, width: 1744, height: 820 }}>
            <LiveTicketDiorama
              mode="fee_split"
              width={1744}
              height={820}
              title="Revenue Giant vs Profit Engines"
              subtitle="BRIGHT STUDIO 3D · LYV FY2025 FORM 10-K MARGINS"
              startFrame={0}
              sweepDurationFrames={148}
              zoomScale={1}
              showCallouts
            />
          </div>
          <SafeKicker label="THE MARGIN INVERSION · 3D SCALE" tone="ink" left={88} top={96} />
          <SourceBadge
            tag="LYV FY25 10-K"
            text="CONCERTS 0.4% · TICKETMASTER 29.2% · SPONSORSHIP 58.2% OI"
            left={88}
            bottom={46}
          />
        </AbsoluteFill>
      </Sequence>

      {/* s02: 150..295 (145f) [B-ROLL fullbleed] */}
      <Sequence from={150} durationInFrames={145}>
        <SplitFootageDesk src="media/ep05/broll/broll_08_office_charts.mp4" mode="fullbleed" startFrom={10}>
          <SafeKicker label="COST WALL · CONCERTS DIVISION" tone="red" top={96} />
          <div style={{ position: "absolute", left: 88, bottom: 142 }}>
            <HeroMetricCard tag="DIRECT OPERATING EXPENSES" sub="Artist guarantees · stadium rent · crews · staging" accent="light" width={700}>
              -$17.44B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="83.6% eaten before overhead!" left={88} bottom={64} tone="red" fontSize={46} startFrame={14} />
        </SplitFootageDesk>
      </Sequence>

      {/* s03: 295..445 (150f) [B-ROLL split] */}
      <Sequence from={295} durationInFrames={150}>
        <SplitFootageDesk src="media/ep05/broll/broll_08_office_charts.mp4" mode="split" side="right" startFrom={80}>
          <GraphPaperDesk vignette={false}>
            <SafeKicker label="CONCERTS P&L WALK" tone="ink" left={56} top={96} />
            <ThermalReceipt
              header="CONCERTS P&L AUDIT"
              subHeader="LYV FY2025 FORM 10-K // ITEM 8"
              items={[
                { label: "Concerts Revenue", price: "$20.86B" },
                { label: "Direct OpEx", price: "-$17.44B", sublabel: "Guarantees, venues, staging" },
                { label: "SG&A + D&A", price: "-$3.35B", sublabel: "$2.91B SG&A + $0.45B D&A" },
                { label: "GAAP Op. Income", price: "$85.5M", sublabel: "0.4% operating margin" },
              ]}
              highlightIndex={3}
              highlightStartFrame={64}
              circleIndex={3}
              circleStartFrame={72}
              footer="ROUNDED TO $0.01B LINES"
              x={160}
              y={178}
              width={640}
              framesPerLine={14}
              rotationDeg={-1.5}
            />
            <SourceBadge tag="LYV FY25 10-K" text="DIRECT OPEX + SG&A + D&A" left={56} bottom={48} />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* s04: 445..588 (143f) [DESK — Receipt + ForensicStamp] */}
      <Sequence from={445} durationInFrames={143}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={143} entry="desk-settle" punchAtFrame={52} punchBoost={0.036} fromScale={1.0} toScale={1.03}>
            <SafeKicker label="WHAT REMAINED" tone="red" top={96} />
            <ThermalReceipt
              header="CONCERTS BOTTOM LINE"
              subHeader="FY2025 AUDITED SEGMENT P&L"
              items={[
                { label: "Total Revenue", price: "$20.86B" },
                { label: "Direct OpEx", price: "-$17.44B" },
                { label: "SG&A", price: "-$2.91B" },
                { label: "D&A", price: "-$0.45B" },
                { label: "GAAP OI", price: "$85.5M", sublabel: "0.4% margin" },
              ]}
              circleIndex={4}
              circleStartFrame={24}
              highlightIndex={4}
              highlightStartFrame={20}
              footer="55,000 SHOWS FOR 0.4%"
              x={180}
              y={170}
              width={620}
              framesPerLine={8}
              rotationDeg={-2}
            />
            <ForensicStamp
              topLabel="AUDITED · FY2025 FORM 10-K"
              text="0.4% MARGIN"
              subLabel="$85.5M ON $20.86B SALES"
              startFrame={48}
              x={980}
              y={355}
              width={800}
              rotationDeg={-4.5}
            />
            <SourceBadge tag="LYV FY25 10-K" text="GAAP OI: $85.5M (ROUNDING ON $B SUB-LINES)" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

const TREND_SERIES = [
  {
    name: "Ticketing + Spons. OI",
    isRed: true,
    points: [
      { label: "FY2023", value: 1.52, displayValue: "$1.52B" },
      { label: "FY2024", value: 1.6, displayValue: "$1.60B" },
      { label: "FY2025", value: 1.67, displayValue: "$1.67B" },
    ],
  },
  {
    name: "Concerts OI",
    isRed: false,
    points: [
      { label: "FY2023", value: -0.07, displayValue: "-$69M" },
      { label: "FY2024", value: -0.38, displayValue: "-$382M" },
      { label: "FY2025", value: 0.09, displayValue: "+$86M" },
    ],
  },
];

// Beat 3: three_year_trend (1551..2703, 1152f) -> B-roll = 425f
const Beat3ThreeYearTrend: React.FC = () => (
  <BeatTransitionWrap kind="paperTear" durationFrames={12}>
    <AbsoluteFill>
      {/* s01: 0..145 (145f) [B-ROLL fullbleed] */}
      <Sequence from={0} durationInFrames={145}>
        <SplitFootageDesk src="media/ep05/broll/broll_03_arena_aerial.mp4" mode="fullbleed" startFrom={35} brightness={1.32}>
          <SafeKicker label="3-YEAR FILING HISTORY · FY23–FY25" tone="ink" top={96} />
          <ContrastPenTag text="2025 was actually the GOOD year!" left={88} bottom={124} tone="red" fontSize={56} startFrame={12} />
          <SourceBadge tag="CHRONOLOGICAL" text="FY2023 → FY2024 → FY2025 (GAAP OI)" left={88} bottom={48} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s02: 145..290 (145f) [DESK — Required MarkerLineChart] */}
      <Sequence from={145} durationInFrames={145}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={145} entry="desk-settle" fromScale={1.0} toScale={1.028}>
            <SafeKicker label="GAAP OPERATING INCOME ($B)" tone="ink" top={96} />
            <MarkerLineChart
              title="Two Profit Engines vs Concerts (FY23–FY25)"
              subtitle="LYV FY2025 Form 10-K · Chronological GAAP Operating Income ($B)"
              series={TREND_SERIES}
              fillGapBetweenFirstTwo
              annotation={{ pointIndex: 2, seriesIndex: 0, text: "19.6× gap" }}
              x={190}
              y={180}
              width={1540}
              height={695}
              seed={19}
              startFrame={4}
            />
            <SourceBadge tag="LYV FY25 10-K" text="FY25: ($899M + $773.5M) ÷ $85.5M = 19.6×" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s03: 290..430 (140f) [B-ROLL fullbleed] */}
      <Sequence from={290} durationInFrames={140}>
        <SplitFootageDesk src="media/ep05/broll/broll_01_concert_crowd.mp4" mode="fullbleed" brightness={1.14} startFrom={50}>
          <SafeKicker label="FY2024 LEGAL CHARGE" tone="red" top={96} />
          <div style={{ position: "absolute", left: 88, bottom: 138 }}>
            <HeroMetricCard tag="FY2024 CONCERTS GAAP OI" sub="Hit in part by estimated Astroworld contingencies" accent="ink" width={700}>
              -$381.9M
            </HeroMetricCard>
          </div>
          <SourceBadge tag="LYV FY25 10-K" text="ITEM 8 LEGAL CONTINGENCIES & SEGMENT FOOTNOTE" left={88} bottom={48} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s04: 430..575 (145f) [DESK — 3-year chronological EvidenceHighlightCard] */}
      <Sequence from={430} durationInFrames={145}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={145} entry="whip-right" fromScale={1.0} toScale={1.03}>
            <SafeKicker label="CONCERTS 3-YEAR RECORD" tone="ink" top={96} />
            <EvidenceHighlightCard
              sourceHeader="CONCERTS GAAP OI · FY2023–FY2025"
              filingMeta="CHRONOLOGICAL ORDER · LYV FY2025 FORM 10-K"
              x={260}
              y={195}
              width={1400}
              rotationDeg={-0.7}
              startFrame={0}
              excerptLines={[
                { text: "FY2023: -$68.7M GAAP operating loss." },
                { text: "FY2024: -$381.9M GAAP loss (Astroworld contingencies)." },
                {
                  text: "FY2025: +$85.5M GAAP operating profit (0.4% margin).",
                  highlightPhrase: "+$85.5M GAAP operating profit (0.4% margin)",
                  highlightColor: "red",
                  highlightFrame: 36,
                },
              ]}
              marginNote="Two loss years, then 0.4%."
            />
            <SourceBadge tag="LYV FY25 10-K" text="STRICTLY CHRONOLOGICAL: FY2023 → FY2024 → FY2025" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s05: 575..720 (145f) [DESK — MarkerLineChart punch on 19.6x gap] */}
      <Sequence from={575} durationInFrames={145}>
        <GraphPaperDesk>
          <MultiAngleShotDirector
            durationFrames={145}
            entry="desk-settle"
            fromScale={1.0}
            toScale={1.06}
            toX={-24}
            punchAtFrame={45}
            punchBoost={0.04}
          >
            <SafeKicker label="THE 19.6× PROFIT GAP" tone="red" top={96} />
            <MarkerLineChart
              title="Profit Lives Behind the Ticket Gate"
              subtitle="Ticketing + Sponsorship ($1.67B) vs Concerts ($0.09B) · FY2025"
              series={TREND_SERIES}
              fillGapBetweenFirstTwo
              annotation={{ pointIndex: 2, seriesIndex: 0, text: "19.6× gap" }}
              x={190}
              y={180}
              width={1540}
              height={695}
              seed={19}
              startFrame={-20}
            />
            <SourceBadge tag="LYV FY25 10-K" text="ADJUSTED OI ≠ GAAP OPERATING INCOME" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s06: 720..865 (145f) [DESK — GAAP 0.4% vs AOI 3.3% comparison] */}
      <Sequence from={720} durationInFrames={145}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={145} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <SafeKicker label="GAAP vs MANAGEMENT AOI" tone="ink" top={96} />
            <div style={{ position: "absolute", left: 88, top: 215 }}>
              <HeroMetricCard tag="CONCERTS GAAP OI MARGIN" sub="Includes depreciation, stock comp & contingencies" accent="ink" width={640}>
                0.4%
              </HeroMetricCard>
            </div>
            <div style={{ position: "absolute", left: 790, top: 215 }}>
              <HeroMetricCard tag="CONCERTS ADJUSTED OI MARGIN" sub="Management non-GAAP metric — still razor thin" accent="red" width={640} startFrame={16}>
                3.3%
              </HeroMetricCard>
            </div>
            <PhotoCutout
              src="media/ep05/pa_speaker_cutout.png"
              x={1475}
              y={260}
              width={360}
              rotationDeg={6}
              startFrame={10}
            />
            <MarkerSplitBar
              title="Even Management's Best Metric Leaves 96.7% Gone"
              subtitle="FY2025 Concerts Adjusted OI margin: 3.3% vs GAAP OI margin: 0.4%"
              x={88}
              y={548}
              width={1360}
              height={320}
              seed={77}
              segments={[
                { label: "FY25 Adj. OI", value: 3.3, displayValue: "3.3%", isRed: true },
                { label: "All Costs & Charges", value: 96.7, displayValue: "96.7%" },
              ]}
            />
            <SourceBadge tag="LYV FY25 10-K" text="NON-GAAP AOI SHOWN SEPARATELY FROM GAAP OI" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s07: 865..1005 (140f) [B-ROLL fullbleed] */}
      <Sequence from={865} durationInFrames={140}>
        <SplitFootageDesk src="media/ep05/broll/broll_01_concert_crowd.mp4" mode="fullbleed" brightness={1.14} startFrom={95}>
          <SafeKicker label="THE STRATEGIC ANSWER" tone="red" top={96} />
          <div
            style={{
              position: "absolute",
              left: 88,
              bottom: 148,
              backgroundColor: "rgba(17,17,17,0.88)",
              borderLeft: `10px solid ${NBE_COLORS.red}`,
              padding: "20px 34px",
              boxShadow: "0 20px 44px rgba(17,17,17,0.4)",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0 }}>
              The show buys the door.
            </div>
          </div>
          <ContrastPenTag text="55,000 doors per year" left={88} bottom={68} tone="red" fontSize={48} startFrame={16} />
        </SplitFootageDesk>
      </Sequence>

      {/* s08: 1005..1152 (147f) [DESK — MarkerFlowDiagram] */}
      <Sequence from={1005} durationInFrames={147}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={147} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <SafeKicker label="FOLLOW THE TURNSTILE" tone="ink" top={96} />
            <MarkerFlowDiagram
              title="Concerts Feeds Two High-Margin Tollbooths"
              subtitle="LYV FY2025 Form 10-K · Next chapter: inside the Ticketmaster fee split"
              layout="horizontal"
              x={110}
              y={190}
              width={1700}
              height={660}
              seed={131}
              startFrame={4}
              nodes={[
                { id: "concerts", label: "CONCERTS", sub: "$20.86B rev · 0.4% OI" },
                { id: "tm", label: "TICKETMASTER", sub: "$899M OI · 29.2%", isRed: true },
                { id: "spons", label: "SPONSORSHIP", sub: "$773.5M OI · 58.2%", isRed: true },
              ]}
              edges={[
                { from: "concerts", to: "tm", label: "346M fee tickets", isRed: true },
                { from: "tm", to: "spons", label: "159M captive fans", isRed: true },
              ]}
            />
            <SourceBadge tag="UP NEXT" text="CH 03: TEARING THE $45 CHECKOUT FEE OPEN" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

const SFX_CUES: SfxCue[] = [
  { frame: 10, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 135, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.3, durationFrames: 20 },
  { frame: 265, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: 395, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.26, durationFrames: 36 },
  { frame: 535, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 24 },
  { frame: 685, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 825, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 24 },
  { frame: B2.startFrame, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.36, durationFrames: 24 },
  { frame: B2.startFrame + 150, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: B2.startFrame + 295, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.28, durationFrames: 36 },
  { frame: B2.startFrame + 445 + 48, src: "audio/sfx/sub_drop.wav", volume: 0.44, durationFrames: 48 },
  { frame: B3.startFrame, src: NBE_TRANSITION_SFX.paperTear, volume: 0.36, durationFrames: 24 },
  { frame: B3.startFrame + 145, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 24 },
  { frame: B3.startFrame + 290, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: B3.startFrame + 430, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  { frame: B3.startFrame + 575 + 45, src: "audio/sfx/micro_pop.wav", volume: 0.34, durationFrames: 18 },
  { frame: B3.startFrame + 720, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.28, durationFrames: 22 },
  { frame: B3.startFrame + 865, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
  { frame: B3.startFrame + 1005, src: "audio/sfx/chapter_sting.wav", volume: 0.3, durationFrames: 44 },
];

export const Ep05Ch02ConcertTrap: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
    <CinemaAudioBedNBE
      voSrc={CH02.voSrc}
      bgmSrc={CH02.bgmSrc}
      totalFrames={CH02.durationFrames}
      sfxCues={SFX_CUES}
      bgmIntroVol={0.2}
      bgmUnderVoVol={0.11}
      bgmOutroVol={0.19}
    />
    <Sequence from={B1.startFrame} durationInFrames={B1.durationFrames}>
      <Beat1RevScale />
    </Sequence>
    <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
      <Beat2ProfitFlip />
    </Sequence>
    <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
      <Beat3ThreeYearTrend />
    </Sequence>
  </AbsoluteFill>
);
