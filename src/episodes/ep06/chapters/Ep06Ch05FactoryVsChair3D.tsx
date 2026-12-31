import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { BaumolSplitDiorama } from "../../../components/nbe/BaumolSplitDiorama";
import {
  antiFreezeMotion,
  ContrastPenTag,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep06Ui";
import { buildBeatSfx, getBeat, getEp06Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp06Chapter("ch05");
const B1 = getBeat(CH05, "diorama_intro");
const B2 = getBeat(CH05, "donut_shift");
const B3 = getBeat(CH05, "headline_inflation_beat");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch05:
 * B1: S1[1](75) + S1[3](127) + S1[4](84) = 286
 * B2: S2[0](108) + S2[5](105) + S2[7](75) = 288
 * B3: S3[0](132) + S3[6](131) = 263
 * Total = 837f (31.1% of 2694f).
 */
export const brollDurationFrames = 837;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/**
 * EP06 Chapter 5 — Factory vs. Chair in Bright Studio 3D (2694f / 89.8s).
 * Beats: diorama_intro (847f), donut_shift (925f), headline_inflation_beat (922f).
 */
export const Ep06Ch05FactoryVsChair3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 8, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 38 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 6, src: "audio/sfx/paper_snap.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[7].startFrame + 6, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.34, durationFrames: 22 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[2].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 6, src: "audio/sfx/short_riser.wav", volume: 0.24, durationFrames: 28 },
    { frame: B2.startFrame + S2[8].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.32, durationFrames: 36 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 16, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 812, endFrame: 828, fadeFrames: 5 }, // Before "stagnant sector"
          { startFrame: 1044, endFrame: 1060, fadeFrames: 5 }, // Before "Barely eight percent"
          { startFrame: 2446, endFrame: 2462, fadeFrames: 5 }, // Before "77 out of 118 months"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diorama_intro (847f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <BaumolSplitDiorama
              mode="factory_vs_chair"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · TWO-SPEED ECONOMY"
              subtitle="Progressive TV Factory vs. Stagnant Barber Chair"
              startFrame={0}
              sweepDurationFrames={S1[0].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="CHAPTER 05 · FACTORY VS. CHAIR (3D)" tone="red" left={88} top={112} />
          <SourceBadge
            tag="BAUMOL MECHANISM"
            text="Shared labor market pulls wages from TV factory → barbershop chair"
            right={88}
            bottom={44}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_08_factory_line.mp4"
          mode="split"
          side="left"
          startFrom={0}
          kicker="1980 FACTORIES"
          markerNote="Huge crews. Heavy glass."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={501}>
              <SafeKicker label="BEFORE AUTOMATION" tone="ink" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="1980 TELEVISION ASSEMBLY" sub="Heavy glass CRTs · Massive shipping volume" accent="light" width={780}>
                  CRT ERA
                </HeroMetricCard>
              </div>
              <SourceBadge tag="PROGRESSIVE SECTOR" text="Prime target for robotics & scale" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="drop-up">
            <MotionHold seed={502}>
              <SafeKicker label="HEAVY GLASS CATHODE-RAY TUBES" tone="ink" top={112} />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep06/vintage_tv_cutout.png"
                backgroundWord="CRT"
                backgroundWordColor={NBE_COLORS.ink}
                cutoutWidth={560}
                rotationDeg={-3}
                startFrame={0}
              />
              <SourceBadge tag="1980 BENCHMARK" text="Bulky wood cabinets · Small 25-inch screens · No remote" right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_07_factory_robot.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="ROBOTICS & PRECISION GLASS FABS" tone="red" top={112} />
          <ContrastPenTag text="Machines multiplied every worker." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_08_factory_line.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="GLOBAL CONTAINER NETWORKS" top={112} />
          <ContrastPenTag text="Fewer factory hands. More screens." left={88} bottom={96} fontSize={52} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="punch-zoom">
            <MotionHold seed={505}>
              <SafeKicker label="GLOBAL SCALE ABUNDANCE" tone="red" top={112} />
              <CutoutStage
                mode="stack-multiply"
                cutoutSrc="media/ep06/flatscreen_tv_cutout.png"
                stackCount={4}
                multiplierBadge="4K SCALE"
                cutoutWidth={560}
                startFrame={0}
              />
              <SourceBadge tag="BLS TV INDEX" text="-99.1% quality-adjusted price (1980 → 2026)" left={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <BaumolSplitDiorama
              mode="factory_vs_chair"
              width={1680}
              height={740}
              title="WHERE DID WORKERS & SAVED DOLLARS GO?"
              subtitle="Displaced factory labor + household TV savings flow right"
              startFrame={-60}
              sweepDurationFrames={240}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="SHARED WAGE PULL · IN MOTION" tone="red" left={88} top={112} />
          <SourceBadge tag="LABOR FLOW" text="Productivity gains lift economy-wide wages" right={88} bottom={44} />
        </AbsoluteFill>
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
            <MotionHold seed={507}>
              <SafeKicker label="THE UNEXPECTED DESTINATION" tone="ink" top={112} />
              <div style={{ position: "absolute", left: 100, top: 260 }}>
                <HeroMetricCard tag="WORKERS & DOLLARS FLOWED" sub="Straight into human-touch services" accent="ink" width={1020}>
                  STAGNANT SECTOR
                </HeroMetricCard>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 1180,
                  top: 230,
                  width: 640,
                  height: 500,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  boxShadow: "0 24px 48px rgba(17,17,17,0.34)",
                  padding: "22px 26px",
                }}
              >
                <svg width={580} height={448} viewBox="0 0 580 448" style={{ display: "block" }}>
                  <text x={0} y={22} fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill={NBE_COLORS.muted} letterSpacing={1.4}>
                    LABOR &amp; SPENDING FLOW ARCHIVE
                  </text>
                  <rect x={8} y={176} width={154} height={96} fill={NBE_COLORS.ink} />
                  <text x={85} y={218} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill="#FFFFFF">
                    FACTORY
                  </text>
                  <text x={85} y={242} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={700} fill="#FFFFFF">
                    SURPLUS
                  </text>
                  {[
                    { label: "HEALTHCARE", y: 62 },
                    { label: "EDUCATION", y: 162 },
                    { label: "CHILDCARE", y: 262 },
                    { label: "PERSONAL CARE", y: 362 },
                  ].map((item) => (
                    <g key={item.label}>
                      <path
                        d={`M 162 224 C 228 224, 224 ${item.y + 34}, 284 ${item.y + 34}`}
                        fill="none"
                        stroke={NBE_COLORS.red}
                        strokeWidth={4.5}
                      />
                      <polygon points={`294,${item.y + 34} 276,${item.y + 25} 276,${item.y + 43}`} fill={NBE_COLORS.red} />
                      <rect x={298} y={item.y} width={270} height={68} fill="#FFFFFF" stroke={NBE_COLORS.ink} strokeWidth={3.5} />
                      <text x={433} y={item.y + 41} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={17} fontWeight={800} fill={NBE_COLORS.ink}>
                        {item.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
              <SourceBadge dark tag="BAUMOL EFFECT" text="Healthcare · Education · Childcare · Personal Care" left={100} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: donut_shift (925f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_05_salon_styling.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="70-YEAR U.S. WORKFORCE SHIFT" top={112} />
          <ContrastPenTag text="Seven decades of labor migration." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="desk-settle">
              <MotionHold seed={521}>
                <SafeKicker label="1953 U.S. EMPLOYMENT SHARE" tone="red" top={112} />
                <MarkerDonutChart
                  title="1953 U.S. Workforce Mix"
                  subtitle="Cato Institute / BLS historical manufacturing series"
                  slices={[
                    { label: "Manufacturing", value: 32, displayValue: "~32%", isRed: true },
                    { label: "Other Sectors", value: 68, displayValue: "~68%" },
                  ]}
                  centerLabel="32%"
                  centerSub="1953 MFG"
                  startFrame={2}
                  x={120}
                  y={192}
                  width={940}
                  height={650}
                  seed={531}
                />
                <div style={{ position: "absolute", left: 1140, top: 300 }}>
                  <HeroMetricCard tag="TODAY'S PREVIEW" sub="Modern manufacturing share of jobs" accent="ink" width={660}>
                    ~8%
                  </HeroMetricCard>
                </div>
                <SourceBadge tag="CATO / BLS" text="~32% (1953) → ~8% (modern) manufacturing share" left={120} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="drop-up">
            <MotionHold seed={522}>
              <SafeKicker label="TERTIARIZATION · 1953 VS. MODERN" tone="red" top={112} />
              <MarkerSplitBar
                title="1953 U.S. Workforce (Factory Peak Era)"
                subtitle="Historical manufacturing share of total U.S. jobs"
                segments={[
                  { label: "Manufacturing", value: 32, displayValue: "~32%" },
                  { label: "Services & Other", value: 68, displayValue: "~68%" },
                ]}
                startFrame={0}
                x={140}
                y={220}
                width={1640}
                seed={537}
              />
              <MarkerSplitBar
                title="Modern U.S. Workforce (Service Economy)"
                subtitle="Automation shrinks factory headcount share by ~75%"
                segments={[
                  { label: "Mfg.", value: 8, displayValue: "~8%" },
                  { label: "Services & Other", value: 92, displayValue: "~92%", isRed: true },
                ]}
                startFrame={8}
                x={140}
                y={525}
                width={1640}
                seed={543}
              />
              <SourceBadge tag="CATO / BLS" text="Historical manufacturing employment share fell by ~75%" right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <BaumolSplitDiorama
              mode="workforce_shift"
              width={1680}
              height={740}
              title="WORKFORCE SHIFT · 1953 → MODERN"
              subtitle="Progressive factories shrink headcount; services absorb ~92%"
              startFrame={0}
              sweepDurationFrames={S2[3].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="BRIGHT STUDIO 3D · WORKFORCE MIGRATION" tone="red" left={88} top={112} />
          <SourceBadge tag="CATO / BLS" text="1953 Mfg ~32% vs Modern Mfg ~8% · Services ~92%" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[4].durationFrames} entry="desk-settle">
            <MotionHold seed={524}>
              <SafeKicker label="EMPIRICAL PROOF · WILLIAM NORDHAUS" tone="ink" top={112} />
              <EvidenceHighlightCard
                sourceHeader="BROOKINGS PAPERS ON ECONOMIC ACTIVITY · 2002 / 2008"
                filingMeta="William D. Nordhaus — 'Productivity Growth and the New Economy'"
                excerptLines={[
                  {
                    text: "Empirical formalization of the Baumol Effect:",
                    highlightPhrase: "the Baumol Effect",
                    highlightColor: "red",
                    highlightFrame: 10,
                  },
                  {
                    text: "slow-productivity services absorb rising nominal GDP shares over time.",
                    highlightPhrase: "rising nominal GDP shares",
                    highlightColor: "red",
                    highlightFrame: 24,
                  },
                ]}
                marginNote="Data backs the theory!"
                x={190}
                y={220}
                width={1540}
                seed={551}
              />
              <SourceBadge tag="BROOKINGS 2002" text="Nordhaus empirically tested Baumol across U.S. industries" right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_08_factory_line.mp4"
          mode="split"
          side="right"
          startFrom={0}
          kicker="EFFICIENCY PARADOX"
          markerNote="Shrinking slice."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={525}>
              <SafeKicker label="GOODS SHARE SHRINKS" tone="ink" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="MFG SHARE OF WORKFORCE" sub="Wild efficiency shrinks factory headcount share" accent="light" width={780}>
                  <RedPenWrap mode="underline" startFrame={10} durationFrames={14} strokeWidth={6}>
                    32% → 8%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <SourceBadge tag="CATO / BLS" text="Same dynamic shrinks goods share of household budget" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <BaumolSplitDiorama
              mode="workforce_shift"
              width={1680}
              height={740}
              title="THE STRUCTURAL MIGRATION"
              subtitle="Healthcare · Education · Childcare · Care"
              startFrame={-50}
              sweepDurationFrames={220}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="SERVICES ABSORB U.S. WORKFORCE" tone="red" left={88} top={112} />
          <SourceBadge tag="NORDHAUS (2002)" text="High-productivity goods shrink; labor-heavy services swell" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_05_salon_styling.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="HUMAN-TOUCH SERVICES" tone="red" top={112} />
          <ContrastPenTag text="Healthcare · Childcare · Personal Care." left={88} bottom={96} fontSize={48} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[8].durationFrames} entry="whip-left">
              <MotionHold seed={528}>
                <SafeKicker label="THE BAUMOL FEEDBACK LOOP" tone="ink" top={112} />
                <MarkerFlowDiagram
                  title="Every Decade, Services Soak Up More"
                  subtitle="Nordhaus empirical formalization of unbalanced growth"
                  layout="horizontal"
                  nodes={[
                    { id: "fact", label: "TV FACTORY", sub: "Fewer hands needed" },
                    { id: "free", label: "WORKERS + $", sub: "Freed by automation" },
                    { id: "svc", label: "HUMAN SERVICES", sub: "Rising GDP share", isRed: true },
                  ]}
                  edges={[
                    { from: "fact", to: "free", label: "Efficiency" },
                    { from: "free", to: "svc", label: "Flows in", isRed: true },
                  ]}
                  startFrame={2}
                  x={120}
                  y={196}
                  width={1680}
                  height={640}
                  seed={561}
                />
                <SourceBadge tag="BAUMOL / NORDHAUS" text="Higher productivity in goods expands nominal share of stagnant services" left={120} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: headline_inflation_beat (922f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_05_salon_styling.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="WHY HAIRCUTS BEAT HEADLINE CPI" tone="red" top={112} />
          <ContrastPenTag text="Quietly outpacing inflation." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="desk-settle">
            <MotionHold seed={541}>
              <SafeKicker label="DEDICATED BLS HAIRCUTS INDEX" tone="ink" top={112} />
              <ThermalReceipt
                header="HAIRCUTS CPI"
                subHeader="BLS CUUR0000SEGC01 // DEC 1997 = 100"
                items={[
                  { label: "DEC 1997 LAUNCH", price: "100.00", sublabel: "$20.00 haircut baseline" },
                  { label: "2026 YTD INDEX", price: "227.39", sublabel: "+127.38% cumulative" },
                  { label: "2026 EQUIVALENT", price: "$45.48", sublabel: "$20 in 1997 → $45.48" },
                  { label: "NOV 2026 READING", price: "231.81", sublabel: "+4.3% YoY vs Nov 2025" },
                ]}
                footer="SOURCE: BLS CUUR0000SEGC01"
                highlightIndex={1}
                highlightStartFrame={12}
                circleIndex={2}
                circleStartFrame={20}
                framesPerLine={6}
                x={160}
                y={202}
                width={820}
                rotationDeg={-1.2}
              />
              <RedPenNote text="Still rising +4.3% YoY!" x={1080} y={390} startFrame={22} fontSize={56} rotationDeg={-2.5} maxWidth={680} />
              <SourceBadge tag="BLS CUUR0000SEGC01" text="Nov 2026: 231.811 (+13.8% vs Nov 2023's 203.676)" right={88} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[2].durationFrames} entry="drop-up">
            <MotionHold seed={542}>
              <SafeKicker label="COMPOUNDING PACE · 1997 → 2026" tone="red" top={112} />
              <MarkerChart
                title="Annualized Inflation Rate (%/yr)"
                subtitle="BLS CUUR0000SEGC01 vs. Overall CPI-U All Items"
                data={[
                  { label: "All Items CPI", value: 2.55, displayValue: "2.55%/yr" },
                  { label: "Haircuts Index", value: 2.87, displayValue: "2.87%/yr", isRed: true },
                ]}
                maxValue={3.4}
                x={300}
                y={196}
                width={1320}
                height={660}
                seed={571}
              />
              <SourceBadge tag="BLS 1997–2026" text="+0.32 pts/yr compounds into a wide 29-year gap" left={300} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S3[3].durationFrames} entry="punch-zoom">
            <MotionHold seed={543}>
              <SafeKicker label="1997 → 2026 YTD CUMULATIVE" tone="red" top={112} />
              <div style={{ position: "absolute", left: 110, top: 266 }}>
                <HeroMetricCard tag="HAIRCUTS & PERSONAL CARE" sub="$20 in 1997 → $45.48 in 2026 YTD" accent="light" width={960}>
                  <RedPenWrap mode="circle" startFrame={12} durationFrames={14} padX={22} padY={10}>
                    +127.4%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <ThermalReceipt
                header="BLS HAIRCUT INDEX"
                subHeader="CUUR0000SEGC01 · DEC 1997 = 100"
                items={[
                  { label: "Dec 1997 Base", price: "$20.00" },
                  { label: "2026 YTD Index", price: "227.385" },
                  { label: "2026 Equivalent", price: "$45.48" },
                ]}
                circleIndex={2}
                circleStartFrame={24}
                highlightIndex={2}
                highlightStartFrame={18}
                footer="BLS CPI-U HAIRCUTS SERIES"
                x={1150}
                y={210}
                width={630}
                framesPerLine={8}
                rotationDeg={2.2}
              />
              <SourceBadge dark tag="BLS CUUR0000SEGC01" text="2026 YTD index: 227.385 (Dec 1997 = 100)" left={110} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="desk-settle">
            <MotionHold seed={544}>
              <SafeKicker label="LAST 10 YEARS · OCT 2016 – OCT 2026" tone="red" top={112} />
              <MarkerChart
                title="10-Year Cumulative Rise (%)"
                subtitle="Haircuts vs. Headline CPI-U (Oct 2016 – Oct 2026)"
                data={[
                  { label: "Overall CPI-U", value: 39.6, displayValue: "+39.6%" },
                  { label: "Haircuts", value: 48.6, displayValue: "+48.6%", isRed: true },
                ]}
                x={300}
                y={196}
                width={1320}
                height={660}
                seed={581}
              />
              <SourceBadge tag="BLS / 10-YR STUDY" text="Dec 10, 2026 analysis · +9.0 percentage point spread" left={300} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S3[5].durationFrames} entry="whip-left">
              <MotionHold seed={545}>
                <SafeKicker label="10-YEAR MONTHLY BEAT RATE" tone="red" top={112} />
                <MarkerSplitBar
                  title="Haircuts Beat Headline CPI in 77 of 118 Months"
                  subtitle="Oct 2016 – Oct 2026 · 2.87%/yr vs 2.55%/yr long-run pace"
                  segments={[
                    { label: "77 Months: Haircuts Beat CPI (65.3%)", value: 77, displayValue: "77 MOS", isRed: true },
                    { label: "41 Months: At or Below", value: 41, displayValue: "41 MOS", isRed: false },
                  ]}
                  startFrame={2}
                  x={120}
                  y={258}
                  width={1680}
                  height={400}
                  seed={591}
                />
                <RedPenNote text="Nearly 2 out of every 3 months!" x={1080} y={690} startFrame={22} fontSize={48} rotationDeg={-2} maxWidth={680} />
                <SourceBadge tag="DATA NOTE" text="118 measured months (Oct 2025 uncollected due to federal appropriations lapse)" left={120} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_05_salon_styling.mp4"
          mode="split"
          side="left"
          startFrom={0}
          kicker="NOT A SPIKE"
          markerNote="It's structural."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={546}>
              <SafeKicker label="MODERN SERVICE ECONOMY" tone="red" left={68} top={112} />
              <ForensicStamp
                topLabel="BLS 1997–2026 AUDIT"
                text="STRUCTURAL TILT"
                subLabel="77 / 118 MONTHS ABOVE CPI"
                startFrame={8}
                x={86}
                y={330}
                width={780}
                rotationDeg={-4}
                color={NBE_COLORS.red}
              />
              <SourceBadge tag="BAUMOL 1967" text="Cumulative · Persistent · Built into service math" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
