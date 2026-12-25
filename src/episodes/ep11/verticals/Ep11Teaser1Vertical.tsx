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
import { FranchiseFeeSplitCard } from "../components/FranchiseFeeSplitCard";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep11Ui";
import { buildVerticalSfx, getEp11Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp11Vertical("teaser1");
const B1 = getVBeat(CLIP, "hook"); // 0..217
const B2 = getVBeat(CLIP, "decoy"); // 217..503
const B3 = getVBeat(CLIP, "split"); // 503..789
const B4 = getVBeat(CLIP, "cta"); // 789..917

const S1 = sliceVSubShots(B1, 110); // [109, 108]
const S2 = sliceVSubShots(B2, 110); // [96, 95, 95]
const S3 = sliceVSubShots(B3, 110); // [96, 95, 95]
const S4 = sliceVSubShots(B4, 110); // [64, 64]

/** Exact sum of B-roll frames: 109 + 96 + 96 + 95 = 396f (43.2% of 917f). */
export const brollDurationFrames = 396;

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

export const Ep11Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 762, endFrame: 780, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..217) — B-roll → Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_01_hotel_room.mp4"
          kicker="MARRIOTT · Q3 2026 10-Q"
          headline="10,241 HOTELS"
          markerSub="Yet corporate owns or leases just 50."
          durationFrames={S1[0].durationFrames}
          brightness={1.28}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="OWNERSHIP AUDIT"
          title="0.49% OWNED"
          sub="Less than half of one percent of its hotels."
          sourceRight="MAR Q3 '26 10-Q"
          rows={[
            { label: "Total Global Hotels", value: "10,241" },
            { label: "Owned or Leased", value: "50 (0.49%)", accent: true },
          ]}
          footer="AUDITED SEC FORM 10-Q · SEP 30, 2026"
          seed={3}
        />
      </Sequence>

      {/* Beat 2: decoy (217..503) — B-roll → Paper (FranchiseFeeSplitCard compact) → Crimson */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_12_office_finance.mp4"
          kicker="AUDITED FORM 10-K"
          headline="$19.2B DECOY"
          markerSub="73% of GAAP revenue is pass-through."
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 345 }}>
              <FranchiseFeeSplitCard
                filingTag="MAR vs. HST · FY2025 10-Ks"
                folioHeader="GUEST FOLIO · 1 NIGHT"
                folioPrice="$190.33"
                folioSub="Split at checkout"
                franchisorTitle="MARRIOTT (FLAG)"
                franchisorBadge="OFF-TOP FEES"
                franchisorHeadline="59.3%"
                franchisorRows={[
                  { label: "Gross Fees", value: "$5.44B", accent: true },
                  { label: "Owned", value: "0.49%", accent: true },
                ]}
                ownerTitle="HOST (BRICKS)"
                ownerBadge="PAYS WALLS"
                ownerHeadline="14.0%"
                ownerRows={[
                  { label: "Real Estate", value: "$10.64B" },
                  { label: "CapEx", value: "$644M" },
                ]}
                stampLabel="FIRST CUT"
                startFrame={0}
                stampFrame={22}
                width={SAFE_9X16.width}
                compact={true}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <CrimsonSlab
          eyebrow="PASS-THROUGH FOG"
          title="-$299M LOSS"
          sub="Cost reimbursements actually lost money."
          sourceRight="MAR FY25 10-K"
          rows={[
            { label: "Reimbursement Rev", value: "$19.20B" },
            { label: "Reimbursed Costs", value: "-$19.50B", accent: true },
          ]}
          footer="MARRIOTT FY2025 FORM 10-K · ITEM 8"
          seed={5}
        />
      </Sequence>

      {/* Beat 3: split (503..789) — B-roll → Stat → B-roll */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_08_dollar_bills.mp4"
          kicker="THE REAL FEE ENGINE"
          headline="$5.44B FEES"
          markerSub="Franchise, management & card royalties."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalStatCard
            kicker="EX-REIMBURSEMENT MARGIN"
            bigNumber="59.3%"
            unitLabel="Software-grade operating margin — zero bricks"
            subNote="Separate landlords fund the mortgage & roof"
            tickerText="MAR 59.3% MARGIN · 0.49% OWNED · HST 14.0% · "
            durationFrames={S3[1].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_04_resort_towers.mp4"
          kicker="HOST HOTELS LANDLORD"
          headline="$10.6B BRICKS"
          markerSub="Landlords pay the renovations & debt."
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>

      {/* Beat 4: cta (789..917) — Ink → Crimson */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <InkSlab
          eyebrow="4 AUDITED FORM 10-Ks"
          title="ZERO BRICKS"
          sub="Marriott, Hilton, Hyatt & Host audited."
          sourceRight="MAR · HLT · HST"
          rows={[
            { label: "MAR Margin", value: "59.3%", accent: true },
            { label: "HST Margin", value: "14.0%" },
          ]}
          footer="SEC EDGAR TRACK 1 FORENSICS"
          seed={7}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <CrimsonSlab
          eyebrow="FULL FORENSIC AUDIT"
          title="TAP RELATED"
          sub="Link pinned below for the full 10-K breakdown."
          sourceRight="EPISODE 11"
          rows={[
            { label: "Hotels Run", value: "10,241", accent: true },
            { label: "Hotels Owned", value: "50 (0.49%)", accent: true },
          ]}
          footer="NOT BORING ECONOMICS · EPISODE 11"
          seed={8}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
