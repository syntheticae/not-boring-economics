import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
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
} from "../components/ep10Ui";
import { buildBeatSfx, getBeat, getEp10Chapter, sliceSubShots } from "./chapterHelpers";

const CH07 = getEp10Chapter("ch07");
const B1 = getBeat(CH07, "two_jobs_split"); // 0..523
const B2 = getBeat(CH07, "regressive_trap"); // 523..1286
const B3 = getBeat(CH07, "closing_verdict"); // 1286..2343

const S1 = sliceSubShots(B1, 145); // [131, 131, 131, 130]
const S2 = sliceSubShots(B2, 145); // [128, 127, 127, 127, 127, 127]
const S3 = sliceSubShots(B3, 145); // [133, 132, 132, 132, 132, 132, 132, 132]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](131) + S1[3](130) = 261
 * B2: S2[0](128) + S2[3](127) = 255
 * B3: S3[0](133) + S3[3](132) + S3[6](132) = 397
 * Total = 913f (39.0% of 2343f).
 */
export const brollDurationFrames = 913;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep10Ch07TwoJobsVerdict: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[4].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 28 },
    { frame: B3.startFrame + S3[7].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 492, endFrame: 510, fadeFrames: 5 },
          { startFrame: 1252, endFrame: 1270, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: two_jobs_split (0..523) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_12_small_bills_wallet.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="CHAPTER 07 · ONE CLOSING LEDGER (1932–2026)"
          markerNote="Ninety years of data snap the entire monetary puzzle into focus."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={702}>
              <SafeKicker label="THE TWO OPPOSITE JOBS WE ASK MONEY TO DO" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 235, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "36px 42px", boxShadow: "0 22px 44px rgba(17,17,17,0.16)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.8 }}>
                    JOB #01 · MEDIUM OF EXCHANGE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 18 }}>
                    MOVE FAST TODAY
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: NBE_COLORS.ink, marginTop: 22, lineHeight: 1.45 }}>
                    30-day expiration stamps supercharge Job #1 — turning stagnant bills into a 9–10× velocity machine.
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.muted}`, padding: "36px 42px", boxShadow: "0 22px 44px rgba(17,17,17,0.28)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(255,255,255,0.75)", letterSpacing: 1.8 }}>
                    JOB #02 · STORE OF VALUE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 94, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                    HOLD VALUE TOMORROW
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, color: "rgba(255,255,255,0.88)", marginTop: 22, lineHeight: 1.45 }}>
                    Stamping every paycheck blows up Job #2 — destroying emergency cash cushions and triggering capital flight.
                  </div>
                </div>
              </div>
              <SourceBadge tag="MONETARY TENSION" text="Supercharging Job #1 universally breaks Job #2" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={703}>
            <SafeKicker label="THE CORE TRADE-OFF" tone="ink" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="JOB #1: MEDIUM OF EXCHANGE"
              leftValue={10}
              leftPrefix=""
              leftSuffix="× SPEED"
              leftDecimals={0}
              leftSub="Supercharged by 30-day demurrage stamps"
              unitCount={50}
              unitShape="box"
              rightEyebrow="JOB #2: STORE OF VALUE"
              rightStat="BROKEN"
              rightSub="Rent savings & shop tills rot -12%/yr"
              rightCutoutSrc="media/ep10/hourglass_cutout.png"
              startFrame={0}
              slamFrame={18}
              x={88}
              y={220}
              width={1740}
              height={605}
            />
            <SourceBadge tag="90-YEAR SYNTHESIS" text="Two jobs pulling in opposite directions" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_01_cash_hands.mp4"
          startFrom={24}
          mode="fullbleed"
          kicker="WHO ACTUALLY PAYS THE ROT TAX?"
          markerNote="Universal expiring cash does not hit every household equally."
        />
      </Sequence>

      {/* ==================== BEAT 2: regressive_trap (523..1286) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_02_hundred_bills.mp4"
          startFrom={30}
          mode="split"
          side="left"
          kicker="THE REGRESSIVE INCIDENCE TRAP"
          markerNote="Wealthy savers hold stocks & land; working families hold cash."
        >
          <SafeKicker label="UNEVEN TAX BURDEN" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="WHO ABSORBS -12%/YR" sub="Rent cash, shop tills & unbanked" accent="red" width={490}>
              CASH POOR
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Stocks & real estate pay 0% stamp!" left={88} bottom={128} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={706}>
              <SafeKicker label="WHO DODGES A 12% ROT TAX VS. WHO PAYS IT" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 225, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "34px 40px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 1.8 }}>
                    WEALTHY PORTFOLIOS · 0% STAMP
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 46, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 14 }}>
                    Effortless Dodge
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.48 }}>
                    Park wealth in stocks, government bonds, foreign currencies, and real estate — assets that never require a monthly stamp.
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "34px 40px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#F3D3CF", letterSpacing: 1.8 }}>
                    WORKING FAMILIES · FULL -12%/YR
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 46, fontWeight: 800, color: "#FFFFFF", marginTop: 14 }}>
                    Absorb The Full Decay
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, color: "rgba(255,255,255,0.88)", marginTop: 18, lineHeight: 1.48 }}>
                    Emergency rent cushions, small corner-shop cash registers, and unbanked households carry the highest cash share of net worth.
                  </div>
                </div>
              </div>
              <SourceBadge tag="INCIDENCE AUDIT" text="Bundesbank (2014): universal cash decay acts like a regressive tax" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={707}>
            <SafeKicker label="THE QUIET MODERN COMPROMISE" tone="ink" left={88} top={112} />
            <MarkerSplitBar
              title="Why Central Banks Chose ~2% Target Inflation Over 12% Demurrage"
              subtitle="Mild 2% annual inflation acts as a gentle, non-confiscatory nudge against infinite hoarding"
              segments={[
                { label: "Modern 2% Target Inflation (Gentle Nudge)", value: 2, displayValue: "2%/YR" },
                { label: "Wörgl 12% Annual Stamp Tax (6× Harsher)", value: 10, displayValue: "12%/YR", isRed: true },
              ]}
              x={88}
              y={245}
              width={1220}
              height={460}
              seed={707}
            />
            <div style={{ position: "absolute", left: 1355, top: 270 }}>
              <HeroMetricCard tag="MODERN COMPROMISE" sub="Gentle anti-hoarding nudge" accent="ink" width={460}>
                ~2% / YR
              </HeroMetricCard>
            </div>
            <SourceBadge tag="MONETARY DESIGN" text="Mild target inflation preserves savings without stamp bureaucracy" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_09_bank_colonnade.mp4"
          startFrom={24}
          mode="fullbleed"
          kicker="THE DEFIBRILLATOR ANALOGY"
          markerNote="Life-saving jolt in cardiac arrest — dangerous if run 24/7."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={709}>
            <SafeKicker label="CRISIS TOOL VS. PERMANENT SYSTEM" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 265, width: 1160 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                THE ECONOMIC DEFIBRILLATOR
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 18 }}>
                SAVES A{" "}
                <RedPenWrap mode="circle" startFrame={12} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>CRASH</span>
                </RedPenWrap>{" "}
                · BREAKS A BOOM
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                You don&apos;t run a defibrillator 24 hours a day on a healthy heart.
              </div>
            </div>
            <SourceBadge tag="DIAGNOSIS" text="Context determines whether demurrage heals or overheats" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={710}>
            <SafeKicker label="THE TWO-REGIME SCOREBOARD" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 235, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "34px 40px" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 1.8 }}>
                  FROZEN DEPRESSION TOWN (WÖRGL 1932)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 16, lineHeight: 0.96 }}>
                  9–10× VELOCITY · -16% JOBLESS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, color: NBE_COLORS.inkSoft, marginTop: 18, lineHeight: 1.45 }}>
                  Idle workers + zero inflation → expiration acts as a life-saving defibrillator putting roofs over heads.
                </div>
              </div>
              <div style={{ backgroundColor: NBE_COLORS.red, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "34px 40px", color: "#FFFFFF" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "rgba(255,255,255,0.88)", letterSpacing: 1.8 }}>
                  FULL-EMPLOYMENT MODERN ECONOMY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: "#FFFFFF", marginTop: 16, lineHeight: 0.96 }}>
                  ASSET FLIGHT · HOT-POTATO P↑
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 23, color: "rgba(255,255,255,0.92)", marginTop: 18, lineHeight: 1.45 }}>
                  Output Q hits capacity → forced decay punishes cash savers, sparks asset flight, and bids up consumer prices.
                </div>
              </div>
            </div>
            <SourceBadge tag="COMPLETE LEDGER" text="1932 Wörgl × 2003 Chiemgauer × 2015 NIRP × 2020 Hangzhou" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: closing_verdict (1286..2343) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_05_austria_alpine.mp4"
          startFrom={34}
          mode="fullbleed"
          kicker="HOW MODERN ECONOMICS SOLVED THE PARADOX"
          markerNote="Separate the two tools instead of breaking one currency."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={712}>
              <SafeKicker label="THE TWO-TOOL SOLUTION" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 88, top: 235, width: 1744, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
                <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "36px 42px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.ink, letterSpacing: 1.8 }}>
                    TOOL #01 · EVERYDAY PAYCHECKS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 16, lineHeight: 0.96 }}>
                    KEEP DURABLE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 22 }}>
                    Protect working-family savings &amp; emergency cash cushions.
                  </div>
                </div>
                <div style={{ backgroundColor: NBE_COLORS.ink, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "36px 42px" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#F3D3CF", letterSpacing: 1.8 }}>
                    TOOL #02 · CRISIS STIMULUS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: NBE_COLORS.red, marginTop: 16, lineHeight: 0.96 }}>
                    EXPIRE VOUCHERS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 40, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
                    3.4–5.8× velocity jolt strictly during recessions — zero rot tax on wages.
                  </div>
                </div>
              </div>
              <SourceBadge tag="POLICY SYNTHESIS" text="Durable base money + time-limited crisis vouchers" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={713}>
            <SafeKicker label="THE VERDICT ON 30-DAY EXPIRING MONEY" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 270, width: 1180 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 132, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94 }}>
                SEPARATE THE TWO TOOLS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                Durable paychecks for life. Expiring vouchers for a crash.
              </div>
            </div>
            <ForensicStamp
              topLabel="EP10 VERDICT"
              text="CASE CLOSED"
              subLabel="90 years of receipts audited"
              x={1300}
              y={330}
              width={510}
              startFrame={14}
              rotationDeg={-3}
            />
            <SourceBadge tag="NOT BORING ECONOMICS" text="Forensic monetary history · Never financial advice" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_10_mobile_voucher.mp4"
          startFrom={28}
          mode="fullbleed"
          kicker="TARGETED CRISIS VOUCHERS"
          markerNote="Use the defibrillator only when the heart actually stops."
        />
      </Sequence>

      {/* Final 90-Year Forensic Verdict Receipt */}
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={715}>
            <SafeKicker label="THE 90-YEAR CLOSING RECEIPT (1932–2026)" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="NOT BORING ECONOMICS · EP10"
              subHeader="90-YEAR EXPIRING MONEY AUDIT"
              items={[
                { label: "Wörgl (1932 · 1%/mo)", price: "9–10× VEL" },
                { label: "Wörgl vs. Austria Jobs", price: "-16% / +19%" },
                { label: "Chiemgauer (6%/yr)", price: "<0.002% GDP" },
                { label: "ECB / SNB NIRP Floor", price: "0% CASH WALL" },
                { label: "Hangzhou Vouchers", price: "3.4–5.8×" },
                { label: "Verdict: Wages / Crisis", price: "KEEP / EXPIRE" },
              ]}
              circleIndex={5}
              circleStartFrame={12}
              printStartFrame={-20}
              footer="Economics with receipts — never financial advice"
              framesPerLine={1}
              x={100}
              y={185}
              width={760}
              rotationDeg={-1.0}
            />
            <div style={{ position: "absolute", left: 955, top: 245, width: 850 }}>
              <HeroMetricCard tag="FINAL TAKEAWAY" sub="Durable wages + expiring crisis vouchers" accent="red" width={520}>
                2 TOOLS
              </HeroMetricCard>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 32, lineHeight: 1.28 }}>
                Every figure verified from 1932 archives, Bundesbank reports, ECB/SNB decisions &amp; UChicago/NBER studies.
              </div>
            </div>
            <SourceBadge tag="ALL SOURCES IN DESCRIPTION" text="Track 3 Verified · Educational Only" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={716}>
            <SafeKicker label="NEXT EPISODE · TRACK 1 COMPANY FORENSICS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, top: 235, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 2 }}>
                COMING NEXT ON NOT BORING ECONOMICS · EP11
              </div>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 18, lineHeight: 1.12 }}>
                Cracking Open Another Corporate Form 10-K
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 24 }}>
                Auditing a billion-dollar illusion hiding in plain sight.
              </div>
            </div>
            <div style={{ position: "absolute", left: 1290, top: 250 }}>
              <Img src={staticFile("media/ep10/stamp_note_cutout.png")} style={{ width: 500, filter: "drop-shadow(0 18px 28px rgba(17,17,17,0.22))" }} />
            </div>
            <SourceBadge tag="NEXT UP · EP11" text="Company Forensics Track 1 · Audited SEC Filings" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep10/broll/broll_11_euro_cash.mp4"
          startFrom={36}
          mode="fullbleed"
          kicker="ECONOMICS WITH RECEIPTS"
          markerNote="Subscribe for the next audited Form 10-K teardown."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
            <DarkLedgerGrid />
            <MotionHold seed={718}>
              <SafeKicker label="NOT BORING ECONOMICS · EPISODE 10" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 290, width: 1720, textAlign: "center" }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 800, letterSpacing: 3, color: NBE_COLORS.red }}>
                  SUBSCRIBE FOR ECONOMICS WITH RECEIPTS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
                  SEE YOU IN{" "}
                  <RedPenWrap mode="underline" startFrame={8} padX={10} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>EPISODE 11</span>
                  </RedPenWrap>
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 28 }}>
                  Real ledgers · Zero fluff · Never financial advice.
                </div>
              </div>
              <SourceBadge tag="EP10 COMPLETE" text="All verified sources linked below" right={88} bottom={44} dark />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
