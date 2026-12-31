import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { HotellingCornerDiorama } from "../components/HotellingCornerDiorama";
import { HotellingLineArena } from "../components/HotellingLineArena";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep16Ui";
import { buildVerticalSfx, getEp16Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp16Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..338 (338f)
const B2 = getVBeat(CLIP, "beach_trap"); // 338..746 (408f)
const B3 = getVBeat(CLIP, "double_drive"); // 746..1228 (482f)

const S1 = sliceVSubShots(B1, 105); // 4 shots: [85, 85, 84, 84]
const S2 = sliceVSubShots(B2, 105); // 4 shots: [102, 102, 102, 102]
const S3 = sliceVSubShots(B3, 105); // 5 shots: [97, 97, 96, 96, 96]

/**
 * 5 unique daylight B-roll shots, 0 repeats, < 3.5s per cut:
 * S1[0](85, broll_02_intersection_top) + S1[2](84, broll_03_suburban_roofs)
 * + S2[0](102, broll_04_beach_coastline) + S3[0](97, broll_05_beach_swimmers)
 * + S3[3](96, broll_15_lease_contract) = 464f (37.8% of 1228f).
 */
export const brollDurationFrames = 464;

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
          left: SAFE_9X16.left + 32,
          top: 392,
          width: SAFE_9X16.width - 64,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: isRed ? NBE_COLORS.ink : NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 1.9,
            padding: "8px 18px",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={isRed ? "#FFFFFF" : NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 43, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep16Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 730, endFrame: 746, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..338) — B-roll -> Crimson -> B-roll -> Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_02_intersection_top.mp4"
          kicker="HOTELLING'S 1929 TRAP"
          headline="SAME CORNER"
          markerSub="Why CVS opens directly across from Walgreens."
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="NEIGHBORHOOD DESERT"
          title="0 STORES INWARD"
          sub="2 rivals on one crosswalk — zero stores 3 miles in!"
          sourceRight="30 FT APART"
          rows={[
            { label: "Arterial Intersection", value: "CVS + WBA", accent: true },
            { label: "3 Miles Inside Suburb", value: "0 PHARMACIES", accent: true },
          ]}
          footer="NOT BAD ZONING — PURE SPATIAL GAME THEORY"
          seed={11}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_03_suburban_roofs.mp4"
          kicker="EMPTY RESIDENTIAL BLOCKS"
          headline="2× DRIVE TIME"
          markerSub="Suburban families drive twice as far to reach the corner."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="THE ECONOMIC JOURNAL"
          title="HOTELLING 1929"
          sub="Rational self-interest drags enemies to dead center."
          sourceRight="MARCH 1929"
          rows={[
            { label: "Author", value: "H. HOTELLING" },
            { label: "Outcome", value: "50/50 CLUSTER", accent: true },
          ]}
          footer="THE ECONOMIC JOURNAL VOL. 39, PP. 41–57"
          seed={12}
        />
      </Sequence>

      {/* Beat 2: beach_trap (338..746) — B-roll -> Crimson -> Paper Arena -> Ink */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_04_beach_coastline.mp4"
          kicker="1.0-MILE SUNNY BEACH"
          headline="2 LEMONADE CARTS"
          markerSub="Fair planner split: 1/4 mile and 3/4 mile marks."
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="PLANNER IDEAL SPLIT"
          title="0.125 MI WALK"
          sub="Each cart gets 50% of the beach — minimum walking!"
          sourceRight="1/4 & 3/4 MI"
          rows={[
            { label: "Red / Blue Share", value: "50% / 50%", accent: true },
            { label: "Average Customer Walk", value: "1/8 MILE", accent: true },
          ]}
          footer="PEACEFUL FAIR SPACING COLLAPSES IN MINUTES"
          seed={13}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 348 }}>
              <HotellingLineArena compact width={SAFE_9X16.width} startFrame={-16} stampFrame={10} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="RED SLIDES INWARD"
          title="STEALS MIDDLE"
          sub="Swimmers behind Red stay captive while Red raids Blue!"
          sourceRight="62% vs 38%"
          rows={[
            { label: "Behind Red's Back", value: "100% CAPTIVE" },
            { label: "Blue's Counter-Move", value: "SLIDES IN TOO!", accent: true },
          ]}
          footer="NEITHER RIVAL CAN AFFORD TO STAY AT 1/4 MILE"
          seed={14}
        />
      </Sequence>

      {/* Beat 3: double_drive (746..1228) — B-roll -> Paper Arena -> 3D Diorama -> B-roll -> Paper Donut/Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_05_beach_swimmers.mp4"
          kicker="BACK-TO-BACK AT 0.50 MI"
          headline="+0 EXTRA CUPS"
          markerSub="Still 50/50 market share — yet average walk doubles!"
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <HotellingCornerDiorama
            mode="lease_siphon"
            width={1080}
            height={1920}
            startFrame={0}
            sweepDurationFrames={S3[1].durationFrames}
            showCallouts={false}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MarkerDonutChart
            title="CVS + Walgreens Lease Debt"
            subtitle="SEC FORM 10-K & 10-Q (ASC 842)"
            slices={[
              { label: "Walgreens", value: 21.66, displayValue: "$21.66B", isRed: true },
              { label: "CVS Health", value: 15.38, displayValue: "$15.38B" },
            ]}
            centerLabel="$37B"
            centerSub="LEASES"
            x={SAFE_9X16.left + 8}
            y={420}
            width={SAFE_9X16.width - 16}
            height={720}
            startFrame={-20}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_15_lease_contract.mp4"
          kicker="SEC FORM 10-K RECKONING"
          headline="$37B LEASE TRAP"
          markerSub="Online Rx left 3,570+ drugstores shuttered!"
          durationFrames={S3[3].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <ForensicStamp
            topLabel="HOTELLING (1929) + SEC 10-K"
            text="$37B CORNER TRAP"
            subLabel="2.0× drive · Forensic analysis, not advice"
            x={SAFE_9X16.left + 98}
            y={590}
            width={620}
            startFrame={4}
            rotationDeg={-3}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
