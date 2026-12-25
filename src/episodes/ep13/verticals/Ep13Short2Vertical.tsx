import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PlanoRealDiorama } from "../../../components/nbe/PlanoRealDiorama";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { DualPriceStickerTicker } from "../../../components/nbe/DualPriceStickerTicker";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep13Ui";
import { buildVerticalSfx, getEp13Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp13Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..228
const B2 = getVBeat(CLIP, "urv_split"); // 228..703
const B3 = getVBeat(CLIP, "swap"); // 703..1077

const S1 = sliceVSubShots(B1, 110); // [76, 76, 76]
const S2 = sliceVSubShots(B2, 110); // [95, 95, 95, 95, 95]
const S3 = sliceVSubShots(B3, 110); // [94, 94, 93, 93]

/** Exact sum of B-roll frames: 76 + 76 + 95 + 94 + 93 = 434f (40.3% of 1077f). */
export const brollDurationFrames = 434;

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
          left: SAFE_9X16.left + 36,
          top: 396,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: isRed ? NBE_COLORS.ink : NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={isRed ? "#FFFFFF" : NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep13Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.12}
        bgmOutroVol={0.22}
        silenceDips={[{ startFrame: 682, endFrame: 698, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..228) — B-roll -> Ink -> B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_01_grocery_market.mp4"
          kicker="BRAZIL 1994 · 4,900% PEAK"
          headline="0 PRICE FREEZES"
          markerSub="How fake money killed hyperinflation."
          durationFrames={S1[0].durationFrames}
          brightness={1.16}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="JUNE 1994 · 12M IPCA"
          title="4,922% PEAK"
          sub="Solved by splitting money's 2 jobs apart!"
          sourceRight="LAW 8,880"
          rows={[
            { label: "Job 1 · Unit of Account", value: "VIRTUAL URV", accent: true },
            { label: "Job 2 · Paper Cash", value: "OLD CRUZEIRO" },
          ]}
          footer="ARIDA & LARA RESENDE · 1994 PLANO REAL"
          seed={21}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_06_banknote_fan.mp4"
          kicker="MONEY'S TWO JOBS"
          headline="SPLIT IN TWO"
          markerSub="Ruler on tags vs paper in your wallet."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: urv_split (228..703) — Crimson -> DualPriceStickerTicker -> B-roll -> 3D Dual Clock -> Ink */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="122-DAY EXPERIMENT"
          title="0 BILLS · 0 COINS"
          sub="A virtual ruler nobody could ever hold."
          sourceRight="MAR–JUN 1994"
          rows={[
            { label: "Cruzeiro Jump", value: "+325% (4M)", accent: true },
            { label: "URV Price Tag", value: "0.0% MOVE" },
          ]}
          footer="BANCO CENTRAL DAILY 1:1 USD PARITY"
          seed={22}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 344 }}>
              <DualPriceStickerTicker
                startFrame={-28}
                stampFrame={4}
                width={SAFE_9X16.width}
                compact={true}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_09_clock_gears.mp4"
          kicker="CR$ +325% VS URV 0%"
          headline="TAGS STAYED CALM"
          markerSub="Every store voluntarily synced to URVs."
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <PlanoRealDiorama
          width={1080}
          height={1920}
          mode="dual_clock"
          title="Two Clocks · Zero Freezes"
          subtitle="CR$ ABSORBS PANIC · URV SYNCS ECONOMY"
          startFrame={-24}
          sweepDurationFrames={140}
          zoomScale={0.78}
          showCallouts={false}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="SECRET 4-COUNTRY PRINT"
          title="940M NEW BILLS"
          sub="Brazil, Germany, England & France ran presses."
          sourceRight="SPRING 1994"
          rows={[
            { label: "Fresh Banknotes", value: "940 MILLION", accent: true },
            { label: "Fresh Coins", value: "688 MILLION" },
          ]}
          footer="STAGED IN VAULTS BEFORE JULY 1 LAUNCH"
          seed={24}
        />
      </Sequence>

      {/* Beat 3: swap (703..1077) — B-roll Press -> 3D Vault Swap -> Crimson -> B-roll Red Clock */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_11_printing_press.mp4"
          kicker="4 NATIONS PRINTING"
          headline="940M NOTES"
          markerSub="Ready inside vaults before July 1st."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <PlanoRealDiorama
            width={1080}
            height={1920}
            mode="vault_swap"
            title="July 1 · 1 URV = R$ 1"
            subtitle="2,750 CRUZEIROS → 1 REAL"
            startFrame={-28}
            sweepDurationFrames={130}
            zoomScale={0.78}
            showCallouts={false}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="60-DAY INFLATION CLIFF"
          title="-96% IN 60 DAYS"
          sub="June 47.4% plunged straight to 1.86%!"
          sourceRight="IBGE IPCA"
          rows={[
            { label: "June 1994", value: "47.43% / MO", accent: true },
            { label: "August 1994", value: "1.86% / MO", accent: true },
          ]}
          footer="FAKE MONEY FOR 4 MONTHS SAVED THE REAL"
          seed={26}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_10_red_clock.mp4"
          kicker="30+ YEARS STILL STANDING"
          headline="4.3% TODAY"
          markerSub="Down from 2,477% without one freeze."
          durationFrames={S3[3].durationFrames}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
