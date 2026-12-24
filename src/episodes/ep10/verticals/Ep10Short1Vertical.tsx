import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DemurrageVelocityDiorama } from "../../../components/nbe/DemurrageVelocityDiorama";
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
import { StampScripDecayCard } from "../components/StampScripDecayCard";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep10Ui";
import { buildVerticalSfx, getEp10Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp10Vertical("short1");
const B1 = getVBeat(CLIP, "hook_town"); // 0..217
const B2 = getVBeat(CLIP, "stamp_mechanic"); // 217..508
const B3 = getVBeat(CLIP, "velocity_boom"); // 508..887
const B4 = getVBeat(CLIP, "close_ban"); // 887..1069

const S1 = sliceVSubShots(B1, 110); // [109, 108]
const S2 = sliceVSubShots(B2, 110); // [97, 97, 97]
const S3 = sliceVSubShots(B3, 110); // [95, 95, 95, 94]
const S4 = sliceVSubShots(B4, 110); // [91, 91]

/** Exact sum of B-roll frames: 109 + 97 + 95 + 94 + 91 = 486f (45.5% of 1069f). */
export const brollDurationFrames = 486;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  sourceRight?: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, sourceRight = "1932–1933", seed = 11 }) => {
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 102, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={14} color={NBE_COLORS.red}>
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
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  sourceRight?: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, sourceRight = "1932–1933", seed = 12 }) => {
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 106, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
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

export const Ep10Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
    { frame: B4.startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 858, endFrame: 876, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_town (0..217) — B-roll -> Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_05_austria_alpine.mp4"
          kicker="WÖRGL, AUSTRIA · 1932"
          headline="ROTTING MONEY"
          markerSub="How 4,216 people beat the Depression."
          durationFrames={S1[0].durationFrames}
          brightness={1.12}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="SUMMER 1932 · TYROL"
          title="BROKE TOWN"
          sub="Factories closed, treasury empty."
          sourceRight="1932 ARCHIVE"
          rows={[
            { label: "Population", value: "4,216" },
            { label: "Municipal Debt", value: "1.3M S", accent: true },
          ]}
          footer="UNTERGUGGENBERGER ARCHIVE · 1932"
          seed={13}
        />
      </Sequence>

      {/* Beat 2: stamp_mechanic (217..508) — Crimson -> Paper (StampScripDecayCard compact!) -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab
            eyebrow="MAYOR UNTERGUGGENBERGER"
            title="ONE BRUTAL RULE"
            sub="Lose 1% every month unless stamped."
            sourceRight="1932–1933"
            rows={[
              { label: "Printed Notes", value: "32,000 S" },
              { label: "Monthly Relief Stamp", value: "-1% / MO", accent: true },
            ]}
            footer="100% BACKED AT RAIFFEISEN SAVINGS BANK"
            seed={14}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 340 }}>
            <StampScripDecayCard
              issuer="WÖRGL · 1932 LABOR CERTIFICATE"
              serialTag="1% STAMP RULE"
              denomination="100"
              unitLabel="SCHILLINGS"
              monthlyDecayPct={1}
              startFrame={2}
              stampIntervalFrames={7}
              maxStamps={12}
              hoardNote="DAY 31 STAMP: -1%"
              spendNote="PASS IT ON: 0% FEE"
              sourceLabel="PARISH HALL ADHESIVE STAMP · 1932"
              width={SAFE_9X16.width}
              compact={true}
            />
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_06_brass_clocks.mp4"
          kicker="DON'T HOLD ON DAY 31"
          headline="BURNING MATCH"
          markerSub="Every bill changed hands the same day."
          durationFrames={S2[2].durationFrames}
          brightness={1.16}
        />
      </Sequence>

      {/* Beat 3: velocity_boom (508..887) — Stat -> B-roll -> 3D Diorama -> B-roll */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalStatCard
          kicker="CIRCULATION SPEED JUMP"
          bigNumber="9–10×"
          unitLabel="Faster than ordinary Austrian Schillings"
          subNote="Funded >100,000 S in streets, bridge & taxes"
          tickerText="9–10× VELOCITY · >100K S WORKS · -16% JOBLESS · "
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_07_road_paving.mp4"
          kicker="REAL PUBLIC WORKS"
          headline=">100,000 S"
          markerSub="7 paved streets, a concrete bridge & jobs."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 345 }}>
            <DemurrageVelocityDiorama
              mode="hoard_vs_spend"
              width={SAFE_9X16.width}
              height={760}
              title="3D · VAULT VS. 9× FLOW"
              subtitle="Idle cash stalls · Stamped notes race"
              startFrame={0}
              sweepDurationFrames={S3[2].durationFrames}
              zoomScale={0.66}
              showCallouts={false}
            />
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_08_stone_paving.mp4"
          kicker="35-POINT DIVERGENCE"
          headline="-16% VS. +19%"
          markerSub="Wörgl fell while Austria surged higher."
          durationFrames={S3[3].durationFrames}
        />
      </Sequence>

      {/* Beat 4: close_ban (887..1069) — Crimson -> B-roll */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <CrimsonSlab
            eyebrow="SEPTEMBER 1933 · COURT BAN"
            title="170+ TOWNS"
            sub="Tried to copy it before the central bank banned it."
            sourceRight="SEPT 1933"
            rows={[
              { label: "Copycat Towns Ready", value: "170–200", accent: true },
              { label: "Austrian National Bank", value: "SHUT DOWN", accent: true },
            ]}
            footer="FOLLOW FOR REAL ECONOMICS WITH RECEIPTS"
            seed={17}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_09_bank_colonnade.mp4"
          kicker="NOT BORING ECONOMICS"
          headline="BANNED 1933"
          markerSub="Follow for real economic history."
          durationFrames={S4[1].durationFrames}
          brightness={1.16}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
