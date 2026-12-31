import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { ToastCounterDiorama } from "../components/ToastCounterDiorama";
import { ContrastPenTag } from "../components/ep17Ui";
import { buildBeatSfx, getBeat, getEp17Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp17Chapter("ch05");
const B1 = getBeat(CH05, "counter_siphon_diorama"); // 0..535 (535f)
const B2 = getBeat(CH05, "daily_loan_skim_diorama"); // 535..1090 (555f)

const S1 = sliceSubShots(B1, 135); // 4 shots: [134, 134, 134, 133]
const S2 = sliceSubShots(B2, 140); // 4 shots: [139, 139, 139, 138]

/**
 * 3 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](134, broll_04_dual_espresso) + S1[3](133, broll_12_cash_twenties)
 * + S2[0](139, broll_17_laptop_typing) = 406f (37.2% of 1090f).
 */
export const brollDurationFrames = 406;

export const Ep17Ch05TheCountertopSiphon3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  const diorama1Span = S1[1].durationFrames + S1[2].durationFrames; // 268f continuous 3D camera sweep (frames 134..402)
  const diorama2Span = S2[1].durationFrames + S2[2].durationFrames + S2[3].durationFrames; // 416f continuous 3D camera sweep (frames 674..1090)

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[{ startFrame: 519, endFrame: 535, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: counter_siphon_diorama (0..535) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_04_dual_espresso.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · INSIDE THE 3D COUNTERTOP FLYWHEEL"
            markerNote="Watch the -$220M hardware loss leader feed two recurring profit vaults."
          />
          <ContrastPenTag text="$1.99 to card banks — $0.59 + 72%-margin SaaS to Toast!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 1: counter_siphon (frames 134..402 = 268f) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={diorama1Span}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <ToastCounterDiorama
            mode="counter_siphon"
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
            src="media/ep17/broll/broll_12_cash_twenties.mp4"
            mode="fullbleed"
            kicker="NOW ROTATE BENEATH THE OAK COUNTERTOP →"
            markerNote="Real-time swipe visibility unlocks a second fintech machine: Toast Capital."
          />
          <ContrastPenTag text="Next-day working-capital loans up to $300,000!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: daily_loan_skim_diorama (535..1090) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep17/broll/broll_17_laptop_typing.mp4"
            mode="fullbleed"
            kicker="NOTE 4 TOAST CAPITAL · AUTOMATIC DAILY SWIPE HOLDBACK"
            markerNote="Because Toast sees every latte sold live, repayment skims off daily card swipes."
          />
          <ContrastPenTag text="Deducted automatically before the owner's payout ever lands!" left={88} bottom={124} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 2: daily_loan_skim (frames 674..1090 = 416f) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={diorama2Span}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <ToastCounterDiorama
            mode="daily_loan_skim"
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
