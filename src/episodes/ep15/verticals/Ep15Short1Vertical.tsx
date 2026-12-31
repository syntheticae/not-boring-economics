import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { CommodityBarterRateBoard } from "../components/CommodityBarterRateBoard";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep15Ui";
import { PrisonCommissaryDiorama } from "../components/PrisonCommissaryDiorama";
import { buildVerticalSfx, getEp15Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp15Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..282 (282f)
const B2 = getVBeat(CLIP, "tray_shock"); // 282..796 (514f)
const B3 = getVBeat(CLIP, "nine_x_board"); // 796..1212 (416f)

const S1 = sliceVSubShots(B1, 105); // 3 shots: [94, 94, 94]
const S2 = sliceVSubShots(B2, 105); // 5 shots: [103, 103, 103, 103, 102]
const S3 = sliceVSubShots(B3, 105); // 4 shots: [104, 104, 104, 104]

/**
 * 5 unique daylight B-roll shots, 0 repeats, < 4.0s per cut:
 * S1[0](94, broll_02_boiling_noodles) + S1[2](94, broll_16_textile_garment_work)
 * + S2[1](103, broll_06_cafeteria_trays) + S2[4](102, broll_04_pot_noodles)
 * + S3[0](104, broll_01_steaming_ramen_plate) = 497f (41.0% of 1212f).
 */
export const brollDurationFrames = 497;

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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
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

export const Ep15Short1Vertical: React.FC = () => {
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
        silenceDips={[{ startFrame: 780, endFrame: 796, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..282) — B-roll -> Crimson -> B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_02_boiling_noodles.mp4"
          kicker="QUALITATIVE SOCIOLOGY (2018)"
          headline="2 SOUPS = $11 COAT"
          markerSub="Why 59¢ instant ramen beat cigarettes inside prison."
          durationFrames={S1[0].durationFrames}
          brightness={1.1}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="THE SMOKING-BAN MYTH"
          title="NOT TOBACCO BANS"
          sub="Everyone blames smoking bans — they're wrong!"
          sourceRight="82 INTERVIEWS"
          rows={[
            { label: "Fieldwork Duration", value: "18 MONTHS", accent: true },
            { label: "Canteen Cigarettes", value: "100% LEGAL", accent: true },
          ]}
          footer="MICHAEL GIBSON-LIGHT · SUNBELT STATE PRISON"
          seed={11}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_16_textile_garment_work.mp4"
          kicker="18-MONTH PRISON FIELD AUDIT"
          headline="SOUP BEAT TOBACCO"
          markerSub="Even with cigarettes sitting legally on the shelf!"
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: tray_shock (282..796) — Ink -> B-roll -> Paper Waterfall -> Crimson -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="TOBACCO STILL LEGAL"
          title="0% BANNED"
          sub="Smoking stayed steady, yet cigarettes died as money."
          sourceRight="SSP LIST"
          rows={[
            { label: "Old Prison Standard", value: "CIGARETTES" },
            { label: "New Unit of Account", value: "59¢ RAMEN", accent: true },
          ]}
          footer="QUALITATIVE SOCIOLOGY 41(2):199–220"
          seed={12}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_06_cafeteria_trays.mp4"
          kicker="OUTSOURCED DINING SHOCK"
          headline="37% MEAL CUT"
          markerSub="Per-meal tray budget dropped from $2.00 to $1.25!"
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerWaterfallChart
              title="Per-Meal Dining Tray Cut"
              subtitle="GIBSON-LIGHT (2018) · STATE vs. PRIVATE CONTRACT"
              steps={[
                { label: "State", delta: 2.0, displayValue: "$2.00", kind: "start" },
                { label: "Sack Cut", delta: -0.45, displayValue: "-$0.45", kind: "negative", isRed: true },
                { label: "Trim", delta: -0.3, displayValue: "-$0.30", kind: "negative", isRed: true },
                { label: "Private", delta: 1.25, displayValue: "$1.25", kind: "total", isRed: true },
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
          eyebrow="WEEKEND LUNCH GONE"
          title="2 MEALS / DAY"
          sub="Saturday & Sunday midday lunch vanished completely!"
          sourceRight="-37.5%"
          rows={[
            { label: "Per-Tray Budget", value: "$2.00 → $1.25", accent: true },
            { label: "1 Ramen Soup Block", value: "380 KCAL", accent: true },
          ]}
          footer="HUNGRY PEOPLE CANNOT EAT A CIGARETTE"
          seed={14}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_04_pot_noodles.mp4"
          kicker="CALORIC SURVIVAL FLOOR"
          headline="380 WARM KCAL"
          markerSub="Sealed dry noodles last 12+ months in a locker."
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>

      {/* Beat 3: nine_x_board (796..1212) — B-roll -> Paper InnovationBet -> 3D Diorama -> Ink Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_01_steaming_ramen_plate.mp4"
          kicker="GIBSON-LIGHT TABLE 2"
          headline="$1.18 → $10.81"
          markerSub="Two 59¢ soups buy a brand-new winter sweatshirt!"
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 360 }}>
              <CommodityBarterRateBoard compact width={SAFE_9X16.width} startFrame={-24} stampFrame={8} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <PrisonCommissaryDiorama
          mode="monopoly_mint"
          width={1080}
          height={1920}
          startFrame={0}
          sweepDurationFrames={S3[2].durationFrames}
          showCallouts={false}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <ForensicStamp
            topLabel="TABLE 2 VERDICT"
            text="9.2× SOUP POWER"
            subLabel="2 soups ($1.18) = $10.81 · Not financial advice"
            x={SAFE_9X16.left + 86}
            y={580}
            width={660}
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
