import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { ContrastPenTag } from "../components/ep15Ui";
import { PrisonCommissaryDiorama } from "../components/PrisonCommissaryDiorama";
import { buildBeatSfx, getBeat, getEp15Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp15Chapter("ch05");
const B1 = getBeat(CH05, "monopoly_mint_diorama"); // 0..559 (559f)
const B2 = getBeat(CH05, "seigniorage_siphon_diorama"); // 559..956 (397f)

const S1 = sliceSubShots(B1, 145); // 4 shots: [140, 140, 140, 139]
const S2 = sliceSubShots(B2, 145); // 3 shots: [133, 132, 132]

/**
 * 3 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](140, broll_14_warehouse_shelves) + S1[3](139, broll_05_dry_wheat_macro)
 * + S2[0](133, broll_11_dollar_fan) = 412f (43.1% of 956f).
 */
export const brollDurationFrames = 412;

export const Ep15Ch05TheClosedLoopMint3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  const diorama1Span = S1[1].durationFrames + S1[2].durationFrames; // 280f continuous 3D camera sweep (frames 140..420)
  const diorama2Span = S2[1].durationFrames + S2[2].durationFrames; // 264f continuous 3D camera sweep (frames 692..956)

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[{ startFrame: 543, endFrame: 559, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: monopoly_mint_diorama (0..559) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_14_warehouse_shelves.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · INSIDE THE 3D MONOPOLY COMMISSARY MINT"
            markerNote="Outside: competing grocery chains. Inside: one monopoly window issues every soup."
          />
          <ContrastPenTag text="Strict bag limits cap purchases at 20–24 soups per visit!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 1: monopoly_mint (frames 140..420 = 280f) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={diorama1Span}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <PrisonCommissaryDiorama
            mode="monopoly_mint"
            width={1920}
            height={1080}
            startFrame={0}
            sweepDurationFrames={diorama1Span}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_05_dry_wheat_macro.mp4"
            mode="fullbleed"
            kicker="MONOPOLY OVER THE YARD'S MONEY SUPPLY"
            markerNote="Inmates cannot shop elsewhere — or mint a single extra noodle block."
          />
          <ContrastPenTag text="Now rotate behind the window to follow the family dollars →" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: seigniorage_siphon_diorama (559..956) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep15/broll/broll_11_dollar_fan.mp4"
            mode="fullbleed"
            kicker="THE SEIGNIORAGE SIPHON BEHIND THE WINDOW"
            markerNote="Families wire dollars in → inmates buy marked-up ramen → states take up to 35.6%!"
          />
          <ContrastPenTag text="A 46-state audit exposed markups triple outside retail!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 2: seigniorage_siphon (frames 692..956 = 264f) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={diorama2Span}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <PrisonCommissaryDiorama
            mode="seigniorage_siphon"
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
