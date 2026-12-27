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
import { StatelessMintDiorama } from "../components/StatelessMintDiorama";
import { CutoutSpecimenStrip, MotionHold, SafeKicker, SourceBadge } from "../components/ep19Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp19Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp19Chapter("ch05");
const B1 = getBeat(CH05, "print_floor_diorama"); // 0..482 (482f)
const B2 = getBeat(CH05, "mobile_vault_diorama"); // 482..1014 (532f)

const S1 = sliceSubShots(B1, 125); // 4 shots: [121, 121, 120, 120]
const S2 = sliceSubShots(B2, 136); // 4 shots: [133, 133, 133, 133]

/**
 * 2 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](121, 09_printing_rollers) + S2[0](133, 12_phone_texting_a) = 254f (25.05% of 1014f).
 * Both beat midpoints (241f & 748f) land cleanly on bright studio 3D StatelessMintDiorama (mean_luma >= 165).
 */
export const brollDurationFrames = 254;

export const Ep19Ch05StatelessVault3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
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

      {/* ==================== BEAT 1: print_floor_diorama (0..482) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/09_printing_rollers.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · BRIGHT STUDIO 3D MONETARY DESK"
          badgeText="HALF 1 · PRINT FLOOR"
          badgeSub="Overseas commercial presses hit the $0.03 paper-and-ink lock."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/shilling_note_cutout.png"
            label="3D DESK AUDIT"
            sublabel="$0.30 -> $0.03 floor"
            position="bottom-right"
            startFrame={10}
            durationFrames={98}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <StatelessMintDiorama mode="print_floor" startFrame={0} sweepDurationFrames={241} />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <StatelessMintDiorama mode="print_floor" startFrame={-S1[1].durationFrames} sweepDurationFrames={241} />
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={513}>
            <SafeKicker label="THE SECOND PROFIT HITS ZERO · PRESS LOCKS SHUT" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 230, width: 1000 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Paper Supply Self-Regulated at $0.03.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.92)", marginTop: 24 }}>
                Now flip the studio desk to Somalia&apos;s digital dollar leapfrog!
              </div>
            </div>
            <div style={{ position: "absolute", right: 88, top: 236 }}>
              <SplitFlapCounterNBE
                label="PRESS MARGIN EQUILIBRIUM"
                fromValue="$0.30"
                toValue="$0.03 LOCK"
                flipFrame={18}
                flipDuration={14}
                tone="red"
                width={500}
                fontSize={64}
              />
            </div>
            <SourceBadge tag="3D ENGINE" text="Part 1: Physical Print Floor · Part 2: Mobile Vault" left={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: mobile_vault_diorama (482..1014) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <StatelessMintDiorama mode="mobile_vault" startFrame={0} sweepDurationFrames={266} />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <StatelessMintDiorama mode="mobile_vault" startFrame={-S2[0].durationFrames} sweepDurationFrames={266} />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep19/broll/12_phone_texting_a.mp4"
          mode="fullbleed"
          kicker="HALF 2 · DIGITAL KEYPAD DOLLAR VAULT"
          badgeText="155M TX / MONTH"
          badgeSub="Hawala dollars flow straight into $20 telecom keypad wallets."
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep19/keypad_phone_cutout.png"
            label="MOBILE LEAPFROG"
            sublabel="Replaced mint & bank!"
            position="bottom-right"
            startFrame={10}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={523}>
            <SafeKicker label="THE HIDDEN STRUCTURAL FRAGILITY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 920 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Private Software Replaced the Mint — With Zero Backstop.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 24 }}>
                What happens when a server blinks — and 35-year-old bills shred to dust?!
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 06 · 2019–2026"
              text="ZERO BACKSTOP"
              subLabel="OUTAGE RISK + PHYSICAL PAPER DECAY"
              startFrame={6}
              x={980}
              y={260}
              width={780}
              rotationDeg={-4}
              color={NBE_COLORS.ink}
            />
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="CONCENTRATION RISK"
              caption="Single telecom server outage froze checkout across Mogadishu."
              right={88}
              bottom={112}
              width={520}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
