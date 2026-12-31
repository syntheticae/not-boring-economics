import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { HotellingCornerDiorama } from "../components/HotellingCornerDiorama";
import { ContrastPenTag } from "../components/ep16Ui";
import { buildBeatSfx, getBeat, getEp16Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp16Chapter("ch05");
const B1 = getBeat(CH05, "hard_corner_diorama"); // 0..656 (656f)
const B2 = getBeat(CH05, "lease_siphon_diorama"); // 656..1074 (418f)

const S1 = sliceSubShots(B1, 145); // 5 shots: [132, 131, 131, 131, 131]
const S2 = sliceSubShots(B2, 145); // 3 shots: [140, 139, 139]

/**
 * 3 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](132, broll_02_intersection_top) + S1[4](131, broll_15_lease_contract)
 * + S2[0](140, broll_10_takeaway_bags) = 403f (37.5% of 1074f).
 */
export const brollDurationFrames = 403;

export const Ep16Ch05TheCornerTrap3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  const diorama1Span = S1[1].durationFrames + S1[2].durationFrames + S1[3].durationFrames; // 393f continuous 3D camera sweep (frames 132..525)
  const diorama2Span = S2[1].durationFrames + S2[2].durationFrames; // 278f continuous 3D camera sweep (frames 796..1074)

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[{ startFrame: 640, endFrame: 656, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: hard_corner_diorama (0..656) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_02_intersection_top.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · INSIDE THE 3D HARD-CORNER LEASE TRAP"
            markerNote="Insurance co-pays shielded drug prices — resurrecting Hotelling's 1929 trap!"
          />
          <ContrastPenTag text="Both chains signed 15–25 yr leases on the exact same corners!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 1: hard_corner_cluster (frames 132..525 = 393f) */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={diorama1Span}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <HotellingCornerDiorama
            mode="hard_corner_cluster"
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
            src="media/ep16/broll/broll_15_lease_contract.mp4"
            mode="fullbleed"
            kicker="15-TO-25-YEAR TRIPLE-NET CORNER LOCK-IN"
            markerNote="Pay taxes, insurance, maintenance, and peak corner rent — rain or shine."
          />
          <ContrastPenTag text="Now rotate behind the facades as prescriptions move online →" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: lease_siphon_diorama (656..1074) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_10_takeaway_bags.mp4"
            mode="fullbleed"
            kicker="MAIL-ORDER RX & E-COMMERCE DRAIN THE FRONT AISLES"
            markerNote="Foot traffic splits and shrinks — yet 20-year NNN rent bills never shrink!"
          />
          <ContrastPenTag text="Nearly $6B a year siphoned straight into fixed corner rent!" left={88} bottom={124} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      {/* Bright Studio 3D Diorama Mode 2: lease_siphon (frames 796..1074 = 278f) */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={diorama2Span}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <HotellingCornerDiorama
            mode="lease_siphon"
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
