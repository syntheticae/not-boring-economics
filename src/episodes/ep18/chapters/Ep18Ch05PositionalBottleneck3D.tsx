import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { PositionalCoastDiorama } from "../components/PositionalCoastDiorama";
import { ContrastPenTag } from "../components/ep18Ui";
import { buildBeatSfx, getBeat, getEp18Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp18Chapter("ch05");
const B1 = getBeat(CH05, "abundance_funnel_diorama"); // 0..667 (667f)
const B2 = getBeat(CH05, "georgist_dividend_diorama"); // 667..1203 (536f)

const S1 = sliceSubShots(B1, 135); // 5 shots: [134, 134, 133, 133, 133]
const S2 = sliceSubShots(B2, 135); // 4 shots: [134, 134, 134, 134]

/**
 * 3 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](134, broll_04_robot_arm) + S1[4](133, broll_02_sandy_shore)
 * + S2[0](134, broll_17_key_handover) = 401f (33.3% of 1203f).
 */
export const brollDurationFrames = 401;

export const Ep18Ch05PositionalBottleneck3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
  ]);

  const diorama1Span = S1[1].durationFrames + S1[2].durationFrames + S1[3].durationFrames; // 400f continuous 3D camera sweep (frames 134..534)
  const diorama2Span = S2[1].durationFrames + S2[2].durationFrames + S2[3].durationFrames; // 402f continuous 3D camera sweep (frames 801..1203)

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.19}
        bgmUnderVoVol={0.1}
        bgmOutroVol={0.18}
        silenceDips={[{ startFrame: 651, endFrame: 667, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: abundance_funnel_diorama (0..667) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_04_robot_arm.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · INSIDE THE 3D POSITIONAL BOTTLENECK"
            markerNote="Zero-cost factory abundance meets one immovable strip of oceanfront sand."
          />
          <ContrastPenTag text="3,000 households push into 1 fixed Malibu lot!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 1: scarcity_funnel (frames 134..534 = 400f) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={diorama1Span}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <PositionalCoastDiorama
            mode="scarcity_funnel"
            width={1920}
            height={1080}
            startFrame={0}
            sweepDurationFrames={diorama1Span}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_02_sandy_shore.mp4"
            mode="fullbleed"
            kicker="NOW FLIP THE COASTLINE TO MECHANISM #4 →"
            markerNote="Replace the 21-year queue gate with an open citizen-credit lease auction."
          />
          <ContrastPenTag text="Every credit paid for the beach house recycles to everyone else!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: georgist_dividend_diorama (667..1203) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep18/broll/broll_17_key_handover.mp4"
            mode="fullbleed"
            kicker="GEORGE (1879) × VICKREY (1961) · COMMONS DIVIDEND LOOP"
            markerNote="The surfer bids annual credits; all 2,999 inland families get paid back."
          />
          <ContrastPenTag text="100% of positional land rent flows back as an equal dividend!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 2: dividend_recycle (frames 801..1203 = 402f) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={diorama2Span}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <PositionalCoastDiorama
            mode="dividend_recycle"
            width={1920}
            height={1080}
            startFrame={0}
            sweepDurationFrames={diorama2Span}
          />
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
