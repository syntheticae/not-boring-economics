import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep12Ui";
import { buildBeatSfx, getBeat, getEp12Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp12Chapter("ch06");
const B1 = getBeat(CH06, "oneill_backward_induction");
const B2 = getBeat(CH06, "why_real_world_fails");
const B3 = getBeat(CH06, "uk_learning_curve");

const S1 = sliceSubShots(B1, 145); // [127, 127, 127, 126, 126, 126, 126]
const S2 = sliceSubShots(B2, 145); // [130, 130, 130, 129, 129, 129]
const S3 = sliceSubShots(B3, 145); // [128, 127x7]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](127) + S1[3](126) + S1[6](126) = 379
 * B2: S2[0](130) + S2[3](129) = 259
 * B3: S3[0](128) + S3[3](127) + S3[7](127) = 382
 * Total = 1020f (38.1% of 2679f).
 */
export const brollDurationFrames = 1020;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep12Ch06TheMathExit: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[5].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 857, endFrame: 875, fadeFrames: 5 },
          { startFrame: 1634, endFrame: 1652, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: oneill_backward_induction (0..885) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_10_analyst_desk.mp4"
            mode="fullbleed"
            kicker="BARRY O'NEILL (1986) · JOURNAL OF CONFLICT RESOLUTION"
            markerNote="Is the Dollar Auction unbeatable — or is there a mathematical exit?"
          />
          <ContrastPenTag text="Work BACKWARD from the final nickel!" left={88} bottom={124} fontSize={44} tone="red" />
          <SourceBadge tag="O'NEILL (1986)" text="Journal of Conflict Resolution 30(1):33–50" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={612}>
              <SafeKicker label="THE FORMAL GAME-THEORY SOLUTION · O'NEILL (1986)" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 120, top: 190 }}>
                <DoctrineAuditDossier
                  dossierTag="GAME THEORY SOLUTION · O'NEILL (1986) BACKWARD INDUCTION"
                  treatiseRef="J. CONFLICT RESOLUTION · 1986"
                  treatiseBadge="1986"
                  treatiseTitle="BARRY O'NEILL'S PROOF"
                  quoteLead="With a known finite bankroll (e.g. $2.50 in nickels), "
                  quoteEmphasis="solve backward from the last nickel."
                  quoteTail=" Rational Player 1 opens at $0.60 — and Player 2 immediately stays silent."
                  treatiseNote="No bidding war ever starts when both budgets are public and perfectly solved."
                  bridgeLabel="EQUILIBRIUM"
                  filingRef="FINITE BANKROLL = $2.50"
                  filingBadge="MATH"
                  filingTitle="EXACT OUTCOME"
                  filingRows={[
                    { label: "Known Cash Cap Each", value: "$2.50", tone: "ink" },
                    { label: "Step Increment", value: "$0.05", tone: "muted" },
                    { label: "Player 1 Opening Bid", value: "$0.60", tone: "red", highlight: true },
                    { label: "Player 2 Best Reply", value: "PASS ($0)", tone: "ink", highlight: true },
                  ]}
                  bottomMetricLabel="CLEAN PROFIT"
                  bottomMetricValue="+$0.40"
                  verdictLabel="ZERO WAR"
                  verdictTone="red"
                  footerCaption="Perfect backward induction stops escalation at Round 1 — but only if both budgets are known."
                  startFrame={-20}
                  stampFrame={6}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={613}>
            <SafeKicker label="HOW BACKWARD INDUCTION SOLVES $2.50" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="O'NEILL (1986) EQUILIBRIUM"
              subHeader="KNOWN $2.50 BUDGET · 5¢ TICKS"
              items={[
                { label: "Known Cash Limit (Both)", price: "$2.50" },
                { label: "Step 1: Work From Last Nickel", price: "BACKWARD" },
                { label: "Player 1 Optimal Open", price: "$0.60" },
                { label: "Player 2 Rational Response", price: "STAY SILENT" },
                { label: "Player 1 Clean Profit", price: "+$0.40" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              footer="SOURCE: BARRY O'NEILL (1986), JCR 30(1):33–50"
              x={540}
              y={166}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_02_dollar_calc.mp4"
          mode="split"
          side="left"
          kicker="ZERO BIDDING WAR ON PAPER"
          markerNote="Open at exactly $0.60 → Player 2 sees the dead end and passes."
        >
          <SafeKicker label="O'NEILL OPTIMAL BID" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="RATIONAL OPENING BID" sub="On a $2.50 bankroll → +40¢ profit" accent="red" width={490}>
              $0.60
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Zero bidding war — clean 40¢ win!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={615}>
            <SafeKicker label="THE REAL-WORLD CATCH" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                WHY DOES O&apos;NEILL&apos;S CLEAN EQUILIBRIUM ALMOST NEVER APPEAR?
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                3 BRUTAL{" "}
                <RedPenWrap mode="underline" startFrame={10} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>REASONS</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Real rivals hide their cash limits — and humans don&apos;t compute 10 moves back.
              </div>
            </div>
            <ForensicStamp
              topLabel="THEORY vs. WILD"
              text="OPAQUE CAPS"
              subLabel="No public wallet limit"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={616}>
            <SafeKicker label="THEORY vs. REAL-WORLD REALITY" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 120, top: 196 }}>
              <PaperVsCashReconciler
                filingTag="BACKWARD INDUCTION · TEXTBOOK vs. LIVE AUCTION"
                leftTitle="TEXTBOOK MODEL"
                leftSubtitle="O'NEILL (1986) ASSUMPTIONS"
                leftRows={[
                  { label: "Rival Cash Limit", value: "100% PUBLIC", tone: "ink" },
                  { label: "Computation Speed", value: "10+ MOVES", tone: "ink" },
                  { label: "Ego & Time Clock", value: "ZERO", tone: "muted" },
                ]}
                leftTotalLabel="CLEAN OUTCOME"
                leftTotalValue="$0.60 WIN"
                bridgeLabel="REAL LIFE"
                rightTitle="REAL-WORLD ARENA"
                rightSubtitle="CLASSROOMS, SWOOPO & SPECTRUM"
                rightRows={[
                  { label: "Rival Borrowing Cap", value: "HIDDEN", tone: "red", highlight: true },
                  { label: "Countdown Clock", value: "TICKING", tone: "red" },
                  { label: "Solo Bidder Ego", value: "HIGH", tone: "red", highlight: true },
                ]}
                rightTotalLabel="ACTUAL OUTCOME"
                rightTotalValue="ESCALATION"
                stampLabel="THEORY BREAKS"
                footerCaption="Hidden bankrolls + ticking clocks + solo ego shatter backward induction in the wild."
                startFrame={-20}
                stampFrame={6}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_05_classroom.mp4"
            mode="fullbleed"
            kicker="WHAT BREAKS THE EQUILIBRIUM IN THE WILD?"
            markerNote="Three documented failure modes — plus one surprisingly effective cure."
          />
          <ContrastPenTag text="Opaque limits + ticking clock + solo ego!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: why_real_world_fails (885..1662) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_08_boardroom.mp4"
            mode="fullbleed"
            kicker="THREE REAL-WORLD BREAKDOWNS"
            markerNote="In business and daily life, you never see your rival's credit line."
          />
          <ContrastPenTag text="Reason #1: Rival borrowing power is hidden!" left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={622}>
              <SafeKicker label="WHY EQUILIBRIUM COLLAPSES IN PRACTICE" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="Three Structural Forces That Fuel Real-World Escalation"
                subtitle="O'NEILL (1986) · MORONE, NUZZO & CAFERRA (2019)"
                layout="horizontal"
                nodes={[
                  { id: "cap", label: "1. HIDDEN CAP", sub: "Unknown rival debt" },
                  { id: "clock", label: "2. FAST CLOCK", sub: "Can't solve 10 moves", isRed: true },
                  { id: "solo", label: "3. SOLO EGO", sub: "Isolation spikes bids", isRed: true },
                ]}
                edges={[
                  { from: "cap", to: "clock", label: "Guesswork" },
                  { from: "clock", to: "solo", label: "Arousal", isRed: true },
                ]}
                x={100}
                y={192}
                width={1720}
                height={680}
                startFrame={-28}
              />
              <SourceBadge tag="EMPIRICAL LABS" text="Morone, Nuzzo & Caferra (2019) · Group Decision and Negotiation 28(1)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={623}>
            <SafeKicker label="MORONE, NUZZO & CAFERRA (2019) · LAB PROOF" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MORONE, NUZZO & CAFERRA (2019) · GROUP DECISION AND NEGOTIATION"
              filingMeta="VOL. 28, NO. 1, PP. 79–98 · INDIVIDUALS VS. DISCIPLINED GROUPS"
              excerptLines={[
                { text: "Laboratory comparison tested solo bidders against multi-person bidding teams." },
                { text: "Solo first-time bidders escalated significantly worse than disciplined teams.", highlightPhrase: "significantly worse", highlightColor: "red", highlightFrame: 10 },
                { text: "Experienced players who had been burned once dramatically curtailed overbidding.", highlightPhrase: "dramatically curtailed", highlightColor: "red", highlightFrame: 22 },
              ]}
              marginNote="Ego + isolation fuel the spiral — teams & experience cool it!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={-0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_09_exec_meeting.mp4"
          mode="split"
          side="right"
          kicker="SOLO BIDDERS VS. DISCIPLINED TEAMS"
          markerNote="Having a team forces you to justify every marginal raise."
        >
          <SafeKicker label="MORONE ET AL. (2019)" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="ESCALATION REDUCER" sub="Teams + pre-committed walk-away caps" accent="ink" width={490}>
              OVERSIGHT
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Accountability breaks Stage 3 ego lock!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={625}>
            <SafeKicker label="THE ENCOURAGING DISCOVERY" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                BOTH LABS AND NATIONAL SPECTRUM ARCHIVES AGREE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                EXPERIENCE WINS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Once you get burned once — and lock a walk-away line — the spell breaks.
              </div>
            </div>
            <ForensicStamp
              topLabel="LAB + FIELD"
              text="SPELL BROKEN"
              subLabel="Pre-committed stop-loss"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={626}>
            <SafeKicker label="WHAT ACTUALLY COOLS ESCALATION" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="DISCIPLINE LEDGER"
              subHeader="LAB & TELECOM FINDINGS"
              items={[
                { label: "Solo First-Time Bidder", price: "HIGHEST RISK" },
                { label: "Team / Board Oversight", price: "LOWER BIDS" },
                { label: "Prior Burn Experience", price: "SHARP DROP" },
                { label: "Written Round-0 Ceiling", price: "BREAKS TRAP" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="NOW CHECK BRITAIN'S OFFICIAL 21-YEAR PROOF →"
              x={540}
              y={176}
              width={840}
              rotationDeg={1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: uk_learning_curve (1662..2679) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_07_cell_tower.mp4"
            mode="fullbleed"
            kicker="BRITAIN'S 21-YEAR SPECTRUM ARCHIVE · 2000–2021"
            markerNote="Watch what happened after carriers survived the £22.5B 3G hangover."
          />
          <ContrastPenTag text="UK 3G (£22.5B) → 4G (£2.3B) → 5G (£1.38B)!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={632}>
              <SafeKicker label="THE UK SPECTRUM LEARNING CURVE · 2000–2021" tone="red" left={88} top={112} />
              <MarkerLineChart
                title="UK Mobile Spectrum Proceeds Plunged 94% After 3G (£B)"
                subtitle="OFFICIAL UK NAO & OFCOM AUCTION TOTALS · 3G (2000) → 4G (2013) → 5G (2018 & 2021)"
                series={[
                  {
                    name: "UK Auction Proceeds (£B)",
                    isRed: true,
                    points: [
                      { label: "2000 (3G)", value: 22.5, displayValue: "£22.5B" },
                      { label: "2013 (4G)", value: 2.3, displayValue: "£2.3B (-90%)" },
                      { label: "2018 (5G)", value: 1.37, displayValue: "£1.37B" },
                      { label: "2021 (5G)", value: 1.38, displayValue: "£1.38B (-94%)" },
                    ],
                  },
                ]}
                annotation={{ pointIndex: 3, text: "-94% After Hard Stop-Loss!" }}
                x={120}
                y={192}
                width={1680}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="UK NAO & OFCOM" text="LSE Business Review (2023) · Hard pre-round walk-away ceilings worked" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={633}>
            <SafeKicker label="FOUR UK SPECTRUM AUCTIONS SIDE BY SIDE" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="UK SPECTRUM ARCHIVE"
              subHeader="OFFICIAL PROCEEDS · 2000–2021"
              items={[
                { label: "2000 · 3G Spectrum (150 Rds)", price: "£22.50B" },
                { label: "2013 · 4G Spectrum (-90%)", price: "£2.30B" },
                { label: "2018 · 5G First Sale", price: "£1.37B" },
                { label: "2021 · 5G Second Sale", price: "£1.38B" },
                { label: "Peak-to-Trough Reset", price: "-94%" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              footer="EXPERIENCE + WRITTEN WALK-AWAY CEILINGS BROKE THE TRAP"
              x={540}
              y={166}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_12_skyline.mp4"
          mode="split"
          side="left"
          kicker="2013 4G AUCTION · -90% RESET"
          markerNote="Total bids plunged from £22.5B to £2.3B once boards wised up."
        >
          <SafeKicker label="FIRST LESSON LEARNED" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="UK 4G AUCTION (2013)" sub="Down 90% from 3G escalation peak" accent="ink" width={490}>
              £2.3B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="By 2021 5G, bids settled cleanly at £1.38B!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={635}>
            <SafeKicker label="THE PRE-COMMITMENT RULE" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="LSE BUSINESS REVIEW (2023) · SPECTRUM LEARNING CURVE"
              filingMeta="HOW BOARDS DISARMED ESCALATION BETWEEN 2000 AND 2021"
              excerptLines={[
                { text: "2000 3G (£22.5B): open-ended bidding without credible walk-away ceilings sparked 150 rounds." },
                { text: "2013 4G (£2.3B) & 2018–21 5G (£1.37B / £1.38B): boards locked hard valuation ceilings BEFORE Round 1.", highlightPhrase: "BEFORE Round 1", highlightColor: "red", highlightFrame: 10 },
                { text: "Key lesson: you cannot invent a rational exit line mid-war — it must be written before the clock starts.", highlightPhrase: "written before the clock starts", highlightColor: "red", highlightFrame: 22 },
              ]}
              marginNote="Pre-commitment is the ONLY reliable armor!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={636}>
            <SafeKicker label="HOW THE DOLLAR AUCTION LOSES ITS GRIP" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)", marginBottom: 38 }}>
                LOCK YOUR WALK-AWAY CEILING BEFORE ROUND 1
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 68, fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0 }}>
                <span>HARD</span>
                <RedPenWrap mode="circle" startFrame={10} padX={14} padY={8} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>STOP-LOSS</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 34 }}>
                Decide your maximum check while your heart rate is still resting.
              </div>
            </div>
            <ForensicStamp
              topLabel="RULE #1 EXIT"
              text="BEFORE R1"
              subLabel="Never negotiate mid-war"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={637}>
            <SafeKicker label="THE ESCAPE HATCH VERIFIED" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="SUMMARY OF CHAPTER 6 · TWO PROVEN EXITS"
              filingMeta="O'NEILL (1986) · MORONE ET AL. (2019) · UK OFCOM (2013–2021)"
              excerptLines={[
                { text: "1. Theoretical Exit: Know both limits + backward induction ($0.60 open) — rare in real life." },
                { text: "2. Practical Exit: Team accountability + a written walk-away ceiling locked BEFORE Round 1.", highlightPhrase: "written walk-away ceiling", highlightColor: "red", highlightFrame: 12 },
                { text: "Now: how do you spot a Dollar Auction wearing everyday disguises in your own life?" },
              ]}
              marginNote="Final checklist up next!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={-0.4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_04_gavel_contract.mp4"
            mode="fullbleed"
            kicker="FINAL CHAPTER · EVERYDAY DOLLAR AUCTIONS"
            markerNote="Real estate, startups, lawsuits & project scope creep."
          />
          <ContrastPenTag text="Run this 3-point forensic check before Round 1 →" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
