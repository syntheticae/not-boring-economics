import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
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
import { EscalationBidLadder } from "../../../components/nbe/EscalationBidLadder";
import { buildBeatSfx, getBeat, getEp12Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp12Chapter("ch02");
const B1 = getBeat(CH02, "opening_bids");
const B2 = getBeat(CH02, "trap_ladder_bet");
const B3 = getBeat(CH02, "waterfall_spiral");

const S1 = sliceSubShots(B1, 145); // [141, 141, 141, 141]
const S2 = sliceSubShots(B2, 145); // [143, 143, 142, 142, 142]
const S3 = sliceSubShots(B3, 145); // [132, 132, 132, 131, 131, 131, 131, 131]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](141) + S1[3](141) = 282
 * B2: S2[0](143) + S2[4](142) = 285
 * B3: S3[0](132) + S3[3](131) + S3[6](131) = 394
 * Total = 961f (41.3% of 2327f).
 */
export const brollDurationFrames = 961;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep12Ch02TheEscalationTrap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 22, src: "audio/sfx/sfx_card_slap.wav", volume: 0.36, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[5].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 536, endFrame: 554, fadeFrames: 5 },
          { startFrame: 1248, endFrame: 1266, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: opening_bids (0..564) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_02_dollar_calc.mp4"
            mode="fullbleed"
            kicker="CLIMB THE LADDER · FIVE CENTS AT A TIME"
            markerNote="At 50¢ and 55¢, both players still think it's free money."
          />
          <ContrastPenTag text="Bidder A: $0.50 → Bidder B: $0.55 (easy profit!)" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={212}>
            <SafeKicker label="THE EARLY ROUNDS · HARMLESS PROFIT ZONE" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="EARLY BIDDING TAPE"
              subHeader="PRIZE = $1.00 · 5¢ STEPS"
              items={[
                { label: "Round 1 · Bidder A (#42)", price: "$0.50 (+50¢)" },
                { label: "Round 2 · Bidder B (#17)", price: "$0.55 (+45¢)" },
                { label: "Round 10 · Bidder A (#42)", price: "$0.95 (+5¢)" },
                { label: "Round 11 · Bidder B (#17)", price: "$1.00 ($0)" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="NOW FREEZE THE CLOCK AT $0.95 VS. $1.00"
              x={540}
              y={176}
              width={840}
              rotationDeg={-1.1}
            />
            <SourceBadge tag="SHUBIK (1971)" text="Everything looks harmless until Bidder B reaches $1.00" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={213}>
            <SafeKicker label="THE SNARE CLOSES · ROUND 11" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                BIDDER A AT $0.95 · BIDDER B AT $1.00
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={10} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$0.95</span>
                </RedPenWrap>{" "}
                ON THE HOOK
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                If Bidder A drops out right now, 95 cents vanishes instantly.
              </div>
            </div>
            <ForensicStamp
              topLabel="BREAK-EVEN LINE"
              text="TRAP SPRUNG"
              subLabel="Profit motive ends here"
              x={1280}
              y={316}
              width={540}
              startFrame={12}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_03_gavel_desk.mp4"
          mode="split"
          side="right"
          kicker="PUT YOURSELF IN BIDDER A'S CHAIR"
          markerNote="B holds $1.00 (break-even). A sits second at $0.95."
        >
          <SafeKicker label="THE DECISION POINT" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="IF BIDDER A QUITS NOW" sub="Pay $0.95 · Walk away with $0" accent="red" width={490}>
              -$0.95
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Wait — check what happens if A bids $1.05!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: trap_ladder_bet (564..1276) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_04_gavel_contract.mp4"
            mode="fullbleed"
            kicker="FREEZE THE CLOCK · TWO OPTIONS ONLY"
            markerNote="Quit and bleed 95¢ — OR overbid $1.05 to lose only 5¢!"
          />
          <ContrastPenTag text="Bidding $1.05 for $1 SAVES you 90 cents!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* HERO INNOVATION BET: EscalationBidLadder (16:9 showcase) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={222}>
              <SafeKicker label="THE ALL-PAY LADDER · EVERY RAISE CUTS LOSS BY 90¢" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 140, top: 214 }}>
                <EscalationBidLadder
                  filingTag="SHUBIK (1971) · 2-PLAYER ESCALATION LEDGER"
                  prizeBadge="FIXED PRIZE: $1.00"
                  headline="Why Overbidding Cuts Your Loss by 90¢"
                  trapCallout="Bid $1.05 → lose 5¢ instead of 95¢!"
                  stampLabel="TRAPPED AT $0.95"
                  footerCaption="Every 5¢ raise past $1.00 looks locally rational — handing the auctioneer $6.75 for a $1 bill."
                  startFrame={-24}
                  stampFrame={6}
                  width={1640}
                />
              </div>
              <SourceBadge tag="SHUBIK (1971)" text="Exact arithmetic of local rationality vs. global catastrophe" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={223}>
              <SafeKicker label="BIDDER A'S RATIONAL CHOICE AT $0.95" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 120, top: 196 }}>
                <PaperVsCashReconciler
                  filingTag="ROUND 12 AUDIT · BIDDER A'S TWO OPTIONS"
                  leftTitle="OPTION 1: QUIT"
                  leftSubtitle="STOP AT $0.95 SECOND PLACE"
                  leftRows={[
                    { label: "Mandatory Runner-Up Payment", value: "-$0.95", tone: "red", highlight: true },
                    { label: "Prize Received", value: "$0.00", tone: "muted" },
                    { label: "Chance of Recovery", value: "0%", tone: "strike" },
                  ]}
                  leftTotalLabel="CERTAIN NET LOSS"
                  leftTotalValue="-$0.95"
                  bridgeLabel="SAVE 90¢"
                  rightTitle="OPTION 2: BID $1.05"
                  rightSubtitle="OVERBID THE $1.00 BILL BY 5¢"
                  rightRows={[
                    { label: "Winning Bid Paid", value: "-$1.05", tone: "ink" },
                    { label: "Prize Collected", value: "+$1.00", tone: "ink", highlight: true },
                    { label: "Loss Reduction vs. Quit", value: "+$0.90", tone: "red", highlight: true },
                  ]}
                  rightTotalLabel="IF YOU WIN AT $1.05"
                  rightTotalValue="-$0.05"
                  stampLabel="LOCALLY RATIONAL"
                  footerCaption="Paying $1.05 for $1.00 cuts your loss from -$0.95 to -$0.05 — a 90-cent instant rescue!"
                  startFrame={-20}
                  stampFrame={6}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={224}>
            <SafeKicker label="THE PARADOX OF RATIONALITY" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                -$0.95 GUARANTEED vs. -$0.05 POTENTIAL
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 126, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                SAVES 90 CENTS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Bidding MORE than a dollar for a dollar is the strictly better move!
              </div>
            </div>
            <ForensicStamp
              topLabel="ROUND 12 MATH"
              text="-5¢ BEATS -95¢"
              subLabel="Rationality traps both players"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_01_cash_fan.mp4"
          mode="split"
          side="left"
          kicker="NOW FLIP THE TABLE TO BIDDER B"
          markerNote="Suddenly B stares at a guaranteed -$1.00 loss."
        >
          <SafeKicker label="THE MIRROR SNARE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="BIDDER B RAISES TO $1.10" sub="Cuts loss from -$1.00 to -$0.10" accent="ink" width={490}>
              -$0.10
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Another 90-cent rescue — one rung higher!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: waterfall_spiral (1276..2327) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_02_dollar_calc.mp4"
            mode="fullbleed"
            kicker="THE INFINITE 90-CENT BARGAIN"
            markerNote="Every single nickel past $1.00 offers the exact same trap."
          />
          <ContrastPenTag text="Risk 5¢ more → cut a guaranteed loss by 90¢!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={232}>
              <SafeKicker label="FINAL SETTLEMENT WATERFALL · $3.40 WIN / $3.35 LOSS" tone="red" left={88} top={112} />
              <MarkerWaterfallChart
                title="How One $1 Bill Generates a +$5.75 Auctioneer Windfall"
                subtitle="SHUBIK (1971) TYPICAL ESCALATION · WINNER $3.40 + RUNNER-UP $3.35"
                steps={[
                  { label: "Prize Paid Out", delta: -1.0, displayValue: "-$1.00", kind: "start" },
                  { label: "Winner Pays", delta: 3.4, displayValue: "+$3.40", kind: "positive" },
                  { label: "Runner-Up Pays", delta: 3.35, displayValue: "+$3.35", kind: "positive" },
                  { label: "Auctioneer Net", delta: 5.75, displayValue: "+$5.75", kind: "total", isRed: true },
                ]}
                x={140}
                y={192}
                width={1640}
                height={700}
                startFrame={-28}
              />
              <SourceBadge tag="FINAL SETTLEMENT" text="Auctioneer collects $6.75 cash minus $1.00 prize = +$5.75 pure profit" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={233}>
            <SafeKicker label="THE SYMMETRIC ESCALATION RULE" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="SHUBIK (1971) · WHY THE SPIRAL HAS NO NATURAL CEILING"
              filingMeta="AT ANY BID X ≥ $1.00, THE SECOND-PLACE PLAYER FACES THE EXACT SAME FORMULA"
              excerptLines={[
                { text: "Quit at second place ($X − 0.05): guaranteed loss equals −(X − $0.05).", highlightPhrase: "−(X − $0.05)", highlightColor: "red", highlightFrame: 8 },
                { text: "Raise to ($X + 0.05) and win $1.00: net loss shrinks to −(X − $0.95) — always $0.90 better!", highlightPhrase: "always $0.90 better!", highlightColor: "red", highlightFrame: 20 },
                { text: "Result: Whether bidding is at $1.05, $2.05, or $5.05, raising by 5¢ still looks cheaper than quitting." },
              ]}
              marginNote="Every step forward feels logical — until your wallet is empty!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_03_gavel_desk.mp4"
          mode="split"
          side="right"
          kicker="WHO ACTUALLY WINS THE DOLLAR AUCTION?"
          markerNote="Winner loses -$2.40. Runner-up loses -$3.35."
        >
          <SafeKicker label="THE ONLY WINNER" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="AUCTIONEER NET PROFIT" sub="From ONE $1.00 paper bill" accent="red" width={490}>
              +$5.75
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="575% return off human sunk-cost math!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={235}>
            <SafeKicker label="AUCTIONEER HAUL vs. PRIZE COST" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="TOTAL CASH PAID BY BOTH BIDDERS"
              leftValue={6.75}
              leftPrefix="$"
              leftSuffix=""
              leftDecimals={2}
              leftSub="$3.40 winner + $3.35 runner-up (both pay!)"
              unitCount={68}
              unitShape="coin"
              rightEyebrow="ACTUAL PRIZE ON THE TABLE"
              rightStat="$1.00"
              rightSub="6.75× more cash collected than the dollar bill is worth!"
              rightCutoutSrc="media/ep12/dollar_bill_cutout.png"
              startFrame={-20}
              slamFrame={6}
              x={88}
              y={180}
              width={1744}
              height={760}
            />
            <SourceBadge tag="ALL-PAY MATH" text="Winner net -$2.40 · Runner-up net -$3.35 · Auctioneer net +$5.75" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={236}>
            <SafeKicker label="BOTH BIDDERS BLEED RED" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                WINNER -$2.40 · RUNNER-UP -$3.35
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                WINNING ={" "}
                <RedPenWrap mode="circle" startFrame={10} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>-$2.40</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Victory just means you lost slightly less than the runner-up.
              </div>
            </div>
            <ForensicStamp
              topLabel="HOUSE TAKE"
              text="+$5.75 PROFIT"
              subLabel="From one $1 bill"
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
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_05_classroom.mp4"
            mode="fullbleed"
            kicker="NOW ADD HUMAN EGO ON TOP OF THE MATH"
            markerNote="Wait until you see what happens inside real labs & websites."
          />
          <ContrastPenTag text="Next: Allan Teger's 3-phase psychological flip →" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={238}>
            <SafeKicker label="CHAPTER 2 SETTLEMENT RECEIPT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="ALL-PAY AUDIT COMPLETE"
              subHeader="DOLLAR AUCTION FINAL TAPE"
              items={[
                { label: "Winner (#42) Net", price: "-$2.40" },
                { label: "Runner-Up (#17) Net", price: "-$3.35" },
                { label: "Auctioneer Gross Haul", price: "$6.75" },
                { label: "Auctioneer Pure Profit", price: "+$5.75" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="NEXT: MBA CLASSROOMS & 166,000 PENNY AUCTIONS →"
              x={540}
              y={176}
              width={840}
              rotationDeg={1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
