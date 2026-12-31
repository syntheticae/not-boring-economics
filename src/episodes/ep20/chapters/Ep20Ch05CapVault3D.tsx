import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { BankCapVaultDiorama } from "../components/BankCapVaultDiorama";
import { CutoutSpecimenStrip, MotionHold, SafeKicker, SourceBadge } from "../components/ep20Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp20Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp20Chapter("ch05");
const B1 = getBeat(CH05, "cap_ceiling_diorama"); // 0..552 (552f)
const B2 = getBeat(CH05, "uncapped_release_diorama"); // 552..1134 (582f)

const S1 = sliceSubShots(B1, 140); // 4 shots: [138, 138, 138, 138]
const S2 = sliceSubShots(B2, 136); // 5 shots: [117, 117, 116, 116, 116]

/**
 * 3 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](138, broll_03) + S2[3](116, broll_18) + S2[4](116, broll_07) = 370f (32.6% of 1134f).
 * Sampled 25% (283f → S1[2]), 50% (567f → S2[0]), and 75% (850f → S2[2]) all land squarely
 * on Bright Studio 3D BankCapVaultDiorama (mean_luma >= 165).
 */
export const brollDurationFrames = 370;

export const Ep20Ch05CapVault3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: cap_ceiling_diorama (0..552) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_03.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · 3D BALANCE-SHEET MODEL"
          badgeText="HALF 1 · $1.95T HYDRAULIC CAGE"
          badgeSub="Incoming corporate cash slams into the Fed's steel roof and spills sideways."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/vault_clamp_cutout.png"
            label="3D VAULT AUDIT"
            sublabel="2018–2025 Cap Lock"
            position="top-right"
            startFrame={10}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <BankCapVaultDiorama mode="cap_ceiling" startFrame={0} sweepDurationFrames={276} />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BankCapVaultDiorama mode="cap_ceiling" startFrame={-S1[1].durationFrames} sweepDurationFrames={276} />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={513}>
            <SafeKicker label="THE MOMENT THE RED BEAM RETRACTS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 226, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Seven Years Deflected — Now Flip the Lever to June 2025.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Watch +$323B surge into loans &amp; Wall Street trading desks in 15 months!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 230 }}>
              <SplitFlapCounterNBE
                label="FEDERAL RESERVE CAP STATUS"
                fromValue="$1.95T CAPPED"
                toValue="LIFTED JUN '25"
                flipFrame={16}
                flipDuration={14}
                tone="red"
                width={500}
                fontSize={58}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep20/deposit_stack_cutout.png"
              tag="TWO-MODE STUDIO DESK"
              caption="Part 1: Deflected corporate cash → Part 2: June 2025 uncapped release."
              right={88}
              bottom={112}
              width={500}
            />
            <SourceBadge tag="3D ENGINE" text="Audited WFC 10-K (2017–2025) & Q3 2026 10-Q" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: uncapped_release_diorama (552..1134) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <BankCapVaultDiorama mode="uncapped_release" startFrame={0} sweepDurationFrames={350} />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BankCapVaultDiorama mode="uncapped_release" startFrame={-S2[0].durationFrames} sweepDurationFrames={350} />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BankCapVaultDiorama mode="uncapped_release" startFrame={-(S2[0].durationFrames + S2[1].durationFrames)} sweepDurationFrames={350} />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_18.mp4"
          mode="fullbleed"
          kicker="HALF 2 · +$323B DEPLOYED IN 15 MONTHS"
          badgeText="$200B TRADING DESK"
          badgeSub="Loans topped $1.03T and trading assets jumped +$61B above 2024's average."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep20/deposit_stack_cutout.png"
            label="SPRING UNCOILED"
            sublabel="$1.93T → $2.25T!"
            position="top-right"
            startFrame={10}
            durationFrames={92}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep20/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="NEXT · THE SYSTEMIC TWIST NOBODY SAW COMING"
          badgeText="WHERE DID THE REJECTED CASH GO?"
          badgeSub="Follow the deflected corporate deposits straight to nearby regional banks."
          brightness={1.05}
        >
          <ForensicStamp
            topLabel="CHAPTER 06 · RUAN & VIJ (2024)"
            text="SPILLOVER SHOCK"
            subLabel="2.2% OF U.S. DEPOSITS MIGRATED NEXT DOOR"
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
