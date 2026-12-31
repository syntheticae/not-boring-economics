import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { UberFloatDiorama } from "../../../components/nbe/UberFloatDiorama";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { MarketplaceFloatSiphonCard } from "../components/MarketplaceFloatSiphonCard";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep14Ui";
import { buildVerticalSfx, getEp14Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp14Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..301 (301f)
const B2 = getVBeat(CLIP, "split"); // 301..802 (501f)
const B3 = getVBeat(CLIP, "vault"); // 802..1257 (455f)

const S1 = sliceVSubShots(B1, 105); // 3 shots: [101, 100, 100]
const S2 = sliceVSubShots(B2, 105); // 5 shots: [101, 100, 100, 100, 100]
const S3 = sliceVSubShots(B3, 105); // 5 shots: [91, 91, 91, 91, 91]

/**
 * 5 unique daylight B-roll shots, 0 repeats, < 4.0s per cut:
 * S1[0](101, broll_01_nyc_taxi) + S1[2](100, broll_10_yellow_cab_bokeh)
 * + S2[1](100, broll_05_counting_dollars) + S2[4](100, broll_02_cloverleaf_aerial)
 * + S3[2](91, broll_06_hundreds_fan) = 492f (39.1% of 1257f).
 */
export const brollDurationFrames = 492;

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
        <div
          style={{
            display: "inline-block",
            backgroundColor: isRed ? NBE_COLORS.ink : NBE_COLORS.red,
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 98, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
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

export const Ep14Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.3, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 786, endFrame: 802, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..301) — B-roll -> Crimson -> B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_01_nyc_taxi.mp4"
          kicker="UBER FY2025 FORM 10-K"
          headline="$30 RIDE SPLIT"
          markerSub="Where every single cent actually goes."
          durationFrames={S1[0].durationFrames}
          brightness={1.1}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="THE BACKSEAT PARADOX"
          title="DOUBLE THE FARE"
          sub="Rider & driver both blame the wrong culprit!"
          sourceRight="UBER 10-K"
          rows={[
            { label: "FY25 Gross Bookings", value: "$193.45B", accent: true },
            { label: "Total Annual Trips", value: "13.57B", accent: true },
          ]}
          footer="AUDITED SEC EDGAR FORM 10-K · FEB 2026"
          seed={11}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_10_yellow_cab_bokeh.mp4"
          kicker="OPEN THE 10-K LEDGER"
          headline="$193.5B TAPPED"
          markerSub="Trace your $30 checkout line by line."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: split (301..802) — Ink -> B-roll -> Paper Waterfall -> Crimson -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="PASS-THROUGH RULE"
          title="73.1% EARNERS"
          sub="$21.93 exits straight to drivers & merchants."
          sourceRight="$141.4B"
          rows={[
            { label: "Drivers & Merchants", value: "$21.93 (73.1%)", accent: true },
            { label: "Uber GAAP Revenue", value: "$8.07 (26.9%)" },
          ]}
          footer="NEVER COUNTED AS UBER GAAP REVENUE"
          seed={12}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_05_counting_dollars.mp4"
          kicker="PROPORTIONAL $30 RECEIPT"
          headline="$21.93 OUT FIRST"
          markerSub="Uber records $8.07 as platform revenue."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerWaterfallChart
              title="Proportional $30.00 Ride Bridge"
              subtitle="UBER FY2025 FORM 10-K · COST OF REVENUE SWALLOWS $4.86"
              steps={[
                { label: "Fare", delta: 30.0, displayValue: "$30.00", kind: "start" },
                { label: "Earners", delta: -21.93, displayValue: "-$21.93", kind: "negative" },
                { label: "Cost/Ins", delta: -4.86, displayValue: "-$4.86", kind: "negative", isRed: true },
                { label: "Ops", delta: -2.35, displayValue: "-$2.35", kind: "negative" },
                { label: "Profit", delta: 0.86, displayValue: "$0.86", kind: "total", isRed: true },
              ]}
              x={SAFE_9X16.left + 12}
              y={420}
              width={SAFE_9X16.width - 24}
              height={760}
              startFrame={-28}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="COST OF REVENUE"
          title="$4.86 VANISHES"
          sub="Led by commercial auto liability insurance!"
          sourceRight="$31.34B"
          rows={[
            { label: "FY25 Cost of Revenue", value: "$31.34B", accent: true },
            { label: "Reserve Additions", value: "+$4.88B/YR", accent: true },
          ]}
          footer="MANDATORY COMMERCIAL COVERAGE ON EVERY TRIP"
          seed={14}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_02_cloverleaf_aerial.mp4"
          kicker="COMMERCIAL AUTO TOLL"
          headline="$1M COVERAGE"
          markerSub="Every accepted trip triggers commercial insurance."
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>

      {/* Beat 3: vault (802..1257) — Ink -> Paper InnovationBet -> B-roll -> 3D Diorama -> Paper Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="REAL OPERATING PROFIT"
          title="86 CENTS LEFT"
          sub="Then comes Uber's Warren Buffett twist!"
          sourceRight="2.9% EBIT"
          rows={[
            { label: "Real Operating Slice", value: "$0.86 / $30", accent: true },
            { label: "FY25 Operating Profit", value: "$5.57B" },
          ]}
          footer="SCHEDULE II · PAGE 122 OF FORM 10-K"
          seed={15}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 380 }}>
              <MarketplaceFloatSiphonCard compact width={SAFE_9X16.width} startFrame={-24} stampFrame={10} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_06_hundreds_fan.mp4"
          kicker="Q3 2026 FORM 10-Q"
          headline="$13.7B VAULT"
          markerSub="Earning hundreds of millions in bond yield."
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <UberFloatDiorama
          mode="fare_siphon"
          width={1080}
          height={1920}
          startFrame={0}
          sweepDurationFrames={S3[3].durationFrames}
          showCallouts={false}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <ForensicStamp
            topLabel="SEC 10-K VERDICT"
            text="$13.7B FLOAT"
            subLabel="+$743M FY25 interest · Not financial advice"
            x={SAFE_9X16.left + 86}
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
