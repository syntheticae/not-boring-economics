import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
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
} from "../components/ep13Ui";
import { buildBeatSfx, getBeat, getEp13Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp13Chapter("ch03");
const B1 = getBeat(CH03, "guardia_paradox");
const B2 = getBeat(CH03, "budget_erosion_math");
const B3 = getBeat(CH03, "fse_cleanup");

const S1 = sliceSubShots(B1, 145); // [123, 123, 123, 123, 123, 123]
const S2 = sliceSubShots(B2, 145); // [135, 135, 135, 135, 135, 135, 134]
const S3 = sliceSubShots(B3, 145); // [131, 131, 131, 131, 130, 130, 130]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](123) + S1[4](123) = 246
 * B2: S2[0](135) + S2[4](135) = 270
 * B3: S3[0](131) + S3[4](130) = 261
 * Total = 777f (29.9% of 2596f).
 */
export const brollDurationFrames = 777;

export const Ep13Ch03TheFiscalTrap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.28, durationFrames: 24 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[5].startFrame + 8, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 22 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 715, endFrame: 733, fadeFrames: 5 },
          { startFrame: 1659, endFrame: 1677, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: guardia_paradox (0..738) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_07_desk_policy.mp4"
            mode="fullbleed"
            kicker="MAY 1993 · BRASÍLIA FINANCE MINISTRY"
            markerNote="Fourth finance minister in eight months: Fernando Henrique Cardoso."
          />
          <ContrastPenTag text="No midnight decree — audit the federal budget first!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames + S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={312}>
            <SafeKicker label="THE PLANO REAL ARCHITECT TEAM · 1993" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="FINANCE MINISTRY ROSTER"
              subHeader="BRASÍLIA · NO-SURPRISE POLICY TEAM"
              items={[
                { label: "Fernando Henrique Cardoso", price: "MINISTER" },
                { label: "Edmar Bacha", price: "FISCAL AUDIT" },
                { label: "Persio Arida & Lara Resende", price: "URV DESIGN" },
                { label: "Gustavo Franco & Pedro Malan", price: "FX & BCB" },
              ]}
              circleIndex={1}
              circleStartFrame={18}
              footer="BEFORE ONE BANKNOTE: FIX THE TICKING BUDGET BOMB"
              x={460}
              y={180}
              width={1000}
              rotationDeg={-0.8}
            />
            <SourceBadge tag="EDMAR BACHA (2025)" text="Antecedents of the Real Plan — IEPE/CdG Archive" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={314}>
            <SafeKicker label="THE FISCAL OPTICAL ILLUSION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1020 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                REPORTED OPERATIONAL DEFICIT VS TRUE AUTHORIZED BUDGET
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18, marginBottom: 34 }}>
                <RedPenWrap mode="circle" startFrame={8} padX={20} padY={12} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>&lt; 2%</span>
                </RedPenWrap>{" "}
                ON PAPER
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper }}>
                Yet Congress authorized a hidden 9% of GDP gap!
              </div>
            </div>
            <ForensicStamp
              topLabel="TIME BOMB"
              text="GUARDIA EFFECT"
              subLabel="Inflation hid the deficit"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_08_minimal_desk.mp4"
          mode="split"
          side="left"
          kicker="EDUARDO GUARDIA'S DISCOVERY"
          markerNote="Inflation was secretly balancing Brazil's books in reverse."
        >
          <SafeKicker label="THE REVERSE TANZI EFFECT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="HIDDEN DEFICIT HOLE" sub="26% Spending vs 17% Tax Revenue" accent="ink" width={500}>
              9% GDP
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Wait — how did the Treasury stay afloat?!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={316}>
            <SafeKicker label="THE TWO-SPEED BUDGET TRICK" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="BRAZIL TREASURY ASYMMETRY"
              subHeader="WHY INFLATION BALANCED THE BOOKS"
              items={[
                { label: "Tax Revenues (UFIR Daily)", price: "INDEXED DAILY" },
                { label: "Ministry Budgets (CR$)", price: "FIXED NOMINAL" },
                { label: "Treasury Delay in Paying", price: "MONTHS LATE" },
                { label: "Real Spending Melted", price: "~40% HAIRCUT!" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="INFLATION ERODED ~40% OF AUTHORIZED REAL SPENDING"
              x={480}
              y={180}
              width={960}
              rotationDeg={0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: budget_erosion_math (738..1682) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_08_minimal_desk.mp4"
            mode="fullbleed"
            kicker="THE GUARDIA EFFECT · BUDGET EROSION MATH"
            markerNote="Indexed taxes met fixed paper spending bills."
          />
          <ContrastPenTag text="Authorized 26% of GDP → Taxes brought in only 17%!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames + S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={322}>
              <SafeKicker label="THE GUARDIA EFFECT WATERFALL (% OF BRAZIL GDP)" tone="red" left={88} top={112} />
              <MarkerWaterfallChart
                title="How Hyperinflation Masked a 9% Federal Deficit (% of GDP)"
                subtitle="EDMAR BACHA (1994 / 2025) · AUTHORIZED BUDGET VS INFLATION-MELTED REAL OUTLAYS"
                steps={[
                  { label: "Authorized", delta: 26.0, displayValue: "26% GDP", kind: "start" },
                  { label: "Inflation Melt", delta: -10.4, displayValue: "-40% Real", kind: "negative", isRed: true },
                  { label: "Paid Out", delta: 15.6, displayValue: "15.6% GDP", kind: "total" },
                  { label: "UFIR Taxes", delta: 17.0, displayValue: "17% GDP", kind: "start" },
                ]}
                x={140}
                y={192}
                width={1640}
                height={700}
                startFrame={-24}
              />
              <SourceBadge tag="BACHA / GUARDIA" text="Stopping inflation kills the 40% haircut immediately!" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={324}>
            <SafeKicker label="PRIMARY RESEARCH · EDMAR BACHA ARCHIVE" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="EDMAR BACHA · ANTECEDENTS OF THE REAL PLAN"
              filingMeta="THE GUARDIA EFFECT · FISCAL DIAGNOSIS (1993)"
              excerptLines={[
                {
                  text: "1. Federal tax collection was indexed daily via UFIR, holding near 17% of GDP.",
                  highlightPhrase: "indexed daily via UFIR",
                  highlightColor: "yellow",
                  highlightFrame: 12,
                },
                {
                  text: "2. Congress approved ~26% of GDP in fixed nominal spending, melted ~40% by inflation.",
                  highlightPhrase: "melted ~40% by inflation",
                  highlightColor: "red",
                  highlightFrame: 28,
                },
                {
                  text: "3. Killing inflation without fiscal reform makes real spending snap straight back up.",
                  highlightPhrase: "real spending snap straight back up",
                  highlightColor: "red",
                  highlightFrame: 44,
                },
              ]}
              marginNote="That's why zero-deficit discipline had to come FIRST!"
              x={180}
              y={204}
              width={1320}
              startFrame={0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_08_minimal_desk.mp4"
          mode="split"
          side="right"
          kicker="THE LETHAL SNAP-BACK TRAP"
          markerNote="Kill inflation on Day 1 → deficit explodes on Day 2."
        >
          <SafeKicker label="IF YOU SKIP PHASE 1" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="REAL OUTLAYS SNAP BACK" sub="40% inflation haircut vanishes overnight" accent="red" width={500}>
              +40% COST
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Treasury runs straight back to printing money!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames + S2[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={326}>
            <SafeKicker label="THE TRAP THAT DOOMED EARLIER PLANS" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 244, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                INFLATION DROPS → HAIRCUT VANISHES → DEFICIT EXPLODES
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                PRINTING PRESS RETURNS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Unless Congress plugs the federal budget BEFORE launch!
              </div>
            </div>
            <ForensicStamp
              topLabel="DEC 7, 1993"
              text="PHASE 1: FSE"
              subLabel="Balance the books first"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: fse_cleanup (1682..2596) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep13/broll/broll_07_desk_policy.mp4"
            mode="fullbleed"
            kicker="DECEMBER 7, 1993 · PHASE ONE IN PLAIN DAYLIGHT"
            markerNote="Cardoso unveiled the Emergency Social Fund (FSE) publicly to Congress."
          />
          <ContrastPenTag text="Zero secret decrees — passed as a Constitutional Amendment!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames + S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={332}>
              <SafeKicker label="EMERGENCY SOCIAL FUND (FSE) · CONSTITUTIONAL AMENDMENT" tone="red" left={88} top={112} />
              <MarkerSplitBar
                title="Federal Revenues Unlinked to Balance Brazil's 1994 Budget (%)"
                subtitle="BANCO CENTRAL DO BRASIL · PHASE 1 FISCAL ADJUSTMENT (DEC 1993 – FEB 1994)"
                segments={[
                  { label: "Unlinked to FSE (Discretionary)", value: 20, displayValue: "20% FSE", isRed: true },
                  { label: "Remaining Constitutional Earmarks", value: 80, displayValue: "80% Earmarked" },
                ]}
                x={140}
                y={270}
                width={1640}
                height={420}
                startFrame={-20}
              />
              <SourceBadge tag="BCB REAL PLAN" text="Gave Treasury fiscal flexibility BEFORE touching currency" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={334}>
            <SafeKicker label="PHASE ONE CHECKLIST · CLEARED FEB 1994" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="FISCAL PRE-FLIGHT PASS"
              subHeader="BRASÍLIA TREASURY · FEB 1994"
              items={[
                { label: "1. Emergency Social Fund", price: "20% UNLINKED" },
                { label: "2. 1994 Budget Target", price: "BALANCED" },
                { label: "3. Public Transparency", price: "100% OPEN" },
                { label: "4. Next Move · Mar 1", price: "LAUNCH URV!" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="NOW BRAZIL COULD KILL INERTIA WITHOUT RE-IGNITING DEFICITS"
              x={480}
              y={180}
              width={960}
              rotationDeg={-0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep13/broll/broll_08_minimal_desk.mp4"
          mode="split"
          side="left"
          kicker="THE STAGE IS SET · MARCH 1, 1994"
          markerNote="Fiscal hole plugged — now rip money's two jobs apart."
        >
          <SafeKicker label="ENTERING PHASE TWO" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="LAW 8,880 · MAR 1, 1994" sub="122 days of virtual currency" accent="ink" width={500}>
              URV LIVE
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next: the currency with zero bills or coins →" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames + S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={336}>
            <SafeKicker label="CHAPTER 04 · THE MONEY NOBODY COULD HOLD" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                PHASE TWO · UNIDADE REAL DE VALOR (URV)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                SPLIT MONEY IN{" "}
                <RedPenWrap mode="circle" startFrame={8} padX={18} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>TWO</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 34 }}>
                Separate the price-tag ruler from the cash in your pocket!
              </div>
            </div>
            <ForensicStamp
              topLabel="MARCH 1, 1994"
              text="ZERO BILLS"
              subLabel="Pure virtual unit"
              x={1280}
              y={324}
              width={540}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
