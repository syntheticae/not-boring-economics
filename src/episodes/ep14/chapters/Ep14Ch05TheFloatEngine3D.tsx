import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { UberFloatDiorama } from "../../../components/nbe/UberFloatDiorama";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { ContrastPenTag, DarkLedgerGrid, MotionHold, SafeKicker, SourceBadge } from "../components/ep14Ui";
import { buildBeatSfx, getBeat, getEp14Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp14Chapter("ch05");
const B1 = getBeat(CH05, "fare_siphon_diorama"); // 0..733 (733f)
const B2 = getBeat(CH05, "cash_flywheel_diorama"); // 733..1244 (511f)

const S1 = sliceSubShots(B1, 145); // 6 shots: [123,122,122,122,122,122]
const S2 = sliceSubShots(B2, 145); // 4 shots: [128,128,128,127]

/**
 * 3 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](123, broll_03_aerial_interstate) + S1[5](122, broll_05_counting_dollars) + S2[0](128, broll_06_hundreds_fan)
 * Total = 373f (30.0% of 1244f).
 */
export const brollDurationFrames = 373;

export const Ep14Ch05TheFloatEngine3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.32, durationFrames: 22 },
  ]);

  const diorama1Span = S1[1].durationFrames + S1[2].durationFrames + S1[3].durationFrames; // 366f continuous 3D camera sweep
  const diorama2Span = S2[1].durationFrames + S2[2].durationFrames; // 256f continuous 3D camera sweep

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[{ startFrame: 716, endFrame: 733, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: fare_siphon_diorama (0..733) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_03_aerial_interstate.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · INSIDE UBER'S 3D BALANCE-SHEET ENGINE"
            markerNote="Drivers own, fuel, and depreciate the passenger fleet."
          />
          <ContrastPenTag text="Only $1.90B of PP&E across $61.80B in total assets!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 1: fare_siphon (S1[1]..S1[3] = 366f) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={diorama1Span}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <UberFloatDiorama
            mode="fare_siphon"
            width={1920}
            height={1080}
            startFrame={0}
            sweepDurationFrames={diorama1Span}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={504}>
            <SafeKicker label="ASSET-LIGHT BALANCE SHEET SHARE (FY2025)" tone="red" left={88} top={112} />
            <MarkerDonutChart
              title="Uber FY2025 Total Assets — Property & Equipment Share"
              subtitle="SEC FORM 10-K BALANCE SHEET ($61,802M TOTAL ASSETS · DEC 31, 2025)"
              slices={[
                { label: "Property & Equipment ($1.90B)", value: 3.1, displayValue: "3.1%", isRed: true },
                { label: "Cash, Restricted Bonds, DTA & Intangibles", value: 96.9, displayValue: "96.9%" },
              ]}
              centerLabel="3.1%"
              centerSub="PP&E ONLY"
              x={180}
              y={196}
              width={1520}
              height={680}
              startFrame={-28}
            />
            <SourceBadge tag="BALANCE SHEET P. 80" text="Q3 2026 PP&E dropped further to 2.6% ($1.82B of $69.37B assets)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_05_counting_dollars.mp4"
            mode="fullbleed"
            kicker="NOW ROTATE TO FREE CASH FLOW"
            markerNote="Zero fleet CapEx turns operating cash straight into buybacks."
          />
          <ContrastPenTag text="Only $336M spent on new equipment across all of FY2025!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: cash_flywheel_diorama (733..1244) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep14/broll/broll_06_hundreds_fan.mp4"
            mode="fullbleed"
            kicker="96.7% FREE CASH FLOW CONVERSION"
            markerNote="$10.10B operating cash → $9.76B free cash flow!"
          />
          <ContrastPenTag text="$10.80B returned via share buybacks across 21 months!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 2: cash_flywheel (S2[1]..S2[2] = 256f) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={diorama2Span}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <UberFloatDiorama
            mode="cash_flywheel"
            width={1920}
            height={1080}
            startFrame={0}
            sweepDurationFrames={diorama2Span}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={509}>
            <SafeKicker label="CHAPTER 06 · 46M UBER ONE MEMBERS & RIVAL SHOWDOWN" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 248, width: 1060 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.78)" }}>
                WHAT DOUBLED OPERATING PROFIT FROM $2.8B TO $5.57B?
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.95, marginTop: 18 }}>
                46M MEMBERS · &gt;3× SPEND
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                And why Lyft lost $188M without Delivery or global ads →
              </div>
            </div>
            <ForensicStamp
              topLabel="PEER AUDIT"
              text="UBER vs LYFT/DASH"
              subLabel="3 Form 10-Ks side by side"
              x={1240}
              y={324}
              width={580}
              startFrame={6}
              rotationDeg={-2.5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
