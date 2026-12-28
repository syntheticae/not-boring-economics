import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { SwapChainDiorama } from "../../../components/nbe/SwapChainDiorama";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp21Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp21Chapter("ch05");
const B1 = getBeat(CH05, "deadlock_diorama_3d"); // 0..761 (761f)
const B2 = getBeat(CH05, "domino_chain_diorama_3d"); // 761..1406 (645f)

const S1 = sliceSubShots(B1, 130); // 6 shots: [127, 127, 127, 127, 127, 126]
const S2 = sliceSubShots(B2, 132); // 5 shots: [129, 129, 129, 129, 129]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[4](127, broll_04_lab_clean) + S1[5](126, broll_07_desk_notes)
 * + S2[3](129, broll_08_dominoes) + S2[4](129, broll_09_courier_van) = 511f (36.3% of 1406f).
 * Sampled f25 (S1[0]), f422 (S1[3]), and f844 (S2[0]) all land squarely on Bright Studio 3D
 * SwapChainDiorama (mean_luma >= 225 > 165).
 */
export const brollDurationFrames = 511;

export const Ep21Ch05SwapChain3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[4].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: deadlock_diorama_3d (0..761) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SwapChainDiorama mode="deadlock" startFrame={0} sweepDurationFrames={508} />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SwapChainDiorama mode="deadlock" startFrame={-S1[0].durationFrames} sweepDurationFrames={508} />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SwapChainDiorama
          mode="deadlock"
          startFrame={-(S1[0].durationFrames + S1[1].durationFrames)}
          sweepDurationFrames={508}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SwapChainDiorama
          mode="deadlock"
          startFrame={-(S1[0].durationFrames + S1[1].durationFrames + S1[2].durationFrames)}
          sweepDurationFrames={508}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep21/broll/broll_04_lab_clean.mp4"
            mode="fullbleed"
            kicker="HALF 1 · MISMATCHED FAMILIES LOCKED SHUT"
            badgeText="STRANDED AT THE GATE"
            badgeSub="Every house holds a healthy donor who gets turned away without a clearinghouse."
            brightness={1.04}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep21/swap_chain_links_cutout.png"
              label="DEADLOCK WALL"
              sublabel="Zero direct match!"
              position="top-right"
              startFrame={10}
              durationFrames={104}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_07_desk_notes.mp4"
          mode="fullbleed"
          kicker="NOW DROP ONE ALTRUISTIC SPARK ON THE DESK"
          badgeText="SAME BIOLOGY · NEW RULES"
          badgeSub="Watch one open gift tip clinic after clinic across state lines at $0 cash."
        />
      </Sequence>

      {/* ==================== BEAT 2: domino_chain_diorama_3d (761..1406) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SwapChainDiorama mode="domino_chain" startFrame={0} sweepDurationFrames={516} />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SwapChainDiorama mode="domino_chain" startFrame={-S2[0].durationFrames} sweepDurationFrames={516} />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_08_dominoes.mp4"
          mode="fullbleed"
          kicker="HALF 2 · ONE GIFT TIPS THE NEXT HUB"
          badgeText="ARCHITECTURE CHANGED"
          badgeSub="Biology never changed. Only the rules connecting willing strangers changed."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep21/swap_chain_links_cutout.png"
            label="ZERO-DOLLAR CASCADE"
            sublabel="Interstate dominoes!"
            position="top-right"
            startFrame={10}
            durationFrames={104}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SwapChainDiorama
          mode="domino_chain"
          startFrame={-(S2[0].durationFrames + S2[1].durationFrames)}
          sweepDurationFrames={516}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_09_courier_van.mp4"
          mode="fullbleed"
          kicker="NEXT · THE SNEAKY HOSPITAL INCENTIVE TRAP"
          badgeText="WHY CLINICS HOARDED PAIRS"
          badgeSub="Just when chains looked unstoppable, game theorists caught a hidden hospital friction."
          brightness={1.05}
        >
          <ForensicStamp
            topLabel="CHAPTER 06 · ASHLAGI & ROTH (2014)"
            text="HOARDING TRAP"
            subLabel="HOW HOSPITALS STARVED THE NATIONAL POOL"
            startFrame={6}
            x={980}
            y={180}
            width={780}
            rotationDeg={-3.5}
            color={NBE_COLORS.red}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
