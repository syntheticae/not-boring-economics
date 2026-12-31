import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DollarAuctionDiorama } from "../../../components/nbe/DollarAuctionDiorama";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { EscalationBidLadder } from "../../../components/nbe/EscalationBidLadder";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep12Ui";
import { buildVerticalSfx, getEp12Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp12Vertical("teaser1");
const B1 = getVBeat(CLIP, "hook"); // 0..302
const B2 = getVBeat(CLIP, "trap"); // 302..610
const B3 = getVBeat(CLIP, "scale"); // 610..936
const B4 = getVBeat(CLIP, "cta"); // 936..1052

const S1 = sliceVSubShots(B1, 110); // [101, 101, 100]
const S2 = sliceVSubShots(B2, 110); // [103, 103, 102]
const S3 = sliceVSubShots(B3, 110); // [109, 109, 108]
const S4 = sliceVSubShots(B4, 110); // [58, 58]

/** Exact sum of B-roll frames: 101 + 100 + 102 + 108 = 411f (39.1% of 1052f). */
export const brollDurationFrames = 411;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 200, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <DarkLedgerGrid />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 36,
          top: 400,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 30).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={14} color={NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 10 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

const CrimsonSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={0.75} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 36,
          top: 408,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 104, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep12Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
    { frame: B4.startFrame + 4, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.12}
        bgmOutroVol={0.22}
        silenceDips={[{ startFrame: 910, endFrame: 928, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..302) — B-roll → Ink → B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_01_cash_fan.mp4"
          kicker="SHUBIK (1971) · DOLLAR AUCTION"
          headline="$3 FOR $1?!"
          markerSub="One rule twist makes 2nd place pay too."
          durationFrames={S1[0].durationFrames}
          brightness={1.18}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="ALL-PAY RULE TWIST"
          title="2ND PLACE PAYS"
          sub="And walks away with literally $0.00."
          sourceRight="SHUBIK 1971"
          rows={[
            { label: "Prize on Table", value: "$1.00" },
            { label: "Typical Total Bids", value: "$3–$5", accent: true },
          ]}
          footer="JOURNAL OF CONFLICT RESOLUTION · 1971"
          seed={3}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_03_gavel_desk.mp4"
          kicker="THE 95¢ SNARE"
          headline="TRAP SPRINGS"
          markerSub="At 95¢ vs $1.00, quitting hurts worse."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: trap (302..610) — Paper (EscalationBidLadder compact) → Crimson → B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 328 }}>
              <EscalationBidLadder
                filingTag="SHUBIK (1971) · ALL-PAY LADDER"
                prizeBadge="PRIZE: $1.00"
                headline="Why $1.05 Saves 90¢"
                trapCallout="Bid $1.05 → lose 5¢ instead of 95¢!"
                stampLabel="TRAPPED AT 95¢"
                compactFooterLeft="SHUBIK (1971)"
                compactFooterRight="AUCTIONEER +$5.75"
                startFrame={-24}
                stampFrame={6}
                width={SAFE_9X16.width}
                compact={true}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <CrimsonSlab
          eyebrow="LOCAL RATIONALITY"
          title="SAVES 90¢"
          sub="Overbidding $1.05 beats losing $0.95."
          sourceRight="ROUND 12 MATH"
          rows={[
            { label: "Quit at $0.95", value: "-$0.95", accent: true },
            { label: "Bid $1.05 & Win", value: "-$0.05", accent: true },
          ]}
          footer="EVERY NICKEL PAST $1 IS RATIONAL"
          seed={5}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_02_dollar_calc.mp4"
          kicker="NON-STOP ESCALATION"
          headline="+$5.75 HOUSE"
          markerSub="Winner -$2.40, runner-up -$3.35."
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>

      {/* Beat 3: scale (610..936) — 3D Diorama → Ink → B-roll */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <DollarAuctionDiorama
            width={1080}
            height={1920}
            mode="bidder_trap"
            title="The Dollar Auction Trap"
            subtitle="BOTH BIDDERS FEED ONE VAULT"
            startFrame={-30}
            sweepDurationFrames={140}
            showCallouts={false}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <InkSlab
          eyebrow="REAL-WORLD PROOF"
          title="204% & $81B"
          sub="166K penny auctions & U.S. 5G spectrum wars."
          sourceRight="BERKELEY · FCC"
          rows={[
            { label: "Cash Penny Auctions", value: "204% FACE", accent: true },
            { label: "FCC 5G C-Band Bids", value: "$81.17B", accent: true },
          ]}
          footer="AUGENBLICK (2016) · FCC AUCTION 107"
          seed={7}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_07_cell_tower.mp4"
          kicker="U.S. FCC AUCTION 107"
          headline="$81.17B 5G"
          markerSub="Verizon alone pledged $45.45B."
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>

      {/* Beat 4: cta (936..1052) — Crimson → Paper Thumbnail CTA */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <CrimsonSlab
          eyebrow="FULL FORENSIC AUDIT"
          title="TAP RELATED"
          sub="Exact math + how to break the trap."
          sourceRight="EPISODE 12"
          rows={[
            { label: "Penny Auctions", value: "166,000", accent: true },
            { label: "UK 3G → 5G Drop", value: "-94%", accent: true },
          ]}
          footer="LINK PINNED BELOW · EPISODE 12"
          seed={8}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 430, width: SAFE_9X16.width - 40 }}>
            <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2, padding: "8px 18px", marginBottom: 22 }}>
              WATCH FULL EPISODE 12
            </div>
            <div style={{ border: `5px solid ${NBE_COLORS.ink}`, boxShadow: "0 22px 44px rgba(17,17,17,0.28)", overflow: "hidden" }}>
              <Img src={staticFile("media/ep12/Ep12_Thumb_A.png")} style={{ width: "100%", display: "block" }} />
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22, textAlign: "center" }}>
              Link pinned below — economics with receipts!
            </div>
          </div>
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
