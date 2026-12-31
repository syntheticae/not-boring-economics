import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep13Ui";
import { buildVerticalSfx, getEp13Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp13Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..253
const B2 = getVBeat(CLIP, "shock"); // 253..664
const B3 = getVBeat(CLIP, "aftermath"); // 664..1139

const S1 = sliceVSubShots(B1, 110); // [85, 84, 84]
const S2 = sliceVSubShots(B2, 110); // [103, 103, 103, 102]
const S3 = sliceVSubShots(B3, 110); // [95, 95, 95, 95, 95]

/** Exact sum of B-roll frames: 85 + 84 + 103 + 95 + 95 = 462f (40.6% of 1139f). */
export const brollDurationFrames = 462;

const VerticalSlab: React.FC<{
  bg: "ink" | "red";
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed: number;
}> = ({ bg, eyebrow, title, sub, sourceRight, rows, footer, seed }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  const isRed = bg === "red";
  return (
    <AbsoluteFill style={{ backgroundColor: isRed ? NBE_COLORS.red : NBE_COLORS.ink, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={isRed ? 0.75 : 1} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 36,
          top: 396,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: isRed ? NBE_COLORS.ink : NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={isRed ? "#FFFFFF" : NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep13Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.3, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 642, endFrame: 658, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..253) — B-roll -> Crimson -> B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_04_counting_bills.mp4"
          kicker="MARCH 16, 1990 · BRAZIL"
          headline="80% LOCKED"
          markerSub="Savings frozen overnight for 18 months."
          durationFrames={S1[0].durationFrames}
          brightness={1.12}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="COLLOR PLAN I"
          title="18-MONTH FREEZE"
          sub="80% of bank accounts seized on a Friday!"
          sourceRight="MAR 16, 1990"
          rows={[
            { label: "Liquidity Frozen", value: "~80% OF M4", accent: true },
            { label: "Lockup Duration", value: "18 MONTHS", accent: true },
          ]}
          footer="BANCO CENTRAL WORKING PAPER #163"
          seed={11}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_02_rio_bay.mp4"
          kicker="ALL-TIME MONTHLY PEAK"
          headline="82.4% IN 31d"
          markerSub="Prices nearly doubled in one month."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: shock (253..664) — Ink -> Paper Receipt -> B-roll -> Crimson */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="MARCH 1990 RECORD"
          title="82.4% / MONTH"
          sub="All-time IBGE consumer inflation record."
          sourceRight="IBGE IPCA"
          rows={[
            { label: "Withdrawal Cap", value: "NCz$ 50,000", accent: true },
            { label: "Money Supply Seized", value: "3/4 OF M4", accent: true },
          ]}
          footer="FAMILIES COULDN'T PAY RENT · FACTORIES FROZE"
          seed={12}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <ThermalReceipt
              header="COLLOR PLAN I LEDGER"
              subHeader="MARCH 16, 1990 BANK DECREE"
              items={[
                { label: "Withdrawal Ceiling", price: "50,000 NCz$" },
                { label: "Everything Above Cap", price: "LOCKED 18M" },
                { label: "Factory Payrolls", price: "STALLED" },
                { label: "1990 Real GDP", price: "-4.35%!" },
              ]}
              circleIndex={3}
              circleStartFrame={12}
              footer="DEEPEST MODERN RECESSION IN BRAZIL"
              x={SAFE_9X16.left + 32}
              y={420}
              width={SAFE_9X16.width - 64}
              rotationDeg={-0.8}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_05_factory_line.mp4"
          kicker="PAYROLLS COLLAPSED"
          headline="NO CASH LEFT"
          markerSub="Rent unpaid. Factories idle overnight."
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="BCB WORKING PAPER #163"
          title="-4.35% GDP"
          sub="Deepest modern recession — and inflation roared back!"
          sourceRight="1990 SHOCK"
          rows={[
            { label: "1990 Real GDP", value: "-4.35%", accent: true },
            { label: "1993 IPCA Rebound", value: "2,477%", accent: true },
          ]}
          footer="COERCION DESTROYED OUTPUT, NOT INERTIA"
          seed={14}
        />
      </Sequence>

      {/* Beat 3: aftermath (664..1139) — Paper Chart -> B-roll -> Ink -> B-roll -> Paper Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerChart
              title="Inflation Roared Straight Back (%)"
              subtitle="IBGE ANNUAL IPCA · 1991–1993 POST-COLLOR"
              data={[
                { label: "1991", value: 472.7, displayValue: "473%" },
                { label: "1992", value: 1119.1, displayValue: "1,119%" },
                { label: "1993", value: 2477.2, displayValue: "2,477%", isRed: true },
              ]}
              x={SAFE_9X16.left + 16}
              y={420}
              width={SAFE_9X16.width - 32}
              height={760}
              startFrame={-24}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_07_desk_policy.mp4"
          kicker="1993 REBOUND"
          headline="2,477% BACK"
          markerSub="Confiscation broke trust — never inflation."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="THE PRICELESS LESSON"
          title="TRUST MATTERS"
          sub="You can't beat inflation by seizing savings."
          sourceRight="1990 → 1994"
          rows={[
            { label: "Collor Freeze (1990)", value: "FAILED", accent: true },
            { label: "Open URV Plan (1994)", value: "-96% IN 60d" },
          ]}
          footer="NOT BORING ECONOMICS · EPISODE 13"
          seed={16}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_03_brazil_plaza.mp4"
          kicker="BRAZIL'S MONETARY LESSON"
          headline="ZERO SEIZURES"
          markerSub="4 years later, transparency beat coercion."
          durationFrames={S3[3].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <ForensicStamp
            topLabel="ECONOMIC VERDICT"
            text="TRUST > SEIZURE"
            subLabel="Collor 1990 · BCB WP #163"
            x={SAFE_9X16.left + 104}
            y={580}
            width={660}
            startFrame={4}
            rotationDeg={-3}
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
