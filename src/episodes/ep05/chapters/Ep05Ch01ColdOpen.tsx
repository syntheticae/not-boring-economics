import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE, type SfxCue } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PerforatedStubTeardown } from "../../../components/nbe/PerforatedStubTeardown";
import { ContrastPenTag, HeroMetricCard, SafeKicker, SourceBadge } from "../components/ep05Ui";
import { getBeat, getEp05Chapter } from "./chapterHelpers";

const CH01 = getEp05Chapter("ch01");
const B1 = getBeat(CH01, "stub_teardown"); // 0..1019 (1019f)
const B2 = getBeat(CH01, "margin_shock"); // 1019..1525 (506f)
const B3 = getBeat(CH01, "the_twist"); // 1525..2469 (944f)

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch01:
 * B1 (135 + 125 + 130 + 130 + 104) + B2 (135 + 125) + B3 (145 + 130) = 1159f / 2469f (46.9%).
 */
export const brollDurationFrames = 1159;

const OpeningHeadline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.78 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        bottom: 146,
        transform: `translateY(${((1 - enter) * 32).toFixed(1)}px) scale(${(0.94 + enter * 0.06).toFixed(3)})`,
        opacity: Math.min(1, enter * 1.6),
        zIndex: 32,
      }}
    >
      <div
        style={{
          display: "inline-block",
          backgroundColor: "rgba(17,17,17,0.88)",
          borderLeft: `10px solid ${NBE_COLORS.red}`,
          padding: "18px 34px 22px 28px",
          boxShadow: "0 22px 48px rgba(17,17,17,0.44)",
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 94,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: -2.8,
            color: "#FFFFFF",
          }}
        >
          $90 Ticket <span style={{ color: NBE_COLORS.red }}>→</span> $135
        </div>
      </div>
    </div>
  );
};

const MarginMiniBar: React.FC<{ startFrame?: number }> = ({ startFrame = 6 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        bottom: 132,
        width: 780,
        backgroundColor: NBE_COLORS.receipt,
        border: `2.5px solid ${NBE_COLORS.ink}`,
        padding: "20px 26px",
        boxShadow: "0 16px 34px rgba(17,17,17,0.14)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: NBE_FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          color: NBE_COLORS.muted,
          marginBottom: 10,
        }}
      >
        <span>COSTS + SG&amp;A + D&amp;A: 99.6%</span>
        <span style={{ color: NBE_COLORS.red }}>OI: 0.4%</span>
      </div>
      <div style={{ width: "100%", height: 34, display: "flex", border: `2px solid ${NBE_COLORS.ink}`, overflow: "hidden" }}>
        <div style={{ width: `${(99.6 * p).toFixed(2)}%`, height: "100%", backgroundColor: NBE_COLORS.barGreyDark }} />
        <div style={{ width: `${Math.max(0.8, 0.4 * p).toFixed(2)}%`, height: "100%", backgroundColor: NBE_COLORS.red }} />
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: NBE_FONTS.mono,
          fontSize: 14,
          fontWeight: 700,
          color: NBE_COLORS.inkSoft,
        }}
      >
        $20.86B revenue in → $85.5M GAAP operating income out
      </div>
    </div>
  );
};

// Beat 1: stub_teardown (0..1019, 1019f) -> B-roll = 624f
const Beat1StubTeardown: React.FC = () => (
  <AbsoluteFill>
    {/* s01: 0..135 (135f) [B-ROLL fullbleed] Zero blank paper opening */}
    <Sequence from={0} durationInFrames={135}>
      <SplitFootageDesk src="media/ep05/broll/broll_01_concert_crowd.mp4" mode="fullbleed" brightness={1.26} startFrom={0}>
        <SafeKicker label="THE $135 TICKET AUDIT" tone="light" top={96} />
        <OpeningHeadline />
        <ContrastPenTag text="Who keeps the $45?" left={92} bottom={70} tone="red" fontSize={50} startFrame={16} />
        <SourceBadge
          tag="NOTE"
          text="ILLUSTRATIVE UPPER-RANGE (GAO: 13%–58%)"
          right={88}
          bottom={48}
          dark
        />
      </SplitFootageDesk>
    </Sequence>

    {/* s02: 135..260 (125f) [B-ROLL split] */}
    <Sequence from={135} durationInFrames={125}>
      <SplitFootageDesk src="media/ep05/broll/broll_02_phone_buy.mp4" mode="split" side="left" startFrom={10}>
        <GraphPaperDesk vignette={false}>
          <SafeKicker label="CHECKOUT SHOCK" tone="ink" left={56} top={96} />
          <ThermalReceipt
            header="CONCERT CHECKOUT"
            subHeader="ILLUSTRATIVE UPPER-RANGE EXAMPLE"
            items={[
              { label: "Face Value", price: "$90.00" },
              { label: "Service + Facility", price: "+$45.00", sublabel: "Upper-range add-on (+50%)" },
              { label: "Order Total", price: "$135.00", sublabel: "Who actually keeps the $45?" },
            ]}
            circleIndex={1}
            circleStartFrame={34}
            highlightIndex={2}
            highlightStartFrame={54}
            footer="ILLUSTRATIVE · GAO: 13%–58% RANGE"
            x={170}
            y={200}
            width={620}
            framesPerLine={14}
            rotationDeg={-1.8}
          />
          <SourceBadge
            tag="BENCHMARK"
            text="NOT AN SEC 10-K AVERAGE"
            left={56}
            bottom={48}
          />
        </GraphPaperDesk>
      </SplitFootageDesk>
    </Sequence>

    {/* s03: 260..405 (145f) [DESK — INNOVATION BET SETTLED WINDOW, global 355 inside 320..404] */}
    <Sequence from={260} durationInFrames={145}>
      <BeatTransitionWrap kind="paperTear" durationFrames={12}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={145} entry="desk-settle" fromScale={1.0} toScale={1.028}>
            <SafeKicker label="EXHIBIT 01 · PERFORATION TEARDOWN" tone="ink" top={96} left={88} />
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
                stubTag="ADMIT ONE"
                revealTitle="HIDDEN BEHIND THE BARCODE"
                tearStartFrame={18}
                width={1180}
                playSfx
                rows={[
                  { label: "Face Value", amount: "$90", note: "Advertised seat price" },
                  { label: "Checkout Add-On", amount: "+$45", note: "Illustrative upper-range" },
                  { label: "Checkout Total", amount: "$135", note: "+50% jump at checkout", accent: true },
                ]}
                footerNote="GAO: 27% avg · 13–58% range"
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
      </BeatTransitionWrap>
    </Sequence>

    {/* s04: 405..535 (130f) [B-ROLL fullbleed] */}
    <Sequence from={405} durationInFrames={130}>
      <SplitFootageDesk src="media/ep05/broll/broll_06_phone_hands.mp4" mode="fullbleed" startFrom={12}>
        <SafeKicker label="CHECKOUT STICKER SHOCK" tone="red" top={96} />
        <div style={{ position: "absolute", left: 88, bottom: 146 }}>
          <HeroMetricCard tag="ILLUSTRATIVE JUMP ($90 → $135)" sub="Not an average printed in any SEC filing" accent="ink" width={640}>
            +50%
          </HeroMetricCard>
        </div>
        <ContrastPenTag text="Illustrative upper-range — read GAO data next" left={88} bottom={68} tone="red" fontSize={44} startFrame={12} />
      </SplitFootageDesk>
    </Sequence>

    {/* s05: 535..665 (130f) [DESK — Disclosure Card] */}
    <Sequence from={535} durationInFrames={130}>
      <BeatTransitionWrap kind="deskSlide" durationFrames={11}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={130} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <SafeKicker label="METHODOLOGY & DISCLOSURE" tone="ink" top={96} />
            <EvidenceHighlightCard
              sourceHeader="NBE EDITORIAL STANDARD"
              filingMeta="PRIMARY SOURCE CHECK · BEFORE THE 10-K AUDIT"
              x={270}
              y={215}
              width={1380}
              rotationDeg={-0.9}
              startFrame={0}
              excerptLines={[
                {
                  text: "A $90 ticket turning into $135 at checkout is an illustrative upper-range example.",
                  highlightPhrase: "illustrative upper-range example.",
                  highlightColor: "red",
                  highlightFrame: 14,
                },
                {
                  text: "It is not an average printed inside any SEC Form 10-K filing.",
                  highlightPhrase: "not an average printed inside any SEC Form 10-K",
                  highlightColor: "red",
                  highlightFrame: 34,
                },
              ]}
              marginNote="Compare with U.S. GAO fee data →"
            />
            <SourceBadge
              tag="DISCLOSURE"
              text="ILLUSTRATIVE UPPER-RANGE (GAO: 13%–58%)"
              left={88}
              bottom={48}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </BeatTransitionWrap>
    </Sequence>

    {/* s06: 665..795 (130f) [B-ROLL split] */}
    <Sequence from={665} durationInFrames={130}>
      <SplitFootageDesk src="media/ep05/broll/broll_02_phone_buy.mp4" mode="split" side="right" startFrom={70}>
        <GraphPaperDesk vignette={false}>
          <SafeKicker label="U.S. GAO REPORT" tone="red" left={56} top={96} />
          <MarkerChart
            title="Primary Ticket Fee % Range"
            subtitle="U.S. GAO (13–58%) · 2025 trackers (~35%)"
            x={64}
            y={220}
            width={820}
            height={590}
            seed={17}
            startFrame={4}
            maxValue={68}
            data={[
              { label: "GAO Low", value: 13, displayValue: "13%" },
              { label: "GAO Avg", value: 27, displayValue: "27%" },
              { label: "2025 Est.", value: 35, displayValue: "~35%" },
              { label: "GAO High", value: 58, displayValue: "58%", isRed: true },
            ]}
          />
          <SourceBadge tag="U.S. GAO" text="PRIMARY TICKET FEE BENCHMARKS" left={56} bottom={48} />
        </GraphPaperDesk>
      </SplitFootageDesk>
    </Sequence>

    {/* s07: 795..915 (120f) [DESK — CutoutStage z-depth-sandwich] */}
    <Sequence from={795} durationInFrames={120}>
      <GraphPaperDesk>
        <MultiAngleShotDirector durationFrames={120} entry="punch-zoom" fromScale={1.0} toScale={1.035}>
          <SafeKicker label="GAO UPPER BOUND" tone="red" top={96} />
          <CutoutStage
            mode="z-depth-sandwich"
            cutoutSrc="media/ep05/concert_ticket_cutout.png"
            backgroundWord="58%"
            backgroundWordColor={NBE_COLORS.red}
            cutoutWidth={700}
            rotationDeg={-5}
            x={88}
            y={120}
            width={1744}
            height={840}
          />
          <SourceBadge
            tag="U.S. GAO"
            text="AVG 27% · OBSERVED PRIMARY RANGE: 13%–58%"
            left={88}
            bottom={48}
          />
        </MultiAngleShotDirector>
      </GraphPaperDesk>
    </Sequence>

    {/* s08: 915..1019 (104f) [B-ROLL fullbleed] */}
    <Sequence from={915} durationInFrames={104}>
      <SplitFootageDesk src="media/ep05/broll/broll_06_phone_hands.mp4" mode="fullbleed" startFrom={84}>
        <SafeKicker label="2025 INDUSTRY RANGE" tone="light" top={96} />
        <div style={{ position: "absolute", left: 88, bottom: 148 }}>
          <HeroMetricCard tag="2025 PRIMARY ADD-ONS" sub="GAO range: 13%–58% · avg 27%" accent="ink" width={580}>
            ~35%
          </HeroMetricCard>
        </div>
        <ContrastPenTag text="Illustrative: $90 → $135 (+50%)" left={88} bottom={68} tone="red" fontSize={44} startFrame={6} />
      </SplitFootageDesk>
    </Sequence>
  </AbsoluteFill>
);

// Beat 2: margin_shock (1019..1525, 506f) -> B-roll = 260f
const Beat2MarginShock: React.FC = () => (
  <BeatTransitionWrap kind="redMarker" durationFrames={12}>
    <AbsoluteFill>
      {/* s01: 0..135 (135f) [B-ROLL fullbleed] */}
      <Sequence from={0} durationInFrames={135}>
        <SplitFootageDesk src="media/ep05/broll/broll_03_arena_aerial.mp4" mode="fullbleed" brightness={1.22} startFrom={15}>
          <SafeKicker label="LIVE NATION · FY2025 FORM 10-K" tone="red" top={96} />
          <ContrastPenTag text="Now open the audited 10-K..." left={88} bottom={120} tone="ink" fontSize={58} startFrame={12} />
          <SourceBadge tag="SEC 10-K" text="LYV ACC. 0001335258-26-000009 · FILED FEB 19, 2026" left={88} bottom={48} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s02: 135..265 (130f) [DESK — Dark Ink Scale + PA Speaker cutout] */}
      <Sequence from={135} durationInFrames={130}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={130} entry="whip-left" fromScale={1.0} toScale={1.035}>
            <SafeKicker label="FY2025 LIVE SCALE · ITEM 1" tone="red" top={96} />
            <div style={{ position: "absolute", left: 88, top: 248 }}>
              <HeroMetricCard tag="EVENTS PROMOTED IN 2025" sub="159 million fans walked through the gates" accent="light" width={760}>
                <AnimatedNumberRoll to={55000} startFrame={4} durationFrames={28} /> Shows
              </HeroMetricCard>
            </div>
            <div style={{ position: "absolute", left: 88, top: 580 }}>
              <HeroMetricCard tag="TOTAL ATTENDANCE" sub="Global arena, stadium & festival footprint" accent="red" width={540} startFrame={22}>
                <AnimatedNumberRoll to={159} startFrame={24} durationFrames={24} suffix="M" /> Fans
              </HeroMetricCard>
            </div>
            <PhotoCutout
              src="media/ep05/pa_speaker_cutout.png"
              x={1130}
              y={170}
              width={630}
              rotationDeg={4}
              stickerBorderPx={9}
              startFrame={8}
            />
            <SourceBadge tag="LYV FY25 10-K" text="ITEM 1 BUSINESS · ~55,000 EVENTS · 159M FANS" right={88} bottom={48} dark />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* s03: 265..390 (125f) [B-ROLL fullbleed] */}
      <Sequence from={265} durationInFrames={125}>
        <SplitFootageDesk src="media/ep05/broll/broll_04_stadium_day.mp4" mode="fullbleed" startFrom={20}>
          <SafeKicker label="CONCERTS SEGMENT REVENUE" tone="light" top={96} />
          <div style={{ position: "absolute", left: 88, bottom: 132 }}>
            <HeroMetricCard tag="FY2025 CONCERTS REVENUE" sub="55,000 shows · 159M fans · 82.8% of total" accent="red" width={700}>
              $20.86B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Massive top line..." left={88} bottom={56} tone="ink" fontSize={46} startFrame={14} />
        </SplitFootageDesk>
      </Sequence>

      {/* s04: 390..506 (116f) [DESK — MarkerSplitBar] */}
      <Sequence from={390} durationInFrames={116}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={116} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <SafeKicker label="SHARE OF TOTAL REVENUE" tone="ink" top={96} />
            <MarkerSplitBar
              title="Concerts = 82.8% of Live Nation Sales"
              subtitle="LYV FY2025 Form 10-K · Concerts $20.86B · Ticketing $3.08B · Ads $1.33B (incl. -$0.07B elim.)"
              x={140}
              y={260}
              width={1640}
              height={460}
              seed={42}
              segments={[
                { label: "Concerts ($20.86B)", value: 20.86, displayValue: "82.8%", isRed: true },
                { label: "Tickets", value: 3.08, displayValue: "12.2%" },
                { label: "Ads", value: 1.33, displayValue: "5.3%" },
              ]}
            />
            <SourceBadge tag="LYV FY25 10-K" text="SEGMENT MIX BEFORE -$0.07B INTERSEGMENT ELIMINATIONS" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

// Beat 3: the_twist (1525..2469, 944f) -> B-roll = 275f
const Beat3TheTwist: React.FC = () => (
  <BeatTransitionWrap kind="paperTear" durationFrames={12}>
    <AbsoluteFill>
      {/* s01: 0..145 (145f) [B-ROLL fullbleed] */}
      <Sequence from={0} durationInFrames={145}>
        <SplitFootageDesk src="media/ep05/broll/broll_05_live_band.mp4" mode="fullbleed" brightness={1.18} startFrom={10}>
          <SafeKicker label="THE $20.86B QUESTION" tone="light" top={96} />
          <ContrastPenTag text="How much profit stayed?" left={88} bottom={122} tone="red" fontSize={62} startFrame={14} />
          <SourceBadge tag="LYV FY25 10-K" text="GAAP OPERATING INCOME TEST" left={88} bottom={48} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s02: 145..290 (145f) [DESK — 0.4% ForensicStamp slam at local frame 102 = beat 247 = global 1772] */}
      <Sequence from={145} durationInFrames={145}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={145} entry="desk-settle" punchAtFrame={100} punchBoost={0.04} fromScale={1.0} toScale={1.03}>
            <SafeKicker label="THE PUNCHLINE · AUDITED GAAP OI" tone="red" top={96} />
            <div style={{ position: "absolute", left: 88, top: 210 }}>
              <HeroMetricCard tag="FY2025 CONCERTS GAAP OI" sub="Out of $20.86 billion in ticket & show revenue" accent="light" width={640} startFrame={4}>
                <AnimatedNumberRoll to={85.5} decimals={1} prefix="$" suffix="M" startFrame={4} durationFrames={30} />
              </HeroMetricCard>
            </div>
            <MarginMiniBar startFrame={24} />
            <ForensicStamp
              topLabel="AUDITED · FY2025 FORM 10-K"
              text="0.4% MARGIN"
              subLabel="LYV FY25 10-K · $85.5M OI"
              startFrame={100}
              x={970}
              y={330}
              width={820}
              rotationDeg={-5}
            />
            <SourceBadge tag="LYV FY25 10-K" text="$85.5M ÷ $20.86B = 0.41% (ROUNDED TO 0.4%)" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s03: 290..430 (140f) [DESK — CutoutStage callout-pin] */}
      <Sequence from={290} durationInFrames={140}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={140} entry="desk-settle" fromScale={1.0} toScale={1.028}>
              <SafeKicker label="LESS THAN 0.5¢ ON THE DOLLAR" tone="red" top={96} />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep05/concert_ticket_cutout.png"
                x={600}
                y={300}
                cutoutWidth={720}
                rotationDeg={-3}
                stickerBorderPx={8}
                startFrame={2}
                callouts={[
                  {
                    fromX: 430,
                    fromY: 430,
                    toX: 605,
                    toY: 448,
                    label: "$20.86B\nConcert Sales",
                    noteX: 112,
                    noteY: 365,
                    curveOffset: -26,
                    startFrame: 12,
                  },
                  {
                    fromX: 1475,
                    fromY: 470,
                    toX: 1300,
                    toY: 486,
                    label: "Only $85.5M\nkept (0.4%)",
                    noteX: 1440,
                    noteY: 380,
                    curveOffset: 24,
                    startFrame: 26,
                  },
                  {
                    fromX: 960,
                    fromY: 810,
                    toX: 960,
                    toY: 695,
                    label: "$90→$135 is illustrative\n(GAO: 13%–58%)",
                    noteX: 735,
                    noteY: 820,
                    curveOffset: 16,
                    startFrame: 44,
                  },
                ]}
              />
              <SourceBadge
                tag="SEPARATED"
                text="ILLUSTRATIVE $90→$135 vs AUDITED FY25 10-K ($85.5M)"
                left={88}
                bottom={48}
              />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s04: 430..570 (140f) [DESK — 3-Year GAAP Loss Receipt] */}
      <Sequence from={430} durationInFrames={140}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={140} entry="whip-right" fromScale={1.0} toScale={1.03}>
            <SafeKicker label="FY2023–FY2025 CONCERTS OI" tone="ink" top={96} />
            <ThermalReceipt
              header="CONCERTS GAAP OI"
              subHeader="LYV FY2025 FORM 10-K // 3-YEAR RECORD"
              items={[
                { label: "FY2023 GAAP OI", price: "-$68.7M", sublabel: "Negative operating margin" },
                { label: "FY2024 GAAP OI", price: "-$381.9M", sublabel: "Astroworld contingencies" },
                { label: "FY2025 GAAP OI", price: "+$85.5M", sublabel: "0.4% — the good year!" },
              ]}
              circleIndex={2}
              circleStartFrame={42}
              highlightIndex={2}
              highlightStartFrame={36}
              footer="2025 WAS THE REBOUND YEAR"
              x={220}
              y={195}
              width={680}
              framesPerLine={14}
              rotationDeg={-1.6}
            />
            <PhotoCutout
              src="media/ep05/pa_speaker_cutout.png"
              x={1150}
              y={220}
              width={540}
              rotationDeg={5}
              startFrame={10}
            />
            <SourceBadge tag="LYV FY25 10-K" text="ITEM 8 SEGMENT OPERATING INCOME FOOTNOTE" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s05: 570..700 (130f) [B-ROLL fullbleed — DOJ Capitol] */}
      <Sequence from={570} durationInFrames={130}>
        <SplitFootageDesk src="media/ep05/broll/broll_11_capitol_doj.mp4" mode="fullbleed" startFrom={20}>
          <SafeKicker label="2026 ANTITRUST VERDICT" tone="red" top={96} />
          <div style={{ position: "absolute", left: 88, bottom: 138 }}>
            <HeroMetricCard tag="SDNY FEDERAL JURY · APR 15, 2026" sub="Illegal monopolization · Ticketing & venues" accent="ink" width={680}>
              LIABLE
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Breakup risk on the table" left={88} bottom={62} tone="red" fontSize={44} startFrame={16} />
        </SplitFootageDesk>
      </Sequence>

      {/* s06: 700..825 (125f) [DESK — DOJ vs Jury Clarification Card] */}
      <Sequence from={700} durationInFrames={125}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={125} entry="desk-settle" fromScale={1.0} toScale={1.03}>
            <SafeKicker label="DOJ ANTITRUST TIMELINE · 2026" tone="ink" top={96} />
            <EvidenceHighlightCard
              sourceHeader="DOJ ANTITRUST TIMELINE · 2026"
              filingMeta="TWO SEPARATE EVENTS · SEPARATED FOR CLARITY"
              x={260}
              y={215}
              width={1400}
              rotationDeg={-0.7}
              startFrame={0}
              excerptLines={[
                {
                  text: "DOJ proposed a ~$280M settlement framework (March 2026).",
                  highlightPhrase: "~$280M settlement",
                  highlightColor: "red",
                  highlightFrame: 8,
                },
                {
                  text: "A federal jury later found LYV liable — NOT a $280M fine.",
                  highlightPhrase: "NOT a $280M fine.",
                  highlightColor: "red",
                  highlightFrame: 28,
                },
              ]}
              marginNote="Full courtroom breakdown in Ch06 →"
            />
            <SourceBadge tag="PUBLIC RECORD" text="SDNY 2026 · REMEDIES SEPARATE FROM PROPOSAL" left={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* s07: 825..944 (119f) [DESK — Dark Ink Finale Teaser with PerforatedStubTeardown] */}
      <Sequence from={825} durationInFrames={119}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, borderTop: `12px solid ${NBE_COLORS.red}`, borderBottom: `12px solid ${NBE_COLORS.red}` }}>
          <MultiAngleShotDirector durationFrames={119} entry="punch-zoom" fromScale={1.0} toScale={1.035}>
            <SafeKicker label="BEHIND THE BARCODE" tone="red" top={96} />
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                paddingTop: 28,
              }}
            >
              <PerforatedStubTeardown
                faceLabel="AUDIT ROADMAP"
                faceValue="$90"
                stubTag="OPEN STUB"
                revealTitle="UP NEXT: FOLLOW THE MONEY"
                tearStartFrame={10}
                width={1160}
                playSfx
                onDarkSurface
                rows={[
                  { label: "Concerts (82.8% rev)", amount: "0.4% OI", note: "$85.5M GAAP operating income" },
                  { label: "Ticketing (12.2% rev)", amount: "29.2% OI", note: "$899M GAAP operating income" },
                  { label: "Sponsorship (5.3% rev)", amount: "58.2% OI", note: "$773.5M GAAP operating income", accent: true },
                ]}
                footerNote="Rip it open → Ch 02"
              />
            </div>
            <SourceBadge
              tag="DISCLOSURE"
              text="$90→$135 ILLUSTRATIVE · MARGINS: LYV FY25 10-K"
              left={88}
              bottom={48}
              dark
            />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

const SFX_CUES: SfxCue[] = [
  { frame: 18, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 135, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.3, durationFrames: 20 },
  { frame: 260, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 24 },
  { frame: 405, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 535, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.3, durationFrames: 22 },
  { frame: 665, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: 795, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 24 },
  { frame: 915, src: "audio/sfx/micro_pop.wav", volume: 0.28, durationFrames: 16 },
  { frame: B2.startFrame, src: NBE_TRANSITION_SFX.redMarker, volume: 0.36, durationFrames: 24 },
  { frame: B2.startFrame + 135, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
  { frame: B2.startFrame + 265, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: B2.startFrame + 390, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.28, durationFrames: 22 },
  { frame: B3.startFrame, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 24 },
  // 0.4% punchline sub drop right after silence dip (local 247 -> global 1772)
  { frame: B3.startFrame + 247, src: "audio/sfx/sub_drop.wav", volume: 0.52, durationFrames: 54 },
  { frame: B3.startFrame + 290, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.32, durationFrames: 20 },
  { frame: B3.startFrame + 430, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.26, durationFrames: 36 },
  { frame: B3.startFrame + 570, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
  { frame: B3.startFrame + 700, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  { frame: B3.startFrame + 825, src: "audio/sfx/chapter_sting.wav", volume: 0.32, durationFrames: 48 },
];

export const Ep05Ch01ColdOpen: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
    <CinemaAudioBedNBE
      voSrc={CH01.voSrc}
      bgmSrc={CH01.bgmSrc}
      totalFrames={CH01.durationFrames}
      sfxCues={SFX_CUES}
      silenceDips={[
        {
          startFrame: B3.startFrame + 225,
          endFrame: B3.startFrame + 243,
          fadeFrames: 4,
        },
      ]}
      bgmIntroVol={0.22}
      bgmUnderVoVol={0.11}
      bgmOutroVol={0.2}
    />
    <Sequence from={B1.startFrame} durationInFrames={B1.durationFrames}>
      <Beat1StubTeardown />
    </Sequence>
    <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
      <Beat2MarginShock />
    </Sequence>
    <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
      <Beat3TheTwist />
    </Sequence>
  </AbsoluteFill>
);
