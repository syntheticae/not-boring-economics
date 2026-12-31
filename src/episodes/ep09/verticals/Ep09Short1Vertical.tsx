import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SmithMarketplaceDiorama } from "../../../components/nbe/SmithMarketplaceDiorama";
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

const CLIP = getEp09Vertical("short1");
const B1 = getVBeat(CLIP, "hook_quote"); // 0..274
const B2 = getVBeat(CLIP, "eic_to_amzn"); // 274..517
const B3 = getVBeat(CLIP, "toll_diorama"); // 517..884
const B4 = getVBeat(CLIP, "close_note"); // 884..1016

const S1 = sliceVSubShots(B1, 110); // [92, 91, 91]
const S2 = sliceVSubShots(B2, 110); // [81, 81, 81]
const S3 = sliceVSubShots(B3, 110); // [92, 92, 92, 91]
const S4 = sliceVSubShots(B4, 110); // [66, 66]

/** Exact sum of B-roll frames: 92 + 91 + 81 + 92 + 92 = 448f (44.1% of 1016f). */
export const brollDurationFrames = 448;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, seed = 11 }) => {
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
}> = ({ eyebrow, title, sub, rows, footer, seed = 12 }) => {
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

export const Ep09Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 856, endFrame: 874, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_quote (0..274) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_03_antique_books.mp4"
          kicker="250 YEARS BEFORE BIG TECH"
          headline="ONE 1776 LINE"
          markerSub="Predicts modern platform monopolies."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="BOOK V · CHAPTER II · 1776"
          title="TRADER ≠ SOVEREIGN"
          sub="No two characters more inconsistent."
          rows={[
            { label: "Sovereign Duty", value: "OPEN RULES" },
            { label: "Trader Motive", value: "NARROW RIVALS", accent: true },
          ]}
          footer="ADAM SMITH · THE WEALTH OF NATIONS"
          seed={13}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_07_cargo_ship.mp4"
          kicker="1773 EAST INDIA CO."
          headline="DUAL-HAT TRAP"
          markerSub="Government umpire AND competing merchant."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: eic_to_amzn (274..517) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab
            eyebrow="1773 -> 2026 FORM 10-K"
            title="CHECK AMAZON"
            sub="Audited FY2025 segment filing."
            rows={[
              { label: "3P Paid Units", value: "61%", accent: true },
              { label: "3P Fees + Ads", value: "$240.8B", accent: true },
            ]}
            footer="AMZN FY2025 10-K & Q3 2026 RELEASE"
            seed={14}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_08_container_port.mp4"
          kicker="INDEPENDENT MERCHANTS"
          headline="61% OF UNITS"
          markerSub="Outside sellers supply most items."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalStatCard
          kicker="PAID TO AMAZON EACH YEAR"
          bigNumber="$240.8B"
          unitLabel="3P seller services ($172.2B) + ads ($68.6B)"
          subNote="Right beside Amazon's $269.3B 1P store"
          tickerText="61% 3P UNITS · $240.8B TOLLS · $269.3B 1P · "
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>

      {/* Beat 3: toll_diorama (517..884) — B-roll -> 3D Diorama (f691!) -> B-roll -> 3D Surgical Split */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_11_hundreds_fan.mp4"
          kicker="RIGHT BESIDE TENANTS"
          headline="$269.3B STORE"
          markerSub="Amazon's own 1P retail arm."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: 76, top: 345 }}>
            <SmithMarketplaceDiorama
              mode="umpire_vs_trader"
              width={860}
              height={790}
              title="3D · UMPIRE VS. TRADER"
              subtitle="Tolls flow in · 1P competes inside"
              startFrame={0}
              sweepDurationFrames={S3[1].durationFrames}
              zoomScale={0.68}
              showCallouts={false}
            />
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalFullBleedBroll
            src="media/ep09/broll/broll_12_laptop_desk.mp4"
            kicker="ONE ROOF · TWO HATS"
            headline="SAME ARENA"
            markerSub="250-year-old law still hits today."
            durationFrames={S3[2].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: 76, top: 345 }}>
            <SmithMarketplaceDiorama
              mode="surgical_split"
              width={860}
              height={790}
              title="3D · SEPARATE THE UMPIRE"
              subtitle="Search & Prime firewall · Keep scale"
              startFrame={0}
              sweepDurationFrames={S3[3].durationFrames}
              zoomScale={0.68}
              showCallouts={false}
            />
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: close_note (884..1016) */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <CrimsonSlab
          eyebrow="SMITH'S 1776 RULE"
          title="NEVER PLAY"
          sub="Never let the umpire play the match."
          rows={[
            { label: "Rule-Maker", value: "NEUTRAL" },
            { label: "Competing Store", value: "SEPARATE", accent: true },
          ]}
          footer="BOOK V, CHAPTER II · 1776"
          seed={19}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <InkSlab
          eyebrow="NOT BORING ECONOMICS"
          title="REAL ECONOMICS"
          sub="Follow for primary-filing audits."
          rows={[
            { label: "Primary Text", value: "1776" },
            { label: "Audited Filing", value: "FY25 10-K", accent: true },
          ]}
          footer="EDUCATIONAL ONLY · NEVER FINANCIAL ADVICE"
          seed={20}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE SHORT · TRADER VS. SOVEREIGN" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
