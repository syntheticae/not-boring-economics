import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { RedPenWrap } from "../../../components/nbe/RedPen";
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
import { PriceTagFlipCompare } from "../../../components/nbe/PriceTagFlipCompare";
import { buildBeatSfx, getBeat, getEp06Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp06Chapter("ch07");
const B1 = getBeat(CH07, "ai_future");
const B2 = getBeat(CH07, "callback_flip");
const B3 = getBeat(CH07, "ep07_tease");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations in ch07:
 * B1: S1[0](113) + S1[1](104) + S1[4](86) + S1[6](104) = 407
 * B2: S2[0](95) + S2[4](103) + S2[6](79) = 277
 * Total = 684f (35.0% of 1953f). Note: broll_02_barber_cut.mp4 <= 210f every use, startFrom={0}.
 */
export const brollDurationFrames = 684;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

/**
 * EP06 Chapter 7 — AI Shock, 478× Callback Flip & EP07 Tease (1953f / 65.1s).
 * Beats: ai_future (872f), callback_flip (854f), ep07_tease (227f).
 */
export const Ep06Ch07VerdictAndAI: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: 8, src: "audio/sfx/voltage_hum.wav", volume: 0.16, durationFrames: 36 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 26 },
    { frame: B1.startFrame + S1[3].startFrame + 8, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.32, durationFrames: 24 },
    { frame: B1.startFrame + S1[7].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.36, durationFrames: 20 },
    { frame: B2.startFrame + S2[3].startFrame + 8, src: "audio/sfx/seismic_impact.wav", volume: 0.4, durationFrames: 28 },
    { frame: B2.startFrame + S2[5].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[6].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 34 },
    { frame: B2.startFrame + S2[7].startFrame + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.36, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 10, src: "audio/sfx/chapter_sting.wav", volume: 0.32, durationFrames: 45 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 314, endFrame: 330, fadeFrames: 5 }, // Before "ultimate progressive-sector shock"
          { startFrame: 1165, endFrame: 1181, fadeFrames: 5 }, // Before "478-fold spread"
          { startFrame: 1699, endFrame: 1715, fadeFrames: 5 }, // Before "got faster"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: ai_future (872f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_09_circuit_pcb.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="CHAPTER 07 · AI & THE FINAL VERDICT" tone="red" top={112} />
          <ContrastPenTag text="What AI means for your next haircut." left={88} bottom={96} fontSize={48} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_07_factory_robot.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="CODING · LOGISTICS · DRAFTING" top={112} />
          <ContrastPenTag text="Massively faster copyable work." left={88} bottom={96} fontSize={52} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.red,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="punch-zoom">
            <MotionHold seed={702}>
              <SafeKicker label="ECONOMIC CLASSIFICATION" tone="ink" top={112} />
              <div style={{ position: "absolute", left: 100, top: 266 }}>
                <HeroMetricCard tag="ARTIFICIAL INTELLIGENCE = BAUMOL ON STEROIDS" sub="The ultimate progressive-sector shock" accent="ink" width={1020}>
                  PROGRESSIVE SHOCK
                </HeroMetricCard>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 1190,
                  top: 230,
                  width: 630,
                  height: 490,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  boxShadow: "0 24px 48px rgba(17,17,17,0.34)",
                  padding: "24px 28px",
                }}
              >
                <svg width={570} height={436} viewBox="0 0 570 436" style={{ display: "block" }}>
                  <text x={0} y={22} fontFamily={NBE_FONTS.mono} fontSize={14} fontWeight={800} fill={NBE_COLORS.muted} letterSpacing={1.4}>
                    MARGINAL COST CURVE · AI ERA
                  </text>
                  <line x1={48} y1={60} x2={48} y2={368} stroke={NBE_COLORS.ink} strokeWidth={3} />
                  <line x1={48} y1={368} x2={548} y2={368} stroke={NBE_COLORS.ink} strokeWidth={3} />
                  <line x1={48} y1={124} x2={540} y2={116} stroke={NBE_COLORS.red} strokeWidth={7} strokeLinecap="round" />
                  <text x={538} y={98} textAnchor="end" fontFamily={NBE_FONTS.mono} fontSize={16} fontWeight={800} fill={NBE_COLORS.red}>
                    HUMAN-MINUTE FLOOR (FLAT)
                  </text>
                  <path d="M 60 120 Q 170 300 540 352" fill="none" stroke={NBE_COLORS.ink} strokeWidth={7} strokeLinecap="round" />
                  <circle cx={540} cy={352} r={9} fill={NBE_COLORS.ink} />
                  <text x={534} y={328} textAnchor="end" fontFamily={NBE_FONTS.mono} fontSize={15} fontWeight={800} fill={NBE_COLORS.ink}>
                    CODE / COMPUTE / AI → $0
                  </text>
                  <text x={298} y={410} textAnchor="middle" fontFamily={NBE_FONTS.mono} fontSize={13} fontWeight={700} fill={NBE_COLORS.muted}>
                    TIME &amp; AUTOMATION SCALE →
                  </text>
                </svg>
              </div>
              <SourceBadge dark tag="BAUMOL 1967 → 2026" text="Every breakthrough accelerates the fast sector further" left={100} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[3].durationFrames} entry="drop-up">
            <MotionHold seed={703}>
              <SafeKicker label="COPYABLE OUTPUT VS. SCARCITY" tone="ink" top={112} />
              <MarkerFlowDiagram
                title="Marginal Cost Driven Toward Zero"
                subtitle="What AI agents automate in milliseconds"
                layout="horizontal"
                nodes={[
                  { id: "ai", label: "AI AGENTS", sub: "Code & logistics" },
                  { id: "draft", label: "DRAFTS & SHEETS", sub: "Emails & analysis" },
                  { id: "zero", label: "COST → $0", sub: "Infinite copies", isRed: true },
                ]}
                edges={[
                  { from: "ai", to: "draft", label: "Generate" },
                  { from: "draft", to: "zero", label: "Marginal cost", isRed: true },
                ]}
                startFrame={2}
                x={120}
                y={196}
                width={1680}
                height={640}
                seed={711}
              />
              <SourceBadge tag="MECHANISM" text="Software makes every reproducible output radically cheaper" left={120} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_09_circuit_pcb.mp4"
          mode="split"
          side="right"
          startFrom={0}
          kicker="DIGITAL OUTPUT"
          markerNote="Copies cost pennies."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={704}>
              <SafeKicker label="ZERO MARGINAL COST" tone="red" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="CODE · SPREADSHEETS · EMAILS" sub="Pushed down toward near-zero marginal cost" accent="red" width={780}>
                  → $0
                </HeroMetricCard>
              </div>
              <SourceBadge tag="PROGRESSIVE SECTOR" text="Infinite duplication · Instant distribution" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="punch-zoom">
            <MotionHold seed={705}>
              <SafeKicker label="THE STAGNANT FRONTIER" tone="red" top={112} />
              <div style={{ position: "absolute", left: 100, top: 266 }}>
                <HeroMetricCard tag="PHYSICAL PRESENCE & ACCOUNTABILITY" sub="What can AI NOT automate away?" accent="light" width={1020}>
                  <RedPenWrap mode="underline" color={NBE_COLORS.red} startFrame={10} durationFrames={14} strokeWidth={7}>
                    HUMAN MINUTES
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep06/barber_shears_cutout.png"
                x={1230}
                y={195}
                width={520}
                rotationDeg={-7}
                startFrame={6}
              />
              <SourceBadge dark tag="NON-TRADABLE SERVICES" text="Still bound by real physical time and human trust" left={100} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        {/* broll_02_barber_cut.mp4 is 7.0s (210f); 104f <= 210f w/ startFrom={0} */}
        <SplitFootageDesk
          src="media/ep06/broll/broll_02_barber_cut.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="STEEL CLIPPERS · HOSPITAL BEDSIDE" tone="red" top={112} />
          <ContrastPenTag text="AI can't stand behind this chair." left={88} bottom={96} fontSize={50} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[7].durationFrames} entry="desk-settle">
              <MotionHold seed={707}>
                <SafeKicker label="SCARCE PHYSICAL ACCOUNTABILITY" tone="ink" top={112} />
                <CutoutStage
                  mode="z-depth-sandwich"
                  cutoutSrc="media/ep06/barber_shears_cutout.png"
                  backgroundWord="HUMAN"
                  backgroundWordColor={NBE_COLORS.red}
                  cutoutWidth={540}
                  rotationDeg={-6}
                  startFrame={0}
                />
                <SourceBadge tag="IRREPLACEABLE" text="Barber chair · Patient bedside · Toddlers · Classroom accountability" right={88} bottom={48} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: callback_flip (854f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep06/broll/broll_07_factory_robot.mp4"
          mode="split"
          side="left"
          startFrom={0}
          kicker="FINAL AUDIT"
          markerNote="One last look."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={720}>
              <SafeKicker label="TWO OFFICIAL BLS TAGS" tone="ink" left={68} top={112} />
              <div style={{ position: "absolute", left: 68, top: 268 }}>
                <HeroMetricCard tag="1980 → 2026 YTD" sub="Flip back to our opening receipt one final time" accent="ink" width={780}>
                  478×
                </HeroMetricCard>
              </div>
              <SourceBadge tag="BLS CPI-U" text="CUUR0000SERA01 vs CUUR0000SEGC" left={68} bottom={48} />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="desk-settle">
              <MotionHold seed={721}>
                <SafeKicker label="CALLBACK · TWO OFFICIAL BLS PRICE TAGS" tone="red" top={112} />
                <div style={{ position: "absolute", left: 300, top: 224 }}>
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
                    sourceLabel="BLS CPI-U · 1980–2026"
                    startFrame={2}
                    width={1320}
                    playSfx={true}
                  />
                </div>
                <SourceBadge tag="TRACK 2 VERIFIED" text="TV quality index -99.1% vs Personal Care +345% (1980–2026)" left={88} bottom={44} />
              </MotionHold>
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="punch-zoom">
            <MotionHold seed={722}>
              <CutoutStage
                mode="peel-reveal"
                cutoutSrc="media/ep06/vintage_tv_cutout.png"
                hiddenCutoutSrc="media/ep06/flatscreen_tv_cutout.png"
                revealFrame={16}
                cutoutWidth={470}
                x={88}
                y={180}
                width={860}
                height={680}
              />
              <div style={{ position: "absolute", left: 1020, top: 320 }}>
                <HeroMetricCard
                  tag="EXACT RELATIVE SPREAD (1980 → 2026)"
                  sub="4.45012 ÷ 0.0093146 = 477.76× ≈ 478×"
                  accent="red"
                  width={780}
                >
                  478×
                </HeroMetricCard>
              </div>
            </MotionHold>
          </MultiAngleShotDirector>
          <SafeKicker label="478-FOLD DIVERGENCE · 1980 → 2026" tone="ink" left={88} top={112} />
          <SourceBadge tag="EXACT MATH" text="4.45012 ÷ 0.0093146 = 477.76× ≈ 478×" right={88} bottom={44} />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.red,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="punch-zoom">
            <MotionHold seed={723}>
              <SafeKicker label="THE CORE RULE OF BAUMOL ECONOMICS" tone="ink" top={112} />
              <PhotoCutout
                src="media/ep06/flatscreen_tv_cutout.png"
                x={72}
                y={310}
                width={320}
                rotationDeg={-5}
                startFrame={4}
              />
              <div style={{ position: "absolute", left: 440, top: 260 }}>
                <HeroMetricCard tag="RELATIVE SPREAD · 1980 → 2026" sub="Cheaper copyable goods = pricier scarce human minutes" accent="ink" width={1040}>
                  <RedPenWrap mode="circle" color={NBE_COLORS.red} startFrame={10} durationFrames={14} padX={22} padY={10}>
                    478×
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <PhotoCutout
                src="media/ep06/barber_shears_cutout.png"
                x={1535}
                y={230}
                width={300}
                rotationDeg={9}
                startFrame={8}
              />
              <SourceBadge dark tag="BLS CPI-U" text="Machines copy code & glass — humans supply minutes" left={440} bottom={56} />
            </MotionHold>
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        {/* broll_02_barber_cut.mp4 is 7.0s (210f); 103f <= 210f w/ startFrom={0} */}
        <SplitFootageDesk
          src="media/ep06/broll/broll_02_barber_cut.mp4"
          mode="fullbleed"
          startFrom={0}
        >
          <SafeKicker label="SCARCE HUMAN MINUTES" tone="red" top={112} />
          <ContrastPenTag text="More valuable every decade." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="desk-settle">
            <MotionHold seed={725}>
              <SafeKicker label="EDITORIAL DISCLOSURE" tone="ink" top={112} />
              <ForensicStamp
                topLabel="DISCLOSURE · TRACK 2 ECONOMICS"
                text="EDUCATIONAL ANALYSIS · NOT FINANCIAL ADVICE"
                subLabel="NEVER STOCK, TAX, OR INVESTMENT ADVICE"
                startFrame={6}
                x={260}
                y={290}
                width={1400}
                rotationDeg={-3}
                color={NBE_COLORS.red}
              />
              <SourceBadge tag="POLICY" text="Pure economic explanation backed by BLS & academic sources" left={260} bottom={48} />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        {/* broll_02_barber_cut.mp4 is 7.0s (210f); 79f <= 210f w/ startFrom={0} */}
        <SplitFootageDesk
          src="media/ep06/broll/broll_02_barber_cut.mp4"
          mode="split"
          side="right"
          startFrom={0}
          kicker="$45 RECEIPT"
          markerNote="Illustrative ticket."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <MotionHold seed={726}>
              <SafeKicker label="ILLUSTRATIVE $45 HAIRCUT RECEIPT" tone="red" left={68} top={112} />
              <ThermalReceipt
                header="BARBERSHOP TICKET"
                subHeader="ILLUSTRATIVE BREAKDOWN · NOT AUDITED"
                items={[
                  { label: "BARBER LABOR / COMM.", price: "~$22" },
                  { label: "CHAIR RENT / LEASE", price: "~$10" },
                  { label: "UTILITIES / INS. / POS", price: "~$6" },
                  { label: "SUPPLIES / SANITATION", price: "~$3" },
                  { label: "OWNER MARGIN", price: "~$4" },
                ]}
                footer="TOTAL: ~$45 (ILLUSTRATIVE)"
                highlightIndex={0}
                highlightStartFrame={10}
                framesPerLine={4}
                x={78}
                y={216}
                width={790}
                rotationDeg={-1.0}
              />
            </MotionHold>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill
          style={{
            backgroundColor: NBE_COLORS.ink,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <MultiAngleShotDirector durationFrames={S2[7].durationFrames} entry="drop-up">
            <MotionHold seed={727}>
              <PhotoCutout
                src="media/ep06/flatscreen_tv_cutout.png"
                x={88}
                y={600}
                width={320}
                rotationDeg={-6}
                startFrame={2}
              />
              <PhotoCutout
                src="media/ep06/barber_shears_cutout.png"
                x={1520}
                y={580}
                width={290}
                rotationDeg={9}
                startFrame={6}
              />
              <div
                style={{
                  position: "absolute",
                  left: 160,
                  right: 160,
                  top: 268,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 62,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.78)",
                    lineHeight: 1.14,
                  }}
                >
                  Not because the chair got worse.
                </div>
                <div
                  style={{
                    marginTop: 28,
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 80,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 1.04,
                    letterSpacing: -2,
                  }}
                >
                  Because the rest of the world{" "}
                  <RedPenWrap mode="underline" color={NBE_COLORS.red} startFrame={16} durationFrames={16} strokeWidth={8}>
                    got faster.
                  </RedPenWrap>
                </div>
                <div
                  style={{
                    marginTop: 34,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 24,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: 1.6,
                    color: "#FFFFFF",
                    backgroundColor: "rgba(255,255,255,0.08)",
                    border: `2px solid ${NBE_COLORS.red}`,
                    padding: "12px 26px",
                  }}
                >
                  <span>TV: −99.1%</span>
                  <span style={{ color: NBE_COLORS.red }}>÷</span>
                  <span>HAIRCUT: +345%</span>
                  <span style={{ color: NBE_COLORS.red }}>=</span>
                  <span style={{ color: NBE_COLORS.red }}>478× GAP</span>
                </div>
              </div>
            </MotionHold>
          </MultiAngleShotDirector>
          <SafeKicker label="EPISODE 06 TAKEAWAY" tone="red" left={88} top={112} />
          <SourceBadge dark tag="BAUMOL'S COST DISEASE" text="Not Boring Economics · Episode 06" left={470} bottom={52} />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: ep07_tease (227f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill
            style={{
              backgroundColor: NBE_COLORS.ink,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          >
            <MultiAngleShotDirector durationFrames={S3[0].durationFrames} entry="punch-zoom">
              <MotionHold seed={740}>
                <div
                  style={{
                    position: "absolute",
                    left: 112,
                    width: 1180,
                    top: 236,
                    backgroundColor: NBE_COLORS.red,
                    border: "5px solid #FFFFFF",
                    padding: "42px 52px",
                    boxShadow: "0 26px 56px rgba(0,0,0,0.48)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 19,
                      fontWeight: 800,
                      letterSpacing: 3.0,
                      color: "rgba(255,255,255,0.92)",
                    }}
                  >
                    NEXT EPISODE · MONETARY HISTORY
                  </div>
                  <div
                    style={{
                      marginTop: 16,
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 68,
                      fontWeight: 700,
                      lineHeight: 0.99,
                      letterSpacing: 1.0,
                      color: "#FFFFFF",
                    }}
                  >
                    NEXT: 6 MONTHS WITHOUT BANKS — IRELAND&apos;S PUB CURRENCY
                  </div>
                  <div
                    style={{
                      marginTop: 20,
                      fontFamily: NBE_FONTS.hand,
                      fontSize: 44,
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    When every bank shut its doors — pubs became the clearinghouse.
                  </div>
                </div>
                {/* Tactile archival clearinghouse stub receipt prop */}
                <div
                  style={{
                    position: "absolute",
                    right: 112,
                    top: 248,
                    width: 440,
                    transform: "rotate(2.8deg)",
                    boxShadow: "0 26px 52px rgba(0,0,0,0.52)",
                  }}
                >
                  <div
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `4px solid ${NBE_COLORS.ink}`,
                      borderTop: `12px solid ${NBE_COLORS.red}`,
                      padding: "28px 30px",
                      fontFamily: NBE_FONTS.mono,
                      color: NBE_COLORS.ink,
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.red }}>
                      ILLUSTRATIVE LEDGER STUB
                    </div>
                    <div style={{ marginTop: 8, fontSize: 26, fontWeight: 800, letterSpacing: 0.8 }}>
                      DUBLIN PUB TAB
                    </div>
                    <div style={{ fontSize: 15, color: NBE_COLORS.muted, marginTop: 2 }}>
                      MAY – NOV 1970 · BANK STRIKE
                    </div>
                    <div style={{ borderTop: "2px dashed rgba(17,17,17,0.3)", margin: "18px 0" }} />
                    {[
                      ["Banks Open", "0 DAYS"],
                      ["Checks Cleared", "LOCAL PUB"],
                      ["Trust Ledger", "BARTENDER"],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: 16,
                          fontWeight: 700,
                          padding: "8px 0",
                          borderBottom: "1px dashed rgba(17,17,17,0.18)",
                        }}
                      >
                        <span>{k}</span>
                        <span style={{ color: NBE_COLORS.red }}>{v}</span>
                      </div>
                    ))}
                    <div
                      style={{
                        marginTop: 20,
                        textAlign: "center",
                        fontFamily: NBE_FONTS.hand,
                        fontSize: 34,
                        fontWeight: 700,
                        color: NBE_COLORS.ink,
                      }}
                    >
                      IOU accepted here →
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 112,
                    right: 112,
                    top: 834,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "2px dashed rgba(255,255,255,0.28)",
                    paddingTop: 22,
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: 2.0,
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  <span>TRACK 2 ARCHIVE · CENTRAL BANK OF IRELAND (1970)</span>
                  <span style={{ color: "#FFFFFF", backgroundColor: NBE_COLORS.red, padding: "6px 14px" }}>
                    EPISODE 07 · COMING NEXT
                  </span>
                </div>
              </MotionHold>
            </MultiAngleShotDirector>
            <SafeKicker label="COMING NEXT · EPISODE 07" tone="red" left={88} top={112} />
            <SourceBadge dark tag="EP07 TEASE" text="Subscribe for Episode 07 · Not Boring Economics" left={112} bottom={52} />
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="desk-settle">
            <MotionHold seed={741}>
              <SafeKicker label="UP NEXT ON NOT BORING ECONOMICS" tone="red" top={112} />
              <div style={{ position: "absolute", left: 260, top: 248, width: 1400, textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: 3,
                    color: NBE_COLORS.red,
                  }}
                >
                  EPISODE 07 · ARCHIVE PREVIEW
                </div>
                <div
                  style={{
                    marginTop: 20,
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 72,
                    fontWeight: 800,
                    lineHeight: 1.04,
                    color: NBE_COLORS.ink,
                  }}
                >
                  <RedPenWrap mode="circle" startFrame={8} durationFrames={14} padX={24} padY={10}>
                    6 MONTHS
                  </RedPenWrap>{" "}
                  without banks
                </div>
                <div
                  style={{
                    marginTop: 26,
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 56,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: NBE_COLORS.ink,
                  }}
                >
                  IRELAND&apos;S PUB CURRENCY
                </div>
              </div>
              <ForensicStamp
                topLabel="END OF EPISODE 06"
                text="SOURCES IN DESCRIPTION"
                subLabel="BLS · MINNEAPOLIS FED · BAUMOL · NORDHAUS"
                startFrame={10}
                x={540}
                y={640}
                width={840}
                rotationDeg={-2}
                color={NBE_COLORS.red}
              />
            </MotionHold>
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
