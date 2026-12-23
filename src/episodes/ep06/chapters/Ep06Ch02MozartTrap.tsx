import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
  antiFreezeMotion,
} from "../components/ep06Ui";
import { buildBeatSfx, getBeat, getEp06Chapter } from "./chapterHelpers";

const CH02 = getEp06Chapter("ch02");
const B1 = getBeat(CH02, "quartet_intro"); // 0..980 (980f)
const B2 = getBeat(CH02, "aer_quote"); // 980..1666 (686f)
const B3 = getBeat(CH02, "progressive_stagnant"); // 1666..2541 (875f)

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch02:
 * B1 (140 + 145 + 140) + B2 (145) + B3 (140 + 140) = 850f / 2541f (33.5%).
 */
export const brollDurationFrames = 850;

const AliveHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        transform: antiFreezeMotion(frame, seed),
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Exact verbatim Baumol (1967) AER excerpt from data/ep06_sources.md line 142
function buildBaumolAerLines(seqOffset: number) {
  return [
    {
      text: "If productivity per man hour rises cumulatively in one sector relative to its rate of growth elsewhere in the economy,",
      highlightPhrase: "rises cumulatively in one sector",
      highlightColor: "red" as const,
      highlightFrame: 40 - seqOffset,
    },
    {
      text: "while wages rise commensurately in all areas,",
      highlightPhrase: "wages rise commensurately",
      highlightColor: "red" as const,
      highlightFrame: 178 - seqOffset,
    },
    {
      text: "then relative costs in the nonprogressive sectors must inevitably rise, and these costs will rise cumulatively and without limit.",
      highlightPhrase: "cumulatively and without limit.",
      highlightColor: "red" as const,
      highlightFrame: 358 - seqOffset,
    },
  ];
}

const ThreeEraQuartetCard: React.FC = () => {
  const frame = useCurrentFrame();
  const eras = [
    { year: "1787", note: "Mozart premieres", stat: "4 players · 30 min" },
    { year: "1966", note: "Baumol & Bowen", stat: "4 players · 30 min" },
    { year: "2026", note: "Today's hall", stat: "4 players · 30 min", accent: true },
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 255,
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 32,
      }}
    >
      {eras.map((e, i) => {
        const op = interpolate(frame, [i * 10, i * 10 + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={e.year}
            style={{
              backgroundColor: e.accent ? NBE_COLORS.ink : NBE_COLORS.receipt,
              border: `4px solid ${e.accent ? NBE_COLORS.red : NBE_COLORS.ink}`,
              padding: "46px 34px",
              textAlign: "center",
              boxShadow: "0 22px 46px rgba(17,17,17,0.16)",
              opacity: op,
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: e.accent ? NBE_COLORS.red : NBE_COLORS.muted,
              }}
            >
              {e.note.toUpperCase()}
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: NBE_FONTS.serif,
                fontSize: 94,
                fontWeight: 800,
                lineHeight: 0.96,
                color: e.accent ? "#FFFFFF" : NBE_COLORS.ink,
              }}
            >
              {e.year}
            </div>
            <div
              style={{
                marginTop: 28,
                fontFamily: NBE_FONTS.mono,
                fontSize: 28,
                fontWeight: 700,
                color: e.accent ? "#FFFFFF" : NBE_COLORS.ink,
              }}
            >
              {e.accent ? (
                <RedPenWrap mode="circle" startFrame={42} durationFrames={14} strokeWidth={5} padX={16} padY={8}>
                  {e.stat}
                </RedPenWrap>
              ) : (
                e.stat
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Beat 1: quartet_intro (0..980, 980f) -> B-roll = 425f
const Beat1QuartetIntro: React.FC = () => (
  <AbsoluteFill>
    {/* s01: 0..140 (140f) [B-ROLL fullbleed] */}
    <Sequence from={0} durationInFrames={140}>
      <SplitFootageDesk
        src="media/ep06/broll/broll_06_violin_quartet.mp4"
        mode="fullbleed"
        brightness={1.14}
        startFrom={0}
      >
        <SafeKicker label="CH 02 · PRINCETON · 1966" tone="light" top={112} />
        <ContrastPenTag
          text="Baumol & Bowen (1966)"
          left={88}
          bottom={118}
          tone="red"
          fontSize={56}
          startFrame={12}
        />
        <SourceBadge
          tag="ORIGIN"
          text="PERFORMING ARTS: THE ECONOMIC DILEMMA"
          right={88}
          bottom={44}
          dark
        />
      </SplitFootageDesk>
    </Sequence>

    {/* s02: 140..275 (135f) [DESK — 1966 Study EvidenceHighlightCard] */}
    <Sequence from={140} durationInFrames={135}>
      <BeatTransitionWrap kind="paperTear" durationFrames={10}>
        <GraphPaperDesk>
          <AliveHold seed={41}>
            <SafeKicker label="LANDMARK 1966 STUDY" tone="ink" top={112} />
            <EvidenceHighlightCard
              sourceHeader="PERFORMING ARTS: THE ECONOMIC DILEMMA"
              filingMeta="TWENTIETH CENTURY FUND · 1966 · W.J. BAUMOL & W.G. BOWEN"
              x={240}
              y={220}
              width={1440}
              rotationDeg={-0.9}
              startFrame={0}
              excerptLines={[
                {
                  text: "Why do symphony orchestras, theater companies, and Broadway shows",
                  highlightPhrase: "symphony orchestras",
                  highlightColor: "red",
                  highlightFrame: 22,
                },
                {
                  text: "always look broke — no matter how rich the country gets?",
                  highlightPhrase: "always look broke",
                  highlightColor: "red",
                  highlightFrame: 52,
                },
              ]}
              marginNote="Look at the clock on Mozart →"
            />
            <SourceBadge
              tag="CITATION"
              text="BAUMOL & BOWEN (1966) · TWENTIETH CENTURY FUND"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </BeatTransitionWrap>
    </Sequence>

    {/* s03: 275..420 (145f) [B-ROLL split left] */}
    <Sequence from={275} durationInFrames={145}>
      <SplitFootageDesk
        src="media/ep06/broll/broll_06_violin_quartet.mp4"
        mode="split"
        side="left"
        brightness={1.12}
        startFrom={0}
      >
        <GraphPaperDesk vignette={false}>
          <AliveHold seed={42}>
            <SafeKicker label="THE CONCERT HALL PUZZLE" tone="ink" left={56} top={112} />
            <div style={{ position: "absolute", left: 72, top: 300 }}>
              <HeroMetricCard
                tag="RICHER ECONOMY ≠ FASTER VIOLINS"
                sub="Live arts cannot speed up human performance"
                accent="ink"
                width={760}
              >
                Same Hours
              </HeroMetricCard>
            </div>
            <SourceBadge tag="BAUMOL & BOWEN" text="1966 LIVE-PERFORMANCE DILEMMA" left={56} bottom={44} />
          </AliveHold>
        </GraphPaperDesk>
      </SplitFootageDesk>
    </Sequence>

    {/* s04: 420..560 (140f) [DESK — ComparisonScaleBoard 1787 vs 2026] */}
    <Sequence from={420} durationInFrames={140}>
      <BeatTransitionWrap kind="deskSlide" durationFrames={11}>
        <GraphPaperDesk>
          <AliveHold seed={43}>
            <SafeKicker label="MOZART STRING QUARTET · ZERO SPEEDUP" tone="red" top={112} />
            <ComparisonScaleBoard
              leftEyebrow="MOZART STRING QUARTET · 1787"
              leftValue={30}
              leftPrefix=""
              leftSuffix=" min"
              leftDecimals={0}
              leftSub="4 musicians · 1 dot = 1 minute"
              unitCount={30}
              unitShape="dot"
              rightEyebrow="SAME QUARTET · 2026"
              rightStat="30 min"
              rightSub="Still 4 players · 239 yrs later"
              startFrame={0}
              slamFrame={32}
              x={88}
              y={205}
              width={1744}
              height={650}
            />
            <SourceBadge
              tag="BAUMOL & BOWEN (1966)"
              text="4 MUSICIANS · ~30 MIN IN 1787, 1966 & 2026"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </BeatTransitionWrap>
    </Sequence>

    {/* s05: 560..705 (145f) [DESK — 3-Era Quartet Card] */}
    <Sequence from={560} durationInFrames={145}>
      <GraphPaperDesk>
        <AliveHold seed={44}>
          <SafeKicker label="239 YEARS · 0.0% PRODUCTIVITY GAIN" tone="ink" top={112} />
          <ThreeEraQuartetCard />
          <SourceBadge
            tag="TIMELINE"
            text="1787 → 1966 → 2026: IDENTICAL LABOR REQUIREMENT"
            left={88}
            bottom={44}
          />
        </AliveHold>
      </GraphPaperDesk>
    </Sequence>

    {/* s06: 705..845 (140f) [B-ROLL fullbleed] */}
    <Sequence from={705} durationInFrames={140}>
      <SplitFootageDesk
        src="media/ep06/broll/broll_06_violin_quartet.mp4"
        mode="fullbleed"
        brightness={1.12}
        startFrom={0}
      >
        <SafeKicker label="NO SHORTCUTS ALLOWED" tone="red" top={112} />
        <ContrastPenTag
          text="Play 2× faster = ruined Mozart"
          left={88}
          bottom={118}
          tone="red"
          fontSize={56}
          startFrame={14}
        />
        <SourceBadge
          tag="INTUITION"
          text="HUMAN TIME IS THE PRODUCT"
          left={88}
          bottom={44}
          dark
        />
      </SplitFootageDesk>
    </Sequence>

    {/* s07: 845..980 (135f) [DESK — Dark Ink Viola Punch Card] */}
    <Sequence from={845} durationInFrames={135}>
      <AbsoluteFill
        style={{
          backgroundColor: NBE_COLORS.ink,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          borderTop: `10px solid ${NBE_COLORS.red}`,
          borderBottom: `10px solid ${NBE_COLORS.red}`,
        }}
      >
        <AliveHold seed={45}>
          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              top: 230,
              backgroundColor: "rgba(255,255,255,0.05)",
              border: `4px solid ${NBE_COLORS.red}`,
              padding: "46px 54px",
              boxShadow: "0 24px 52px rgba(0,0,0,0.45)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: "rgba(255,255,255,0.78)",
                marginBottom: 26,
              }}
            >
              STRING QUARTET HEADCOUNT · 4 REQUIRED SEATS
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 24,
                marginBottom: 40,
              }}
            >
              {["VIOLIN I", "VIOLIN II", "VIOLA", "CELLO"].map((inst) => {
                const struck = inst === "VIOLA";
                return (
                  <div
                    key={inst}
                    style={{
                      backgroundColor: struck ? "rgba(215,38,30,0.16)" : NBE_COLORS.receipt,
                      border: `3.5px solid ${struck ? NBE_COLORS.red : "#FFFFFF"}`,
                      padding: "22px 16px",
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 36,
                      fontWeight: 700,
                      letterSpacing: 1.5,
                      color: struck ? "#FFFFFF" : NBE_COLORS.ink,
                    }}
                  >
                    {struck ? (
                      <RedPenWrap mode="x-strike" startFrame={14} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7}>
                        {inst}
                      </RedPenWrap>
                    ) : (
                      inst
                    )}
                  </div>
                );
              })}
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 58,
                fontWeight: 800,
                color: "rgba(255,255,255,0.88)",
              }}
            >
              Fire the viola player?
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.serif,
                fontSize: 70,
                fontWeight: 800,
                lineHeight: 1.05,
                color: "#FFFFFF",
              }}
            >
              You don&apos;t boost output.{" "}
              <span style={{ color: NBE_COLORS.red }}>You ruin Mozart.</span>
            </div>
          </div>
        </AliveHold>
        <SafeKicker label="THE EFFICIENCY TRAP" tone="red" left={88} top={112} />
        <SourceBadge tag="UP NEXT" text="1967 AMERICAN ECONOMIC REVIEW LAW →" left={88} bottom={44} dark />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// Beat 2: aer_quote (980..1666, 686f) -> B-roll = 145f
const Beat2AerQuote: React.FC = () => (
  <BeatTransitionWrap kind="redMarker" durationFrames={11}>
    <AbsoluteFill>
      {/* s01: 0..135 (135f) [DESK — AER 1967 EvidenceHighlightCard Facsimile + ForensicStamp] */}
      <Sequence from={0} durationInFrames={135}>
        <GraphPaperDesk>
          <AliveHold seed={51}>
            <EvidenceHighlightCard
              sourceHeader="AMERICAN ECONOMIC REVIEW · VOL. 57, NO. 3"
              filingMeta="WILLIAM J. BAUMOL (JUNE 1967) · PP. 415–426"
              x={150}
              y={205}
              width={1180}
              rotationDeg={-1.0}
              startFrame={0}
              excerptLines={[
                {
                  text: "Macroeconomics of Unbalanced Growth: The Anatomy of Urban Crisis",
                  highlightPhrase: "Unbalanced Growth",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
                {
                  text: "Published one year after the Princeton performing-arts study — turning the quartet into a universal law.",
                  highlightPhrase: "a universal law.",
                  highlightColor: "red",
                  highlightFrame: 46,
                },
              ]}
              marginNote="Now read Baumol's exact 1967 words →"
            />
            <ForensicStamp
              topLabel="PUBLISHED JUNE 1967"
              text="AER 57(3)"
              subLabel="PP. 415–426 · LANDMARK PAPER"
              startFrame={24}
              x={1350}
              y={365}
              width={480}
              rotationDeg={4}
            />
          </AliveHold>
          <SafeKicker label="ONE YEAR LATER · 1967" tone="red" left={88} top={112} />
          <SourceBadge tag="PRIMARY PAPER" text="AER 57(3), 415–426 (1967)" left={88} bottom={44} />
        </GraphPaperDesk>
      </Sequence>

      {/* s02: 135..280 (145f) [B-ROLL split right — precedes 0.5s silence dip at 266..281] */}
      <Sequence from={135} durationInFrames={145}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_07_factory_robot.mp4"
          mode="split"
          side="right"
          brightness={1.1}
          startFrom={0}
        >
          <GraphPaperDesk vignette={false}>
            <AliveHold seed={52}>
              <SafeKicker label="THE UNIVERSAL LAW" tone="red" left={56} top={112} />
              <div style={{ position: "absolute", left: 72, top: 295 }}>
                <HeroMetricCard
                  tag="WORD FOR WORD · VERBATIM"
                  sub="Published 1967 · American Economic Review"
                  accent="red"
                  width={760}
                >
                  AER 57(3)
                </HeroMetricCard>
              </div>
              <ContrastPenTag
                text="Read his exact warning →"
                left={72}
                bottom={148}
                tone="ink"
                fontSize={44}
                startFrame={36}
              />
              <SourceBadge tag="BAUMOL (1967)" text="EXACT PUBLISHED EXCERPT" left={56} bottom={44} />
            </AliveHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* s03: 280..420 (140f) [DESK — Verbatim AER Quote Pt 1] */}
      <Sequence from={280} durationInFrames={140}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <AliveHold seed={53}>
              <MultiAngleShotDirector durationFrames={140} entry="desk-settle" fromScale={1.0} toScale={1.028}>
                <SafeKicker label="PART 1 · PRODUCTIVITY GAP" tone="ink" top={112} />
                <EvidenceHighlightCard
                  sourceHeader="BAUMOL, W. J. (1967) · AMERICAN ECONOMIC REVIEW 57(3)"
                  filingMeta="VERBATIM EXCERPT · PP. 415–426 · 'UNBALANCED GROWTH'"
                  x={190}
                  y={205}
                  width={1540}
                  rotationDeg={-0.6}
                  startFrame={0}
                  excerptLines={buildBaumolAerLines(0)}
                />
                <SourceBadge
                  tag="VERBATIM"
                  text="BAUMOL (1967) · AER 57(3), 415–426"
                  left={88}
                  bottom={44}
                />
              </MultiAngleShotDirector>
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s04: 420..560 (140f) [DESK — Verbatim AER Quote Pt 2: Wages] */}
      <Sequence from={420} durationInFrames={140}>
        <GraphPaperDesk>
          <AliveHold seed={54}>
            <MultiAngleShotDirector
              durationFrames={140}
              entry="desk-settle"
              fromScale={1.02}
              toScale={1.045}
              punchAtFrame={36}
              punchBoost={0.025}
            >
              <SafeKicker label="PART 2 · SHARED WAGES" tone="red" top={112} />
              <EvidenceHighlightCard
                sourceHeader="BAUMOL, W. J. (1967) · AMERICAN ECONOMIC REVIEW 57(3)"
                filingMeta="VERBATIM EXCERPT · PP. 415–426 · 'UNBALANCED GROWTH'"
                x={190}
                y={205}
                width={1540}
                rotationDeg={-0.4}
                startFrame={-140}
                excerptLines={buildBaumolAerLines(140)}
              />
              <SourceBadge
                tag="VERBATIM"
                text="WAGES RISE COMMENSURATELY ACROSS ALL AREAS"
                left={88}
                bottom={44}
              />
            </MultiAngleShotDirector>
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s05: 560..686 (126f) [DESK — Verbatim AER Quote Pt 3: Without Limit!] */}
      <Sequence from={560} durationInFrames={126}>
        <GraphPaperDesk>
          <AliveHold seed={55}>
            <MultiAngleShotDirector
              durationFrames={126}
              entry="punch-zoom"
              fromScale={1.03}
              toScale={1.058}
              punchAtFrame={78}
              punchBoost={0.032}
            >
              <SafeKicker label="PART 3 · WITHOUT LIMIT" tone="red" top={112} />
              <EvidenceHighlightCard
                sourceHeader="BAUMOL, W. J. (1967) · AMERICAN ECONOMIC REVIEW 57(3)"
                filingMeta="VERBATIM EXCERPT · PP. 415–426 · 'UNBALANCED GROWTH'"
                x={190}
                y={205}
                width={1540}
                rotationDeg={0.3}
                startFrame={-280}
                excerptLines={buildBaumolAerLines(280)}
                marginNote="Read those last 4 words twice."
              />
              <SourceBadge
                tag="VERBATIM"
                text="EXACT QUOTE · ZERO PARAPHRASE"
                left={88}
                bottom={44}
              />
            </MultiAngleShotDirector>
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

// Beat 3: progressive_stagnant (1666..2541, 875f) -> B-roll = 280f
const Beat3ProgressiveStagnant: React.FC = () => (
  <BeatTransitionWrap kind="paperTear" durationFrames={11}>
    <AbsoluteFill>
      {/* s01: 0..140 (140f) [B-ROLL fullbleed — factory robot] */}
      <Sequence from={0} durationInFrames={140}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_07_factory_robot.mp4"
          mode="fullbleed"
          brightness={1.12}
          startFrom={0}
        >
          <SafeKicker label="LANE 1 · PROGRESSIVE SECTOR" tone="ink" top={112} />
          <div style={{ position: "absolute", left: 88, bottom: 146 }}>
            <HeroMetricCard
              tag="SILICON · ROBOTS · CONTAINER SHIPS"
              sub="TVs, laptops, microwaves, plastic toys"
              accent="ink"
              width={690}
            >
              Scales Fast
            </HeroMetricCard>
          </div>
          <SourceBadge tag="BAUMOL MODEL" text="PROGRESSIVE LANE: MACHINES MULTIPLY OUTPUT" right={88} bottom={44} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s02: 140..290 (150f) [DESK — MarkerSplitBar: Progressive vs Stagnant / U.S. Mfg Shift] */}
      <Sequence from={140} durationInFrames={150}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={11}>
          <GraphPaperDesk>
            <AliveHold seed={61}>
              <MultiAngleShotDirector durationFrames={150} entry="desk-settle" fromScale={1.0} toScale={1.026}>
                <SafeKicker label="U.S. WORKFORCE SHIFT · TERTIARIZATION" tone="ink" top={112} />
                <MarkerSplitBar
                  title="1953: Manufacturing Share of U.S. Workforce"
                  subtitle="Cato Institute / BLS historical series · ~32% in goods factories"
                  x={150}
                  y={205}
                  width={1620}
                  height={325}
                  seed={109}
                  startFrame={2}
                  segments={[
                    { label: "Manufacturing (~32%)", value: 32, displayValue: "~32%", isRed: true },
                    { label: "Other U.S. Jobs (~68%)", value: 68, displayValue: "~68%" },
                  ]}
                />
                <MarkerSplitBar
                  title="Modern: Manufacturing Share of U.S. Workforce"
                  subtitle="Automation shrank factory headcount to ~8% while output soared"
                  x={150}
                  y={565}
                  width={1620}
                  height={325}
                  seed={127}
                  startFrame={22}
                  segments={[
                    { label: "Mfg. (~8%)", value: 8, displayValue: "~8%", isRed: true },
                    { label: "Non-Mfg. Jobs (~92%)", value: 92, displayValue: "~92%" },
                  ]}
                />
                <SourceBadge
                  tag="CATO / BLS"
                  text="MANUFACTURING WORKFORCE SHARE: ~32% (1953) → ~8% (MODERN)"
                  left={88}
                  bottom={44}
                />
              </MultiAngleShotDirector>
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s03: 290..435 (145f) [DESK — Progressive vs Stagnant Comparison Table] */}
      <Sequence from={290} durationInFrames={145}>
        <GraphPaperDesk>
          <AliveHold seed={62}>
            <SafeKicker label="TWO LANES OF THE ECONOMY" tone="ink" top={112} />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 230,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 44,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "38px 42px",
                  boxShadow: "0 20px 44px rgba(17,17,17,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
                  LANE 1 · PROGRESSIVE
                </div>
                <div style={{ marginTop: 12, fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink }}>
                  Tradable Goods
                </div>
                <div style={{ marginTop: 22, fontFamily: NBE_FONTS.body, fontSize: 28, lineHeight: 1.55, color: NBE_COLORS.inkSoft }}>
                  • Televisions &amp; laptops<br />
                  • Microwaves &amp; plastic toys<br />
                  • Automated lines scale fast
                </div>
                <div style={{ marginTop: 26, fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink }}>
                  TVs: -99.1% (1980–2026)
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `4px solid ${NBE_COLORS.red}`,
                  padding: "38px 42px",
                  boxShadow: "0 20px 44px rgba(17,17,17,0.22)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.red }}>
                  LANE 2 · STAGNANT
                </div>
                <div style={{ marginTop: 12, fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: "#FFFFFF" }}>
                  Human Services
                </div>
                <div style={{ marginTop: 22, fontFamily: NBE_FONTS.body, fontSize: 28, lineHeight: 1.55, color: "rgba(255,255,255,0.9)" }}>
                  • Barbers &amp; string quartets<br />
                  • Teachers, nurses, childcare<br />
                  • Human time IS the product
                </div>
                <div style={{ marginTop: 26, fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.red }}>
                  Personal Care: +345%
                </div>
              </div>
            </div>
            <PhotoCutout
              src="media/ep06/flatscreen_tv_cutout.png"
              x={625}
              y={248}
              width={250}
              rotationDeg={4}
              startFrame={6}
            />
            <PhotoCutout
              src="media/ep06/barber_shears_cutout.png"
              x={1570}
              y={235}
              width={215}
              rotationDeg={-7}
              startFrame={10}
            />
            <SourceBadge
              tag="BAUMOL (1967)"
              text="STAGNANT ≠ LAZY — TIME ITSELF IS THE OUTPUT"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s04: 435..575 (140f) [B-ROLL fullbleed — barber scissors] */}
      <Sequence from={435} durationInFrames={140}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_03_barber_scissors.mp4"
          mode="fullbleed"
          brightness={1.1}
          startFrom={0}
        >
          <SafeKicker label="LANE 2 · STAGNANT SECTOR" tone="red" top={112} />
          <ContrastPenTag
            text="Not lazy. Not broken. Human time."
            left={88}
            bottom={118}
            tone="red"
            fontSize={56}
            startFrame={12}
          />
          <SourceBadge tag="SERVICES" text="BARBERS · TEACHERS · NURSES · CHILDCARE" left={88} bottom={44} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s05: 575..725 (150f) [DESK — CutoutStage z-depth-sandwich] */}
      <Sequence from={575} durationInFrames={150}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <AliveHold seed={63}>
              <SafeKicker label="CAN'T OUTSOURCE A FADE" tone="ink" top={112} />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep06/barber_shears_cutout.png"
                backgroundWord="30 MIN"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={390}
                rotationDeg={4}
                x={88}
                y={145}
                width={1744}
                height={800}
              />
              <SourceBadge
                tag="KEY LIMIT"
                text="CAN'T SHIP A HAIRCUT TO AN OVERSEAS CHIP FAB"
                left={88}
                bottom={44}
              />
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s06: 725..875 (150f) [DESK — Dark Ink Closer Card w/ Grid + Flanking Cutouts] */}
      <Sequence from={725} durationInFrames={150}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            borderTop: `10px solid ${NBE_COLORS.red}`,
            borderBottom: `10px solid ${NBE_COLORS.red}`,
          }}
        >
          <AliveHold seed={64}>
            <PhotoCutout
              src="media/ep06/flatscreen_tv_cutout.png"
              x={88}
              y={595}
              width={310}
              rotationDeg={-6}
              startFrame={4}
            />
            <PhotoCutout
              src="media/ep06/barber_shears_cutout.png"
              x={1525}
              y={565}
              width={285}
              rotationDeg={8}
              startFrame={8}
            />
            <div
              style={{
                position: "absolute",
                left: 260,
                right: 260,
                top: 248,
                backgroundColor: "rgba(255,255,255,0.05)",
                border: `4px solid ${NBE_COLORS.red}`,
                padding: "48px 56px",
                boxShadow: "0 24px 52px rgba(0,0,0,0.45)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 74,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  color: "#FFFFFF",
                }}
              >
                You can&apos;t{" "}
                <RedPenWrap mode="underline" startFrame={24} durationFrames={16} color={NBE_COLORS.red} strokeWidth={7}>
                  download a haircut
                </RedPenWrap>
                <br />
                from the cloud.
              </div>
              <div
                style={{
                  marginTop: 34,
                  fontFamily: NBE_FONTS.hand,
                  fontSize: 48,
                  fontWeight: 700,
                  color: NBE_COLORS.red,
                }}
              >
                Then why did the price jump 4.45×? → Ch 03
              </div>
            </div>
          </AliveHold>
          <SafeKicker label="SAME 30 MINUTES · EVERY CENTURY" tone="red" left={88} top={112} />
          <SourceBadge tag="UP NEXT" text="CH 03 · THE SHARED LABOR MARKET" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

const SFX_CUES = buildBeatSfx(CH02.beats, [
  { frame: 14, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 140, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 22 },
  { frame: 275, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  { frame: 420, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 22 },
  { frame: 560, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: 705, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 845, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.36, durationFrames: 24 },
  { frame: B2.startFrame + 135, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  // Cue right after 0.5s silence dip before verbatim AER law (B2 + 266..281)
  { frame: B2.startFrame + 286, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 22 },
  { frame: B2.startFrame + 420, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.26, durationFrames: 22 },
  { frame: B2.startFrame + 638, src: "audio/sfx/sub_drop.wav", volume: 0.42, durationFrames: 44 },
  { frame: B3.startFrame + 140, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 22 },
  { frame: B3.startFrame + 290, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: B3.startFrame + 435, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: B3.startFrame + 575, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 22 },
  { frame: B3.startFrame + 725, src: "audio/sfx/chapter_sting.wav", volume: 0.3, durationFrames: 44 },
]);

export const Ep06Ch02MozartTrap: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
    <CinemaAudioBedNBE
      voSrc={CH02.voSrc}
      bgmSrc={CH02.bgmSrc}
      totalFrames={CH02.durationFrames}
      sfxCues={SFX_CUES}
      silenceDips={[
        {
          startFrame: B2.startFrame + 266,
          endFrame: B2.startFrame + 281,
          fadeFrames: 4,
        },
      ]}
      bgmIntroVol={0.2}
      bgmUnderVoVol={0.11}
      bgmOutroVol={0.19}
    />
    <Sequence from={B1.startFrame} durationInFrames={B1.durationFrames}>
      <Beat1QuartetIntro />
    </Sequence>
    <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
      <Beat2AerQuote />
    </Sequence>
    <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
      <Beat3ProgressiveStagnant />
    </Sequence>
  </AbsoluteFill>
);
