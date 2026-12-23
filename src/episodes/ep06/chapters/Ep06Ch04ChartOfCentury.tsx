import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenArrow, RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep06Ui";
import { buildBeatSfx, getBeat, getEp06Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp06Chapter("ch04");
const B1 = getBeat(CH04, "fan_chart");
const B2 = getBeat(CH04, "desk_tour");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);

/** Continuous DeskCameraCanvas segment spans inside B2 (desk_tour). */
const TOUR_PART1_DUR =
  S2[2].durationFrames +
  S2[3].durationFrames +
  S2[4].durationFrames +
  S2[5].durationFrames +
  S2[6].durationFrames;
const TOUR_PART2_DUR =
  S2[8].durationFrames + S2[9].durationFrames + S2[10].durationFrames + S2[11].durationFrames;

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch04:
 * S1[0](107) + S1[1](79) + S1[4](84) + S1[9](96) + S1[11](88) + S2[0](136) + S2[7](136) + S2[12](135) = 861f.
 */
export const brollDurationFrames = 861;

/** Keeps subtle continuous micro-drift on every card/chart hold so zero 2s window freezes. */
const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/** Archival exhibit card pinned inside DeskCameraCanvas world coordinates. */
const DeskExhibitCard: React.FC<{
  left: number;
  top: number;
  width: number;
  tag: string;
  headline: string;
  metric: string;
  sub: string;
  accent?: "light" | "red" | "ink";
  rotateDeg?: number;
}> = ({ left, top, width, tag, headline, metric, sub, accent = "light", rotateDeg = 0 }) => {
  const bg =
    accent === "red"
      ? NBE_COLORS.red
      : accent === "ink"
        ? NBE_COLORS.ink
        : NBE_COLORS.receipt;
  const fg = accent === "light" ? NBE_COLORS.ink : "#FFFFFF";
  const subFg = accent === "red" ? "rgba(255,255,255,0.92)" : accent === "ink" ? "rgba(255,255,255,0.82)" : NBE_COLORS.muted;
  const borderCol = accent === "red" ? "#FFFFFF" : accent === "ink" ? NBE_COLORS.red : NBE_COLORS.ink;
  const metricCol = accent === "red" ? "#FFFFFF" : accent === "ink" ? "#FFFFFF" : NBE_COLORS.red;

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        backgroundColor: bg,
        border: `4px solid ${borderCol}`,
        borderTop: `12px solid ${accent === "red" ? NBE_COLORS.ink : NBE_COLORS.red}`,
        padding: "28px 34px 30px 34px",
        boxShadow: "0 26px 48px rgba(17,17,17,0.18)",
        transform: `rotate(${rotateDeg}deg)`,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: 2.0,
          color: accent === "light" ? NBE_COLORS.red : "rgba(255,255,255,0.88)",
        }}
      >
        {tag}
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: NBE_FONTS.serif,
          fontSize: 34,
          fontWeight: 800,
          lineHeight: 1.08,
          color: fg,
        }}
      >
        {headline}
      </div>
      <div
        style={{
          marginTop: 16,
          fontFamily: NBE_FONTS.serif,
          fontSize: 78,
          fontWeight: 800,
          lineHeight: 0.94,
          letterSpacing: -2.2,
          color: metricCol,
        }}
      >
        {metric}
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          color: subFg,
        }}
      >
        {sub}
      </div>
    </div>
  );
};

/**
 * EP06 Chapter 4 — The Chart of the Century (3396f / 113.2s).
 * Beats: fan_chart (1498f), desk_tour (1898f).
 * Track 2 verified BLS CPI-U indices anchored at 1980 = 100.
 */
export const Ep06Ch04ChartOfCentury: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 10, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.28, durationFrames: 20 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B1.startFrame + S1[3].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[6].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.32, durationFrames: 36 },
    { frame: B1.startFrame + S1[8].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.36, durationFrames: 18 },
    { frame: B1.startFrame + S1[8].startFrame + 22, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[10].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[13].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[8].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B2.startFrame + S2[13].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.34, durationFrames: 22 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 901, endFrame: 917, fadeFrames: 5 }, // Before "cliff"
          { startFrame: 1407, endFrame: 1423, fadeFrames: 5 }, // Before "-99.1%"
          { startFrame: 3317, endFrame: 3333, fadeFrames: 5 }, // Before "two different price universes"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: fan_chart (1498f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="CHAPTER 04 · THE CHART OF THE CENTURY" top={112} />
          <ContrastPenTag text="46 years of official BLS data." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_09_circuit_pcb.mp4"
          mode="split"
          side="left"
          startFrom={0}
          kicker="1980 → 2026"
          markerNote="One starting line."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={401}>
              <SafeKicker label="COMMON INDEX ANCHOR" tone="ink" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="BASELINE YEAR · 1980" sub="Every category starts right at 100" accent="light" width={780}>
                  <RedPenWrap mode="circle" startFrame={10} durationFrames={14} padX={20} padY={10}>
                    100
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BLS CPI-U" text="1980 = 100 indexed basis (through 2026 YTD)" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="desk-settle">
              <MotionHold seed={402}>
                <SafeKicker label="HEADLINE INFLATION BENCHMARK · 1980 = 100" tone="ink" top={112} />
                <MarkerLineChart
                  title="Overall Consumer Prices (CPI-U All Items)"
                  subtitle="BLS CUUR0000SA0 · Indexed to 1980 = 100 (verified annual averages)"
                  series={[
                    {
                      name: "Headline CPI-U",
                      isRed: false,
                      points: [
                        { label: "1980", value: 100, displayValue: "100" },
                        { label: "1990", value: 158.6, displayValue: "159" },
                        { label: "2000", value: 209.0, displayValue: "209" },
                        { label: "2010", value: 264.7, displayValue: "265" },
                        { label: "2020", value: 314.1, displayValue: "314" },
                        { label: "2026", value: 407.8, displayValue: "408" },
                      ],
                    },
                  ]}
                  startFrame={4}
                  x={140}
                  y={192}
                  width={1640}
                  height={690}
                  seed={411}
                />
                <SourceBadge tag="BLS CPI-U" text="CUUR0000SA0: 82.4 (1980) → 336.04 (2026 YTD)" left={140} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="punch-zoom">
            <MotionHold seed={403}>
              <SafeKicker label="THE LINE EVERYBODY ARGUES ABOUT" tone="red" top={112} />
              <div style={{ position: "absolute", left: 110, top: 270 }}>
                <HeroMetricCard tag="HEADLINE CPI-U · 1980 → 2026 YTD" sub="From index 82.4 → 336.04 (4.08× overall prices)" accent="light" width={920}>
                  <RedPenWrap mode="underline" startFrame={12} durationFrames={14} strokeWidth={6}>
                    +307.8%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 1100,
                  top: 240,
                  width: 700,
                  height: 470,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.red}`,
                  boxShadow: "0 24px 48px rgba(0,0,0,0.4)",
                  padding: "24px 28px",
                }}
              >
                <svg width={640} height={416} viewBox="0 0 640 416" style={{ display: "block" }}>
                  <text x={0} y={22} fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={NBE_COLORS.muted} letterSpacing={1.5}>
                    BLS ALL-ITEMS CPI-U (1982–84 = 100)
                  </text>
                  {[100, 200, 300].map((v) => {
                    const y = 345 - ((v - 50) / 310) * 260;
                    return (
                      <g key={v}>
                        <line x1={54} y1={y} x2={606} y2={y} stroke="rgba(17,17,17,0.14)" strokeWidth={1.5} />
                        <text x={44} y={y + 5} textAnchor="end" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={700} fill={NBE_COLORS.muted}>{v}</text>
                      </g>
                    );
                  })}
                  <path d="M 78 318 L 198 258 L 318 206 L 438 158 L 542 128 L 598 106" fill="none" stroke={NBE_COLORS.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx={78} cy={318} r={10} fill={NBE_COLORS.ink} />
                  <circle cx={598} cy={106} r={11} fill={NBE_COLORS.red} stroke="#FFFFFF" strokeWidth={3} />
                  <text x={78} y={380} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={NBE_COLORS.ink}>1980</text>
                  <text x={78} y={294} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={16} fontWeight={800} fill={NBE_COLORS.ink}>82.4</text>
                  <text x={598} y={380} textAnchor="end" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={NBE_COLORS.red}>2026 YTD</text>
                  <text x={598} y={80} textAnchor="end" fontFamily={NBE_FONTS.mono} fontSize={18} fontWeight={800} fill={NBE_COLORS.red}>336.04 (4.08×)</text>
                  <line x1={78} y1={352} x2={606} y2={352} stroke={NBE_COLORS.ink} strokeWidth={2.5} />
                </svg>
              </div>
              <SourceBadge dark tag="MINNEAPOLIS FED / BLS" text="4.08× cumulative CPI-U (1980 avg 82.4 → 2026 YTD 336.04)" left={110} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          mode="split"
          side="right"
          startFrom={0}
          kicker="OVERALL CPI"
          markerNote="4.08× since 1980."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={404}>
              <SafeKicker label="CUMULATIVE MULTIPLIER" tone="red" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="1980 INDEX 82.4 → 336.04" sub="Overall U.S. consumer basket" accent="red" width={780}>
                  <AnimatedNumberRoll from={1} to={4.08} decimals={2} suffix="×" startFrame={2} durationFrames={18} />
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BLS CPI-U" text="2026 latest YoY release: 3.7% (Nov 2026)" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="drop-up">
              <MotionHold seed={405}>
                <SafeKicker label="PERSONAL CARE HUGS ABOVE HEADLINE CPI" tone="red" top={112} />
                <MarkerLineChart
                  title="Personal Care Services vs. Headline CPI-U"
                  subtitle="Indexed to 1980 = 100 · BLS CUUR0000SEGC vs. CUUR0000SA0"
                  fillGapBetweenFirstTwo={true}
                  series={[
                    {
                      name: "Personal Care (+345%)",
                      isRed: true,
                      points: [
                        { label: "1980", value: 100, displayValue: "100" },
                        { label: "1990", value: 158.6 },
                        { label: "2000", value: 212.7, displayValue: "213" },
                        { label: "2010", value: 274.2, displayValue: "274" },
                        { label: "2020", value: 338.1, displayValue: "338" },
                        { label: "2026", value: 445.0, displayValue: "445" },
                      ],
                    },
                    {
                      name: "Headline CPI-U (+308%)",
                      isRed: false,
                      points: [
                        { label: "1980", value: 100 },
                        { label: "1990", value: 158.6 },
                        { label: "2000", value: 209.0 },
                        { label: "2010", value: 264.7 },
                        { label: "2020", value: 314.1 },
                        { label: "2026", value: 407.8 },
                      ],
                    },
                  ]}
                  annotation={{ pointIndex: 4, seriesIndex: 0, text: "Always rides above CPI!" }}
                  startFrame={2}
                  x={140}
                  y={192}
                  width={1640}
                  height={690}
                  seed={421}
                />
                <SourceBadge tag="BLS CUUR0000SEGC" text="2026 index: Personal Care 445.0 vs Headline CPI-U 407.8" left={140} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[6].durationFrames} entry="desk-settle">
            <MotionHold seed={406}>
              <SafeKicker label="STRETCHING BACK TO 1952" tone="ink" top={112} />
              <ThermalReceipt
                header="PERSONAL CARE CPI"
                subHeader="BLS CUUR0000SEGC // 1952 → 2026"
                items={[
                  { label: "1952 BILL EQUIVALENT", price: "$20.00", sublabel: "Long-run baseline" },
                  { label: "1980 → 2026 CHANGE", price: "+345.0%", sublabel: "Index 83.742 → 372.662" },
                  { label: "1952 → 2026 CHANGE", price: "+1,459%", sublabel: "74 years of compounding" },
                  { label: "2026 EQUIVALENT", price: "$311.85", sublabel: "$20 in 1952 → $311.85" },
                ]}
                footer="SOURCE: BLS PERSONAL CARE SERVICES"
                highlightIndex={2}
                highlightStartFrame={10}
                circleIndex={3}
                circleStartFrame={18}
                framesPerLine={6}
                x={140}
                y={204}
                width={790}
                rotationDeg={-1.4}
              />
              <div style={{ position: "absolute", left: 1030, top: 290 }}>
                <HeroMetricCard tag="74-YEAR CLIMB (1952–2026)" sub="Personal care services never stopped marching up" accent="red" width={750}>
                  +1,459%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BLS CPI-U" text="1952–2026: +1,459.26% ($20 → $311.85)" right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.red,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S1[7].durationFrames} entry="punch-zoom">
            <MotionHold seed={407}>
              <SafeKicker label="74 YEARS OF HUMAN MINUTES" tone="ink" top={112} />
              <div style={{ position: "absolute", left: 110, top: 266 }}>
                <HeroMetricCard tag="1952 → 2026 PERSONAL CARE" sub="Exact same scissors, exact same 30-minute chair" accent="ink" width={1020}>
                  $20 → $312
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep06/barber_shears_cutout.png"
                x={1220}
                y={195}
                width={520}
                rotationDeg={8}
                startFrame={6}
              />
              <SourceBadge dark tag="BLS CUUR0000SEGC" text="Exact 2026 equivalent: $311.85" left={110} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[8].durationFrames} entry="whip-left">
              <MotionHold seed={408}>
                <SafeKicker label="THE SIGNATURE DIVERGENCE · 1980 = 100" tone="red" top={112} />
                <MarkerLineChart
                  title="Haircuts vs. Televisions (1980 = 100)"
                  subtitle="478× relative spread · BLS Personal Care vs. Televisions CPI"
                  fillGapBetweenFirstTwo={true}
                  series={[
                    {
                      name: "Personal Care (+345%)",
                      isRed: true,
                      points: [
                        { label: "1980", value: 100, displayValue: "100" },
                        { label: "1990", value: 158.6, displayValue: "159" },
                        { label: "2000", value: 212.7, displayValue: "213" },
                        { label: "2010", value: 274.2, displayValue: "274" },
                        { label: "2020", value: 338.1, displayValue: "338" },
                        { label: "2026", value: 445.0, displayValue: "445" },
                      ],
                    },
                    {
                      name: "Televisions (-99.1%)",
                      isRed: false,
                      points: [
                        { label: "1980", value: 100 },
                        { label: "1990", value: 71.3, displayValue: "71" },
                        { label: "2000", value: 47.7, displayValue: "48" },
                        { label: "2010", value: 7.6, displayValue: "7.6" },
                        { label: "2020", value: 1.3, displayValue: "1.3" },
                        { label: "2026", value: 0.93, displayValue: "0.93" },
                      ],
                    },
                  ]}
                  annotation={{ pointIndex: 3, seriesIndex: 1, text: "Flat-screen cliff!" }}
                  startFrame={2}
                  x={120}
                  y={192}
                  width={1680}
                  height={690}
                  seed={431}
                />
                <SourceBadge tag="HEADLINE CPI-U REF" text="All Items 2026 index = 407.8 (+308%) · Ratio 4.4501 ÷ 0.00931 = 477.8× ≈ 478×" left={120} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_09_circuit_pcb.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="THE FLAT-SCREEN AVALANCHE" tone="red" top={112} />
          <ContrastPenTag text="-29% (1990) → -52% (2000)." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[10].startFrame} durationInFrames={S1[10].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[10].durationFrames} entry="drop-up">
            <MotionHold seed={410}>
              <SafeKicker label="STEEPEST SINGLE-YEAR TV DROPS" tone="red" top={112} />
              <MarkerChart
                title="Peak Annual Television Price Plunges"
                subtitle="Magnitude of YoY decline · BLS CUUR0000SERA01 (quality-adjusted)"
                data={[
                  { label: "2007 Drop", value: 24.11, displayValue: "-24.1%" },
                  { label: "2009 Drop", value: 24.17, displayValue: "-24.2%" },
                  { label: "2010 Drop", value: 24.71, displayValue: "-24.7%", isRed: true },
                ]}
                x={260}
                y={196}
                width={1400}
                height={660}
                seed={441}
              />
              <SourceBadge tag="BLS CUUR0000SERA01" text="Three brutal flat-screen years: ~24–25% deflation per year" left={260} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[11].startFrame} durationInFrames={S1[11].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_09_circuit_pcb.mp4"
          mode="split"
          side="left"
          startFrom={0}
          kicker="2010 RECORD"
          markerNote="One quarter vanished."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={411}>
              <SafeKicker label="SINGLE-YEAR CLIFF" tone="red" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="2010 TV INDEX DROP" sub="2010 annual avg: 777.21 (-92.4% vs 1980)" accent="red" width={780}>
                  -24.7%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BLS CPI-U" text="In a single calendar year — flat panels scaled globally" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[12].startFrame} durationInFrames={S1[12].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[12].durationFrames} entry="desk-settle">
            <MotionHold seed={412}>
              <SafeKicker label="PANDEMIC BUMP VS. 46-YEAR TREND" tone="ink" top={112} />
              <EvidenceHighlightCard
                sourceHeader="BLS TELEVISIONS INDEX · CUUR0000SERA01"
                filingMeta="Annual Averages (rebased Dec 2024 = 100 on May 12, 2026)"
                excerptLines={[
                  {
                    text: "2021 saw a brief +5.7% supply-chain bump (133.08 → 140.68),",
                    highlightPhrase: "brief +5.7% supply-chain bump",
                    highlightColor: "red",
                    highlightFrame: 10,
                  },
                  {
                    text: "before falling -10.8% (2022), -11.3% (2023), -6.1% (2024), and -8.0% (2025).",
                    highlightPhrase: "falling -10.8% (2022), -11.3% (2023)",
                    highlightColor: "red",
                    highlightFrame: 24,
                  },
                ]}
                marginNote="Gravity resumed immediately!"
                x={190}
                y={220}
                width={1540}
                seed={451}
              />
              <SourceBadge tag="BLS REBASED SERIES" text="2026 YTD average: 94.856 (-99.07% vs 1980's 10,183.558)" right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[13].startFrame} durationInFrames={S1[13].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S1[13].durationFrames} entry="punch-zoom">
            <MotionHold seed={413}>
              <SafeKicker label="1980 → 2026 YTD · QUALITY-ADJUSTED TVs" tone="red" top={112} />
              <div style={{ position: "absolute", left: 110, top: 266 }}>
                <HeroMetricCard tag="46-YEAR TELEVISION DROP" sub="$1,000 of 1980 TV quality = $9.31 in 2026" accent="red" width={980}>
                  <RedPenWrap mode="circle" color="#FFFFFF" startFrame={12} durationFrames={14} padX={24} padY={10}>
                    -99.1%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep06/flatscreen_tv_cutout.png"
                x={1175}
                y={245}
                width={600}
                rotationDeg={-3}
                startFrame={6}
              />
              <SourceBadge dark tag="BLS CUUR0000SERA01" text="94.856 ÷ 10,183.558 = 0.00931 (-99.07%)" left={110} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: desk_tour (1898f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_01_tv_livingroom.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="ACROSS THE EVIDENCE DESK" top={112} />
          <ContrastPenTag text="Not just haircuts & TVs." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="desk-settle">
            <MotionHold seed={420}>
              <SafeKicker label="AEI · MARK J. PERRY" tone="red" top={112} />
              <EvidenceHighlightCard
                sourceHeader="AMERICAN ENTERPRISE INSTITUTE · CHART OF THE CENTURY"
                filingMeta="Mark J. Perry — Tradable Goods vs. Non-Tradable Services"
                excerptLines={[
                  {
                    text: "Globalized, factory-made goods — TVs, toys, and software —",
                    highlightPhrase: "Globalized, factory-made goods",
                    highlightColor: "red",
                    highlightFrame: 10,
                  },
                  {
                    text: "plunge in real cost while local, labor-heavy human services climb relentlessly.",
                    highlightPhrase: "labor-heavy human services climb relentlessly",
                    highlightColor: "red",
                    highlightFrame: 24,
                  },
                ]}
                marginNote="One economy. Two laws."
                x={190}
                y={220}
                width={1540}
                seed={461}
              />
              <SourceBadge tag="AEI ARCHIVE" text="aei.org/economics/chart-of-the-day-or-century-8/" right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* Continuous DeskCameraCanvas Part 1: 1980 Sears Catalog & TV Prices (S2[2..6]) */}
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={TOUR_PART1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={3600}
            worldHeight={1300}
            keyframes={[
              { frame: 0, fx: 440, fy: 500, zoom: 1.06 },
              { frame: 130, fx: 440, fy: 500, zoom: 1.09 },
              { frame: 185, fx: 1780, fy: 505, zoom: 1.24 },
              { frame: 340, fx: 1780, fy: 525, zoom: 1.26 },
              { frame: 410, fx: 3130, fy: 510, zoom: 1.08 },
              { frame: TOUR_PART1_DUR, fx: 3130, fy: 510, zoom: 1.12 },
            ]}
          >
            {/* Exhibit 1: 1980 Sears Catalog */}
            <DeskExhibitCard
              left={40}
              top={250}
              width={700}
              tag="ARCHIVAL EXHIBIT 01 · FULL STACK ECONOMICS"
              headline="1980 Sears Fall / Winter Catalog"
              metric="1,566 pp."
              sub="Print anchor for middle-class U.S. consumer prices"
              accent="ink"
              rotateDeg={-1.5}
            />
            <RedPenNote text="Flip to TVs →" x={340} y={760} startFrame={24} fontSize={54} rotationDeg={-3} />

            {/* Exhibit 2: Basic 25" Color TV w/ vintage_tv_cutout.png */}
            <Img
              src={staticFile("media/ep06/vintage_tv_cutout.png")}
              style={{
                position: "absolute",
                left: 1560,
                top: 156,
                width: 470,
                height: "auto",
                filter:
                  "drop-shadow(8px 0 0 #FDFDFB) drop-shadow(-8px 0 0 #FDFDFB) drop-shadow(0 8px 0 #FDFDFB) drop-shadow(0 -8px 0 #FDFDFB) drop-shadow(0 24px 30px rgba(17,17,17,0.22))",
                transform: "rotate(-2.5deg)",
              }}
            />
            <DeskExhibitCard
              left={1420}
              top={605}
              width={720}
              tag='EXHIBIT 02 · CHEAPEST 25" COLOR TV (NO REMOTE)'
              headline="$469.95 in 1980 dollars"
              metric="$1,917"
              sub="Real 2026 CPI-adjusted ($469.95 × 336.04 ÷ 82.4)"
              accent="red"
              rotateDeg={1.2}
            />

            {/* Exhibit 3: Deluxe 25" Console TV */}
            <DeskExhibitCard
              left={2760}
              top={250}
              width={740}
              tag='EXHIBIT 03 · DELUXE 25" CONSOLE (OAK / PINE / PECAN)'
              headline="$949.95 nominal w/ remote"
              metric="$3,874"
              sub="Real 2026 CPI-adjusted ($3,874.22 exact)"
              accent="light"
              rotateDeg={-1.1}
            />
            <RedPenArrow x1={2155} y1={680} x2={2745} y2={510} startFrame={390} curveOffset={-36} seed={471} />
            <RedPenNote text="Nearly $3,900 today!" x={2780} y={760} startFrame={420} fontSize={52} rotationDeg={-2} maxWidth={680} />
          </DeskCameraCanvas>
          <SafeKicker label="ARCHIVAL EVIDENCE DESK · 1980 SEARS CATALOG" tone="ink" top={112} />
          <SourceBadge tag="SEARS 1980" text="1,566 pp. catalog via Full Stack Economics · BLS CPI-U adjusted to 2026" left={88} bottom={44} />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_10_university_campus.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="HUMAN-SERVICE SIDE OF THE DESK" tone="red" top={112} />
          <ContrastPenTag text="Now look at services." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      {/* Continuous DeskCameraCanvas Part 2: Wider Baumol Cluster (S2[8..11]) */}
      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={TOUR_PART2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={3800}
            worldHeight={1200}
            keyframes={[
              { frame: 0, fx: 530, fy: 520, zoom: 1.07 },
              { frame: 115, fx: 530, fy: 520, zoom: 1.1 },
              { frame: 165, fx: 1410, fy: 520, zoom: 1.07 },
              { frame: 270, fx: 1410, fy: 520, zoom: 1.1 },
              { frame: 315, fx: 2310, fy: 520, zoom: 1.06 },
              { frame: 410, fx: 2310, fy: 520, zoom: 1.09 },
              { frame: 450, fx: 3220, fy: 520, zoom: 1.08 },
              { frame: TOUR_PART2_DUR, fx: 3220, fy: 520, zoom: 1.12 },
            ]}
          >
            <DeskExhibitCard
              left={140}
              top={270}
              width={780}
              tag="BLS CUUR0000SEEB01 · 1980 → 2026 YTD"
              headline="College Tuition & Fees"
              metric="+1,284%"
              sub="Index 70.833 → 980.168 (13.8× higher)"
              accent="red"
              rotateDeg={-1.6}
            />
            <DeskExhibitCard
              left={1020}
              top={270}
              width={780}
              tag="BLS CUUR0000SAM · 1980 → 2026 YTD"
              headline="Medical Care"
              metric="+692%"
              sub="Index 74.875 → 593.025 (7.9× higher)"
              accent="ink"
              rotateDeg={1.2}
            />
            <DeskExhibitCard
              left={1900}
              top={270}
              width={820}
              tag="BLS HOSPITAL (1996–26) & DAY CARE (1990–26)"
              headline="Hospital +358% · Day Care"
              metric="+300%"
              sub="Hospital: 100 → 458.3 (+5.21%/yr) · Day Care: +300.35%"
              accent="light"
              rotateDeg={-1.2}
            />
            <DeskExhibitCard
              left={2840}
              top={270}
              width={760}
              tag="BLS CUUR0000SERE01 · 1978 → 2026 YTD"
              headline="Toys (Factory-Made Goods)"
              metric="-62%"
              sub="$20 in 1978 → $7.66 today (-61.69% exact)"
              accent="ink"
              rotateDeg={1.6}
            />
            <RedPenNote text="Same currency. Opposite cliff!" x={2860} y={760} startFrame={440} fontSize={48} rotationDeg={-2} maxWidth={700} />
          </DeskCameraCanvas>
          <SafeKicker label="THE WIDER BAUMOL DIVERGENCE CLUSTER" tone="red" top={112} />
          <SourceBadge tag="BLS CPI-U" text="Tuition +1,284% · Medical +692% · Hospital +358% · Day Care +300% · Toys -62%" left={88} bottom={44} />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[12].startFrame} durationInFrames={S2[12].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_10_university_campus.mp4"
          mode="split"
          side="right"
          startFrom={0}
          kicker="SAME COUNTRY"
          markerNote="Same Federal Reserve."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={426}>
              <SafeKicker label="ONE CURRENCY · TWO SPEEDS" tone="ink" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 245, display: "flex", flexDirection: "column", gap: 24 }}>
                <HeroMetricCard tag="TRADABLE GOODS · 1978–2026" sub="Toys (-62%) & TVs (-99.1% since 1980)" accent="light" width={780}>
                  FALLING
                </HeroMetricCard>
                <HeroMetricCard tag="HUMAN SERVICES · 1980–2026" sub="Tuition (+1,284%) · Medical (+692%) · Care (+345%)" accent="red" width={780} startFrame={8}>
                  SURGING
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BLS CPI-U" text="Verified Track 2 archive (1978–2026)" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[13].startFrame} durationInFrames={S2[13].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.red,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S2[13].durationFrames} entry="punch-zoom">
            <MotionHold seed={427}>
              <SafeKicker label="CHART OF THE CENTURY VERDICT" tone="ink" top={112} />
              <PhotoCutout
                src="media/ep06/flatscreen_tv_cutout.png"
                x={76}
                y={310}
                width={320}
                rotationDeg={-6}
                startFrame={4}
              />
              <div style={{ position: "absolute", left: 440, top: 260 }}>
                <HeroMetricCard tag="SAME DOLLAR · SAME CENTRAL BANK" sub="Two completely different price universes" accent="ink" width={1040}>
                  <RedPenWrap mode="underline" color={NBE_COLORS.red} startFrame={10} durationFrames={14} strokeWidth={7}>
                    TWO UNIVERSES
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep06/barber_shears_cutout.png"
                x={1530}
                y={230}
                width={300}
                rotationDeg={10}
                startFrame={8}
              />
              <SourceBadge dark tag="TRACK 2 VERIFIED" text="Next: Put TV factories & barber chairs side by side in 3D" left={440} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
