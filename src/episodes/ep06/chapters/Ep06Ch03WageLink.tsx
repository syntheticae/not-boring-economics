import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  ContrastPenTag,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
  antiFreezeMotion,
} from "../components/ep06Ui";
import { buildBeatSfx, getBeat, getEp06Chapter } from "./chapterHelpers";

const CH03 = getEp06Chapter("ch03");
const B1 = getBeat(CH03, "wage_puzzle"); // 0..628 (628f)
const B2 = getBeat(CH03, "flow_pull"); // 628..1566 (938f)
const B3 = getBeat(CH03, "oews_check"); // 1566..2334 (768f)
const B4 = getBeat(CH03, "haircut_waterfall"); // 2334..3176 (842f)

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch03:
 * B1 (120 + 130) + B2 (130 + 130 + 130) + B3 (130) + B4 (130) = 900f / 3176f (28.3%).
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

const FLOW_NODES = [
  { id: "factory", label: "FACTORY OUTPUT", sub: "More goods / hour" },
  { id: "pay", label: "HIGHER PAY", sub: "Wages rise safely" },
  { id: "pool", label: "SHARED POOL", sub: "One labor market" },
  { id: "barber", label: "BARBER PAY", sub: "Shops match wages", isRed: true },
];

const FLOW_EDGES = [
  { from: "factory", to: "pay", label: "Output gain" },
  { from: "pay", to: "pool", label: "Sets floor" },
  { from: "pool", to: "barber", label: "Must match", isRed: true },
];

const ReceiptOutputBanner: React.FC<{ circleReceipt?: boolean }> = ({ circleReceipt = false }) => (
  <div
    style={{
      position: "absolute",
      left: 160,
      right: 160,
      top: 765,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 28,
      backgroundColor: NBE_COLORS.red,
      border: `4px solid ${NBE_COLORS.ink}`,
      padding: "18px 36px",
      boxShadow: "0 18px 36px rgba(17,17,17,0.22)",
    }}
  >
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12, fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,0.92)", letterSpacing: 1.5 }}>
      CONTINUING FROM STEP 4
      <svg width={34} height={18} viewBox="0 0 34 18" aria-hidden>
        <line x1={1} y1={9} x2={28} y2={9} stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
        <polyline points="21,2 30,9 21,16" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
    <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 700, color: "#FFFFFF", letterSpacing: 1.5 }}>
      {circleReceipt ? (
        <RedPenWrap mode="circle" startFrame={16} durationFrames={14} color="#FFFFFF" strokeWidth={5} padX={16} padY={5}>
          STEP 5: HIGHER RECEIPT
        </RedPenWrap>
      ) : (
        "STEP 5: HIGHER RECEIPT"
      )}
    </span>
    <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>
      (4.45× index since 1980)
    </span>
  </div>
);

// Verified BLS OEWS May 2025 hourly data (data/ep06_sources.md lines 127-130)
const OEWS_HOURLY_DATA = [
  { label: "Stylist p10", value: 13.0, displayValue: "<$13.00" },
  { label: "Barber p10", value: 13.75, displayValue: "<$13.75" },
  { label: "Stylist Med.", value: 17.21, displayValue: "$17.21" },
  { label: "Barber Med.", value: 18.37, displayValue: "$18.37", isRed: true },
  { label: "Stylist p90", value: 34.23, displayValue: ">$34.23" },
  { label: "Barber p90", value: 36.76, displayValue: ">$36.76" },
];

// Verified BLS OEWS May 2025 annual data (data/ep06_sources.md line 130)
const OEWS_ANNUAL_DATA = [
  { label: "Barbers+Stylists", value: 35880, displayValue: "$35,880", isRed: true },
  { label: "All U.S. Workers", value: 50980, displayValue: "$50,980" },
];

// Explicitly illustrative $45 haircut receipt (data/ep06_sources.md line 134)
const HAIRCUT_WATERFALL_STEPS = [
  { label: "Receipt", delta: 45, displayValue: "$45", kind: "start" as const },
  { label: "Labor", delta: -22, displayValue: "-$22", kind: "negative" as const },
  { label: "Chair Rent", delta: -10, displayValue: "-$10", kind: "negative" as const },
  { label: "Util / Fees", delta: -6, displayValue: "-$6", kind: "negative" as const },
  { label: "Supplies", delta: -3, displayValue: "-$3", kind: "negative" as const },
  { label: "Owner Margin", delta: 4, displayValue: "$4", kind: "total" as const, isRed: true },
];

// Beat 1: wage_puzzle (0..628, 628f) -> B-roll = 250f
const Beat1WagePuzzle: React.FC = () => (
  <AbsoluteFill>
    {/* s01: 0..120 (120f) [B-ROLL fullbleed] */}
    <Sequence from={0} durationInFrames={120}>
      <SplitFootageDesk
        src="media/ep06/broll/broll_04_vintage_clippers.mp4"
        mode="fullbleed"
        brightness={1.1}
        startFrom={0}
      >
        <SafeKicker label="CH 03 · THE WAGE LINK" tone="red" top={112} />
        <ContrastPenTag
          text="Here's where most people miss the punchline."
          left={88}
          bottom={118}
          tone="ink"
          fontSize={52}
          startFrame={10}
        />
        <SourceBadge tag="MECHANISM" text="GEAR #2 OF BAUMOL'S MACHINE" right={88} bottom={44} dark />
      </SplitFootageDesk>
    </Sequence>

    {/* s02: 120..250 (130f) [DESK — 1980 vs 2026 Speed Check] */}
    <Sequence from={120} durationInFrames={130}>
      <BeatTransitionWrap kind="paperTear" durationFrames={10}>
        <GraphPaperDesk>
          <AliveHold seed={71}>
            <SafeKicker label="OUTPUT PER BARBER · 1980 vs 2026" tone="ink" top={112} />
            <div style={{ position: "absolute", left: 88, top: 295 }}>
              <HeroMetricCard tag="1980 TYPICAL SPEED" sub="Same chair, same scissors, human pace" accent="light" width={580}>
                ~2 Cuts/hr
              </HeroMetricCard>
            </div>
            <PhotoCutout
              src="media/ep06/barber_shears_cutout.png"
              x={790}
              y={175}
              width={340}
              rotationDeg={-2}
              startFrame={4}
            />
            <div style={{ position: "absolute", right: 88, top: 295 }}>
              <HeroMetricCard tag="2026 TYPICAL SPEED" sub="Exact same ~30 minutes per head" accent="ink" width={580} startFrame={12}>
                ~2 Cuts/hr
              </HeroMetricCard>
            </div>
            <SourceBadge tag="PRODUCTIVITY" text="APPROXIMATELY 2 HEADS / HOUR IN BOTH ERAS" left={88} bottom={44} />
          </AliveHold>
        </GraphPaperDesk>
      </BeatTransitionWrap>
    </Sequence>

    {/* s03: 250..380 (130f) [B-ROLL split left] */}
    <Sequence from={250} durationInFrames={130}>
      <SplitFootageDesk
        src="media/ep06/broll/broll_04_vintage_clippers.mp4"
        mode="split"
        side="left"
        brightness={1.1}
        startFrom={0}
      >
        <GraphPaperDesk vignette={false}>
          <AliveHold seed={72}>
            <SafeKicker label="YET THE RECEIPT JUMPED" tone="red" left={56} top={112} />
            <div style={{ position: "absolute", left: 72, top: 300 }}>
              <HeroMetricCard
                tag="BLS PERSONAL CARE INDEX"
                sub="1980 (83.74) → 2026 YTD (372.66)"
                accent="red"
                width={760}
              >
                <AnimatedNumberRoll from={1} to={4.45} decimals={2} suffix="×" startFrame={12} durationFrames={28} />
              </HeroMetricCard>
            </div>
            <SourceBadge tag="BLS CUUR0000SEGC" text="+345.01% FROM 1980 TO 2026 YTD" left={56} bottom={44} />
          </AliveHold>
        </GraphPaperDesk>
      </SplitFootageDesk>
    </Sequence>

    {/* s04: 380..505 (125f) [DESK — Question Card] */}
    <Sequence from={380} durationInFrames={125}>
      <GraphPaperDesk>
        <AliveHold seed={73}>
          <SafeKicker label="WAIT A SECOND..." tone="ink" top={112} />
          <EvidenceHighlightCard
            sourceHeader="THE OBVIOUS QUESTION"
            filingMeta="IF OUTPUT DIDN'T CHANGE, WHY DID PRICES?"
            x={240}
            y={235}
            width={1440}
            rotationDeg={-0.8}
            startFrame={0}
            excerptLines={[
              {
                text: "Shouldn't stagnant jobs just have stagnant prices?",
                highlightPhrase: "stagnant prices?",
                highlightColor: "red",
                highlightFrame: 22,
              },
            ]}
            marginNote="No — because workers can walk across the street →"
          />
          <SourceBadge tag="LOGIC CHECK" text="NOW SNAP GEAR #2 INTO PLACE" left={88} bottom={44} />
        </AliveHold>
      </GraphPaperDesk>
    </Sequence>

    {/* s05: 505..628 (123f) [DESK — Dark Ink Stamp: Shared Labor Market] */}
    <Sequence from={505} durationInFrames={123}>
      <BeatTransitionWrap kind="redMarker" durationFrames={10}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            borderTop: `10px solid ${NBE_COLORS.red}`,
            borderBottom: `10px solid ${NBE_COLORS.red}`,
          }}
        >
          <AliveHold seed={74}>
            <SafeKicker label="SECOND GEAR · BAUMOL'S MACHINE" tone="red" top={112} />
            <ForensicStamp
              topLabel="WHY STAGNANT PRICES CLIMB"
              text="ONE LABOR MARKET"
              subLabel="FACTORIES & BARBERS COMPETE FOR THE SAME PEOPLE"
              startFrame={24}
              x={440}
              y={330}
              width={1040}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="BAUMOL (1967)" text="SHARED LABOR POOL PULLS WAGES UP" left={88} bottom={44} dark />
          </AliveHold>
        </AbsoluteFill>
      </BeatTransitionWrap>
    </Sequence>
  </AbsoluteFill>
);

// Beat 2: flow_pull (628..1566, 938f) -> B-roll = 390f
const Beat2FlowPull: React.FC = () => (
  <BeatTransitionWrap kind="deskSlide" durationFrames={11}>
    <AbsoluteFill>
      {/* s01: 0..130 (130f) [B-ROLL fullbleed — factory line] */}
      <Sequence from={0} durationInFrames={130}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_08_factory_line.mp4"
          mode="fullbleed"
          brightness={1.12}
          startFrom={0}
        >
          <SafeKicker label="PROGRESSIVE EMPLOYERS" tone="ink" top={112} />
          <ContrastPenTag
            text="Factories · Warehouses · Software firms"
            left={88}
            bottom={118}
            tone="red"
            fontSize={52}
            startFrame={10}
          />
          <SourceBadge tag="STEP 1" text="WATCH THE WAGE LOOP SPIN →" right={88} bottom={44} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s02: 130..270 (140f) [DESK — MarkerFlowDiagram 4 nodes + Step 5 banner] */}
      <Sequence from={130} durationInFrames={140}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <AliveHold seed={81}>
              <MultiAngleShotDirector durationFrames={140} entry="desk-settle" fromScale={1.0} toScale={1.024}>
                <SafeKicker label="THE SHARED-WAGE TRANSMISSION LOOP" tone="ink" top={112} />
                <MarkerFlowDiagram
                  title="How Factory Gains Raise Your Haircut"
                  subtitle="Factory Output → Higher Pay → Shared Labor Pool → Barber Pay → Higher Receipt"
                  layout="horizontal"
                  x={90}
                  y={185}
                  width={1740}
                  height={560}
                  seed={131}
                  startFrame={4}
                  nodes={FLOW_NODES}
                  edges={FLOW_EDGES}
                />
                <ReceiptOutputBanner />
                <SourceBadge tag="MECHANISM" text="BAUMOL (1967) · 5-STEP CAUSAL CHAIN" left={88} bottom={44} />
              </MultiAngleShotDirector>
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s03: 270..410 (140f) [DESK — Higher Output, Lower TV Price] */}
      <Sequence from={270} durationInFrames={140}>
        <GraphPaperDesk>
          <AliveHold seed={82}>
            <SafeKicker label="WHY FACTORIES CAN AFFORD HIGHER PAY" tone="ink" top={112} />
            <PhotoCutout
              src="media/ep06/flatscreen_tv_cutout.png"
              x={110}
              y={220}
              width={540}
              rotationDeg={-3}
              startFrame={4}
            />
            <div
              style={{
                position: "absolute",
                left: 110,
                top: 660,
                width: 540,
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                padding: "14px 18px",
                boxShadow: "0 14px 28px rgba(17,17,17,0.16)",
              }}
            >
              <svg width={500} height={112} viewBox="0 0 500 112" style={{ display: "block" }}>
                <line x1={18} y1={90} x2={215} y2={24} stroke={NBE_COLORS.ink} strokeWidth={6} strokeLinecap="round" />
                <polygon points="224,20 202,16 210,36" fill={NBE_COLORS.ink} />
                <text x={18} y={108} fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill={NBE_COLORS.ink}>
                  OUTPUT / HR ↑
                </text>
                <line x1={270} y1={26} x2={468} y2={84} stroke={NBE_COLORS.red} strokeWidth={6} strokeLinecap="round" />
                <polygon points="478,87 464,70 457,91" fill={NBE_COLORS.red} />
                <text x={270} y={108} fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill={NBE_COLORS.red}>
                  UNIT COST ↓
                </text>
              </svg>
            </div>
            <div style={{ position: "absolute", left: 740, top: 295 }}>
              <HeroMetricCard
                tag="TV PRICE INDEX (1980–2026)"
                sub="Factory output jumps → wages rise while unit cost plunges"
                accent="red"
                width={1040}
                startFrame={8}
              >
                -99.1%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="BLS CUUR0000SERA01" text="1980 → 2026 YTD TELEVISION CPI" left={110} bottom={44} />
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s04: 410..540 (130f) [B-ROLL fullbleed — vintage clippers] */}
      <Sequence from={410} durationInFrames={130}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_04_vintage_clippers.mp4"
          mode="fullbleed"
          brightness={1.1}
          startFrom={0}
        >
          <SafeKicker label="NOW CHECK THE BARBERSHOP" tone="red" top={112} />
          <div style={{ position: "absolute", left: 88, bottom: 146 }}>
            <HeroMetricCard
              tag="IF THE SHOP REFUSES TO RAISE PAY"
              sub="Workers check better hourly offers across town"
              accent="ink"
              width={700}
            >
              They Walk Out
            </HeroMetricCard>
          </div>
          <SourceBadge tag="RETENTION" text="SAME HUMAN TALENT POOL" right={88} bottom={44} dark />
        </SplitFootageDesk>
      </Sequence>

      {/* s05: 540..675 (135f) [DESK — Competing Employers Hub-and-Spoke Wage Pull] */}
      <Sequence from={540} durationInFrames={135}>
        <GraphPaperDesk>
          <AliveHold seed={83}>
            <PhotoCutout
              src="media/ep06/barber_shears_cutout.png"
              x={100}
              y={270}
              width={330}
              rotationDeg={-6}
              startFrame={4}
            />
            <div
              style={{
                position: "absolute",
                left: 112,
                top: 678,
                backgroundColor: NBE_COLORS.red,
                border: `3px solid ${NBE_COLORS.ink}`,
                padding: "10px 22px",
                fontFamily: NBE_FONTS.mono,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: 1.6,
                color: "#FFFFFF",
                boxShadow: "0 12px 24px rgba(17,17,17,0.18)",
              }}
            >
              BARBERSHOP CHAIR
            </div>
            <svg
              width={200}
              height={460}
              viewBox="0 0 200 460"
              style={{ position: "absolute", left: 430, top: 230, overflow: "visible", pointerEvents: "none" }}
              aria-hidden
            >
              {[
                { y2: 75 },
                { y2: 145 },
                { y2: 295 },
                { y2: 365 },
              ].map((ln, idx) => (
                <g key={idx}>
                  <path
                    d={`M 14 230 Q 95 ${230 + (ln.y2 - 230) * 0.45} 184 ${ln.y2}`}
                    fill="none"
                    stroke={NBE_COLORS.red}
                    strokeWidth={4}
                    strokeDasharray="10 8"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`188,${ln.y2} 172,${ln.y2 - 8} 172,${ln.y2 + 8}`}
                    fill={NBE_COLORS.red}
                  />
                </g>
              ))}
            </svg>
            <div
              style={{
                position: "absolute",
                left: 630,
                right: 88,
                top: 230,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              {[
                { title: "Warehouses", sub: "Automated logistics hubs" },
                { title: "Retail Mgmt.", sub: "Higher hourly shift leads" },
                { title: "Tech Support", sub: "Scaled software margins" },
                { title: "Clinics", sub: "Competing service roles" },
              ].map((opt) => (
                <div
                  key={opt.title}
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${NBE_COLORS.red}`,
                    padding: "32px 34px",
                    boxShadow: "0 18px 38px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink }}>
                    {opt.title}
                  </div>
                  <div style={{ marginTop: 8, fontFamily: NBE_FONTS.mono, fontSize: 19, color: NBE_COLORS.muted }}>
                    {opt.sub}
                  </div>
                </div>
              ))}
            </div>
          </AliveHold>
          <SafeKicker label="OUTSIDE OPTIONS FOR YOUNG WORKERS" tone="ink" left={88} top={112} />
          <SourceBadge
            tag="SHARED POOL"
            text="EVERY SHOP BIDS AGAINST ALTERNATIVE HOURLY CHECKS"
            left={88}
            bottom={44}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* s06: 675..805 (130f) [B-ROLL split right] */}
      <Sequence from={675} durationInFrames={130}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_08_factory_line.mp4"
          mode="split"
          side="right"
          brightness={1.1}
          startFrom={0}
        >
          <GraphPaperDesk vignette={false}>
            <AliveHold seed={84}>
              <SafeKicker label="THE RETENTION REALITY" tone="ink" left={56} top={112} />
              <div style={{ position: "absolute", left: 72, top: 295 }}>
                <HeroMetricCard
                  tag="TO KEEP A BARBER IN THE CHAIR"
                  sub="Even though scissors didn't get 1 second faster"
                  accent="red"
                  width={760}
                >
                  Pay Up
                </HeroMetricCard>
              </div>
              <ContrastPenTag
                text="Higher wage floor, same 30-min cut"
                left={72}
                bottom={148}
                tone="ink"
                fontSize={42}
                startFrame={14}
              />
              <SourceBadge tag="MECHANISM" text="OUTPUT FLAT · PAY MUST FOLLOW" left={56} bottom={44} />
            </AliveHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* s07: 805..938 (133f) [DESK — MarkerFlowDiagram Recap + Step 5 Circle] */}
      <Sequence from={805} durationInFrames={133}>
        <GraphPaperDesk>
          <AliveHold seed={85}>
            <MultiAngleShotDirector durationFrames={133} entry="desk-settle" punchAtFrame={26} punchBoost={0.03} fromScale={1.0} toScale={1.03}>
              <SafeKicker label="CLOSED-LOOP CHECK" tone="red" top={112} />
              <MarkerFlowDiagram
                title="Same Speed — Higher Price Tag"
                subtitle="Factory Output → Higher Pay → Shared Labor Pool → Barber Pay → Higher Receipt"
                layout="horizontal"
                x={90}
                y={185}
                width={1740}
                height={560}
                seed={131}
                startFrame={-20}
                nodes={FLOW_NODES}
                edges={FLOW_EDGES}
              />
              <ReceiptOutputBanner circleReceipt />
              <SourceBadge tag="NEXT" text="CHECK REAL MAY 2025 BLS WAGES →" left={88} bottom={44} />
            </MultiAngleShotDirector>
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

// Beat 3: oews_check (1566..2334, 768f) -> B-roll = 130f
const Beat3OewsCheck: React.FC = () => (
  <BeatTransitionWrap kind="paperTear" durationFrames={11}>
    <AbsoluteFill>
      {/* s01: 0..120 (120f) [DESK — BLS OEWS Header Card] */}
      <Sequence from={0} durationInFrames={120}>
        <GraphPaperDesk>
          <AliveHold seed={91}>
            <SafeKicker label="REAL PAYCHECK DATA · MAY 2025" tone="ink" top={112} />
            <EvidenceHighlightCard
              sourceHeader="U.S. BUREAU OF LABOR STATISTICS · OEWS SURVEY"
              filingMeta="OCCUPATIONAL EMPLOYMENT & WAGE STATISTICS · MAY 2025"
              x={220}
              y={230}
              width={1480}
              rotationDeg={-0.7}
              startFrame={0}
              excerptLines={[
                {
                  text: "Official U.S. median wages for barbers, hairstylists, and cosmetologists — May 2025.",
                  highlightPhrase: "May 2025.",
                  highlightColor: "red",
                  highlightFrame: 24,
                },
              ]}
              marginNote="Tips included. Pure single-axis scales →"
            />
            <SourceBadge
              tag="BLS OOH"
              text="BLS.GOV/OOH/PERSONAL-CARE-AND-SERVICE/BARBERS-HAIRSTYLISTS-AND-COSMETOLOGISTS.HTM"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s02: 120..260 (140f) [DESK — MarkerChart #1: Pure Hourly Scale ($/hr)] */}
      <Sequence from={120} durationInFrames={140}>
        <GraphPaperDesk>
          <AliveHold seed={92}>
            <MultiAngleShotDirector durationFrames={140} entry="desk-settle" fromScale={1.0} toScale={1.028}>
              <SafeKicker label="HOURLY WAGE SPECTRUM · $/HR ONLY" tone="red" top={112} />
              <MarkerChart
                title="Barber & Hairstylist Hourly Wages ($/hr)"
                subtitle="BLS OEWS May 2025 · Tips Included · Single Hourly Axis"
                x={180}
                y={195}
                width={1560}
                height={665}
                seed={41}
                startFrame={4}
                maxValue={44}
                data={OEWS_HOURLY_DATA}
              />
              <SourceBadge
                tag="BLS OEWS"
                text="MAY 2025 · BARBERS p10 <$13.75, MED $18.37, p90 >$36.76"
                left={88}
                bottom={44}
              />
            </MultiAngleShotDirector>
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s03: 260..390 (130f) [B-ROLL split left — cash dollars] */}
      <Sequence from={260} durationInFrames={130}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_11_cash_dollars.mp4"
          mode="split"
          side="left"
          brightness={1.1}
          startFrom={0}
        >
          <GraphPaperDesk vignette={false}>
            <AliveHold seed={93}>
              <SafeKicker label="U.S. BARBER MEDIAN" tone="red" left={56} top={112} />
              <div style={{ position: "absolute", left: 72, top: 295 }}>
                <HeroMetricCard
                  tag="MAY 2025 · TIPS INCLUDED"
                  sub="p10: <$13.75/hr  ·  p90: >$36.76/hr"
                  accent="red"
                  width={760}
                >
                  $18.37/hr
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BLS OEWS" text="BARBERS · MAY 2025 SURVEY" left={56} bottom={44} />
            </AliveHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* s04: 390..518 (128f) [DESK — Dual Hourly Strip] */}
      <Sequence from={390} durationInFrames={128}>
        <GraphPaperDesk>
          <AliveHold seed={94}>
            <SafeKicker label="TWO OCCUPATIONS · MAY 2025" tone="ink" top={112} />
            <div style={{ position: "absolute", left: 110, top: 215 }}>
              <HeroMetricCard
                tag="HAIRDRESSERS, STYLISTS & COSMETOLOGISTS"
                sub="Bottom 10%: <$13.00/hr  ·  Top 10%: >$34.23/hr"
                accent="light"
                width={810}
              >
                $17.21/hr
              </HeroMetricCard>
            </div>
            <div style={{ position: "absolute", right: 110, top: 215 }}>
              <HeroMetricCard
                tag="BARBERS (MEDIAN HOURLY)"
                sub="Bottom 10%: <$13.75/hr  ·  Top 10%: >$36.76/hr"
                accent="red"
                width={810}
                startFrame={10}
              >
                $18.37/hr
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 110,
                top: 615,
                width: 1700,
                height: 235,
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 18px 34px rgba(17,17,17,0.16)",
                padding: "16px 28px",
              }}
            >
              <svg width={1644} height={198} viewBox="0 0 1644 198" style={{ display: "block" }}>
                <text x={0} y={20} fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill={NBE_COLORS.muted} letterSpacing={1.4}>
                  BLS OEWS MAY 2025 · P10 → MEDIAN → P90 HOURLY RANGE ($10 TO $40/HR)
                </text>
                {[10, 15, 20, 25, 30, 35, 40].map((v) => {
                  const x = 230 + ((v - 10) / 30) * 1360;
                  return (
                    <g key={v}>
                      <line x1={x} y1={34} x2={x} y2={166} stroke="rgba(17,17,17,0.12)" strokeWidth={1.5} />
                      <text x={x} y={188} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={700} fill={NBE_COLORS.muted}>
                        ${v}
                      </text>
                    </g>
                  );
                })}
                <line
                  x1={230 + ((17.25 - 10) / 30) * 1360}
                  y1={32}
                  x2={230 + ((17.25 - 10) / 30) * 1360}
                  y2={168}
                  stroke={NBE_COLORS.red}
                  strokeWidth={2.5}
                  strokeDasharray="6 5"
                />
                <text
                  x={230 + ((17.25 - 10) / 30) * 1360 + 8}
                  y={44}
                  fontFamily={NBE_FONTS.mono}
                  fontSize={12}
                  fontWeight={800}
                  fill={NBE_COLORS.red}
                >
                  COMBINED $17.25
                </text>
                <text x={0} y={84} fontFamily={NBE_FONTS.mono} fontSize={17} fontWeight={800} fill={NBE_COLORS.ink}>
                  STYLISTS
                </text>
                <line x1={230 + ((13.0 - 10) / 30) * 1360} y1={78} x2={230 + ((34.23 - 10) / 30) * 1360} y2={78} stroke={NBE_COLORS.ink} strokeWidth={7} strokeLinecap="round" />
                <circle cx={230 + ((13.0 - 10) / 30) * 1360} cy={78} r={7} fill="#FDFDFB" stroke={NBE_COLORS.ink} strokeWidth={3} />
                <circle cx={230 + ((34.23 - 10) / 30) * 1360} cy={78} r={7} fill="#FDFDFB" stroke={NBE_COLORS.ink} strokeWidth={3} />
                <circle cx={230 + ((17.21 - 10) / 30) * 1360} cy={78} r={10} fill={NBE_COLORS.ink} />
                <text x={230 + ((13.0 - 10) / 30) * 1360} y={64} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={700} fill={NBE_COLORS.muted}>$13.00</text>
                <text x={230 + ((34.23 - 10) / 30) * 1360} y={64} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={700} fill={NBE_COLORS.muted}>$34.23</text>
                <text x={0} y={142} fontFamily={NBE_FONTS.mono} fontSize={17} fontWeight={800} fill={NBE_COLORS.red}>
                  BARBERS
                </text>
                <line x1={230 + ((13.75 - 10) / 30) * 1360} y1={136} x2={230 + ((36.76 - 10) / 30) * 1360} y2={136} stroke={NBE_COLORS.red} strokeWidth={7} strokeLinecap="round" />
                <circle cx={230 + ((13.75 - 10) / 30) * 1360} cy={136} r={7} fill="#FDFDFB" stroke={NBE_COLORS.red} strokeWidth={3} />
                <circle cx={230 + ((36.76 - 10) / 30) * 1360} cy={136} r={7} fill="#FDFDFB" stroke={NBE_COLORS.red} strokeWidth={3} />
                <circle cx={230 + ((18.37 - 10) / 30) * 1360} cy={136} r={10} fill={NBE_COLORS.red} />
                <text x={230 + ((13.75 - 10) / 30) * 1360} y={122} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={700} fill={NBE_COLORS.muted}>$13.75</text>
                <text x={230 + ((36.76 - 10) / 30) * 1360} y={122} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={700} fill={NBE_COLORS.muted}>$36.76</text>
                <text x={230 + ((18.37 - 10) / 30) * 1360} y={160} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={800} fill={NBE_COLORS.red}>$18.37</text>
              </svg>
            </div>
            <SourceBadge
              tag="BLS OEWS"
              text="COMBINED GROUP MEDIAN: $17.25/hr ($35,880/yr)"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s05: 518..648 (130f) [DESK — MarkerChart #2: Pure Annual Scale ($/yr)] */}
      <Sequence from={518} durationInFrames={130}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={11}>
          <GraphPaperDesk>
            <AliveHold seed={95}>
              <MultiAngleShotDirector durationFrames={130} entry="desk-settle" fromScale={1.0} toScale={1.028}>
                <SafeKicker label="ANNUAL PAY COMPARISON · $/YR ONLY" tone="ink" top={112} />
                <MarkerChart
                  title="Median Annual Wage: Hair Care vs All U.S. ($/yr)"
                  subtitle="BLS OEWS May 2025 · Combined Group = $17.25/hr (Single Annual Axis)"
                  x={320}
                  y={195}
                  width={1280}
                  height={665}
                  seed={73}
                  startFrame={4}
                  maxValue={62000}
                  data={OEWS_ANNUAL_DATA}
                />
                <SourceBadge
                  tag="BLS OOH"
                  text="OCCUPATION FINDER · $35,880 vs $50,980 ALL U.S. WORKERS"
                  left={88}
                  bottom={44}
                />
              </MultiAngleShotDirector>
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s06: 648..768 (120f) [DESK — Dark Ink Wage Reality Check w/ Cutout + Comparison Panel] */}
      <Sequence from={648} durationInFrames={120}>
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
          <AliveHold seed={96}>
            <PhotoCutout
              src="media/ep06/barber_shears_cutout.png"
              x={118}
              y={248}
              width={350}
              rotationDeg={-8}
              startFrame={4}
            />
            <div
              style={{
                position: "absolute",
                left: 520,
                right: 112,
                top: 230,
                backgroundColor: "rgba(255,255,255,0.05)",
                border: `4px solid ${NBE_COLORS.red}`,
                padding: "40px 48px",
                boxShadow: "0 24px 52px rgba(0,0,0,0.45)",
              }}
            >
              <div
                style={{
                  fontFamily: NBE_FONTS.serif,
                  fontSize: 56,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  color: "#FFFFFF",
                }}
              >
                Barbers aren&apos;t getting rich — they sit{" "}
                <RedPenWrap mode="underline" startFrame={22} durationFrames={14} color={NBE_COLORS.red} strokeWidth={7}>
                  $15,100 below
                </RedPenWrap>{" "}
                the U.S. median.
              </div>
              <div
                style={{
                  marginTop: 34,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.red,
                    border: "3px solid #FFFFFF",
                    padding: "22px 26px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 1.5, color: "rgba(255,255,255,0.9)" }}>
                    BARBER &amp; STYLIST MEDIAN
                  </div>
                  <div style={{ marginTop: 8, fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: "#FFFFFF" }}>
                    $35,880/yr
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "22px 26px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 700, letterSpacing: 1.5, color: NBE_COLORS.muted }}>
                    ALL U.S. WORKERS MEDIAN
                  </div>
                  <div style={{ marginTop: 8, fontFamily: NBE_FONTS.serif, fontSize: 54, fontWeight: 800, color: NBE_COLORS.ink }}>
                    $50,980/yr
                  </div>
                </div>
              </div>
              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 18,
                  color: "rgba(255,255,255,0.8)",
                }}
              >
                <span>BLS OEWS · MAY 2025</span>
                <span style={{ color: "#FFFFFF", backgroundColor: NBE_COLORS.red, padding: "6px 16px", fontWeight: 800 }}>
                  −$15,100 BELOW MEDIAN
                </span>
              </div>
            </div>
          </AliveHold>
          <SafeKicker label="WAGE REALITY CHECK" tone="red" left={88} top={112} />
          <SourceBadge tag="UP NEXT" text="ILLUSTRATIVE $45 HAIRCUT RECEIPT WATERFALL →" left={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

// Beat 4: haircut_waterfall (2334..3176, 842f) -> B-roll = 130f
const Beat4HaircutWaterfall: React.FC = () => (
  <BeatTransitionWrap kind="paperTear" durationFrames={11}>
    <AbsoluteFill>
      {/* s01: 0..130 (130f) [DESK — Illustrative $45 Haircut ThermalReceipt] */}
      <Sequence from={0} durationInFrames={130}>
        <GraphPaperDesk>
          <AliveHold seed={101}>
            <SafeKicker label="ILLUSTRATIVE $45 HAIRCUT RECEIPT" tone="red" top={112} />
            <ThermalReceipt
              header="MAIN ST. BARBERSHOP"
              subHeader="ILLUSTRATIVE $45 HAIRCUT RECEIPT"
              items={[
                { label: "Barber Labor / Comm.", price: "$22.00" },
                { label: "Chair Rent & Lease", price: "$10.00" },
                { label: "Util / Ins / POS", price: "$6.00" },
                { label: "Blades / Sanitation", price: "$3.00" },
                { label: "Owner Margin", price: "$4.00", sublabel: "What's left over" },
              ]}
              circleIndex={4}
              circleStartFrame={44}
              highlightIndex={4}
              highlightStartFrame={36}
              footer="ILLUSTRATIVE · NOT AUDITED FILING"
              x={210}
              y={188}
              width={660}
              framesPerLine={10}
              rotationDeg={-1.6}
            />
            <PhotoCutout
              src="media/ep06/barber_shears_cutout.png"
              x={1160}
              y={170}
              width={420}
              rotationDeg={5}
              startFrame={8}
            />
            <SourceBadge
              tag="ILLUSTRATIVE"
              text="SAMPLE UNIT ECONOMICS — NOT AN AUDITED FILING"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s02: 130..275 (145f) [DESK — MarkerWaterfallChart] */}
      <Sequence from={130} durationInFrames={145}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={11}>
          <GraphPaperDesk>
            <AliveHold seed={102}>
              <MultiAngleShotDirector durationFrames={145} entry="desk-settle" fromScale={1.0} toScale={1.028}>
                <SafeKicker label="ILLUSTRATIVE UNIT ECONOMICS" tone="ink" top={112} />
                <MarkerWaterfallChart
                  title="ILLUSTRATIVE $45 HAIRCUT RECEIPT"
                  subtitle="Not an audited filing · Typical neighborhood shop breakdown ($45 → $4 left)"
                  x={170}
                  y={195}
                  width={1580}
                  height={665}
                  seed={53}
                  startFrame={4}
                  steps={HAIRCUT_WATERFALL_STEPS}
                />
                <SourceBadge
                  tag="ILLUSTRATIVE"
                  text="LABOR $22 + RENT $10 + UTIL/INS/FEES $6 + SUPPLIES $3 + MARGIN $4 = $45"
                  left={88}
                  bottom={44}
                />
              </MultiAngleShotDirector>
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s03: 275..420 (145f) [DESK — Main Street Lease & Overhead] */}
      <Sequence from={275} durationInFrames={145}>
        <GraphPaperDesk>
          <AliveHold seed={103}>
            <SafeKicker label="ILLUSTRATIVE $45 HAIRCUT RECEIPT · OVERHEAD" tone="ink" top={112} />
            <div style={{ position: "absolute", left: 100, top: 210 }}>
              <HeroMetricCard
                tag="CHAIR RENT & COMMERCIAL LEASE"
                sub="Pulled up by higher-earning Main St. neighbors"
                accent="ink"
                width={820}
              >
                ~$10 / cut
              </HeroMetricCard>
            </div>
            <div style={{ position: "absolute", right: 100, top: 210 }}>
              <HeroMetricCard
                tag="UTILITIES, LIABILITY INS. & CARD FEES"
                sub="Fixed bills running every hour the lights stay on"
                accent="light"
                width={820}
                startFrame={18}
              >
                ~$6 / cut
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 100,
                top: 605,
                width: 1720,
                height: 155,
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 16px 32px rgba(17,17,17,0.16)",
                padding: "14px 24px",
              }}
            >
              <svg width={1672} height={120} viewBox="0 0 1672 120" style={{ display: "block" }}>
                <text x={0} y={20} fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={800} fill={NBE_COLORS.muted} letterSpacing={1.4}>
                  ILLUSTRATIVE $45 HAIRCUT RECEIPT — PROPORTIONAL COST STRIP (OVERHEAD = $19 OF $45)
                </text>
                <rect x={0} y={34} width={813} height={56} fill={"#DBD8D0"} stroke={NBE_COLORS.ink} strokeWidth={3} />
                <text x={406} y={68} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={NBE_COLORS.ink}>LABOR $22 (49%)</text>
                <rect x={817} y={34} width={368} height={56} fill={NBE_COLORS.ink} stroke={NBE_COLORS.ink} strokeWidth={3} />
                <text x={1001} y={68} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={"#FFFFFF"}>RENT $10</text>
                <rect x={1189} y={34} width={219} height={56} fill={NBE_COLORS.red} stroke={NBE_COLORS.ink} strokeWidth={3} />
                <text x={1298} y={68} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={"#FFFFFF"}>UTIL/FEES $6</text>
                <rect x={1412} y={34} width={107} height={56} fill={"#8A201B"} stroke={NBE_COLORS.ink} strokeWidth={3} />
                <text x={1465} y={68} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={"#FFFFFF"}>SUPPLIES $3</text>
                <rect x={1523} y={34} width={145} height={56} fill={"#FDFDFB"} stroke={NBE_COLORS.red} strokeWidth={3} />
                <text x={1595} y={68} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={NBE_COLORS.red}>+$4</text>
                <text x={1672} y={112} textAnchor="end" fontFamily={NBE_FONTS.mono} fontSize={12} fontWeight={700} fill={NBE_COLORS.muted}>
                  TOTAL COSTS = $41 · ILLUSTRATIVE OWNER MARGIN = ~$4
                </text>
              </svg>
            </div>
            <ContrastPenTag
              text="Blades, capes & sanitation take another ~$3"
              left={100}
              bottom={116}
              tone="red"
              fontSize={44}
              startFrame={46}
            />
            <SourceBadge
              tag="ILLUSTRATIVE"
              text="SAMPLE $45 HAIRCUT RECEIPT · NOT AUDITED FILING"
              left={88}
              bottom={44}
            />
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s04: 420..565 (145f) [DESK — MarkerWaterfallChart Zoom to $4 Margin] */}
      <Sequence from={420} durationInFrames={145}>
        <GraphPaperDesk>
          <AliveHold seed={104}>
            <MultiAngleShotDirector
              durationFrames={145}
              entry="desk-settle"
              fromScale={1.0}
              toScale={1.045}
              toX={-44}
            >
              <SafeKicker label="WHAT'S LEFT FOR THE OWNER?" tone="red" top={112} />
              <MarkerWaterfallChart
                title="ILLUSTRATIVE $45 HAIRCUT RECEIPT"
                subtitle="After $41 in wages, rent, bills & supplies — watch the final bar"
                x={170}
                y={195}
                width={1580}
                height={665}
                seed={53}
                startFrame={-30}
                steps={HAIRCUT_WATERFALL_STEPS}
              />
              <SourceBadge
                tag="ILLUSTRATIVE"
                text="NOT AN AUDITED FILING · $45 - $22 - $10 - $6 - $3 = $4"
                left={88}
                bottom={44}
              />
            </MultiAngleShotDirector>
          </AliveHold>
        </GraphPaperDesk>
      </Sequence>

      {/* s05: 565..712 (147f) [DESK — $4 Margin ForensicStamp after 0.5s silence dip!] */}
      <Sequence from={565} durationInFrames={147}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <AliveHold seed={105}>
              <SafeKicker label="ILLUSTRATIVE $45 HAIRCUT RECEIPT · BOTTOM LINE" tone="red" top={112} />
              <div
                style={{
                  position: "absolute",
                  left: 112,
                  top: 256,
                  width: 610,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3.5px solid ${NBE_COLORS.ink}`,
                  padding: "28px 34px",
                  boxShadow: "0 20px 42px rgba(17,17,17,0.16)",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    color: NBE_COLORS.muted,
                    borderBottom: "2px dashed rgba(17,17,17,0.28)",
                    paddingBottom: 10,
                  }}
                >
                  ILLUSTRATIVE $45 TICKET BREAKDOWN
                </div>
                {[
                  ["Haircut ticket", "$45"],
                  ["Labor & commission", "−$22"],
                  ["Chair / shop rent", "−$10"],
                  ["Utilities, ins. & card fees", "−$6"],
                  ["Shampoo & supplies", "−$3"],
                ].map(([label, amt], idx) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: NBE_FONTS.mono,
                      fontSize: idx === 0 ? 25 : 22,
                      fontWeight: idx === 0 ? 800 : 600,
                      color: NBE_COLORS.ink,
                      padding: "10px 0",
                      borderBottom: "1px dashed rgba(17,17,17,0.18)",
                    }}
                  >
                    <span>{label}</span>
                    <span>{amt}</span>
                  </div>
                ))}
                <div
                  style={{
                    marginTop: 14,
                    paddingBottom: 10,
                    borderBottom: "2px dashed rgba(17,17,17,0.28)",
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    color: NBE_COLORS.ink,
                  }}
                >
                  <span>Total costs before owner</span>
                  <span>$41</span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: NBE_COLORS.red,
                  }}
                >
                  <span>Owner margin (illustrative)</span>
                  <span>~$4</span>
                </div>
              </div>
              <ForensicStamp
                topLabel="ILLUSTRATIVE · NOT AUDITED"
                text="~$4 MARGIN"
                subLabel="NO YACHT BEHIND THE SHAMPOO SINK"
                startFrame={22}
                x={840}
                y={338}
                width={920}
                rotationDeg={-3.5}
              />
              <SourceBadge
                tag="ILLUSTRATIVE"
                text="SAMPLE $45 HAIRCUT BREAKDOWN · NOT AN SEC FILING"
                left={88}
                bottom={44}
              />
            </AliveHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* s06: 712..842 (130f) [B-ROLL fullbleed — cash dollars closer] */}
      <Sequence from={712} durationInFrames={130}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_11_cash_dollars.mp4"
          mode="fullbleed"
          brightness={1.1}
          startFrom={0}
        >
          <SafeKicker label="CHAIN REACTION COMPLETE" tone="light" top={112} />
          <ContrastPenTag
            text="Wages pull up costs → Costs push up the receipt."
            left={88}
            bottom={118}
            tone="red"
            fontSize={52}
            startFrame={10}
          />
          <SourceBadge tag="UP NEXT" text="CH 04 · THE CHART OF THE CENTURY" right={88} bottom={44} dark />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  </BeatTransitionWrap>
);

const SFX_CUES = buildBeatSfx(CH03.beats, [
  { frame: 120, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 22 },
  { frame: 250, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  { frame: 380, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: 529, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 24 },
  { frame: B2.startFrame + 130, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 22 },
  { frame: B2.startFrame + 270, src: "audio/sfx/sfx_card_slap.wav", volume: 0.28, durationFrames: 18 },
  { frame: B2.startFrame + 410, src: "audio/sfx/sfx_whoosh_tight.wav", volume: 0.28, durationFrames: 18 },
  { frame: B2.startFrame + 540, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  { frame: B2.startFrame + 805, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 22 },
  { frame: B3.startFrame + 120, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.28, durationFrames: 22 },
  { frame: B3.startFrame + 260, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.24, durationFrames: 30 },
  { frame: B3.startFrame + 518, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 22 },
  { frame: B3.startFrame + 648, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
  { frame: B4.startFrame + 130, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.28, durationFrames: 34 },
  { frame: B4.startFrame + 275, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
  // $4 owner margin punchline right after 0.5s silence dip (B4 + 566..581)
  { frame: B4.startFrame + 587, src: "audio/sfx/sub_drop.wav", volume: 0.52, durationFrames: 50 },
  { frame: B4.startFrame + 712, src: "audio/sfx/chapter_sting.wav", volume: 0.3, durationFrames: 44 },
]);

export const Ep06Ch03WageLink: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
    <CinemaAudioBedNBE
      voSrc={CH03.voSrc}
      bgmSrc={CH03.bgmSrc}
      totalFrames={CH03.durationFrames}
      sfxCues={SFX_CUES}
      silenceDips={[
        {
          startFrame: B4.startFrame + 566,
          endFrame: B4.startFrame + 581,
          fadeFrames: 4,
        },
      ]}
      bgmIntroVol={0.2}
      bgmUnderVoVol={0.11}
      bgmOutroVol={0.19}
    />
    <Sequence from={B1.startFrame} durationInFrames={B1.durationFrames}>
      <Beat1WagePuzzle />
    </Sequence>
    <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
      <Beat2FlowPull />
    </Sequence>
    <Sequence from={B3.startFrame} durationInFrames={B3.durationFrames}>
      <Beat3OewsCheck />
    </Sequence>
    <Sequence from={B4.startFrame} durationInFrames={B4.durationFrames}>
      <Beat4HaircutWaterfall />
    </Sequence>
  </AbsoluteFill>
);
