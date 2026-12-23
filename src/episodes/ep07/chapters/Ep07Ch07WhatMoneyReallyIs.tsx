import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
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
} from "../components/ep07Ui";
import { buildBeatSfx, getBeat, getEp07Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp07Chapter("ch07");
const B1 = getBeat(CH07, "solvency_vs_liquidity"); // 0..952
const B2 = getBeat(CH07, "digital_callback"); // 952..1967
const B3 = getBeat(CH07, "ep08_tease"); // 1967..2285

const S1 = sliceSubShots(B1, 145); // [136 x 7]
const S2 = sliceSubShots(B2, 145); // [145 x 7]
const S3 = sliceSubShots(B3, 145); // [106,106,106]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](136) + S1[3](136) + S1[6](136) = 408
 * B2: S2[1](145) + S2[4](145) = 290
 * B3: S3[0](106) + S3[2](106) = 212
 * Total = 910f (39.8% of 2285f).
 */
export const brollDurationFrames = 910;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep07Ch07WhatMoneyReallyIs: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[5].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[1].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.3, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 916, endFrame: 934, fadeFrames: 5 },
          { startFrame: 1930, endFrame: 1948, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: solvency_vs_liquidity (0..952) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_01_bank_columns.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · WHAT MONEY REALLY IS"
          markerNote="Solvency vs. liquidity."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={211}>
            <SafeKicker label="THE CRUCIAL DIFFERENCE" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="IRELAND 1970 · LIQUIDITY FREEZE"
              leftValue={100}
              leftSuffix="% solvent"
              leftSub="Wage dispute · money safe inside vaults"
              unitCount={16}
              unitShape="box"
              rightEyebrow="GREECE 2015 · SOLVENCY PANIC"
              rightStat="RUN RISK"
              rightSub="Capital controls to stop bank runs"
              startFrame={0}
              slamFrame={18}
              x={88}
              y={220}
              width={1740}
              height={600}
            />
            <SourceBadge tag="KRUEGER / BoE" text="Solvent dispute ≠ insolvent bank panic" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={212}>
            <SafeKicker label="TRUST CHECK" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="WHY TRUST SURVIVED 1970"
              subHeader="BoE SOLVENCY THESIS"
              footer="NORMAN & ZIMMERMAN (2016)"
              framesPerLine={1}
              items={[
                { label: "Were banks bankrupt?", price: "NO" },
                { label: "Was money still there?", price: "YES (locked)" },
                { label: "Could people wait 6 mo?", price: "YES, barely" },
                { label: "Would strangers take IOUs?", price: "NEVER" },
              ]}
              circleIndex={0}
              circleStartFrame={16}
              x={600}
              y={220}
              width={700}
            />
            <SourceBadge tag="BoE 2016" text="Norman & Zimmerman (2016) solvency thesis" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_03_locked_door.mp4"
          mode="fullbleed"
          kicker="SOLVENT BEHIND BARS"
          markerNote="Everyone knew cash waited inside."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={214}>
            <SafeKicker label="COMPOUNDING RISK" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Krueger (2018):{" "}
                <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>risk compounds with time.</span>
                </RedPenWrap>
                <br />
                Another 6 months could have snapped trust.
              </div>
            </div>
            <ForensicStamp
              topLabel="LIMIT TEST"
              text="+6 MONTHS?"
              subLabel="Uncleared mountain grew every week"
              x={110}
              y={540}
              width={560}
              startFrame={18}
            />
            <SourceBadge tag="KRUEGER 2018" text="Credit and Capital Markets 51(4): 645–667" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={215}>
            <SafeKicker label="GREECE 2015 CONTRAST" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="1970 IRELAND VS. 2015 GREECE"
              subHeader="LIQUIDITY VS. SOLVENCY"
              footer="CBI (1971) · KRUEGER (2018)"
              items={[
                { label: "1970 Cause", price: "Wage Strike" },
                { label: "1970 Depositor fear", price: "Low" },
                { label: "2015 Cause", price: "Solvency Panic" },
                { label: "2015 IOU acceptance", price: "Near Zero" },
              ]}
              highlightIndex={2}
              framesPerLine={1}
              x={600}
              y={220}
              width={700}
            />
            <SourceBadge tag="COMPARATIVE HISTORY" text="Liquidity pause vs. solvency run" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_02_town_square.mp4"
          mode="fullbleed"
          kicker="LOCAL SCALE"
          markerNote="Small town trust doesn't scale globally."
        />
      </Sequence>

      {/* ==================== BEAT 2: digital_callback (952..1967) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={221}>
              <SafeKicker label="1970 LEDGER VS. TODAY" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="Why Modern Economies Can't Use Pub Ledgers"
                subtitle="Real-time global settlement vs. neighborhood trust"
                layout="horizontal"
                nodes={[
                  { id: "m1", label: "TAP CARD", sub: "0.8 sec auth" },
                  { id: "m2", label: "CLOUD BANK", sub: "Zero paper", isRed: true },
                  { id: "m3", label: "GLOBAL CHAIN", sub: "Strangers" },
                  { id: "m4", label: "PUB LEDGER", sub: "No backup" },
                ]}
                edges={[
                  { from: "m1", to: "m2", label: "Instant" },
                  { from: "m2", to: "m3", label: "Scale", isRed: true },
                  { from: "m3", to: "m4", label: "Fails!" },
                ]}
                x={88}
                y={220}
                width={1740}
                height={580}
              />
              <SourceBadge tag="SYNTHESIS" text="Real-time digital rails replace local memory" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_12_office_digital.mp4"
          mode="fullbleed"
          kicker="TODAY'S ECONOMY"
          markerNote="Zero local pub ledgers left."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={223}>
            <SafeKicker label="THE TIMELESS RULE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 230, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Money isn't paper, gold, or plastic.
                <div style={{ marginTop: 28 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                    <span style={{ color: "#FFFFFF" }}>Money is a ledger of shared trust.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="EP07 VERDICT"
              text="SHARED TRUST"
              subLabel="Scaled beyond people who know your name"
              x={110}
              y={545}
              width={580}
              startFrame={12}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1240, top: 510 }}>
              <HeroMetricCard tag="TRUST AT SCALE" sub="190 neighbors → global clearing" accent="red" width={480}>
                LEDGER
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CORE TAKEAWAY" text="Ireland 1970 stripped away the myth" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={224}>
            <SafeKicker label="WHAT BANKS ACTUALLY SCALE" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="HOW TRUST SCALES"
              subHeader="CLEARING NETWORK TIERS"
              footer="EP07 CONCLUSION"
              framesPerLine={1}
              items={[
                { label: "Pub Counter", price: "~190 neighbors" },
                { label: "National Bank", price: "Millions" },
                { label: "Global Clearing", price: "Billions" },
                { label: "Core job of banks", price: "TRUST AT SCALE" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={600}
              y={220}
              width={700}
            />
            <SourceBadge tag="EP07 CONCLUSION" text="Beyond the people who know your name" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_10_cargo_port.mp4"
          mode="fullbleed"
          kicker="GLOBAL TRADE"
          markerNote="Suppliers never see your face."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={226}>
            <SafeKicker label="FINAL SCORECARD · 1970" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 255 }}>
              <HeroMetricCard tag="UNCLEARED PAPER" sub="Murphy (1978) backlog" accent="red" width={480}>
                £5.0B
              </HeroMetricCard>
            </div>
            <ThermalReceipt
              header="EP07 KEY FACTS"
              subHeader="TRACK 2 SUMMARY"
              footer="SOURCES IN DESCRIPTION"
              framesPerLine={1}
              items={[
                { label: "Closure duration", price: "200 days" },
                { label: "Informal pubs", price: "~11,000" },
                { label: "1970 Real GDP", price: "+2.66%" },
                { label: "Firms diverting staff", price: "60%" },
                { label: "Fraud cases probed", price: "750" },
              ]}
              x={720}
              y={215}
              width={680}
            />
            <SourceBadge tag="TRACK 2 VERIFIED" text="All figures cited in description" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={227}>
            <SafeKicker label="EDUCATIONAL NOTICE" tone="ink" left={88} top={112} />
            <div
              style={{
                position: "absolute",
                left: 180,
                right: 180,
                top: 290,
                backgroundColor: NBE_COLORS.receipt,
                border: `4px solid ${NBE_COLORS.ink}`,
                padding: "48px 58px",
                boxShadow: "0 20px 42px rgba(17,17,17,0.14)",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>
                DISCLAIMER · YPP COMPLIANCE
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 1.18 }}>
                Historical economic education only.
                <br />
                Never financial, tax, or investment advice.
              </div>
            </div>
            <SourceBadge tag="NOT BORING ECONOMICS" text="Primary Track 2 sources linked below" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: ep08_tease (1967..2285) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_12_office_digital.mp4"
          mode="split"
          side="right"
          kicker="NEXT EPISODE · EP08"
          markerNote="Back to live Wall Street filings."
        >
          <SafeKicker label="TRACK 1 · FORM 10-K" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 265 }}>
            <HeroMetricCard tag="COMING NEXT" sub="Modern corporate cash paradox" accent="ink" width={480}>
              EP 08
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Live SEC 10-K Audit!" left={88} bottom={120} tone="red" fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={232}>
            <SafeKicker label="READ THE REAL FILINGS" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="NOT BORING ECONOMICS"
              subHeader="PRIMARY EVIDENCE ROTATION"
              footer="2 NON-COMPANY : 1 COMPANY"
              framesPerLine={1}
              items={[
                { label: "EP06 · Track 2", price: "Baumol's Cost Disease" },
                { label: "EP07 · Track 2", price: "Ireland 1970 Strikes" },
                { label: "EP08 · Track 1", price: "Live SEC Form 10-K" },
              ]}
              circleIndex={2}
              circleStartFrame={14}
              x={600}
              y={230}
              width={700}
            />
            <SourceBadge tag="2:1 ROTATION" text="Macro/History ↔ Company Forensics" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_01_bank_columns.mp4"
          mode="fullbleed"
          kicker="THANKS FOR WATCHING"
          markerNote="Subscribe for the next audit."
          badgeText="EP08 NEXT"
          badgeSub="Live SEC 10-K Forensics"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
