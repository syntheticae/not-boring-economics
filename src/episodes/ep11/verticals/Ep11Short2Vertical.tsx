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

const CLIP = getEp11Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..323
const B2 = getVBeat(CLIP, "mirror"); // 323..812
const B3 = getVBeat(CLIP, "buybacks"); // 812..1085

const S1 = sliceVSubShots(B1, 110); // [108, 108, 107]
const S2 = sliceVSubShots(B2, 110); // [98, 98, 98, 98, 97]
const S3 = sliceVSubShots(B3, 110); // [91, 91, 91]

/** Exact sum of B-roll frames: 108 + 107 + 98 + 97 + 91 = 501f (46.2% of 1085f). */
export const brollDurationFrames = 501;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 21 }) => {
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
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 22 }) => {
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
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

export const Ep11Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 785, endFrame: 803, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..323) — B-roll → Crimson → B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_02_glass_towers.mp4"
          kicker="AUDITED FY2025 10-Ks"
          headline="NEGATIVE EQUITY"
          markerSub="Both Marriott & Hilton report negative net worth."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <CrimsonSlab
          eyebrow="BALANCE SHEET SHOCK"
          title="-$9.16B TOTAL"
          sub="Yet neither hotel giant is broke."
          sourceRight="MAR & HLT 10-Ks"
          rows={[
            { label: "Marriott Deficit", value: "-$3.77B", accent: true },
            { label: "Hilton Deficit", value: "-$5.39B", accent: true },
          ]}
          footer="AUDITED FY2025 STOCKHOLDERS' DEFICIT"
          seed={23}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_03_downtown_skyline.mp4"
          kicker="LOOK AT HILTON"
          headline="ZERO BRICKS"
          markerSub="9,158 hotels — zero wholly-owned."
          durationFrames={S1[2].durationFrames}
          brightness={1.16}
        />
      </Sequence>

      {/* Beat 2: mirror (323..812) — Stat → B-roll → Paper (FranchiseFeeSplitCard compact) → Ink → B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalStatCard
          kicker="HILTON PHYSICAL CAPEX · FY25"
          bigNumber="$101M"
          unitLabel="All year across 9,158 global hotels!"
          subNote="Marriott spent just $604M across ~10K hotels"
          tickerText="HLT 0 OWNED · $101M CAPEX · MAR $604M CAPEX · "
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_04_resort_towers.mp4"
          kicker="MEANWHILE: THE LANDLORD"
          headline="76 BUILDINGS"
          markerSub="Host Hotels owns 48 Marriott-flagged resorts."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 345 }}>
              <FranchiseFeeSplitCard
                filingTag="EQUITY MIRROR · MAR vs. HST · FY25"
                folioHeader="BRICKS vs. BRANDS"
                folioPrice="5.4×"
                folioSub="More real estate on Host's books"
                franchisorTitle="MARRIOTT (9,805)"
                franchisorBadge="BUYBACK ENGINE"
                franchisorHeadline="-$3.77B"
                franchisorRows={[
                  { label: "Net PP&E", value: "$1.95B", accent: true },
                  { label: "FY25 CapEx", value: "$604M", accent: true },
                ]}
                ownerTitle="HOST (76 HOTELS)"
                ownerBadge="REAL ESTATE REIT"
                ownerHeadline="+$6.56B"
                ownerRows={[
                  { label: "Net PP&E", value: "$10.64B" },
                  { label: "FY25 CapEx", value: "$644M" },
                ]}
                stampLabel="5.4× BRICKS"
                startFrame={0}
                stampFrame={20}
                width={SAFE_9X16.width}
                compact={true}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <InkSlab
          eyebrow="HOST HOTELS (HST)"
          title="$10.64B PP&E"
          sub="48 of its 76 hotels fly Marriott brands."
          sourceRight="HST FY25 10-K"
          rows={[
            { label: "Physical Real Estate", value: "$10.64B", accent: true },
            { label: "Positive Equity", value: "+$6.56B" },
          ]}
          footer="HOST HOTELS & RESORTS FY2025 FORM 10-K"
          seed={25}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_06_construction_crane.mp4"
          kicker="ZERO BRICKS TO FUND"
          headline="CASH SURPLUS"
          markerSub="So where did Marriott put its spare billions?"
          durationFrames={S2[4].durationFrames}
          brightness={1.45}
        />
      </Sequence>

      {/* Beat 3: buybacks (812..1085) — Crimson → B-roll → Ink */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab
            eyebrow="3-YEAR SHARE BUYBACKS"
            title="$11 BILLION"
            sub="Repurchased own shares using cash + cheap debt."
            sourceRight="MAR FY23–25"
            rows={[
              { label: "3-Yr Share Buybacks", value: "$11.0B", accent: true },
              { label: "Treasury Stock Drag", value: "-$27.9B", accent: true },
            ]}
            footer="PUSHED BOOK EQUITY STRAIGHT BELOW ZERO"
            seed={26}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep11/broll/broll_08_dollar_bills.mp4"
          kicker="FY2025 PAYOUTS"
          headline="$4.02B OUT"
          markerSub="$3.30B buybacks + $718M dividends."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <InkSlab
          eyebrow="ACCOUNTING VERDICT"
          title="BY DESIGN"
          sub="Negative book equity = extreme asset-light math."
          sourceRight="MAR · HLT · HST"
          rows={[
            { label: "Marriott Equity", value: "-$3.77B", accent: true },
            { label: "Hilton Equity", value: "-$5.39B", accent: true },
          ]}
          footer="FOLLOW FOR ECONOMICS WITH RECEIPTS"
          seed={27}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
