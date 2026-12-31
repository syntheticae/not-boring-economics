import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DemurrageVelocityDiorama } from "../../../components/nbe/DemurrageVelocityDiorama";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep10Ui";
import { buildBeatSfx, getBeat, getEp10Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp10Chapter("ch05");
const B1 = getBeat(CH05, "diorama_hoard_vs_spend"); // 0..668
const B2 = getBeat(CH05, "diorama_overheat"); // 668..1321
const B3 = getBeat(CH05, "escape_hatch"); // 1321..1898

const S1 = sliceSubShots(B1, 145); // [134, 134, 134, 133, 133]
const S2 = sliceSubShots(B2, 145); // [131, 131, 131, 130, 130]
const S3 = sliceSubShots(B3, 145); // [145, 144, 144, 144]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[1](134) + S1[3](133) = 267
 * B2: S2[1](131) + S2[3](130) = 261
 * B3: S3[1](144) + S3[3](144) = 288
 * Total = 816f (43.0% of 1898f).
 */
export const brollDurationFrames = 816;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep10Ch05VelocityMachine3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 6, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 36 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[2].startFrame + 16, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 22 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 636, endFrame: 654, fadeFrames: 5 },
          { startFrame: 1288, endFrame: 1306, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diorama_hoard_vs_spend (0..668) ==================== */}
      {/* Bright Studio 3D F1 */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <DemurrageVelocityDiorama
              mode="hoard_vs_spend"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · HOARDING VAULT VS. 1%/MO STREET FLOW"
              subtitle="Identical Money Supply (M): Zero-Decay Cash Stalls in a Vault While Stamped Notes Race 9× Faster"
              startFrame={0}
              sweepDurationFrames={S1[0].durationFrames}
              zoomScale={1}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="CHAPTER 05 · INSIDE THE VELOCITY MACHINE (3D)" tone="red" left={88} top={112} />
          <SourceBadge tag="TRACK 3 · 3D" text="Depression Regime: Idle Labor (Q Unlocks Before P)" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_01_cash_hands.mp4"
          startFrom={30}
          mode="fullbleed"
          kicker="SAME SUPPLY (M) · 9× VELOCITY (V)"
          markerNote="When factories sit empty, faster velocity wakes up idle labor."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={503}>
            <SafeKicker label="REGIME #1 · IDLE CAPACITY (DEPRESSION)" tone="ink" left={88} top={112} />
            <MarkerFlowDiagram
              title="Why Demurrage Works Inside a Frozen Depression"
              subtitle="Idle factories + unemployed workers mean higher V expands real output Q without inflation"
              layout="horizontal"
              nodes={[
                { id: "s", label: "-1%/MO STAMP", sub: "Demurrage cue", isRed: true },
                { id: "v", label: "VELOCITY 9×", sub: "V leaps fast", isRed: true },
                { id: "q", label: "IDLE LABOR", sub: "Factories re-open" },
                { id: "o", label: "OUTPUT Q UP", sub: "Stable prices P" },
              ]}
              edges={[
                { from: "s", to: "v", label: "NO HOARDING", isRed: true },
                { from: "v", to: "q", label: "NEW ORDERS", isRed: true },
                { from: "q", to: "o", label: "REAL JOBS" },
              ]}
              x={88}
              y={210}
              width={1740}
              height={620}
              seed={503}
            />
            <SourceBadge tag="FISHER IDENTITY" text="M × V↑ = P (flat) × Q↑ when unemployment is high" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_07_road_paving.mp4"
          startFrom={22}
          mode="split"
          side="left"
          kicker="REAL OUTPUT UNLOCKED"
          markerNote="Empty benches and silent plants absorb the spending surge."
        >
          <SafeKicker label="REGIME #1 RESULT" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="IDLE CAPACITY REGIME" sub="Velocity unlocks real jobs (Q)" accent="ink" width={490}>
              Q RISES
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Zero price fire in a crash!" left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      {/* Bright Studio 3D F2 (close-up zoom on Regime 1) */}
      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <DemurrageVelocityDiorama
              mode="hoard_vs_spend"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · CLOSER LOOK AT STREET VELOCITY"
              subtitle="Zero-Decay Vault Stays Frozen While Every Stamped Coin Jumps Rapidly Between Workshops"
              startFrame={0}
              sweepDurationFrames={S1[4].durationFrames}
              zoomScale={1.06}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="NOW FLIP THE SWITCH TO FULL EMPLOYMENT" tone="red" left={88} top={112} />
          <SourceBadge tag="REGIME SWITCH" text="What happens when Q hits 100% capacity?" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: diorama_overheat (668..1321) ==================== */}
      {/* Bright Studio 3D F3 (Overheat Ceiling) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
            <div style={{ position: "absolute", left: 120, top: 196 }}>
              <DemurrageVelocityDiorama
                mode="overheat_ceiling"
                width={1680}
                height={740}
                title="BRIGHT STUDIO 3D · FULL EMPLOYMENT CEILING (Q CAPPED)"
                subtitle="Every Shift & Delivery Truck Already Booked — Forced Velocity Spikes Prices (P) Into Hot-Potato Inflation"
                startFrame={0}
                sweepDurationFrames={S2[0].durationFrames}
                zoomScale={1}
                showCallouts={true}
              />
            </div>
            <SafeKicker label="REGIME #2 · FULL-EMPLOYMENT OVERHEAT (3D)" tone="red" left={88} top={112} />
            <SourceBadge tag="M × V↑ = P↑ × Q(CAP)" text="Forced velocity at capacity converts straight into inflation" right={88} bottom={44} />
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_03_bakery_bread.mp4"
          startFrom={14}
          mode="fullbleed"
          kicker="OVENS ALREADY BOOKED SOLID"
          markerNote="When every baker and factory shift is full, output Q hits a wall."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={508}>
            <SafeKicker label="THE EQUATION BREAKS AT FULL CAPACITY" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="Where Forced Velocity Goes Inside M × V = P × Q (Full Employment)"
              subtitle="Real output Q is capped at 100% — excess velocity pushes directly into price level P"
              segments={[
                { label: "Extra Real Output (Q Capped)", value: 12, displayValue: "Q CAP" },
                { label: "Hot-Potato Price Surge (P Spikes)", value: 88, displayValue: "INFLATION (P↑)", isRed: true },
              ]}
              x={88}
              y={245}
              width={1220}
              height={460}
              seed={508}
            />
            <div style={{ position: "absolute", left: 1355, top: 270 }}>
              <HeroMetricCard tag="AT FULL EMPLOYMENT" sub="Forced V↑ drives P↑ directly" accent="red" width={460}>
                P SPIKES
              </HeroMetricCard>
            </div>
            <SourceBadge tag="HOT-POTATO EFFECT" text="Dumping cash before Day 30 bids up scarce goods" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* Bright Studio 3D F4 (Overheat zoom — covers f1139!) */}
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 120, top: 196 }}>
            <DemurrageVelocityDiorama
              mode="overheat_ceiling"
              width={1680}
              height={740}
              title="BRIGHT STUDIO 3D · PRICE SPILLOVER PRESSURE"
              subtitle="When Q Cannot Grow, Rising V Elevates Both Consumer Prices and Non-Expiring Substitute Assets"
              startFrame={0}
              sweepDurationFrames={S2[3].durationFrames}
              zoomScale={1.06}
              showCallouts={true}
            />
          </div>
          <SafeKicker label="KEYNES SPOTTED THE ESCAPE HATCH IN 1936" tone="ink" left={88} top={112} />
          <SourceBadge tag="KEYNES CH. 23" text="Substitutes with 0% carrying cost drain stamped cash" right={88} bottom={44} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_06_brass_clocks.mp4"
          startFrom={28}
          mode="split"
          side="right"
          kicker="DAY 29 PANIC BIDDING"
          markerNote="Everyone tries to unload rotting bills before midnight."
        >
          <SafeKicker label="THE SECOND FAILURE MODE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="KEYNES (1936) WARNING" sub="Holders flee into non-decaying assets" accent="ink" width={490}>
              DAY 29
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Gold, USD, stocks & land!" left={88} bottom={128} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: escape_hatch (1321..1898) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={511}>
              <SafeKicker label="FAILURE MODE #2 · KEYNES'S 1936 CAVEAT" tone="ink" left={88} top={112} />
              <EvidenceHighlightCard
                sourceHeader="JOHN MAYNARD KEYNES · THE GENERAL THEORY (1936)"
                filingMeta="CHAPTER 23 · THE LIQUID SUBSTITUTE ESCAPE HATCH"
                excerptLines={[
                  {
                    text: "If your paycheck rots 12% per year while gold, foreign currency, stocks, and durable goods carry 0% decay...",
                    highlightPhrase: "0% decay",
                    highlightColor: "red",
                    highlightFrame: 10,
                  },
                  {
                    text: "Rational savers will not passively absorb a 12% rot tax — they flee stamped currency into non-expiring substitutes.",
                    highlightPhrase: "flee stamped currency into non-expiring substitutes",
                    highlightColor: "red",
                    highlightFrame: 24,
                  },
                ]}
                marginNote="Starves real trade while inflating asset bubbles!"
                x={88}
                y={235}
                width={1180}
                rotationDeg={-0.6}
                startFrame={0}
              />
              <ForensicStamp
                topLabel="KEYNES CAVEAT"
                text="FLIGHT RISK"
                subLabel="Day-29 rush out of cash"
                x={1330}
                y={330}
                width={490}
                startFrame={16}
                rotationDeg={-3}
              />
              <SourceBadge tag="SUBSTITUTION LAW" text="Keynes (1936) Ch. 23 — Liquidity-premium leakage" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_02_hundred_bills.mp4"
          startFrom={40}
          mode="fullbleed"
          kicker="DAY 29 CAPITAL FLIGHT"
          markerNote="Dump decaying cash into USD, gold, equities, or real estate."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={513}>
            <SafeKicker label="THE DAY-29 ARBITRAGE" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="EXPIRING STAMPED CASH"
              leftValue={12}
              leftPrefix="-"
              leftSuffix="%/yr"
              leftDecimals={0}
              leftSub="Guaranteed annual carrying-cost penalty"
              unitCount={48}
              unitShape="box"
              rightEyebrow="GOLD · USD · STOCKS · PROPERTY"
              rightStat="0% STAMP"
              rightSub="Zero expiration — magnet for asset bubbles"
              rightCutoutSrc="media/ep10/hourglass_cutout.png"
              startFrame={0}
              slamFrame={18}
              x={88}
              y={220}
              width={1740}
              height={605}
            />
            <SourceBadge tag="ASSET BUBBLE RISK" text="Savers dump cash on Day 29 into non-expiring substitutes" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_11_euro_cash.mp4"
          mode="fullbleed"
          kicker="NEXT · THREE REAL MODERN EXPERIMENTS"
          markerNote="Bavaria, the ECB & SNB, and 1 million users in Hangzhou."
        />
      </Sequence>
    </AbsoluteFill>
  );
};
