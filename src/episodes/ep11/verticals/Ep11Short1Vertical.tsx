import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { HotelFranchiseDiorama } from "../../../components/nbe/HotelFranchiseDiorama";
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
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep11Ui";
import { buildVerticalSfx, getEp11Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp11Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..288
const B2 = getVBeat(CLIP, "loophole"); // 288..572
const B3 = getVBeat(CLIP, "scale"); // 572..983

const S1 = sliceVSubShots(B1, 110); // [96, 96, 96]
const S2 = sliceVSubShots(B2, 110); // [95, 95, 94]
const S3 = sliceVSubShots(B3, 110); // [103, 103, 103, 102]

/** Exact sum of B-roll frames: 96 + 96 + 94 + 103 = 389f (39.6% of 983f). */
export const brollDurationFrames = 389;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 11 }) => {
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
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 12 }) => {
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

export const Ep11Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 545, endFrame: 562, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..288) — B-roll → Ink → B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_09_highway_skyline.mp4"
          kicker="SAME HIGHWAY EXIT"
          headline="4 HOTEL SIGNS"
          markerSub="Courtyard, Fairfield, Residence Inn & AC."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="MARRIOTT PORTFOLIO"
          title="37 BRANDS"
          sub="Every single logo belongs to Marriott."
          sourceRight="MAR FY25 10-K"
          rows={[
            { label: "Open Lodging Brands", value: "37 FLAGS", accent: true },
            { label: "Global Hotels", value: "10,241" },
          ]}
          footer="MARRIOTT FY2025 FORM 10-K · ITEM 1"
          seed={13}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_03_downtown_skyline.mp4"
          kicker="ITEM 1A RISK FACTORS"
          headline="THE SECRET"
          markerSub="Hiding inside franchise contract clauses."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: loophole (288..572) — Crimson → 3D Diorama (starts at 383f!) → B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab
            eyebrow="FRANCHISE LAW"
            title="RADIUS LOCK"
            sub="Contract blocks a 2nd Courtyard across the street."
            sourceRight="ITEM 1A RISK"
            rows={[
              { label: "Same Brand Nearby", value: "BLOCKED" },
              { label: "Different Flag Next Door", value: "ALLOWED", accent: true },
            ]}
            footer="TERRITORIAL RESTRICTIONS · FORM 10-K"
            seed={14}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 345 }}>
            <HotelFranchiseDiorama
              mode="brick_vs_flag"
              width={SAFE_9X16.width}
              height={760}
              title="3D · BRICKS VS. BRAND FLAG"
              subtitle="Owners build walls · Marriott licenses flags"
              startFrame={0}
              sweepDurationFrames={S2[1].durationFrames}
              zoomScale={0.66}
              showCallouts={false}
            />
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_02_glass_towers.mp4"
          kicker="THE WORKAROUND"
          headline="NEW FLAG SKU"
          markerSub="Launch or buy another brand for the next lot."
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>

      {/* Beat 3: scale (572..983) — Stat → B-roll → Ink → Crimson */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalStatCard
          kicker="CITIZENM ACQUISITION · 2025"
          bigNumber="$350M"
          unitLabel="Paid strictly for brand IP & franchise pipeline"
          subNote="Bought the logo — zero hotel buildings!"
          tickerText="37 BRANDS · $350M IP · 0 BUILDINGS BOUGHT · "
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_06_construction_crane.mp4"
          kicker="ZERO CONSTRUCTION DEBT"
          headline="4,100 PIPELINE"
          markerSub="Developers borrow — Marriott collects fees."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <InkSlab
          eyebrow="FY2025 PIPELINE AUDIT"
          title="265K ROOMS"
          sub="Actively under construction with outside capital."
          sourceRight="MAR FY25 10-K"
          rows={[
            { label: "Pipeline Properties", value: "~4,100", accent: true },
            { label: "Marriott Build Loans", value: "$0", accent: true },
          ]}
          footer="MARRIOTT FY2025 FORM 10-K"
          seed={16}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <CrimsonSlab
            eyebrow="THE REAL PRODUCT"
            title="THE LOGO"
            sub="Not real estate — a 37-flag licensing machine."
            sourceRight="SEC FORM 10-K"
            rows={[
              { label: "citizenM Brand Deal", value: "$350M IP", accent: true },
              { label: "Hotels Owned by MAR", value: "0.49%", accent: true },
            ]}
            footer="FOLLOW FOR ECONOMICS WITH RECEIPTS"
            seed={17}
          />
        </BeatTransitionWrap>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
