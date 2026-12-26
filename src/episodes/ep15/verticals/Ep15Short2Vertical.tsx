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
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep15Ui";
import { PrisonCommissaryDiorama } from "../components/PrisonCommissaryDiorama";
import { buildVerticalSfx, getEp15Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp15Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..340 (340f)
const B2 = getVBeat(CLIP, "wage_squeeze"); // 340..737 (397f)
const B3 = getVBeat(CLIP, "monopoly_cut"); // 737..1218 (481f)

const S1 = sliceVSubShots(B1, 105); // 4 shots: [85, 85, 85, 85]
const S2 = sliceVSubShots(B2, 105); // 4 shots: [100, 99, 99, 99]
const S3 = sliceVSubShots(B3, 105); // 5 shots: [97, 96, 96, 96, 96]

/**
 * 5 unique daylight B-roll shots, 0 repeats, < 4.0s per cut:
 * S1[0](85, broll_03_fresh_noodles) + S1[2](85, broll_12_one_dollar_macro)
 * + S2[1](99, broll_07_kitchen_prep_tray) + S3[0](97, broll_14_warehouse_shelves)
 * + S3[2](96, broll_11_dollar_fan) = 462f (37.9% of 1218f).
 */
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

export const Ep15Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 721, endFrame: 737, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..340) — B-roll -> Crimson -> B-roll -> Paper Chart */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_03_fresh_noodles.mp4"
          kicker="THE APPEAL 46-STATE AUDIT"
          headline="35¢ vs. $1.06"
          markerSub="Identical instant ramen packet outside vs. Florida prison!"
          durationFrames={S1[0].durationFrames}
          brightness={1.1}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="MONOPOLY CANTEEN PRICE"
          title="TRIPLE RETAIL"
          sub="$0.35 at Target → $1.06 inside Florida prisons!"
          sourceRight="46 STATES"
          rows={[
            { label: "Target Retail Price", value: "$0.35" },
            { label: "Florida DOC Commissary", value: "$1.06 (3.0×)", accent: true },
          ]}
          footer="LOCKED IN, PRICED OUT · APRIL 2024"
          seed={21}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_12_one_dollar_macro.mp4"
          kicker="NOW CONVERT TO WORK HOURS"
          headline="14¢ / HR WAGES"
          markerSub="Wait until you divide soup prices by prison pay."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MarkerChart
            title="3 oz Ramen Price Comparison"
            subtitle="THE APPEAL (2024) + BOP TRUFACS"
            data={[
              { label: "Target", value: 0.35, displayValue: "$0.35" },
              { label: "BOP", value: 0.5, displayValue: "$0.50" },
              { label: "Missouri", value: 0.57, displayValue: "$0.57" },
              { label: "Florida", value: 1.06, displayValue: "$1.06", isRed: true },
            ]}
            x={SAFE_9X16.left + 16}
            y={420}
            width={SAFE_9X16.width - 32}
            height={760}
            startFrame={-28}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 2: wage_squeeze (340..737) — Ink -> B-roll -> Paper Receipt -> Crimson */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="PPI & ACLU WAGE AUDIT"
          title="14¢ TO 63¢ / HR"
          sub="7 states (incl. FL & TX) pay $0.00/hr for regular jobs!"
          sourceRight="50 STATES"
          rows={[
            { label: "Avg Regular Prison Wage", value: "$0.14–$0.63/HR", accent: true },
            { label: "Zero-Pay Regular States", value: "7 STATES ($0.00)", accent: true },
          ]}
          footer="ACLU & UCHICAGO CAPTIVE LABOR REPORT (2022)"
          seed={22}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_07_kitchen_prep_tray.mp4"
          kicker="LABOR-TIME CONVERSION"
          headline="4.2 HRS = 1 SOUP"
          markerSub="Over 4 hours of mopping floors for one 59¢ noodle pack!"
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <ThermalReceipt
              header="PRISON LABOR MATH"
              subHeader="AT $0.14 / HR REGULAR PAY"
              items={[
                { label: "Outside @ $7.25/hr", price: "5 MINS" },
                { label: "1 Soup ($0.59 @ 14¢/hr)", price: "4.2 HRS" },
                { label: "20-Soup Locker Reserve", price: "84 HRS!" },
                { label: "7 Zero-Wage States", price: "$0.00/HR" },
              ]}
              circleIndex={1}
              circleStartFrame={6}
              printStartFrame={-45}
              footer="OUTSIDE FAMILIES WIRE $947/YR AVG TO FUND CANTEENS"
              x={SAFE_9X16.left + 20}
              y={420}
              width={SAFE_9X16.width - 40}
              rotationDeg={-0.7}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="WHY SO EXPENSIVE?"
          title="SITE KICKBACKS"
          sub="Private vendors bid percentage cuts to state agencies!"
          sourceRight="$175M DEAL"
          rows={[
            { label: "Florida Keefe Contract", value: "$175M / 5 YRS", accent: true },
            { label: "State Site Commission", value: "35.6% CUT", accent: true },
          ]}
          footer="THE APPEAL 46-STATE AUDIT (APRIL 2024)"
          seed={24}
        />
      </Sequence>

      {/* Beat 3: monopoly_cut (737..1218) — B-roll -> Ink -> B-roll -> 3D Diorama -> Paper Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_14_warehouse_shelves.mp4"
          kicker="EXCLUSIVE CANTEEN MONOPOLY"
          headline="35.6% STATE CUT"
          markerSub="38¢ of Florida's $1.06 soup goes straight to state commission."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <VerticalSlab
            bg="ink"
            eyebrow="SEIGNIORAGE ON RAMEN"
            title="TAXING THE MONEY"
            sub="When soup is currency, markups tax the money supply!"
            sourceRight="35.6% CUT"
            rows={[
              { label: "Florida State Cut", value: "$0.38 / SOUP", accent: true },
              { label: "Target Full Retail", value: "$0.35 / SOUP" },
            ]}
            footer="THE COMMISSION ALONE TOPS TARGET'S RETAIL PRICE"
            seed={25}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep15/broll/broll_11_dollar_fan.mp4"
          kicker="FUNDED BY OUTSIDE FAMILIES"
          headline="$947 / YR SPENT"
          markerSub="Over 70% of canteen dollars go straight to food."
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <PrisonCommissaryDiorama
          mode="seigniorage_siphon"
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
            topLabel="46-STATE AUDIT"
            text="35.6% MINT CUT"
            subLabel="$1.06 FL soup vs 35¢ outside · Not financial advice"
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
