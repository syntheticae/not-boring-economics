import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PubClearingDiorama } from "../../../components/nbe/PubClearingDiorama";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep07Ui";
import { buildVerticalSfx, getEp07Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp07Vertical("teaser1");
const B1 = getVBeat(CLIP, "hook_close"); // 0..264
const B2 = getVBeat(CLIP, "pub_takeover"); // 264..538
const B3 = getVBeat(CLIP, "five_billion"); // 538..798
const B4 = getVBeat(CLIP, "cta"); // 798..918

const S1 = sliceVSubShots(B1, 110); // [88, 88, 88]
const S2 = sliceVSubShots(B2, 110); // [92, 91, 91]
const S3 = sliceVSubShots(B3, 110); // [87, 87, 86]
const S4 = sliceVSubShots(B4, 110); // [60, 60]

/** Exact sum of B-roll frames: 88 + 88 + 91 + 87 + 60 = 414f (45.1% of 918f). */
export const brollDurationFrames = 414;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({
  eyebrow,
  title,
  sub,
  rows,
  footer,
  seed = 1,
}) => {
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
          top: 420,
          width: SAFE_9X16.width - 76,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 32).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 2,
            padding: "8px 18px",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: NBE_FONTS.condensed,
            fontSize: 112,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 0.94,
            marginTop: 24,
          }}
        >
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={10} color={NBE_COLORS.red}>
            {title}
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 22 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

const CrimsonSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({
  eyebrow,
  title,
  sub,
  rows,
  footer,
  seed = 2,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={0.75} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 38,
          top: 430,
          width: SAFE_9X16.width - 76,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: NBE_COLORS.ink,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 2,
            padding: "8px 18px",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 116, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 24 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep07Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 760, endFrame: 778, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_close (0..264) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_01_bank_columns.mp4"
          kicker="MAY 1, 1970 · IRELAND"
          headline="4 BANKS LOCKED"
          markerSub="For 200 straight days."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab eyebrow="CLEARING SUPPLY" title="~85% FROZEN" sub="No cards. No ATMs. Brass padlocks." rows={[{ label: "Associated Banks shut", value: "4 of 4", accent: true }, { label: "Lockout window", value: "200 days" }]} footer="CENTRAL BANK OF IRELAND (1971)" seed={3} />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_03_locked_door.mp4"
          kicker="200 DAYS SHUT"
          headline="VAULTS SEALED"
          markerSub="Until November 17, 1970."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: pub_takeover (264..538) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab eyebrow="WHO TOOK OVER?" title="11,000 PUBS" sub="Plus 12,000 local shops." rows={[{ label: "Neighborhood pubs", value: "11,000", accent: true }, { label: "Adults per pub", value: "190" }]} footer="MURPHY (1978) · CORE ECON UNIT 10" seed={4} />
        </BeatTransitionWrap>
      </Sequence>
      {/* 3D Still F3: teaser1 frame 264 + 92 + 45 = 401 */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 345 }}>
            <PubClearingDiorama
              mode="vault_vs_pub"
              width={816}
              height={630}
              title="VAULT VS. PUB (3D)"
              subtitle="Informal trust kept Ireland open"
              startFrame={0}
              sweepDurationFrames={S2[1].durationFrames}
              zoomScale={0.62}
              showCallouts={false}
            />
          </div>
          <ForensicStamp
            topLabel="CLEARING NETWORK"
            text="11,000 PUBS"
            subLabel="Replaced 4 closed banks"
            x={160}
            y={1015}
            width={640}
            startFrame={10}
            rotationDeg={-2}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_04_pour_beer.mp4"
          brightness={1.2}
          kicker="DE FACTO TELLERS"
          headline="SIGNED CHEQUES"
          markerSub="Passed across mahogany bars."
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>

      {/* Beat 3: five_billion (538..798) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalStatCard
            kicker="UNCLEARED BACKLOG · MURPHY 1978"
            bigNumber="£5B"
            unitLabel="Nearly 3× Ireland's annual GDP"
            subNote="BoE mid-strike est.: >£3B / ~10M cheques"
            tickerText="IRELAND 1970 · UNCLEARED CHEQUES · "
            durationFrames={S3[0].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_08_banknotes_overhead.mp4"
          kicker="PAPER ECONOMY"
          headline="NO COLLAPSE"
          markerSub="Real trade kept moving."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <InkSlab eyebrow="1970 REAL GDP GROWTH" title="+2.66%" sub="World Bank / OECD verified." rows={[{ label: "1970 Annual GDP", value: "£1.83B" }, { label: "Uncleared backlog", value: "~£5.0B", accent: true }]} footer="WORLD BANK / OECD · MURPHY (1978)" seed={7} />
      </Sequence>

      {/* Beat 4: cta (798..918) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep07/broll/broll_06_fountain_pen.mp4"
          brightness={1.22}
          kicker="FULL AUDIT"
          headline="HIDDEN BILL?"
          markerSub="60% diverted staff · 750 fraud cases."
          durationFrames={S4[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <CrimsonSlab
          eyebrow="TAP RELATED VIDEO"
          title="WATCH FULL AUDIT"
          sub="Track 2 archive · Not financial advice"
          rows={[{ label: "Firms diverting staff", value: "60%", accent: true }, { label: "Police fraud cases", value: "750" }]}
          footer="CENTRAL BANK OF IRELAND (1971) · BoE"
          seed={9}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE EP07 · IRELAND 1970" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
