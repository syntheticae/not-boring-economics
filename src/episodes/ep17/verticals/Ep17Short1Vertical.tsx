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
import { RazorBladeLockInBoard } from "../components/RazorBladeLockInBoard";
import { ToastCounterDiorama } from "../components/ToastCounterDiorama";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep17Ui";
import { buildVerticalSfx, getEp17Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp17Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..414 (414f)
const B2 = getVBeat(CLIP, "hardware_bait"); // 414..940 (526f)
const B3 = getVBeat(CLIP, "swipe_toll"); // 940..1373 (433f)

const S1 = sliceVSubShots(B1, 105); // 4 shots: [104, 104, 103, 103]
const S2 = sliceVSubShots(B2, 106); // 5 shots: [106, 105, 105, 105, 105]
const S3 = sliceVSubShots(B3, 109); // 4 shots: [109, 108, 108, 108]

/**
 * 5 unique daylight B-roll shots, 0 repeats, <= 3.63s per cut:
 * S1[0](104, broll_01_cafe_barista) + S1[2](103, broll_03_espresso_shot)
 * + S2[0](106, broll_06_kitchen_wok) + S2[3](105, broll_18_takeout_bags)
 * + S3[0](109, broll_14_hundred_bills) = 527f (38.4% of 1373f).
 */
export const brollDurationFrames = 527;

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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 90, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={isRed ? "#FFFFFF" : NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep17Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.3, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 924, endFrame: 940, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..414) — B-roll -> Crimson -> B-roll -> Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_01_cafe_barista.mp4"
          kicker="TOAST FY25 FORM 10-K"
          headline="-$220M BAIT"
          markerSub="Why that 25% tip screen is sold at a massive loss."
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="1 IN 5 U.S. RESTAURANTS"
          title="164K COUNTERS"
          sub="One Boston platform powers ~20% of American dining!"
          sourceRight="NYSE: TOST"
          rows={[
            { label: "Dec 2025 Locations", value: "164,000", accent: true },
            { label: "Q3 2026 Locations", value: "189,000", accent: true },
          ]}
          footer="AUDITED SEC FORM 10-K & Q3 2026 FORM 10-Q"
          seed={11}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_03_espresso_shot.mp4"
          kicker="RAZOR & BLADES TRAP"
          headline="25% SWIVEL"
          markerSub="Subsidize the tablet — harvest every card swipe."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="SEC FORM 10-K LINE 3"
          title="-122% MARGIN"
          sub="Toast sells commercial terminals far below cost!"
          sourceRight="FY2025 10-K"
          rows={[
            { label: "Hardware + Install Billed", value: "$180M" },
            { label: "Hardware + Install Cost", value: "$400M", accent: true },
          ]}
          footer="NET HARDWARE LOSS: -$220M IN ONE YEAR"
          seed={12}
        />
      </Sequence>

      {/* Beat 2: hardware_bait (414..940) — B-roll -> Crimson -> Paper Bet -> B-roll -> Ink */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_06_kitchen_wok.mp4"
          kicker="HOT KITCHEN LOCK-IN"
          headline="$400M GEAR"
          markerSub="Menus, payroll, and grill printers wire into one OS."
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="3.75-YEAR SUBSIDY"
          title="-$796M BAIT"
          sub="Four straight years of subsidized counter screens!"
          sourceRight="FY23–9M26"
          rows={[
            { label: "FY25 Hardware Loss", value: "-$220M", accent: true },
            { label: "9M 2026 Hardware Loss", value: "-$225M", accent: true },
          ]}
          footer="GILLETTE'S RAZOR HANDLE INSIDE COMMERCIAL KITCHENS"
          seed={13}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 324 }}>
              <RazorBladeLockInBoard compact width={SAFE_9X16.width} startFrame={-16} stampFrame={8} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_18_takeout_bags.mp4"
          kicker="FRIDAY DINNER RUSH"
          headline="ZERO CHURN"
          markerSub="Ripping out a kitchen POS mid-rush is nearly impossible."
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="RECURRING HARVEST"
          title="$1.82B PROFIT"
          sub="8.3× annual gross profit vs. the hardware loss!"
          sourceRight="8.26× BAIT"
          rows={[
            { label: "Fintech Gross Profit", value: "$1,146M", accent: true },
            { label: "SaaS Gross Profit (71.8%)", value: "$672M" },
          ]}
          footer="COMBINED RECURRING GP: $1,818M IN FY2025"
          seed={14}
        />
      </Sequence>

      {/* Beat 3: swipe_toll (940..1373) — B-roll -> 3D Diorama -> Paper Donut -> Ink Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep17/broll/broll_14_hundred_bills.mp4"
          kicker="$195.1B CARD SWIPES"
          headline="$5.04B FEES"
          markerSub="81.9% of Toast's revenue comes from payment tolls!"
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <ToastCounterDiorama
            mode="counter_siphon"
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
            title="Toast FY25 Revenue Mix"
            subtitle="SEC FORM 10-K ($6,153M TOTAL)"
            slices={[
              { label: "Fintech Tolls", value: 5037, displayValue: "$5.04B", isRed: true },
              { label: "SaaS + HW", value: 1116, displayValue: "$1.12B" },
            ]}
            centerLabel="81.9%"
            centerSub="FINTECH"
            x={SAFE_9X16.left + 8}
            y={420}
            width={SAFE_9X16.width - 16}
            height={720}
            startFrame={-20}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <ForensicStamp
            topLabel="TOAST FY25 FORM 10-K"
            text="TIPS FEED GPV"
            subLabel="-$220M bait → $5.04B rail · Not financial advice"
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
