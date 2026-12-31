import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { EndorsedChequeChain } from "../../../components/nbe/EndorsedChequeChain";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep07Ui";
import { buildVerticalSfx, getEp07Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp07Vertical("short1");
const B1 = getVBeat(CLIP, "hook_density"); // 0..317
const B2 = getVBeat(CLIP, "dempsey_rule"); // 317..554
const B3 = getVBeat(CLIP, "chain_flip"); // 554..913
const B4 = getVBeat(CLIP, "close_note"); // 913..1011

const S1 = sliceVSubShots(B1, 110); // [106, 106, 105]
const S2 = sliceVSubShots(B2, 110); // [79, 79, 79]
const S3 = sliceVSubShots(B3, 110); // [90, 90, 90, 89]
const S4 = sliceVSubShots(B4, 110); // [98]

/** Exact sum of B-roll frames: 106 + 105 + 79 + 90 + 89 = 469f (46.4% of 1011f). */
export const brollDurationFrames = 469;

const QuoteInkCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 200, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <DarkLedgerGrid />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 38,
          top: 390,
          width: SAFE_9X16.width - 76,
          transform: `${antiFreezeMotion(frame, 17)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 1.8,
            padding: "8px 16px",
          }}
        >
          JOHN DEMPSEY · BALBRIGGAN (BoE ARCHIVE)
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.serif,
            fontSize: 64,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.14,
            marginTop: 28,
          }}
        >
          “I deal only with my regulars ...{" "}
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={14} color={NBE_COLORS.red}>
            I refuse strangers.
          </RedPenWrap>”
        </div>
        <VerticalEvidenceStrip
          tag="PRIMARY WITNESS · 1970"
          rows={[{ label: "Location", value: "Balbriggan, Dublin" }, { label: "Policy", value: "Regulars only", accent: true }]}
          footer="BANK OF ENGLAND ARCHIVE · NORMAN & ZIMMERMAN"
        />
      </div>
    </AbsoluteFill>
  );
};

const SolidCard: React.FC<{
  bg: string;
  eyebrow: string;
  big: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({
  bg,
  eyebrow,
  big,
  sub,
  rows,
  footer,
  seed = 19,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={0.8} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 38,
          top: 430,
          width: SAFE_9X16.width - 76,
          transform: antiFreezeMotion(frame, seed),
        }}
      >
        <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, color: "#FFFFFF", letterSpacing: 2, opacity: 0.9 }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 20 }}>
          {big}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep07Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: B2.startFrame + S2[0].startFrame + 4, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 28, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 880, endFrame: 896, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_density (0..317) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          brightness={1.2}
          kicker="IRELAND · 1970"
          headline="PUB BANKING"
          markerSub="Every street had a teller."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalStatCard
          kicker="PUB DENSITY · CORE ECON UNIT 10"
          bigNumber="1 : 190"
          unitLabel="1 pub per 190 adults in 1970"
          subNote="11,000 amateur bankers overnight"
          tickerText="11,000 PUBS · 1970 IRELAND · "
          durationFrames={S1[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_05_counter_service.mp4"
          kicker="TRUST MODEL"
          headline="KNOWN REGULARS"
          markerSub="No bank app required."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: dempsey_rule (317..554) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <QuoteInkCard />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_02_town_square.mp4"
          kicker="ONE-LINE CREDIT RISK"
          headline="KNOWN FACES"
          markerSub="Reputation backed every cheque."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SolidCard bg={NBE_COLORS.red} eyebrow="1970 KYC" big="NO STRANGERS" sub="Friday regulars cleared instantly." rows={[{ label: "Formal credit bureau", value: "ZERO" }, { label: "Social collateral", value: "REPUTATION", accent: true }]} footer="MURPHY (1978) · INFORMATION ASYMMETRY" seed={21} />
      </Sequence>

      {/* Beat 3: chain_flip (554..913) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 18, top: 305 }}>
              <EndorsedChequeChain compact amount="£45" stampLabel="ENDORSED" startFrame={0} stampFrame={28} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_06_fountain_pen.mp4"
          brightness={1.22}
          kicker="INK ON BACK"
          headline="RE-ENDORSED"
          markerSub="Pub → Brewery → Farmer."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SolidCard bg={NBE_COLORS.ink} eyebrow="INSIDE MONEY" big="£45 → 3 HANDS" sub="Pure local trust stacked on paper." rows={[{ label: "Endorsements", value: "3+ hands" }, { label: "Bank vault used", value: "NONE", accent: true }]} footer="BANK OF ENGLAND ARCHIVE · MURPHY (1978)" seed={25} />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_07_cash_hands.mp4"
          kicker="ZERO BANK VAULT"
          headline="UNCLEARED"
          markerSub="Settled months later."
          durationFrames={S3[3].durationFrames}
        />
      </Sequence>

      {/* Beat 4: close_note (913..1011) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SolidCard
          bg={NBE_COLORS.red}
          eyebrow="FOLLOW FOR MORE"
          big="WILD MONEY HISTORY"
          sub="Track 2 archive · Educational only"
          rows={[{ label: "Informal pubs", value: "11,000", accent: true }, { label: "Uncleared paper", value: "~£5.0B" }]}
          footer="NOT BORING ECONOMICS · EP07"
          seed={29}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE SHORT · PUB CLEARING" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
