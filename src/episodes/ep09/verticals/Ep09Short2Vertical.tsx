import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep09Ui";
import { buildVerticalSfx, getEp09Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp09Vertical("short2");
const B1 = getVBeat(CLIP, "hook_canal"); // 0..209
const B2 = getVBeat(CLIP, "four_rules"); // 209..494
const B3 = getVBeat(CLIP, "aws_numbers"); // 494..881
const B4 = getVBeat(CLIP, "kicker"); // 881..1076

const S1 = sliceVSubShots(B1, 110); // [105, 104]
const S2 = sliceVSubShots(B2, 110); // [95, 95, 95]
const S3 = sliceVSubShots(B3, 110); // [97, 97, 97, 96]
const S4 = sliceVSubShots(B4, 110); // [98, 97]

/** Exact sum of B-roll frames: 105 + 95 + 97 + 97 + 98 = 492f (45.7% of 1076f). */
export const brollDurationFrames = 492;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, seed = 21 }) => {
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 104, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={14} color={NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 10 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 20 }}>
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
}> = ({ eyebrow, title, sub, rows, footer, seed = 22 }) => {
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep09Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
    { frame: B4.startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 852, endFrame: 870, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_canal (0..209) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_06_server_cables.mp4"
          kicker="ADAM SMITH × AWS"
          headline="SAVE AWS?"
          markerSub="His exact 1776 exception explains why."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="BOOK V · CHAPTER I · 1776"
          title="4 EXCEPTIONS"
          sub="Smith wasn't anti-giant-capital."
          rows={[
            { label: "Default Rule", value: "AVOID BLOAT" },
            { label: "Utility Carve-Out", value: "4 TRADES", accent: true },
          ]}
          footer="THE WEALTH OF NATIONS · BOOK V"
          seed={23}
        />
      </Sequence>

      {/* Beat 2: four_rules (209..494) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab
            eyebrow="SMITH'S 4 UTILITIES (1776)"
            title="MODERN CANALS"
            sub="Banking, insurance, water & canals."
            rows={[
              { label: "Requirement #1", value: "HEAVY CAPEX" },
              { label: "Requirement #2", value: "UNIFORM RULES", accent: true },
            ]}
            footer="BOOK V, CHAPTER I · JOINT-STOCK TEST"
            seed={24}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_04_canal_barge.mp4"
          kicker="NAVIGABLE CANALS · 1776"
          headline="FIXED CAPITAL"
          markerSub="Highways the whole economy rides."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalStatCard
          kicker="APPROVED JOINT-STOCK TRADES"
          bigNumber="4 TRADES"
          unitLabel="Banking · Insurance · Water · Canals"
          subNote="No lone shopkeeper could fund them"
          tickerText="BANKING · INSURANCE · WATERWORKS · CANALS · "
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>

      {/* Beat 3: aws_numbers (494..881) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_05_canal_aerial.mp4"
          kicker="AMZN FY2025 FORM 10-K"
          headline="$128.7B AWS"
          markerSub="$45.6B operating profit in FY25."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <InkSlab
            eyebrow="FY2025 OPERATING INCOME"
            title="57% OF PROFIT"
            sub="From just 18% of Amazon revenue."
            rows={[
              { label: "AWS FY25 Sales", value: "$128.7B" },
              { label: "AWS FY25 Op Income", value: "$45.6B", accent: true },
            ]}
            footer="AMZN FY2025 FORM 10-K · ITEM 8"
            seed={27}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_10_cash_counting.mp4"
          kicker="CAPITAL INTENSITY WALL"
          headline="$128.3B CAPEX"
          markerSub="Annual physical infrastructure build."
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <CrimsonSlab
          eyebrow="Q3 2026 FORM 10-Q"
          title="38.6% MARGIN"
          sub="Cloud servers are 21st-century canals."
          rows={[
            { label: "FY25 Net CapEx", value: "$128.3B" },
            { label: "9M 2026 AWS Margin", value: "38.6%", accent: true },
          ]}
          footer="AMZN Q3 2026 10-Q · OCT 30, 2026"
          seed={28}
        />
      </Sequence>

      {/* Beat 4: kicker (881..1076) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          kicker="SMITH'S CLOUD VERDICT"
          headline="KEEP THE SCALE"
          markerSub="Open access — forbid lock-in tolls."
          durationFrames={S4[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <InkSlab
          eyebrow="NOT BORING ECONOMICS"
          title="OPEN THE TOLLS"
          sub="Economic history only · Never advice."
          rows={[
            { label: "AWS Scale", value: "KEEP" },
            { label: "Lock-In Tolls", value: "FORBID", accent: true },
          ]}
          footer="1776 WEALTH OF NATIONS × AMZN 10-K"
          seed={30}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE SHORT · WHY SMITH SAVES AWS" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
