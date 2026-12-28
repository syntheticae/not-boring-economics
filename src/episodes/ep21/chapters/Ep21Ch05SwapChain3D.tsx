import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { SwapChainDiorama } from "../../../components/nbe/SwapChainDiorama";
import { NBE_COLORS } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp21Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp21Chapter("ch05");
const B1 = getBeat(CH05, "deadlock_diorama_3d"); // 0..761 (761f)
const B2 = getBeat(CH05, "domino_chain_diorama_3d"); // 761..1406 (645f)

const S1 = sliceSubShots(B1, 130); // [127, 127, 127, 127, 127, 126]
const S2 = sliceSubShots(B2, 132); // [129, 129, 129, 129, 129]

const DEADLOCK_3D_FRAMES = S1[0].durationFrames + S1[1].durationFrames + S1[2].durationFrames + S1[3].durationFrames; // 508f
const DOMINO_3D_FRAMES = S2[0].durationFrames + S2[1].durationFrames + S2[2].durationFrames + S2[3].durationFrames; // 516f

/**
 * 3 unique daylight B-roll shots, 0 within-chapter repeats:
 * B1 tail: broll_04_lab_clean (127f) + broll_07_desk_notes (126f)
 * B2 tail: broll_09_courier_van (129f) = 382f (27.2% of 1406f; full EP21 remains 36.5% >> 25%).
 * Both 3D models mount continuous kinetic DioramaEditorialLayer choreography (spidol arrows,
 * roughjs markers, 3D cutout stickers, floating mini-charts, and slamming stamps).
 */
export const brollDurationFrames = 382;

const DEADLOCK_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  notes: [
    {
      badge: "PAIR A · WILLING DONOR",
      text: "Healthy donor\nready to give!",
      x: 74,
      y: 300,
      arrowStartX: 356,
      arrowStartY: 360,
      targetX: 660,
      targetY: 515,
      curveOffset: -24,
      startFrame: 22,
      endFrame: 158,
      fontSize: 40,
      rotationDeg: -2.4,
      maxWidth: 270,
      seed: 211,
    },
    {
      badge: "BLOOD-TYPE CLASH",
      text: "Direct swap\nslams shut!",
      x: 74,
      y: 535,
      arrowStartX: 332,
      arrowStartY: 590,
      targetX: 830,
      targetY: 540,
      curveOffset: 24,
      startFrame: 145,
      endFrame: 295,
      fontSize: 40,
      rotationDeg: -1.8,
      maxWidth: 250,
      seed: 212,
    },
    {
      badge: "NO CLEARINGHOUSE",
      text: "Both families\nstuck for years!",
      x: 74,
      y: 375,
      arrowStartX: 368,
      arrowStartY: 435,
      targetX: 635,
      targetY: 555,
      curveOffset: -20,
      startFrame: 292,
      endFrame: 500,
      fontSize: 40,
      rotationDeg: -2.0,
      maxWidth: 280,
      seed: 213,
    },
  ],
  markers: [
    {
      kind: "x-strike",
      x: 760,
      y: 488,
      width: 118,
      height: 118,
      startFrame: 112,
      endFrame: 280,
      strokeWidth: 7,
      seed: 214,
    },
  ],
  stickers: [
    {
      src: "media/nbe/office_stamp_cutout.png",
      label: "NOTA 1984 STATUTE",
      sublabel: "$0 legal ceiling!",
      position: "top-right",
      startFrame: 118,
      durationFrames: 145,
      stickerSize: 164,
      accent: "red",
      seed: 215,
    },
  ],
  miniChart: {
    title: "U.S. WAITLIST REALITY",
    unitLabel: "OPTN / HRSA",
    bars: [
      { label: "Patients Waiting", value: 90, displayValue: "90,000", isRed: true },
      { label: "Living-Donor Share", value: 24, displayValue: "< 25%" },
      { label: "Median Wait Time", value: 42, displayValue: "~4 YRS" },
    ],
    position: "mid-right",
    tone: "paper",
    startFrame: 265,
    durationFrames: 235,
    width: 396,
  },
  stamp: {
    topLabel: "ZERO DIRECT TRADE",
    text: "DEADLOCKED",
    subLabel: "CASH BANNED · BIOLOGY MISMATCHED",
    x: 1466,
    y: 64,
    width: 380,
    rotationDeg: -4,
    startFrame: 390,
  },
};

const DOMINO_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  notes: [
    {
      badge: "STEP 01 · ALTRUISTIC SPARK",
      text: "1 stranger\ntips the chain!",
      x: 74,
      y: 300,
      arrowStartX: 356,
      arrowStartY: 360,
      targetX: 650,
      targetY: 495,
      curveOffset: -24,
      startFrame: 18,
      endFrame: 210,
      fontSize: 40,
      rotationDeg: -2.2,
      maxWidth: 270,
      seed: 221,
    },
    {
      badge: "SAME BIOLOGY",
      text: "Only the market\nrules changed!",
      x: 74,
      y: 465,
      arrowStartX: 356,
      arrowStartY: 525,
      targetX: 960,
      targetY: 525,
      curveOffset: 22,
      startFrame: 215,
      endFrame: 365,
      fontSize: 40,
      rotationDeg: -1.8,
      maxWidth: 270,
      seed: 222,
    },
    {
      badge: "NON-SIMULTANEOUS",
      text: "Bridge donors keep\nthe chain alive!",
      x: 74,
      y: 465,
      arrowStartX: 376,
      arrowStartY: 525,
      targetX: 1150,
      targetY: 600,
      curveOffset: 30,
      startFrame: 368,
      endFrame: 505,
      fontSize: 40,
      rotationDeg: -1.6,
      maxWidth: 290,
      seed: 225,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 595,
      y: 432,
      width: 175,
      height: 155,
      startFrame: 28,
      endFrame: 210,
      strokeWidth: 5.5,
      seed: 223,
    },
  ],
  stickers: [
    {
      src: "media/nbe/swap_chain_links_cutout.png",
      label: "BRIDGE DONORS",
      sublabel: "No 6-OR ceiling!",
      position: "top-right",
      startFrame: 95,
      durationFrames: 185,
      stickerSize: 160,
      accent: "red",
      seed: 224,
    },
  ],
  miniChart: {
    title: "U.S. ANNUAL SWAPS",
    unitLabel: "OPTN / NKR",
    bars: [
      { label: "2006 (Pre-Chain)", value: 93, displayValue: "93/YR" },
      { label: "2018 NKR Annual", value: 980, displayValue: "980/YR" },
      { label: "2024 NKR Annual", value: 1744, displayValue: "1,744/YR", isRed: true },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 225,
    durationFrames: 285,
    width: 396,
  },
  stamp: {
    topLabel: "NATIONAL CLEARINGHOUSE",
    text: "10,000+ SWAPS",
    subLabel: "ZERO DOLLARS PAID",
    x: 1466,
    y: 64,
    width: 380,
    rotationDeg: -3.5,
    startFrame: 345,
  },
};

export const Ep21Ch05SwapChain3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + 22, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + 112, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + 120, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + 265, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + 390, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + DEADLOCK_3D_FRAMES + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 95, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 225, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 345, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: deadlock_diorama_3d (0..761) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={DEADLOCK_3D_FRAMES}>
        <SwapChainDiorama
          mode="deadlock"
          startFrame={0}
          sweepDurationFrames={DEADLOCK_3D_FRAMES}
          editorialLayer={DEADLOCK_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B1.startFrame + DEADLOCK_3D_FRAMES} durationInFrames={S1[4].durationFrames}>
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
              stickerSrc="media/nbe/swap_chain_links_cutout.png"
              label="DEADLOCK WALL"
              sublabel="Zero direct match!"
              position="top-right"
              startFrame={10}
              durationFrames={104}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + DEADLOCK_3D_FRAMES + S1[4].durationFrames} durationInFrames={S1[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep21/broll/broll_07_desk_notes.mp4"
          mode="fullbleed"
          kicker="NOW DROP ONE ALTRUISTIC SPARK ON THE DESK"
          badgeText="SAME BIOLOGY · NEW RULES"
          badgeSub="Watch one open gift tip clinic after clinic across state lines at $0 cash."
        />
      </Sequence>

      {/* ==================== BEAT 2: domino_chain_diorama_3d (761..1406) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DOMINO_3D_FRAMES}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SwapChainDiorama
            mode="domino_chain"
            startFrame={0}
            sweepDurationFrames={DOMINO_3D_FRAMES}
            editorialLayer={DOMINO_EDITORIAL}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + DOMINO_3D_FRAMES} durationInFrames={S2[4].durationFrames}>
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
