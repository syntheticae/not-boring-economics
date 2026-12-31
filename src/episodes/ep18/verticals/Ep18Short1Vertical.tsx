import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PositionalCoastDiorama } from "../components/PositionalCoastDiorama";
import { PositionalScarcityBoard } from "../components/PositionalScarcityBoard";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep18Ui";
import { buildVerticalSfx, getEp18Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp18Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..268 (268f)
const B2 = getVBeat(CLIP, "positional_wall"); // 268..853 (585f)
const B3 = getVBeat(CLIP, "stockholm_wait"); // 853..1300 (447f)

const S1 = sliceVSubShots(B1, 95); // 3 shots: [90, 89, 89]
const S2 = sliceVSubShots(B2, 100); // 6 shots: [98, 98, 98, 97, 97, 97]
const S3 = sliceVSubShots(B3, 95); // 5 shots: [90, 90, 89, 89, 89]

/**
 * 5 unique daylight B-roll shots, 0 repeats, <= 3.27s per cut:
 * S1[0](90, broll_01_coast_aerial) + S1[2](89, broll_04_robot_arm)
 * + S2[1](98, broll_07_california_sand) + S2[4](97, broll_08_beach_umbrellas)
 * + S3[0](90, broll_14_waterfront_apartments) = 464f (35.7% of 1300f).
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
          left: SAFE_9X16.left + 28,
          top: 390,
          width: SAFE_9X16.width - 56,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 26).toFixed(1)}px)`,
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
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

export const Ep18Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[{ startFrame: 837, endFrame: 853, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..268) — B-roll -> Crimson -> B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_01_coast_aerial.mp4"
          kicker="POST-AI PARADOX"
          headline="$0 WORLD?"
          markerSub="If robots make everything free, who gets Malibu?"
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="VIVATECH & DAVOS THESIS"
          title="$0.00 GOODS"
          sub="Suppose factory prices crash to zero tomorrow!"
          sourceRight="MUSK 2024–26"
          rows={[
            { label: "Robot Factory Cost", value: "~$0.00", accent: true },
            { label: "Malibu Beachfront Lots", value: "~1,200", accent: true },
          ]}
          footer="GRANT FULL ABUNDANCE — TEST FIXED COASTLINES"
          seed={11}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_04_robot_arm.mp4"
          kicker="INFINITE FACTORIES"
          headline="0 NEW COAST"
          markerSub="Robots print 10B rooms — zero extra Pacific sand."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: positional_wall (268..853) — Ink -> B-roll -> Paper Bet -> Crimson -> B-roll -> 3D Diorama */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="U.S. CENSUS × NOAA"
          title="1 IN 3,000"
          sub="134M households share ~45,000 sandy beach lots!"
          sourceRight="0.034% FIT"
          rows={[
            { label: "U.S. Households", value: "134,000,000" },
            { label: "Prime Sandy Ocean Lots", value: "~45,000", accent: true },
          ]}
          footer="2,999 FAMILIES EXCLUDED PER OCEANFRONT LOT"
          seed={12}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_07_california_sand.mp4"
          kicker="FRED HIRSCH (1976)"
          headline="0% ELASTIC"
          markerSub="Positional goods cannot scale with automation."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 318 }}>
              <PositionalScarcityBoard compact width={SAFE_9X16.width} startFrame={-18} stampFrame={6} />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="HIRSCH'S LAW"
          title="PRICE ≠ FREE"
          sub="Killing dollar tags never makes scarce places free!"
          sourceRight="BARZEL 1974"
          rows={[
            { label: "Monetary Price Tag", value: "$0.00" },
            { label: "Hidden Rationing Cost", value: "TIME IN LINE", accent: true },
          ]}
          footer="RATIONING BY WAITING REPLACES MARKET BIDDING"
          seed={13}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_08_beach_umbrellas.mp4"
          kicker="TIPTOE PARADOX"
          headline="3,000 BIDDERS"
          markerSub="Everyone clicks 'Reserve' on the same sunny beach."
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <PositionalCoastDiorama
          mode="scarcity_funnel"
          width={1080}
          height={1920}
          startFrame={0}
          sweepDurationFrames={S2[5].durationFrames}
          showCallouts={false}
        />
      </Sequence>

      {/* Beat 3: stockholm_wait (853..1300) — B-roll -> Paper Chart -> Crimson -> Ink -> Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_14_waterfront_apartments.mp4"
          kicker="STOCKHOLM 2026 PROOF"
          headline="895K IN LINE"
          markerSub="Rent caps replaced bidding with a public waitlist."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerChart
              title="Stockholm Queue Wait"
              subtitle="BOSTADSFÖRMEDLINGEN (JAN 2026)"
              data={[
                { label: "Region", value: 9.0, displayValue: "9.0Y" },
                { label: "City Avg", value: 12.4, displayValue: "12.4Y" },
                { label: "Innerstaden", value: 21.0, displayValue: "21.0Y", isRed: true },
              ]}
              x={SAFE_9X16.left + 8}
              y={420}
              width={SAFE_9X16.width - 16}
              height={700}
              startFrame={-28}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="INNERSTADEN WATERFRONT"
          title="21.0 YEARS"
          sub="Sign up at age 18 — move in near age 39!"
          sourceRight="894,592 QUEUE"
          rows={[
            { label: "Registered Queue (2026)", value: "894,592", accent: true },
            { label: "Prime Island Wait", value: "21.0 YRS", accent: true },
          ]}
          footer="BOSTADSFÖRMEDLINGEN ANNUAL REPORT (JAN 19, 2026)"
          seed={14}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="BARZEL DEADWEIGHT LAW"
          title="YOUTH BURNED"
          sub="Nobody collects the decades you spend waiting!"
          sourceRight="100% WASTE"
          rows={[
            { label: "Cash Paid at Move-In", value: "$0.00" },
            { label: "Real Currency Paid", value: "2 DECADES", accent: true },
          ]}
          footer="ABOLISH CASH AND YOU PAY WITH YOUR YOUTH"
          seed={15}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <ForensicStamp
            topLabel="POSITIONAL SCARCITY AUDIT"
            text="21-YEAR LINE"
            subLabel="134M households · 45K sandy lots · Forensic economics"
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
