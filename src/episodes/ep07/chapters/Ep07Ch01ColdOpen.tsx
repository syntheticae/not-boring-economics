import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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

const CH01 = getEp07Chapter("ch01");
const B1 = getBeat(CH01, "audit_slam"); // 0..598
const B2 = getBeat(CH01, "closure_freeze"); // 598..1172
const B3 = getBeat(CH01, "gdp_paradox"); // 1172..1693

const S1 = sliceSubShots(B1, 145); // [120, 120, 120, 119, 119]
const S2 = sliceSubShots(B2, 145); // [144, 144, 143, 143]
const S3 = sliceSubShots(B3, 145); // [131, 130, 130, 130]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](120) + S1[2](120) = 240
 * B2: S2[0](144) + S2[2](143) = 287
 * B3: S3[1](130) = 130
 * Total = 657f (38.8% of 1693f).
 */
export const brollDurationFrames = 657;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep07Ch01ColdOpen: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 36 },
    { frame: 22, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 30 },
    { frame: B1.startFrame + S1[3].startFrame + 4, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B3.startFrame + S3[2].startFrame + 14, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 560, endFrame: 578, fadeFrames: 5 },
          { startFrame: 1138, endFrame: 1156, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: audit_slam (0..598) ==================== */}
      {/* 0-4s: Full-bleed daylight neoclassical bank columns + Form10KLineAuditSlam */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep07/broll/broll_01_bank_columns.mp4"
            mode="fullbleed"
            kicker="MAY 1, 1970 · IRELAND"
            markerNote="Four banks shut every door."
          />
          <div
            style={{
              position: "absolute",
              left: 88,
              top: 230,
              backgroundColor: "rgba(17,17,17,0.92)",
              borderLeft: `10px solid ${NBE_COLORS.red}`,
              padding: "22px 36px 26px 36px",
              boxShadow: "0 24px 48px rgba(17,17,17,0.42)",
              display: "inline-block",
              maxWidth: 1560,
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 700, letterSpacing: 2, color: NBE_COLORS.red }}>
              ARCHIVE AUDIT · LINE 01
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98, marginTop: 8, whiteSpace: "nowrap" }}>
              <RedPenWrap mode="underline" startFrame={16} padX={6} padY={10} color={NBE_COLORS.red}>
                4 BANKS LOCKED · 85% FROZEN
              </RedPenWrap>
            </div>
          </div>
          <SourceBadge tag="TRACK 2 ARCHIVE" text="Central Bank of Ireland (1971) · BoE Archive" right={88} bottom={44} dark />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={11}>
            <SafeKicker label="CHAPTER 01 · THE 200-DAY FREEZE" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="IRISH CLEARING DISPUTE"
              subHeader="MAY 1 – NOV 17, 1970"
              items={[
                { label: "Bank of Ireland Group", price: "CLOSED" },
                { label: "Allied Irish Banks", price: "CLOSED" },
                { label: "Northern Bank", price: "CLOSED" },
                { label: "Ulster Bank", price: "CLOSED" },
                { label: "DAYS SHUT", price: "200 DAYS" },
              ]}
              circleIndex={4}
              circleStartFrame={18}
              footer="Clearing money supply stalled"
              framesPerLine={1}
              x={140}
              y={220}
              width={560}
              rotationDeg={-1.8}
            />
            <div style={{ position: "absolute", left: 840, top: 270 }}>
              <HeroMetricCard tag="SYSTEM SHARE AFFECTED" sub="Locked inside bank vaults" accent="red" width={500}>
                ~85%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CBI 1971" text="Associated Banks dispute · 200 days closed" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_03_locked_door.mp4"
          mode="fullbleed"
          kicker="NO ATMS · NO CARDS"
          markerNote="Cash ran dry fast."
          badgeText="200 DAYS"
          badgeSub="May 1 – Nov 17, 1970"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={14}>
              <SafeKicker label="THE UNLIKELY REPLACEMENT" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 250 }}>
                <HeroMetricCard tag="INFORMAL CLEARINGHOUSES" sub="Local neighborhood counters" accent="light" width={480}>
                  11,000
                </HeroMetricCard>
              </div>
              <MarkerSplitBar
                title="Who Cleared Ireland?"
                subtitle="Bank locks vs. local pub & shop counters"
                segments={[
                  { label: "Pubs", value: 11, displayValue: "11,000", isRed: true },
                  { label: "Local Shops", value: 12, displayValue: "12,000" },
                ]}
                x={650}
                y={230}
                width={1120}
                height={470}
              />
              <SourceBadge tag="CORE ECON" text="Unit 10 · Murphy (1978) contemporary count" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={15}>
            <SafeKicker label="PAPER TRUST" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 230, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                Regulars wrote personal cheques across pub counters—
                <div style={{ marginTop: 26 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={14} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>and kept a nation moving.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="UNCLEARED BACKLOG"
              text="£5 BILLION"
              subLabel="MURPHY (1978) END-OF-STRIKE EST."
              x={110}
              y={595}
              width={560}
              startFrame={20}
              rotationDeg={-3}
            />
            <div style={{ position: "absolute", left: 1240, top: 515 }}>
              <HeroMetricCard tag="MURPHY (1978) EST." sub="Nearly 3× Ireland's GDP" accent="ink" width={480}>
                £5.0B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MANCHESTER SCHOOL" text="Antoin E. Murphy (1978), p. 43" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: closure_freeze (598..1172) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_03_locked_door.mp4"
          mode="split"
          side="left"
          kicker="APRIL – NOV 1970"
          markerNote="Vaults stayed sealed."
        >
          <SafeKicker label="DISRUPTION WINDOW" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 250 }}>
            <HeroMetricCard tag="CALENDAR CLOSURE" sub="Full clearing took ~1 year" accent="ink" width={480}>
              6.5 mo
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="April backlog → early 1971" left={88} bottom={120} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={22}>
            <SafeKicker label="CLEARING SYSTEM SHOCK" tone="ink" left={88} top={112} />
            <MarkerSplitBar
              title="Ireland's 1970 Money Supply"
              subtitle="Share frozen in Associated Banks vs. cash & non-Associated"
              segments={[
                { label: "Frozen Clearing Accounts", value: 85, displayValue: "~85%", isRed: true },
                { label: "Cash & Open Accounts", value: 15, displayValue: "~15%" },
              ]}
              x={88}
              y={230}
              width={1140}
              height={460}
            />
            <div style={{ position: "absolute", left: 1300, top: 260 }}>
              <HeroMetricCard tag="EXCHANGE PEG" sub="1970: £1 ≈ $2.40 USD" accent="light" width={480}>
                1 : 1
              </HeroMetricCard>
            </div>
            <SourceBadge tag="CBI / BoE" text="Irish pound pegged 1:1 to British sterling" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          brightness={1.2}
          mode="fullbleed"
          kicker="DE FACTO BANKERS"
          markerNote="Bartenders read credit risk."
          badgeText="11,000 PUBS"
          badgeSub="Replaced 4 clearing banks"
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={24}>
            <SafeKicker label="AUDIT QUESTION" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="WHAT ACTUALLY HAPPENED?"
              items={[
                { label: "Banks closed", price: "200 DAYS" },
                { label: "Uncleared cheques", price: "£5.0B" },
                { label: "Annual 1970 GDP", price: "£1.83B" },
                { label: "Real GDP growth", price: "+2.66%" },
              ]}
              circleIndex={3}
              circleStartFrame={18}
              subHeader="IRELAND 1970 SCOREBOARD"
              footer="Myth vs. archival evidence"
              framesPerLine={1}
              x={640}
              y={210}
              width={640}
              rotationDeg={1.4}
            />
            <ContrastPenTag text="Wait — it GREW?!" left={120} top={390} tone="red" fontSize={48} />
            <SourceBadge tag="WORLD BANK" text="1970 nominal GDP $4.40B ≈ £1.83B" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: gdp_paradox (1172..1693) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={31}>
              <SafeKicker label="THE 1970 PARADOX" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 245 }}>
                <HeroMetricCard tag="1970 REAL GDP GROWTH" sub="World Bank / OECD series" accent="red" width={500}>
                  +2.66%
                </HeroMetricCard>
              </div>
              <ThermalReceipt
                header="MACRO SCOREBOARD"
                subHeader="WORLD BANK / OECD SERIES"
                footer="STRIKE YEAR STAYED POSITIVE"
                framesPerLine={1}
                items={[
                  { label: "1968 Real GDP", price: "+8.24%" },
                  { label: "1969 Real GDP", price: "+5.86%" },
                  { label: "1970 (Strike Year)", price: "+2.66%" },
                  { label: "1971 Real GDP", price: "+3.47%" },
                ]}
                circleIndex={2}
                circleStartFrame={16}
                x={760}
                y={220}
                width={620}
                rotationDeg={1.6}
              />
              <SourceBadge tag="THEGLOBALECONOMY" text="World Bank / OECD Ireland real GDP" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep07/broll/broll_05_counter_service.mp4"
          mode="fullbleed"
          kicker="ZERO SHUTDOWN"
          markerNote="Shops & counters kept trading."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={33}>
            <SafeKicker label="FORENSIC ROADMAP" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Stack of Uncleared Paper vs. Economy"
              subtitle="£5B Murphy (1978) backlog vs £1.83B 1970 GDP"
              data={[
                { label: "1970 GDP", value: 1.83, displayValue: "£1.83B" },
                { label: "Uncleared Cheques", value: 5.0, displayValue: "£5.0B", isRed: true },
              ]}
              x={88}
              y={220}
              width={1140}
              height={590}
              seed={33}
            />
            <ForensicStamp
              topLabel="RATIO"
              text="2.7× GDP"
              subLabel="BoE mid-strike: >£3B"
              x={1300}
              y={330}
              width={480}
              startFrame={16}
              rotationDeg={-4}
            />
            <SourceBadge tag="BoE / MURPHY" text="BoE mid-strike >£3B · Final backlog ~£5B" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={34}>
            <SafeKicker label="COMING UP · NO ROMANTICISM" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 245, right: 88 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.1 }}>
                How did it work —{" "}
                <RedPenWrap mode="underline" startFrame={14} padX={8} padY={10} color={NBE_COLORS.red}>
                  and what was the hidden bill?
                </RedPenWrap>
              </div>
              <div style={{ display: "flex", gap: 36, marginTop: 64 }}>
                <ThermalReceipt
                  header="THREE QUESTIONS"
                  subHeader="EP07 AUDIT ROADMAP"
                  footer="TRACK 2 ARCHIVE EVIDENCE"
                  framesPerLine={1}
                  items={[
                    { label: "01. How pubs cleared cheques", price: "CH 03–04" },
                    { label: "02. Why GDP stayed positive", price: "CH 05" },
                    { label: "03. Fraud, stalls & 750 cases", price: "CH 06" },
                  ]}
                  x={0}
                  y={0}
                  width={680}
                />
              </div>
            </div>
            <SourceBadge tag="EP07 AUDIT" text="Track 2: Central Bank & academic archives" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
