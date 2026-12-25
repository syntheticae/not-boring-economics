import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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
} from "../components/ep12Ui";
import { buildBeatSfx, getBeat, getEp12Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp12Chapter("ch03");
const B1 = getBeat(CH03, "teger_three_phases");
const B2 = getBeat(CH03, "murnighan_2000");
const B3 = getBeat(CH03, "penny_auction_audit");

const S1 = sliceSubShots(B1, 145); // [126, 126, 126, 126, 125, 125, 125]
const S2 = sliceSubShots(B2, 145); // [131, 131, 131, 130, 130]
const S3 = sliceSubShots(B3, 145); // [134, 134, 134, 133x7]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](126) + S1[3](126) + S1[6](125) = 377
 * B2: S2[0](131) + S2[3](130) = 261
 * B3: S3[0](134) + S3[3](133) + S3[6](133) + S3[9](133) = 533
 * Total = 1171f (40.9% of 2865f).
 */
export const brollDurationFrames = 1171;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep12Ch03ClassroomToPennyAuctions: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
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
          { startFrame: 851, endFrame: 869, fadeFrames: 5 },
          { startFrame: 1504, endFrame: 1522, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: teger_three_phases (0..879) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_06_edinburgh_campus.mp4"
            mode="fullbleed"
            kicker="PSYCHOLOGY MEETS GAME THEORY · ALLAN TEGER (1980)"
            markerNote="Human ego pours gasoline right onto the mathematical ladder."
          />
          <ContrastPenTag text="Too Much Invested to Quit (Teger, 1980)" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={312}>
              <SafeKicker label="TEGER (1980) · THE 3-STAGE PSYCHOLOGICAL FLIP" tone="red" left={88} top={112} />
              <MarkerFlowDiagram
                title="How Your Brain Mutates Mid-Auction"
                subtitle="ALLAN TEGER (1980) LABORATORY PAIRS · MOTIVE SHIFT BY BID LEVEL"
                layout="horizontal"
                nodes={[
                  { id: "profit", label: "1. PROFIT", sub: "$0.05–$0.95 · Cheap $1" },
                  { id: "damage", label: "2. DAMAGE", sub: "$1.00–$2.00 · Rescue bid", isRed: true },
                  { id: "spite", label: "3. SPITE", sub: "$2.00+ · Punish rival!", isRed: true },
                ]}
                edges={[
                  { from: "profit", to: "damage", label: "Pass 95¢" },
                  { from: "damage", to: "spite", label: "Ego Lock", isRed: true },
                ]}
                x={100}
                y={192}
                width={1720}
                height={680}
                startFrame={-28}
              />
              <SourceBadge tag="TEGER (1980)" text="Too Much Invested to Quit (Pergamon Press)" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={313}>
            <SafeKicker label="STAGE 1 → STAGE 2 → STAGE 3" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="ALLAN I. TEGER (1980) · LABORATORY ESCALATION FINDINGS"
              filingMeta="TOO MUCH INVESTED TO QUIT · PERGAMON PRESS"
              excerptLines={[
                { text: "Phase 1 (Economic): Players bid purely to grab a $1 bill for less than its face value." },
                { text: "Phase 2 (Damage Control): At $0.95–$1.00, the motive flips to rescuing a sunk bid.", highlightPhrase: "rescuing a sunk bid", highlightColor: "red", highlightFrame: 10 },
                { text: "Phase 3 (Interpersonal Spite): Past $2.00, math vanishes — players raise just to save face.", highlightPhrase: "raise just to save face", highlightColor: "red", highlightFrame: 22 },
              ]}
              marginNote="Nobody is chasing profit past $2 — they're fighting ego!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={-0.6}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_08_boardroom.mp4"
          mode="split"
          side="left"
          kicker="THE PUBLIC-ROOM EFFECT"
          markerNote="When peers watch, quitting feels like public humiliation."
        >
          <SafeKicker label="STAGE 3 MOTIVE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="PAST $2.00 ON A $1 BILL" sub="Cold arithmetic disappears" accent="ink" width={490}>
              EGO WAR
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Pay extra just so your rival blinks first!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={315}>
            <SafeKicker label="PSYCHOLOGICAL INFLECTION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                WHY HIGH-IQ ROOMS ESCALATE HARDEST
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                PROFIT →{" "}
                <RedPenWrap mode="underline" startFrame={10} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>SPITE</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                You stop calculating dollars and start protecting status.
              </div>
            </div>
            <ForensicStamp
              topLabel="TEGER PHASE 3"
              text="SAVE FACE"
              subLabel="Math exits the room"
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
          <MotionHold seed={316}>
            <SafeKicker label="MINDSET AUDIT · BY BID ZONE" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="PSYCHOLOGY CHECKLIST"
              subHeader="ALLAN TEGER (1980) STAGES"
              items={[
                { label: "Stage 1 ($0.05 – $0.95)", price: "PROFIT" },
                { label: "Stage 2 ($1.00 – $2.00)", price: "SUNK COST" },
                { label: "Stage 3 (Above $2.00)", price: "SPITE / EGO" },
                { label: "Who Benefits Most?", price: "AUCTIONEER" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              footer="SOURCE: TEGER (1980), TOO MUCH INVESTED TO QUIT"
              x={540}
              y={176}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_05_classroom.mp4"
            mode="fullbleed"
            kicker="PROOF INSIDE AN ELITE BUSINESS SCHOOL"
            markerNote="Now watch two Kellogg executive MBAs lock eyes over $20."
          />
          <ContrastPenTag text="Kellogg Executive MBA: $20 → $2,000!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: murnighan_2000 (879..1532) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_09_exec_meeting.mp4"
            mode="fullbleed"
            kicker="KEITH MURNIGHAN (2002) · KELLOGG EXECUTIVE MBA"
            markerNote="Routine classes pushed a $20 bill past $50 — one hit $2,000."
          />
          <ContrastPenTag text="Journal of Management Education (2002)" left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={322}>
              <SafeKicker label="MURNIGHAN (2002) · EXECUTIVE MBA RECORD" tone="red" left={88} top={112} />
              <ComparisonScaleBoard
                leftEyebrow="DOCUMENTED WINNING BID (KELLOGG MBA)"
                leftValue={2000}
                leftPrefix="$"
                leftSuffix=""
                leftDecimals={0}
                leftSub="Extreme executive classroom escalation (Murnighan, 2002)"
                unitCount={80}
                unitShape="card"
                rightEyebrow="ACTUAL PRIZE ON THE PODIUM"
                rightStat="$20"
                rightSub="100× face value — neither player wanted to blink first!"
                rightCutoutSrc="media/ep12/auction_paddle_cutout.png"
                startFrame={-20}
                slamFrame={6}
                x={88}
                y={180}
                width={1744}
                height={760}
              />
              <SourceBadge tag="MURNIGHAN (2002)" text="Journal of Management Education 26(1):56–69 · Typical MBA $20 bids >$50" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={323}>
            <SafeKicker label="INTELLIGENCE IS NO IMMUNITY" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                KELLOGG EXECUTIVE MBA SEMINAR
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                $2,000 FOR $20
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Neither bidder thought a $20 was worth $2K — they refused to look weak.
              </div>
            </div>
            <ForensicStamp
              topLabel="EXTREME CASE"
              text="100× FACE"
              subLabel="Murnighan (2002)"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_06_edinburgh_campus.mp4"
          mode="split"
          side="right"
          kicker="NOT JUST A CLASSROOM GAME"
          markerNote="Tech startups weaponized this exact rule online."
        >
          <SafeKicker label="THE COMMERCIAL CLONE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="PENNY AUCTION CLICK FEE" sub="Non-refundable — win or lose!" accent="red" width={490}>
              $0.75 / BID
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Meet Swoopo — the digital Dollar Auction!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={325}>
            <SafeKicker label="EXECUTIVE CLASSROOM BENCHMARK" tone="ink" left={88} top={112} />
            <MarkerChart
              title="What Kellogg MBA Classes Paid for One $20 Bill"
              subtitle="MURNIGHAN (2002) · JOURNAL OF MANAGEMENT EDUCATION"
              data={[
                { label: "Face Value", value: 20, displayValue: "$20" },
                { label: "Routine Class Win", value: 55, displayValue: ">$50" },
                { label: "Extreme Case", value: 2000, displayValue: "$2,000", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="MURNIGHAN (2002)" text="High-status rooms amplify Stage 3 interpersonal escalation" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: penny_auction_audit (1532..2865) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_11_phone_bid.mp4"
            mode="fullbleed"
            kicker="COMMERCIAL DOLLAR AUCTIONS · SWOOPO"
            markerNote="Every click adds $0.01 to the price and charges $0.75 forever."
          />
          <ContrastPenTag text="1¢ tick + countdown reset + 75¢ non-refundable click!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* Continuous 2D Desk Camera Glide connecting Swoopo mechanics -> Augenblick (2016) Audit */}
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 1110, fy: 640, zoom: 0.96 },
              { frame: 60, fx: 1200, fy: 660, zoom: 0.95 },
              { frame: 126, fx: 1290, fy: 680, zoom: 0.99 },
            ]}
          >
            {/* Left Desk Card: Penny Auction Mechanics */}
            <div style={{ position: "absolute", left: 410, top: 340, width: 730, backgroundColor: "#EFECE4", border: `4px solid ${NBE_COLORS.ink}`, borderTop: `12px solid ${NBE_COLORS.ink}`, padding: "28px 34px", boxShadow: "0 24px 48px rgba(17,17,17,0.16)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted }}>SWOOPO MECHANIC · ALL-PAY DIGITAL ENGINE</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 80, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 10 }}>75¢ PER CLICK</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 18 }}>• Displayed price ticks up just $0.01</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 8 }}>• Countdown clock resets on every bid</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red, marginTop: 16 }}>Fee is non-refundable — win or lose!</div>
            </div>

            {/* Right Desk Card: UC Berkeley Audit */}
            <div style={{ position: "absolute", left: 1210, top: 380, width: 770, backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "28px 34px", boxShadow: "0 24px 48px rgba(17,17,17,0.18)" }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.red }}>AUGENBLICK (2016) · UC BERKELEY HAAS</div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 80, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 10 }}>166,000 AUCTIONS</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 18 }}>• Theory predicts: 0% expected profit</div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 8 }}>• Audited reality: &gt;50% average margins</div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 16 }}>Cash prizes (2,000+): 204% of face value!</div>
            </div>
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={333}>
            <SafeKicker label="AUGENBLICK (2016) · REVIEW OF ECONOMIC STUDIES" tone="red" left={88} top={112} />
            <MarkerSplitBar
              title="Swoopo Cash Auctions: Real Revenue vs. Face Value (204%)"
              subtitle="NED AUGENBLICK (2016) · >2,000 DIRECT CASH PRIZE AUCTIONS"
              segments={[
                { label: "Cash Prize Cost", value: 100, displayValue: "100% Face" },
                { label: "Excess Bidder Overpay", value: 104, displayValue: "+104% Overpay", isRed: true },
              ]}
              x={120}
              y={260}
              width={1680}
              height={430}
              startFrame={-28}
            />
            <ContrastPenTag text="Shoppers paid $2.04 for every $1.00 of literal cash!" left={120} bottom={122} fontSize={42} tone="red" />
            <SourceBadge tag="REVIEW OF ECON. STUDIES" text="Augenblick (2016) Vol. 83(1):58–86 · 166,000 total auctions" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_10_analyst_desk.mp4"
          mode="split"
          side="left"
          kicker="UC BERKELEY HAAS AUDIT · 4 YEARS OF DATA"
          markerNote="166,000 auctions prove theory failed in the real world."
        >
          <SafeKicker label="THEORY VS. REALITY" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="AVG AUCTIONEER MARGIN" sub="Rational model predicted 0%" accent="red" width={490}>
              &gt;50%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Sunk-cost fallacy printed huge house margins!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={335}>
            <SafeKicker label="SWOOPO PENNY AUCTION LEDGER" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="AUGENBLICK (2016) AUDIT"
              subHeader="REVIEW OF ECONOMIC STUDIES 83(1)"
              items={[
                { label: "Total Auctions Audited", price: "166,000" },
                { label: "Non-Refundable Bid Fee", price: "$0.75 / CLICK" },
                { label: "Rational Equilibrium Profit", price: "0.0%" },
                { label: "Actual Avg Profit Margin", price: ">50%" },
                { label: "Cash Prizes (>2,000) Rev", price: "204% FACE" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              footer="LITERAL ONLINE DOLLAR AUCTIONS AT MASS SCALE"
              x={540}
              y={166}
              width={840}
              rotationDeg={-1.1}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={336}>
            <SafeKicker label="THE SMOKING-GUN SUBSAMPLE" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="NED AUGENBLICK (2016) · THE SUNK-COST FALLACY IN PENNY AUCTIONS"
              filingMeta="THE REVIEW OF ECONOMIC STUDIES · VOL. 83, NO. 1, PP. 58–86"
              excerptLines={[
                { text: "Dataset covered 166,000 Swoopo auctions over four years ($0.75 fee per 1¢ price tick)." },
                { text: "Standard equilibrium predicts 0% profit; empirical margins exceeded 50% on average.", highlightPhrase: "exceeded 50% on average", highlightColor: "red", highlightFrame: 10 },
                { text: "Across >2,000 auctions for literal cash, total payments averaged 204% of face value.", highlightPhrase: "204% of face value", highlightColor: "red", highlightFrame: 22 },
              ]}
              marginNote="No valuation ambiguity — it was literal cash!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_01_cash_fan.mp4"
          mode="split"
          side="right"
          kicker="ZERO VALUATION EXCUSE"
          markerNote="You can argue over an iPad's value — never over cash."
        >
          <SafeKicker label="CASH-PRIZE REVENUE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="AVG CASH AUCTION HAUL" sub="Paid for every $1.00 of cash" accent="ink" width={490}>
              $2.04
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Across 2,000+ real online cash auctions!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={338}>
            <SafeKicker label="THE SMOKING GUN · 204% REVENUE" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 238, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)", marginBottom: 34 }}>
                2,000+ DIRECT CASH AUCTIONS · AUGENBLICK (2016)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 104, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.24 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={16} padY={8} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>204%</span>
                </RedPenWrap>
                <span style={{ marginLeft: 26 }}>OF FACE VALUE</span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 30 }}>
                Real shoppers paid $2.04 for every $1.00 of literal cash.
              </div>
            </div>
            <ForensicStamp
              topLabel="UC BERKELEY"
              text="PROVEN LIVE"
              subLabel="166,000 auctions audited"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={339}>
            <SafeKicker label="THEORY PREDICTED 0% · REALITY PRINTED >50%" tone="red" left={88} top={112} />
            <MarkerChart
              title="Penny Auction Profit Margin: Theory vs. Empirical Audit"
              subtitle="AUGENBLICK (2016) · 166,000 SWOOPO AUCTIONS"
              data={[
                { label: "Rational Theory", value: 1, displayValue: "0%" },
                { label: "Empirical Average", value: 52, displayValue: ">50%", isRed: true },
                { label: "Cash Prize Rev.", value: 204, displayValue: "204% Face", isRed: true },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_07_cell_tower.mp4"
            mode="fullbleed"
            kicker="NEXT: SCALE IT UP BY ELEVEN ZEROS"
            markerNote="Now watch Fortune-500 telecom boards play the exact same game."
          />
          <ContrastPenTag text="Next: £22.5B UK 3G → $81.17B U.S. 5G Wars →" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
