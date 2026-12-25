import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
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

const CH07 = getEp12Chapter("ch07");
const B1 = getBeat(CH07, "three_warning_signs");
const B2 = getBeat(CH07, "exit_receipt");
const B3 = getBeat(CH07, "closing_tease");

const S1 = sliceSubShots(B1, 145); // [133, 133, 132, 132, 132]
const S2 = sliceSubShots(B2, 145); // [117, 116, 116, 116, 116]
const S3 = sliceSubShots(B3, 145); // [135x5]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](133) + S1[3](132) = 265
 * B2: S2[0](117) + S2[3](116) = 233
 * B3: S3[0](135) + S3[3](135) = 270
 * Total = 768f (40.0% of 1918f).
 */
export const brollDurationFrames = 768;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep12Ch07TheVerdict: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[4].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 634, endFrame: 652, fadeFrames: 5 },
          { startFrame: 1215, endFrame: 1233, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: three_warning_signs (0..662) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_12_skyline.mp4"
            mode="fullbleed"
            kicker="EVERYDAY DISGUISES OF THE DOLLAR AUCTION"
            markerNote="Real estate wars, startup subsidies, lawsuits & project creep."
          />
          <ContrastPenTag text="Dollar Auctions hide everywhere outside lecture halls!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={712}>
              <SafeKicker label="3-POINT FORENSIC CHECKLIST · BEFORE ROUND 1" tone="red" left={88} top={112} />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/gavel_cutout.png"
                cutoutWidth={460}
                x={88}
                y={165}
                width={1744}
                height={790}
                rotationDeg={-1.5}
                callouts={[
                  { fromX: 460, fromY: 220, toX: 700, toY: 280, label: "1. SUNK NON-REFUNDABLE BIDS?", noteX: 100, noteY: 165, startFrame: 4 },
                  { fromX: 1290, fromY: 240, toX: 1050, toY: 310, label: "2. VISIBLE RIVAL + CLOCK?", noteX: 1120, noteY: 165, startFrame: 12 },
                  { fromX: 1270, fromY: 600, toX: 1020, toY: 540, label: "3. NO WRITTEN EXIT LIMIT?", noteX: 1080, noteY: 590, startFrame: 20 },
                ]}
              />
              <SourceBadge tag="WARNING CHECK" text="If all 3 boxes light up red — you are standing inside a Dollar Auction" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={713}>
            <SafeKicker label="THE THREE RED FLAGS · EVERYDAY EXAMPLES" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="FORENSIC ALL-PAY DETECTOR · EVERYDAY DISGUISES"
              filingMeta="CHECK ALL THREE CONDITIONS BEFORE YOU EVER COMMIT ROUND 1"
              excerptLines={[
                { text: "Check 1: Are prior bids, fees, time, or legal bills non-refundable even if you lose?", highlightPhrase: "non-refundable", highlightColor: "red", highlightFrame: 8 },
                { text: "Check 2: Is a visible rival pushing you under an artificial countdown clock?", highlightPhrase: "visible rival", highlightColor: "red", highlightFrame: 16 },
                { text: "Check 3: Do you lack a written walk-away ceiling agreed upon before entering?", highlightPhrase: "written walk-away ceiling", highlightColor: "red", highlightFrame: 24 },
              ]}
              marginNote="3 red lights = refuse to raise your paddle!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={-0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_08_boardroom.mp4"
          mode="split"
          side="left"
          kicker="ALL FOUR SHARE THE SAME ENGINE"
          markerNote="House bids, subsidy wars, endless lawsuits & scope creep."
        >
          <SafeKicker label="SPOT IT EARLY" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="FORENSIC RED FLAGS" sub="Non-refundable + Rival + No Stop-Loss" accent="red" width={490}>
              3 OF 3
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Best move is NOT playing at all!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={715}>
            <SafeKicker label="MARTIN SHUBIK'S SHARPEST IRONY (1971)" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                ONCE TWO PLAYERS CROSS BREAK-EVEN
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 118, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                TAKE THE{" "}
                <RedPenWrap mode="underline" startFrame={10} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>SMALL LOSS</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Winning is no longer the goal — surviving with your wallet is.
              </div>
            </div>
            <ForensicStamp
              topLabel="SHUBIK IRONY"
              text="QUIT EARLY"
              subLabel="Or never bid at all"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: exit_receipt (662..1243) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_03_gavel_desk.mp4"
            mode="fullbleed"
            kicker="THE ONLY GUARANTEED WINNER"
            markerNote="In an open-ended all-pay war, only the auctioneer wins."
          />
          <ContrastPenTag text="The gavel collects from winner AND runner-up!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={722}>
              <SafeKicker label="FINAL ALL-PAY SETTLEMENT RECEIPT" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="EPISODE 12 FINAL RECEIPT"
                subHeader="WHO ACTUALLY WINS AN ALL-PAY WAR?"
                items={[
                  { label: "Auction Winner (#42 Net)", price: "-$2.40" },
                  { label: "Auction Runner-Up (#17 Net)", price: "-$3.35" },
                  { label: "Auctioneer Holding Gavel", price: "+$5.75" },
                  { label: "Smartest Bidder Move", price: "DON'T BID" },
                ]}
                circleIndex={2}
                circleStartFrame={16}
                footer="SHUBIK (1971) · AUGENBLICK (2016) · UK NAO · FCC 107"
                x={540}
                y={176}
                width={840}
                rotationDeg={-1.0}
              />
              <SourceBadge tag="CASE CLOSED" text="Forensic economic analysis · All primary sources in description" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={723}>
            <SafeKicker label="THE ALL-PAY IRON LAW" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                OPEN-ENDED ALL-PAY ESCALATION
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                HOUSE WINS
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                Only the auctioneer holding the gavel leaves guaranteed in the black.
              </div>
            </div>
            <ForensicStamp
              topLabel="FINAL VERDICT"
              text="+$5.75 HOUSE"
              subLabel="Both bidders bleed"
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
          src="media/ep12/broll/broll_04_gavel_contract.mp4"
          mode="split"
          side="right"
          kicker="REFUSE TO RAISE YOUR PADDLE"
          markerNote="Or take the tiny loss before ego locks the door."
        >
          <SafeKicker label="THE ESCAPE RULE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="SMARTEST MOVE PAST $1" sub="Take the early exit — never chase" accent="ink" width={490}>
              DROP OUT
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Small losses heal; ego wars ruin balance sheets!" left={88} bottom={124} fontSize={35} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={725}>
            <SafeKicker label="EPISODE 12 RECEIPTS SUMMARY" tone="ink" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="THREE PRIMARY LEDGERS · ONE MATHEMATICAL LAW"
              filingMeta="VERIFIED ACROSS LABS, E-COMMERCE & TELECOM ARCHIVES"
              excerptLines={[
                { text: "1. Shubik (1971) & Murnighan (2002): $1 bills sell for $3–$5; $20 executive MBA bill hit $2,000." },
                { text: "2. Augenblick (2016): 166,000 Swoopo penny auctions averaged >50% margins & 204% cash revenue.", highlightPhrase: "204% cash revenue", highlightColor: "red", highlightFrame: 6 },
                { text: "3. Telecom Wars: UK 3G £22.5B, Germany €50.8B & FCC $81.17B — UK bids later fell 94%.", highlightPhrase: "later fell 94%", highlightColor: "red", highlightFrame: 10 },
              ]}
              marginNote="Numbers don't lie — incentives explain everything!"
              x={140}
              y={224}
              width={1620}
              rotationDeg={0.4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: closing_tease (1243..1918) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_01_cash_fan.mp4"
            mode="fullbleed"
            kicker="NEXT TIME 'ONE MORE BID' WHISPERS..."
            markerNote="Picture that crisp $1 bill selling for $3.40 — and walk away."
          />
          <ContrastPenTag text="Walk away while your wallet is still intact!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={732}>
              <SafeKicker label="THE ONE-DOLLAR REMINDER" tone="red" left={88} top={112} />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep12/dollar_bill_cutout.png"
                backgroundWord="WALK AWAY"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={640}
                x={88}
                y={140}
                width={1744}
                height={800}
                rotationDeg={-4}
              />
              <SourceBadge tag="NOT BORING ECONOMICS" text="Picture the $3.40 dollar bill before raising your paddle" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={733}>
            <SafeKicker label="NEXT EPISODE ON NOT BORING ECONOMICS" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                OFFICIAL PUBLIC RECORDS · ZERO FLUFF
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                ECONOMICS{" "}
                <RedPenWrap mode="underline" startFrame={10} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>WITH RECEIPTS</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Every puzzle audited from primary filings, archives &amp; real data.
              </div>
            </div>
            <ForensicStamp
              topLabel="EPISODE 12"
              text="AUDIT CLOSED"
              subLabel="Subscribe for next audit"
              x={1280}
              y={316}
              width={540}
              startFrame={10}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_10_analyst_desk.mp4"
          mode="split"
          side="left"
          kicker="ALL SOURCES LINKED BELOW"
          markerNote="Shubik (1971) · Augenblick (2016) · UK NAO · FCC 107."
        >
          <SafeKicker label="SUBSCRIBE" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="NOT BORING ECONOMICS" sub="Forensic audits — zero hype" accent="red" width={490}>
              RECEIPTS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Next hidden economic puzzle coming soon!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={735}>
            <SafeKicker label="NOT BORING ECONOMICS · EPISODE 12" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 140, top: 270, width: 1040 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
                WHY SMART PEOPLE PAY $3 FOR A $1 BILL
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 14 }}>
                SUBSCRIBE FOR{" "}
                <RedPenWrap mode="underline" startFrame={8} padX={8} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>RECEIPTS</span>
                </RedPenWrap>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 22 }}>
                Forensic economics straight from official filings &amp; peer-reviewed records.
              </div>
            </div>
            <ForensicStamp
              topLabel="CASE FILE #12"
              text="WITH RECEIPTS"
              subLabel="Educational analysis only"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
            <SourceBadge tag="DISCLAIMER" text="Educational forensic analysis only — never financial advice" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
