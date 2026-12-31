import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DollarAuctionDiorama } from "../../../components/nbe/DollarAuctionDiorama";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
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

const CH05 = getEp12Chapter("ch05");
const B1 = getBeat(CH05, "bidder_trap_machine");
const B2 = getBeat(CH05, "spectrum_overpay_machine");

const S1 = sliceSubShots(B1, 145); // [134, 134, 134, 134, 133]
const S2 = sliceSubShots(B2, 145); // [133, 133, 132, 132, 132, 132, 132]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](134) + S1[4](133) = 267
 * B2: S2[0](133) + S2[3](132) + S2[6](132) = 397
 * Total = 664f (41.6% of 1595f).
 */
export const brollDurationFrames = 664;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep12Ch05DollarTrapMachine3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[5].startFrame + 10, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[{ startFrame: 642, endFrame: 660, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diorama_bidder_trap (0..669) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_01_cash_fan.mp4"
            mode="fullbleed"
            kicker="STEP INSIDE THE 3D ESCALATION MACHINE"
            markerNote="Watch one fixed $1 prize lock two rival paddles in real time."
          />
          <ContrastPenTag text="One $1 bill — two crimson debt towers rising!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* 3D Diorama Mode 1: Two rival paddles climbing past $0.95 while gold coins pour to auctioneer */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DollarAuctionDiorama
            mode="bidder_trap"
            title="Inside the Dollar Auction Engine"
            subtitle="FIXED $1.00 PRIZE · TWO PADDLES STACK CRIMSON DEBT WHILE BOTH PAY THE VAULT"
            startFrame={0}
            sweepDurationFrames={134}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={513}>
            <SafeKicker label="THE ALL-PAY VAULT FLOW" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="3D MECHANIC SUMMARY"
              subHeader="SHUBIK ALL-PAY ENGINE"
              items={[
                { label: "Center Pedestal Prize", price: "$1.00 FIXED" },
                { label: "Paddle #42 Crimson Stack", price: "$3.40 PAID" },
                { label: "Paddle #17 Crimson Stack", price: "$3.35 PAID" },
                { label: "Auctioneer Vault Haul", price: "$6.75 (+$5.75)" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              footer="BOTH PLAYERS FEED THE SAME AUCTIONEER VAULT"
              x={540}
              y={176}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <DollarAuctionDiorama
          mode="bidder_trap"
          title="Winner & Runner-Up Both Feed the Vault"
          subtitle="GOLDEN COINS POUR FROM BOTH TOWERS INTO ONE GUARANTEED WINNER"
          startFrame={-80}
          sweepDurationFrames={210}
          zoomScale={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_03_gavel_desk.mp4"
          mode="split"
          side="left"
          kicker="NOW ZOOM OUT TO NATIONAL AIRWAVES"
          markerNote="Exact same geometry beneath billion-dollar cell towers."
        >
          <SafeKicker label="SCALE JUMP · ×10,000,000,000" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="UK 3G SPECTRUM WAR" sub="Same escalation lock, corporate size" accent="ink" width={490}>
              £22.5B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Sunk towers turn spectrum into an all-pay trap!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: diorama_spectrum_overpay (669..1595) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_07_cell_tower.mp4"
            mode="fullbleed"
            kicker="FROM CLASSROOM TABLE TO TELECOM TOWERS"
            markerNote="Sunk network fear stacks crimson spectrum debt right on top."
          />
          <ContrastPenTag text="Stranded network fear = corporate Dollar Auction!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* 3D Diorama Mode 2: Telecom towers & £22.5B -> £1.38B spectrum debt overhang */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <DollarAuctionDiorama
            mode="spectrum_overpay"
            title="The Billion-Dollar Spectrum Debt Trap"
            subtitle="UK 3G (£22.5B) TOWERED 16× ABOVE LATER 5G (£1.38B) ONCE BOARDS STOPPED ESCALATING"
            startFrame={0}
            sweepDurationFrames={133}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={523}>
            <SafeKicker label="BRITAIN'S SPECTRUM HANGOVER · UK NAO & OFCOM" tone="red" left={88} top={112} />
            <MarkerChart
              title="UK Mobile Spectrum Proceeds Collapsed 94% After 3G (£B)"
              subtitle="OFFICIAL UK AUCTIONS · 3G (2000) vs. 4G (2013) vs. 5G (2021)"
              data={[
                { label: "3G (2000)", value: 22.5, displayValue: "£22.5B", isRed: true },
                { label: "4G (2013)", value: 2.3, displayValue: "£2.3B (-90%)" },
                { label: "5G (2021)", value: 1.38, displayValue: "£1.38B (-94%)" },
              ]}
              x={160}
              y={192}
              width={1600}
              height={700}
              startFrame={-28}
            />
            <SourceBadge tag="UK ARCHIVES" text="Once carriers felt the 3G hangover, escalation vanished" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep12/broll/broll_12_skyline.mp4"
          mode="split"
          side="right"
          kicker="ONCE THE FEVER BROKE"
          markerNote="Proceeds fell from £22.5B to £1.38B for faster 5G airwaves."
        >
          <SafeKicker label="THE -94% RESET" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="UK 3G → 5G DROP" sub="Faster spectrum — 94% cheaper!" accent="red" width={490}>
              -94%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Proof the 2000 price was pure escalation!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <DollarAuctionDiorama
          mode="spectrum_overpay"
          title="Same Airwaves · 94% Lower Price Once Discipline Returned"
          subtitle="SUNK-NETWORK PANIC STACKED £22.5B IN 2000 — HARD STOP-LOSSES CUT 5G TO £1.38B"
          startFrame={-80}
          sweepDurationFrames={210}
          zoomScale={1.06}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <DarkLedgerGrid opacity={0.75} />
          <MotionHold seed={526}>
            <SafeKicker label="THE REAL-WORLD BREAKPOINT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.86)" }}>
                UK 3G (£22.5B) → 4G (£2.3B) → 5G (£1.38B)
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                -94% PLUNGE
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                So is there a formal mathematical way to beat the Dollar Auction?
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT CHAPTER"
              text="THE MATH EXIT"
              subLabel="Barry O'Neill (1986)"
              x={1280}
              y={316}
              width={540}
              startFrame={8}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep12/broll/broll_10_analyst_desk.mp4"
            mode="fullbleed"
            kicker="NEXT: THE GAME-THEORY ESCAPE HATCH"
            markerNote="Open Barry O'Neill's 1986 mathematical solution."
          />
          <ContrastPenTag text="How backward induction beats the trap at $0.60 →" left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
