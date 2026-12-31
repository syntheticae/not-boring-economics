import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import {
  ContrastPenTag,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
  antiFreezeMotion,
} from "../components/ep06Ui";
import { buildBeatSfx, getBeat, getEp06Chapter } from "./chapterHelpers";

const CH01 = getEp06Chapter("ch01");
const B1 = getBeat(CH01, "cold_store"); // 0..806 (806f)
const B2 = getBeat(CH01, "receipt_flip"); // 806..1732 (926f)
const B3 = getBeat(CH01, "hook_gap"); // 1732..2370 (638f)

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch01:
 * B1 (115 + 105 + 110 + 105) + B2 (120 + 120 + 110) + B3 (115) = 900f / 2370f (38.0%).
 */
export const brollDurationFrames = 900;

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

const OpeningTvHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 215, mass: 0.76 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        bottom: 162,
        transform: `translateY(${((1 - enter) * 32).toFixed(1)}px) scale(${(0.94 + enter * 0.06).toFixed(3)})`,
        opacity: Math.min(1, enter * 1.6),
        zIndex: 32,
      }}
    >
      <div
        style={{
          display: "inline-block",
          backgroundColor: "rgba(17,17,17,0.90)",
          borderLeft: `10px solid ${NBE_COLORS.red}`,
          padding: "18px 34px 22px 28px",
          boxShadow: "0 22px 48px rgba(17,17,17,0.44)",
        }}
      >
        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 90,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: -2.6,
            color: "#FFFFFF",
          }}
        >
          TV &lt; $200 <span style={{ color: NBE_COLORS.red }}>vs</span> Haircut $45
        </div>
      </div>
    </div>
  );
};

const DivisionEquationCard: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [6, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 160,
        top: 250,
        width: 1600,
        padding: "64px 72px",
        backgroundColor: "rgba(255,255,255,0.06)",
        border: `4px solid ${NBE_COLORS.red}`,
        boxShadow: "0 28px 60px rgba(0,0,0,0.42)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 3,
          color: "rgba(255,255,255,0.78)",
          marginBottom: 28,
        }}
      >
        PERSONAL CARE INDEX RATIO ÷ TELEVISION INDEX RATIO (1980 → 2026 YTD)
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          fontFamily: NBE_FONTS.mono,
          fontSize: 82,
          fontWeight: 700,
          color: "#FFFFFF",
          opacity: Math.max(0.25, p),
        }}
      >
        <span>4.4501</span>
        <span style={{ color: NBE_COLORS.red }}>÷</span>
        <span>0.009315</span>
        <span style={{ color: NBE_COLORS.red }}>=</span>
        <RedPenWrap
          mode="circle"
          startFrame={42}
          durationFrames={14}
          color={NBE_COLORS.red}
          strokeWidth={6}
          padX={22}
          padY={10}
        >
          <span style={{ color: NBE_COLORS.red }}>???</span>
        </RedPenWrap>
      </div>
      <div
        style={{
          marginTop: 34,
          fontFamily: NBE_FONTS.hand,
          fontSize: 48,
          fontWeight: 700,
          color: "#FFFFFF",
          opacity: interpolate(frame, [46, 62], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Same economy. Same dollar. Watch the gap snap open →
      </div>
    </div>
  );
};

// Beat 1: cold_store (0..806, 806f) -> B-roll = 435f
const Beat1ColdStore: React.FC = () => (
  <AbsoluteFill>
    {/* s01: 0..115 (115f) [B-ROLL fullbleed] Zero blank-paper opening */}
    <Sequence from={0} durationInFrames={115}>
      <SplitFootageDesk
        src="media/ep06/broll/broll_01_tv_livingroom.mp4"
        mode="fullbleed"
        brightness={1.12}
        startFrom={0}
      >
        <SafeKicker label="THE $45 PARADOX · EP 06" tone="light" top={112} />
        <OpeningTvHook />
        <ContrastPenTag
          text="Why did TVs collapse while haircuts climbed?"
          left={92}
          bottom={86}
          tone="red"
          fontSize={46}
          startFrame={14}
        />
        <SourceBadge
          tag="TRACK 2"
          text="BLS CPI-U · 1980–2026 YTD"
          right={88}
          bottom={44}
          dark
        />
      </SplitFootageDesk>
    </Sequence>

    {/* s02: 115..230 (115f) [DESK — CutoutStage z-depth-sandwich] */}
    <Sequence from={115} durationInFrames={115}>
      <BeatTransitionWrap kind="paperTear" durationFrames={10}>
        <GraphPaperDesk>
          <AliveHold seed={11}>
            <SafeKicker label="ELECTRONICS AISLE · TODAY" tone="ink" top={112} />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep06/flatscreen_tv_cutout.png"
              cutoutWidth={760}
              rotationDeg={-2.0}
              x={580}
              y={210}
              callouts={[
                {
                  fromX: 435,
                  fromY: 385,
                  toX: 570,
                  toY: 405,
                  label: "< $200 today",
                  noteX: 165,
                  noteY: 350,
                  curveOffset: -24,
                  startFrame: 12,
                },
                {
                  fromX: 1465,
                  fromY: 535,
                  toX: 1348,
                  toY: 495,
                  label: "4K · Wi-Fi · 43 in.",
                  noteX: 1485,
                  noteY: 510,
                  curveOffset: 26,
                  startFrame: 22,
                },
              ]}
            />
            <SourceBadge
              tag="RETAIL ANCHOR"
              text="ILLUSTRATIVE 43-INCH SMART TV · UNDER $200"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </BeatTransitionWrap>
    </Sequence>

    {/* s03: 230..335 (105f) [B-ROLL split left] */}
    <Sequence from={230} durationInFrames={105}>
      <SplitFootageDesk
        src="media/ep06/broll/broll_09_circuit_pcb.mp4"
        mode="split"
        side="left"
        brightness={1.12}
        startFrom={0}
      >
        <GraphPaperDesk vignette={false}>
          <AliveHold seed={12}>
            <SafeKicker label="SILICON SPEC SHEET" tone="ink" left={56} top={112} />
            <ThermalReceipt
              header="SMART TV SPECS"
              subHeader="ILLUSTRATIVE BIG-BOX MODEL"
              items={[
                { label: "Display Panel", price: "Millions px" },
                { label: "Connectivity", price: "Built-in Wi-Fi" },
                { label: "Onboard CPU", price: ">1980s Super", sublabel: "Microprocessor power" },
                { label: "Retail Tag", price: "<$200.00" },
              ]}
              circleIndex={3}
              circleStartFrame={36}
              highlightIndex={3}
              highlightStartFrame={30}
              footer="MORE TECH. LOWER PRICE."
              x={160}
              y={210}
              width={630}
              framesPerLine={10}
              rotationDeg={-1.6}
            />
            <SourceBadge tag="BENCHMARK" text="ILLUSTRATIVE SPEC COMPARISON" left={56} bottom={44} />
          </AliveHold>
        </GraphPaperDesk>
      </SplitFootageDesk>
    </Sequence>

    {/* s04: 335..445 (110f) [B-ROLL fullbleed] */}
    <Sequence from={335} durationInFrames={110}>
      <BeatTransitionWrap kind="redMarker" durationFrames={10}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_02_barber_cut.mp4"
          mode="fullbleed"
          brightness={1.08}
          startFrom={0}
        >
          <SafeKicker label="3 BLOCKS AWAY · BARBERSHOP" tone="red" top={112} />
          <div style={{ position: "absolute", left: 88, bottom: 148 }}>
            <HeroMetricCard
              tag="NEIGHBORHOOD SWIVEL CHAIR"
              sub="30 minutes · human labor + steel scissors"
              accent="ink"
              width={620}
            >
              $45 + Tip
            </HeroMetricCard>
          </div>
          <ContrastPenTag
            text="Still takes the same 30 minutes!"
            left={88}
            bottom={66}
            tone="red"
            fontSize={44}
            startFrame={10}
          />
          <SourceBadge tag="ILLUSTRATIVE" text="SAMPLE $45 HAIRCUT RECEIPT" right={88} bottom={44} dark />
        </SplitFootageDesk>
      </BeatTransitionWrap>
    </Sequence>

    {/* s05: 445..575 (130f) [DESK — ThermalReceipt + barber shears cutout] */}
    <Sequence from={445} durationInFrames={130}>
      <BeatTransitionWrap kind="paperTear" durationFrames={10}>
        <GraphPaperDesk>
          <AliveHold seed={13}>
            <SafeKicker label="THREE BLOCKS DOWN THE ROAD" tone="ink" top={112} />
            <ThermalReceipt
              header="BARBERSHOP RECEIPT"
              subHeader="ILLUSTRATIVE NEIGHBORHOOD CUT"
              items={[
                { label: "30-Min Haircut", price: "$45.00" },
                { label: "Tip (20% Example)", price: "+$9.00", muted: true },
                { label: "Out-the-Door", price: "$54.00" },
              ]}
              circleIndex={0}
              circleStartFrame={34}
              highlightIndex={0}
              highlightStartFrame={26}
              footer="ILLUSTRATIVE · NOT AUDITED FILING"
              x={210}
              y={220}
              width={680}
              framesPerLine={14}
              rotationDeg={-1.8}
            />
            <PhotoCutout
              src="media/ep06/barber_shears_cutout.png"
              x={1180}
              y={170}
              width={420}
              rotationDeg={6}
              stickerBorderPx={8}
              startFrame={6}
            />
            <SourceBadge
              tag="ILLUSTRATIVE"
              text="NEIGHBORHOOD BENCHMARK · $45 BEFORE TIP"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </BeatTransitionWrap>
    </Sequence>

    {/* s06: 575..680 (105f) [B-ROLL fullbleed] */}
    <Sequence from={575} durationInFrames={105}>
      <SplitFootageDesk
        src="media/ep06/broll/broll_03_barber_scissors.mp4"
        mode="fullbleed"
        brightness={1.1}
        startFrom={0}
      >
        <SafeKicker label="THE 46-YEAR QUESTION" tone="light" top={112} />
        <ContrastPenTag
          text="Why did silicon crash while scissors climbed?"
          left={88}
          bottom={118}
          tone="red"
          fontSize={56}
          startFrame={10}
        />
        <SourceBadge
          tag="BLS CPI-U"
          text="CHECK THE OFFICIAL INDEXES NEXT →"
          left={88}
          bottom={44}
          dark
        />
      </SplitFootageDesk>
    </Sequence>

    {/* s07: 680..806 (126f) [DESK — Dark Ink Split Question Card] */}
    <Sequence from={680} durationInFrames={126}>
      <AbsoluteFill
        style={{
          backgroundColor: NBE_COLORS.ink,
          borderTop: `10px solid ${NBE_COLORS.red}`,
          borderBottom: `10px solid ${NBE_COLORS.red}`,
        }}
      >
        <AliveHold seed={14}>
          <SafeKicker label="TWO HALVES · ONE ECONOMY" tone="red" top={112} />
          <PhotoCutout
            src="media/ep06/flatscreen_tv_cutout.png"
            x={160}
            y={250}
            width={520}
            rotationDeg={-4}
            stickerBorderPx={7}
            startFrame={2}
          />
          <div
            style={{
              position: "absolute",
              left: 720,
              top: 340,
              width: 480,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.serif,
                fontSize: 70,
                fontWeight: 800,
                lineHeight: 1.02,
                color: "#FFFFFF",
              }}
            >
              Silicon <span style={{ color: NBE_COLORS.red }}>fell.</span>
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.serif,
                fontSize: 70,
                fontWeight: 800,
                lineHeight: 1.02,
                color: "#FFFFFF",
              }}
            >
              Scissors <span style={{ color: NBE_COLORS.red }}>rose.</span>
            </div>
            <div
              style={{
                marginTop: 26,
                fontFamily: NBE_FONTS.hand,
                fontSize: 44,
                fontWeight: 700,
                color: "rgba(255,255,255,0.88)",
              }}
            >
              Pull the official BLS tape →
            </div>
          </div>
          <PhotoCutout
            src="media/ep06/barber_shears_cutout.png"
            x={1300}
            y={190}
            width={380}
            rotationDeg={6}
            stickerBorderPx={7}
            startFrame={8}
          />
          <SourceBadge tag="PARADOX" text="SAME DOLLAR · OPPOSITE TRAJECTORIES" left={88} bottom={44} dark />
        </AliveHold>
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

// Beat 2: receipt_flip (806..1732, 926f) -> B-roll = 350f
const Beat2ReceiptFlip: React.FC = () => (
  <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
    <AbsoluteFill>
      {/* s01: 0..132 (132f) [DESK — BLS Rebase EvidenceHighlightCard] */}
      <Sequence from={0} durationInFrames={132}>
        <GraphPaperDesk>
          <AliveHold seed={21}>
            <MultiAngleShotDirector durationFrames={132} entry="desk-settle" fromScale={1.0} toScale={1.028}>
              <EvidenceHighlightCard
                sourceHeader="U.S. BUREAU OF LABOR STATISTICS · CPI-U"
                filingMeta="SERIES CUUR0000SERA01 · TELEVISIONS · U.S. CITY AVERAGE"
                x={200}
                y={240}
                width={1520}
                rotationDeg={-0.8}
                startFrame={0}
                excerptLines={[
                  {
                    text: "On May 12, 2026, BLS rebased its television price index.",
                    highlightPhrase: "rebased its television price index.",
                    highlightColor: "red",
                    highlightFrame: 20,
                  },
                  {
                    text: "New anchor: December 2024 = 100.000 (tracked back to 1950).",
                    highlightPhrase: "December 2024 = 100.000",
                    highlightColor: "red",
                    highlightFrame: 54,
                  },
                ]}
                marginNote="Now pull 1980 → 2026 side by side →"
              />
            </MultiAngleShotDirector>
          </AliveHold>
          <SafeKicker label="OFFICIAL REBASE · MAY 12, 2026" tone="ink" left={88} top={112} />
          <SourceBadge
            tag="BLS NOTICE"
            text="BLS.GOV/CPI/ADDITIONAL-RESOURCES/REBASED-SERIES.HTM"
            left={88}
            bottom={44}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* s02: 132..252 (120f) [B-ROLL split right] */}
      <Sequence from={132} durationInFrames={120}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          mode="split"
          side="right"
          brightness={1.1}
          startFrom={0}
        >
          <GraphPaperDesk vignette={false}>
            <AliveHold seed={22}>
              <SafeKicker label="SERIES COMPARISON" tone="ink" left={56} top={112} />
              <div style={{ position: "absolute", left: 72, top: 310 }}>
                <HeroMetricCard
                  tag="TRACK 2 PRIMARY SOURCE"
                  sub="Annual averages · 1980 baseline → 2026 YTD"
                  accent="light"
                  width={760}
                >
                  BLS CPI-U
                </HeroMetricCard>
              </div>
              <ContrastPenTag
                text="Goods vs personal care services"
                left={72}
                bottom={152}
                tone="red"
                fontSize={44}
                startFrame={14}
              />
              <SourceBadge tag="BLS" text="CUUR0000SERA01 vs CUUR0000SEGC" left={56} bottom={44} />
            </AliveHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* s03: 252..372 (120f) [B-ROLL fullbleed] */}
      <Sequence from={252} durationInFrames={120}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_03_barber_scissors.mp4"
          mode="fullbleed"
          brightness={1.08}
          startFrom={0}
        >
          <SafeKicker label="SIDE-BY-SIDE AUDIT · 1980 → 2026" tone="red" top={112} />
          <div style={{ position: "absolute", left: 88, bottom: 146 }}>
            <HeroMetricCard
              tag="TIME WINDOW"
              sub="Same U.S. consumer dollar · 46 years apart"
              accent="ink"
              width={640}
            >
              46 Years
            </HeroMetricCard>
          </div>
          <SourceBadge tag="BLS CPI-U" text="1980 ANNUAL AVG → 2026 YTD" right={88} bottom={44} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s04: 372..526 (154f) [DESK — -99.1% TV plunge + 1950 check] */}
      <Sequence from={372} durationInFrames={154}>
        <BeatTransitionWrap kind="paperTear" durationFrames={11}>
          <GraphPaperDesk>
            <AliveHold seed={23}>
              <MultiAngleShotDirector durationFrames={154} entry="punch-zoom" fromScale={1.0} toScale={1.032}>
                <SafeKicker label="TELEVISIONS · CUUR0000SERA01" tone="ink" top={112} />
                <div style={{ position: "absolute", left: 88, top: 230 }}>
                  <HeroMetricCard
                    tag="1980 → 2026 YTD · QUALITY-ADJUSTED"
                    sub="10,183.56 → 94.86 (Dec 2024 = 100)"
                    accent="ink"
                    width={780}
                    startFrame={2}
                  >
                    <AnimatedNumberRoll
                      from={0}
                      to={-99.1}
                      decimals={1}
                      suffix="%"
                      startFrame={10}
                      durationFrames={34}
                    />
                  </HeroMetricCard>
                </div>
                <div style={{ position: "absolute", left: 88, top: 560 }}>
                  <HeroMetricCard
                    tag="STRETCH BACK TO 1950 → 2026 YTD"
                    sub="15,573.50 → 94.86 ($1,000 → $6.09)"
                    accent="light"
                    width={780}
                    startFrame={80}
                  >
                    -99.39%
                  </HeroMetricCard>
                </div>
                <PhotoCutout
                  src="media/ep06/flatscreen_tv_cutout.png"
                  x={1010}
                  y={250}
                  width={760}
                  rotationDeg={3}
                  stickerBorderPx={8}
                  startFrame={6}
                />
                <SourceBadge
                  tag="BLS CPI-U"
                  text="REBASED DEC 2024 = 100 · ROUNDED -99.07% TO -99.1%"
                  left={88}
                  bottom={44}
                />
              </MultiAngleShotDirector>
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s05: 526..676 (150f) [DESK — CutoutStage callout-pin vintage_tv_cutout] */}
      <Sequence from={526} durationInFrames={150}>
        <GraphPaperDesk>
          <AliveHold seed={24}>
            <MultiAngleShotDirector durationFrames={150} entry="desk-settle" fromScale={1.0} toScale={1.028}>
              <SafeKicker label="QUALITY-ADJUSTED INDEX DROP" tone="ink" top={112} />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep06/vintage_tv_cutout.png"
                x={680}
                y={270}
                cutoutWidth={560}
                rotationDeg={-2.5}
                stickerBorderPx={8}
                startFrame={2}
                callouts={[
                  {
                    fromX: 495,
                    fromY: 420,
                    toX: 695,
                    toY: 445,
                    label: "1980 Index\n10,183.56",
                    noteX: 112,
                    noteY: 360,
                    curveOffset: -24,
                    startFrame: 12,
                  },
                  {
                    fromX: 1425,
                    fromY: 425,
                    toX: 1225,
                    toY: 448,
                    label: "2026 YTD\n94.86",
                    noteX: 1430,
                    noteY: 360,
                    curveOffset: 24,
                    startFrame: 30,
                  },
                  {
                    fromX: 960,
                    fromY: 810,
                    toX: 960,
                    toY: 715,
                    label: "94.86 ÷ 10,183.56\n= 0.009315×",
                    noteX: 730,
                    noteY: 818,
                    curveOffset: 16,
                    startFrame: 52,
                  },
                ]}
              />
              <SourceBadge
                tag="BLS CPI-U"
                text="PEAK DROP YEARS: 2010 (-24.71%) · 2009 (-24.17%) · 2007 (-24.11%)"
                left={88}
                bottom={44}
              />
            </MultiAngleShotDirector>
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s06: 676..816 (140f) [DESK — $1,000 → $9.31 Buying Power] */}
      <Sequence from={676} durationInFrames={140}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <AliveHold seed={25}>
              <SafeKicker label="EQUIVALENT 1980 TV QUALITY" tone="red" top={112} />
              <PhotoCutout
                src="media/ep06/vintage_tv_cutout.png"
                x={108}
                y={285}
                width={440}
                rotationDeg={-4}
                startFrame={2}
              />
              <div
                style={{
                  position: "absolute",
                  left: 590,
                  top: 315,
                  width: 740,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  padding: "36px 40px",
                  boxShadow: "0 24px 50px rgba(17,17,17,0.16)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: 2.2,
                    color: NBE_COLORS.muted,
                  }}
                >
                  $1,000 OF 1980 TV QUALITY IN 2026
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 118,
                    fontWeight: 800,
                    lineHeight: 0.94,
                    color: NBE_COLORS.red,
                  }}
                >
                  <RedPenWrap mode="circle" startFrame={44} durationFrames={14} strokeWidth={5.5} padX={20} padY={8}>
                    <AnimatedNumberRoll
                      from={1000}
                      to={9.31}
                      decimals={2}
                      prefix="$"
                      startFrame={6}
                      durationFrames={34}
                    />
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: NBE_FONTS.hand,
                    fontSize: 44,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                  }}
                >
                  A 99.1% plunge in quality-adjusted price.
                </div>
              </div>
              <PhotoCutout
                src="media/ep06/flatscreen_tv_cutout.png"
                x={1375}
                y={290}
                width={440}
                rotationDeg={4}
                startFrame={10}
              />
              <SourceBadge
                tag="BLS CUUR0000SERA01"
                text="1980: 10,183.558 → 2026 YTD: 94.856"
                left={88}
                bottom={44}
              />
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s07: 816..926 (110f) [B-ROLL split left — +345% Haircut jump!] */}
      <Sequence from={816} durationInFrames={110}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_02_barber_cut.mp4"
          mode="split"
          side="left"
          brightness={1.1}
          startFrom={0}
        >
          <GraphPaperDesk vignette={false}>
            <AliveHold seed={26}>
              <SafeKicker label="MEANWHILE · PERSONAL CARE" tone="red" left={56} top={112} />
              <div style={{ position: "absolute", left: 72, top: 290 }}>
                <HeroMetricCard
                  tag="BLS SEGC · 1980 → 2026 YTD"
                  sub="83.742 → 372.662 (4.45× index)"
                  accent="red"
                  width={760}
                  startFrame={4}
                >
                  <AnimatedNumberRoll
                    from={0}
                    to={345}
                    prefix="+"
                    suffix="%"
                    startFrame={36}
                    durationFrames={28}
                  />
                </HeroMetricCard>
              </div>
              <ContrastPenTag
                text="$10 in 1980 → $44.50 in 2026"
                left={72}
                bottom={148}
                tone="ink"
                fontSize={44}
                startFrame={20}
              />
              <SourceBadge tag="BLS CUUR0000SEGC" text="PERSONAL CARE SERVICES (1982–84 = 100)" left={56} bottom={44} />
            </AliveHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

// Beat 3: hook_gap (1732..2370, 638f) -> B-roll = 115f
const Beat3HookGap: React.FC = () => (
  <BeatTransitionWrap kind="paperTear" durationFrames={11}>
    <AbsoluteFill>
      {/* s01: 0..115 (115f) [DESK — Dark Ink Division Equation] */}
      <Sequence from={0} durationInFrames={115}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <AliveHold seed={31}>
            <SafeKicker label="DO THE DIVISION" tone="red" top={112} />
            <DivisionEquationCard />
            <SourceBadge
              tag="BLS MATH"
              text="372.662/83.742 ÷ 94.856/10,183.558"
              left={88}
              bottom={44}
              dark
            />
          </AliveHold>
        </AbsoluteFill>
      </Sequence>

      {/* s02: 115..268 (153f) [DESK — INNOVATION BET PriceTagFlipCompare HERO: 478x!] */}
      <Sequence from={115} durationInFrames={153}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <AliveHold seed={32}>
              <MultiAngleShotDirector
                durationFrames={153}
                entry="desk-settle"
                punchAtFrame={16}
                punchBoost={0.036}
                fromScale={1.0}
                toScale={1.026}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    paddingTop: 52,
                  }}
                >
                  <PriceTagFlipCompare
                    leftTagLabel="GOODS · PROGRESSIVE"
                    leftItemTitle="TELEVISION"
                    leftBaseYear="1980"
                    leftEndYear="2026"
                    leftDelta="-99.1%"
                    leftEquivLine="$1,000 → $9.31"
                    leftNote="BLS CUUR0000SERA01"
                    gapRatio="478×"
                    gapLabel="RELATIVE GAP"
                    rightTagLabel="SERVICES · STAGNANT"
                    rightItemTitle="HAIRCUT"
                    rightBaseYear="1980"
                    rightEndYear="2026"
                    rightDelta="+345%"
                    rightEquivLine="1.00× → 4.45×"
                    rightNote="BLS CUUR0000SEGC"
                    sourceLabel="BLS CPI-U · 1980–2026 YTD"
                    startFrame={0}
                    width={1420}
                    playSfx={false}
                  />
                </div>
              </MultiAngleShotDirector>
            </AliveHold>
            <SafeKicker label="THE 478× RELATIVE DIVERGENCE" tone="red" left={88} top={112} />
            <SourceBadge
              tag="BLS CPI-U"
              text="4.45012 ÷ 0.0093146 = 477.76× ≈ 478×"
              left={88}
              bottom={44}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s03: 268..383 (115f) [B-ROLL fullbleed — Not inflation, not greedy barbers] */}
      <Sequence from={268} durationInFrames={115}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_03_barber_scissors.mp4"
          mode="fullbleed"
          brightness={1.1}
          startFrom={0}
        >
          <SafeKicker label="RULE OUT THE MYTHS" tone="light" top={112} />
          <div style={{ position: "absolute", left: 88, bottom: 160, display: "flex", gap: 28 }}>
            <div
              style={{
                backgroundColor: "rgba(17,17,17,0.92)",
                border: `3px solid ${NBE_COLORS.red}`,
                padding: "18px 34px",
                fontFamily: NBE_FONTS.serif,
                fontSize: 54,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              <RedPenWrap mode="x-strike" startFrame={18} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7}>
                Just Inflation
              </RedPenWrap>
            </div>
            <div
              style={{
                backgroundColor: "rgba(17,17,17,0.92)",
                border: `3px solid ${NBE_COLORS.red}`,
                padding: "18px 34px",
                fontFamily: NBE_FONTS.serif,
                fontSize: 54,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              <RedPenWrap mode="x-strike" startFrame={44} durationFrames={12} color={NBE_COLORS.red} strokeWidth={7}>
                Greedy Barbers
              </RedPenWrap>
            </div>
          </div>
          <SourceBadge tag="DIAGNOSIS" text="ALL-ITEMS CPI WAS 4.08× — TVs FELL 99.1%" left={88} bottom={44} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s04: 383..518 (135f) [DESK — ForensicStamp: Baumol's Cost Disease] */}
      <Sequence from={383} durationInFrames={135}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <AliveHold seed={33}>
              <SafeKicker label="THE 60-YEAR-OLD TRAP" tone="ink" top={112} />
              <PhotoCutout
                src="media/ep06/flatscreen_tv_cutout.png"
                x={68}
                y={325}
                width={355}
                rotationDeg={-5}
                startFrame={2}
              />
              <ForensicStamp
                topLabel="NAMED IN 1966–1967 · PRINCETON"
                text="BAUMOL'S COST DISEASE"
                subLabel="UNBALANCED PRODUCTIVITY GROWTH"
                startFrame={35}
                x={510}
                y={330}
                width={900}
                rotationDeg={-3.0}
              />
              <PhotoCutout
                src="media/ep06/barber_shears_cutout.png"
                x={1480}
                y={220}
                width={330}
                rotationDeg={7}
                startFrame={8}
              />
              <SourceBadge
                tag="ACADEMIC SOURCE"
                text="BAUMOL & BOWEN (1966) · BAUMOL AER (1967)"
                left={88}
                bottom={44}
              />
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s05: 518..638 (120f) [DESK — Dark Ink Roadmap] */}
      <Sequence from={518} durationInFrames={120}>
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
          <AliveHold seed={34}>
            <SafeKicker label="SPOT IT EVERYWHERE" tone="red" top={112} />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 265,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 32,
              }}
            >
              {[
                { tag: "COLLEGE BILL · 1980→2026", val: "+1,283.8%", sub: "13.8× · CUUR0000SEEB01" },
                { tag: "HOSPITAL & CARE · 1980→2026", val: "+692.0%", sub: "7.9× · CUUR0000SAM" },
                { tag: "YOUR PAYCHECK", val: "Shared Pool", sub: "Why barbers cost 4.45×" },
              ].map((item, i) => (
                <div
                  key={item.tag}
                  style={{
                    backgroundColor: i === 2 ? NBE_COLORS.red : "rgba(255,255,255,0.06)",
                    border: `3px solid ${i === 2 ? "#FFFFFF" : NBE_COLORS.red}`,
                    padding: "44px 36px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: 1.8,
                      color: i === 2 ? "#FFFFFF" : "rgba(255,255,255,0.75)",
                    }}
                  >
                    {item.tag}
                  </div>
                  <div
                    style={{
                      marginTop: 22,
                      fontFamily: NBE_FONTS.serif,
                      fontSize: 66,
                      fontWeight: 800,
                      color: "#FFFFFF",
                      lineHeight: 1.0,
                    }}
                  >
                    {item.val}
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: i === 2 ? "#FFFFFF" : NBE_COLORS.red,
                    }}
                  >
                    {item.sub}
                  </div>
                  <svg
                    width={180}
                    height={42}
                    viewBox="0 0 180 42"
                    style={{ marginTop: 22 }}
                    aria-hidden
                  >
                    {i === 0 && (
                      <path
                        d="M 8 36 Q 82 32, 128 20 T 172 6"
                        fill="none"
                        stroke={NBE_COLORS.red}
                        strokeWidth={4}
                        strokeLinecap="round"
                      />
                    )}
                    {i === 1 && (
                      <path
                        d="M 8 36 L 52 31 L 96 24 L 138 14 L 172 7"
                        fill="none"
                        stroke={NBE_COLORS.red}
                        strokeWidth={4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {i === 2 && (
                      <>
                        <circle cx={28} cy={21} r={10} fill="none" stroke="#FFFFFF" strokeWidth={3.5} />
                        <circle cx={152} cy={21} r={10} fill="none" stroke="#FFFFFF" strokeWidth={3.5} />
                        <line x1={44} y1={16} x2={136} y2={16} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="6 5" />
                        <polygon points="138,16 128,11 128,21" fill="#FFFFFF" />
                        <line x1={136} y1={26} x2={44} y2={26} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="6 5" />
                        <polygon points="42,26 52,21 52,31" fill="#FFFFFF" />
                      </>
                    )}
                  </svg>
                </div>
              ))}
            </div>
            <ContrastPenTag
              text="Up next → Mozart's 1787 String Quartet"
              left={88}
              bottom={108}
              tone="red"
              fontSize={46}
              startFrame={20}
            />
            <SourceBadge tag="UP NEXT" text="CH 02 · THE MOZART TRAP" right={88} bottom={44} dark />
          </AliveHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

const SFX_CUES = buildBeatSfx(CH01.beats, [
  { frame: 18, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 115, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 22 },
  { frame: 230, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.26, durationFrames: 34 },
  { frame: 335, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 22 },
  { frame: 445, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: 575, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: 680, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
  { frame: B2.startFrame + 132, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  { frame: B2.startFrame + 372, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 22 },
  { frame: B2.startFrame + 526, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 22 },
  { frame: B2.startFrame + 676, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.24, durationFrames: 32 },
  { frame: B2.startFrame + 816, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
  // 478x punchline sub drop right after 0.5s silence dip (B3 + 114..129)
  { frame: B3.startFrame + 131, src: "audio/sfx/sub_drop.wav", volume: 0.52, durationFrames: 52 },
  { frame: B3.startFrame + 268, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.28, durationFrames: 22 },
  { frame: B3.startFrame + 418, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.4, durationFrames: 28 },
  { frame: B3.startFrame + 518, src: "audio/sfx/chapter_sting.wav", volume: 0.3, durationFrames: 44 },
]);

export const Ep06Ch01ColdOpen: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
    <CinemaAudioBedNBE
      voSrc={CH01.voSrc}
      bgmSrc={CH01.bgmSrc}
      totalFrames={CH01.durationFrames}
      sfxCues={SFX_CUES}
      silenceDips={[
        {
          startFrame: B3.startFrame + 114,
          endFrame: B3.startFrame + 129,
          fadeFrames: 4,
        },
      ]}
      bgmIntroVol={0.21}
      bgmUnderVoVol={0.11}
      bgmOutroVol={0.19}
    />
    <Sequence from={B1.startFrame} durationInFrames={B1.durationFrames}>
      <Beat1ColdStore />
    </Sequence>
    <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
      <Beat2ReceiptFlip />
    </Sequence>
    <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
      <Beat3HookGap />
    </Sequence>
  </AbsoluteFill>
);
