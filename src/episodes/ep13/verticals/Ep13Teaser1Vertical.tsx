import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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

const CLIP = getEp13Vertical("teaser1");
const B1 = getVBeat(CLIP, "hook"); // 0..344
const B2 = getVBeat(CLIP, "mechanism"); // 344..750
const B3 = getVBeat(CLIP, "cliff"); // 750..995
const B4 = getVBeat(CLIP, "cta"); // 995..1105

const S1 = sliceVSubShots(B1, 110); // [86, 86, 86, 86]
const S2 = sliceVSubShots(B2, 110); // [102, 102, 101, 101]
const S3 = sliceVSubShots(B3, 110); // [82, 82, 81]
const S4 = sliceVSubShots(B4, 110); // [110]

/** Exact sum of B-roll frames: 86 + 86 + 101 + 82 = 355f (32.1% of 1105f). */
export const brollDurationFrames = 355;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 200, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <DarkLedgerGrid />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 36,
          top: 396,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

const CrimsonSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={0.75} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 36,
          top: 404,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 26).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 102, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep13Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
    { frame: B4.startFrame + 4, src: "audio/sfx/seismic_impact.wav", volume: 0.3, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 970, endFrame: 988, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..344) — B-roll -> Ink -> B-roll -> Crimson */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_01_grocery_market.mp4"
          kicker="BRAZIL 1993 · IBGE IPCA"
          headline="2,477% INFLATION"
          markerSub="Milk re-stickered twice before lunch."
          durationFrames={S1[0].durationFrames}
          brightness={1.16}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="6 SHOCK PLANS FAILED"
          title="0 PRICE FREEZES"
          sub="Freezing prices always emptied shelves."
          sourceRight="BCB ARCHIVE"
          rows={[
            { label: "1993 Annual IPCA", value: "2,477%", accent: true },
            { label: "Failed Shock Plans", value: "6 IN 6 YRS", accent: true },
          ]}
          footer="BANCO CENTRAL DO BRASIL · 1985–1993"
          seed={3}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_04_counting_bills.mp4"
          kicker="LAW 8,880 · MARCH 1994"
          headline="GHOST CASH"
          markerSub="Zero bills. Zero coins. Pure ruler."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <CrimsonSlab
          eyebrow="VIRTUAL CURRENCY · URV"
          title="ZERO BILLS"
          sub="You couldn't withdraw 1 URV at any ATM!"
          sourceRight="122 DAYS"
          rows={[
            { label: "Paper Notes Printed", value: "0 BILLS", accent: true },
            { label: "Daily BCB Anchor", value: "1:1 USD" },
          ]}
          footer="UNIDADE REAL DE VALOR · MAR–JUN 1994"
          seed={4}
        />
      </Sequence>

      {/* Beat 2: mechanism (344..750) — DualPriceStickerTicker -> Ink -> B-roll -> 3D Dual Clock */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 344 }}>
              <DualPriceStickerTicker
                startFrame={-24}
                stampFrame={6}
                width={SAFE_9X16.width}
                compact={true}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <InkSlab
          eyebrow="DUAL SUPERMARKET TAGS"
          title="1.00 URV STILL"
          sub="Cruzeiros jumped +325% right beside it."
          sourceRight="BCB PARITY"
          rows={[
            { label: "CR$ Tag (122 Days)", value: "648 → 2,750", accent: true },
            { label: "URV Tag Beside It", value: "1.00 FIXED" },
          ]}
          footer="SHOPPERS SYNCED ONTO ONE CALM CLOCK"
          seed={5}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_09_clock_gears.mp4"
          kicker="TWO SEPARATE CLOCKS"
          headline="SYNC FIRST"
          markerSub="Dying paper absorbed 100% of panic."
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <PlanoRealDiorama
          width={1080}
          height={1920}
          mode="dual_clock"
          title="The Virtual Currency Engine"
          subtitle="CR$ SOARS LEFT · 1.00 URV HOLDS RIGHT"
          startFrame={-28}
          sweepDurationFrames={140}
          zoomScale={0.78}
          showCallouts={false}
        />
      </Sequence>

      {/* Beat 3: cliff (750..995) — B-roll -> Crimson -> 3D Vault Swap */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep13/broll/broll_03_brazil_plaza.mp4"
          kicker="JULY 1, 1994 · SWITCH FLIPPED"
          headline="URV → REAL"
          markerSub="Virtual ruler became real pocket cash."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <CrimsonSlab
            eyebrow="60-DAY COLLAPSE"
            title="-96% DROP"
            sub="Monthly inflation fell 47.4% → 1.86%!"
            sourceRight="IBGE 1994"
            rows={[
              { label: "June 1994 Peak", value: "47.43% / MO", accent: true },
              { label: "August 1994", value: "1.86% / MO", accent: true },
            ]}
            footer="ZERO FREEZES · ZERO BANK SEIZURES"
            seed={7}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <PlanoRealDiorama
          width={1080}
          height={1920}
          mode="vault_swap"
          title="July 1 · 2,750:1 Swap"
          subtitle="$42.9B RESERVES · 940M FRESH BILLS"
          startFrame={-28}
          sweepDurationFrames={120}
          zoomScale={0.78}
          showCallouts={false}
        />
      </Sequence>

      {/* Beat 4: cta (995..1105) — Paper Thumbnail CTA */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 430, width: SAFE_9X16.width - 40 }}>
            <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 800, letterSpacing: 2, padding: "8px 18px", marginBottom: 22 }}>
              WATCH FULL EPISODE 13
            </div>
            <div style={{ border: `5px solid ${NBE_COLORS.ink}`, boxShadow: "0 22px 44px rgba(17,17,17,0.28)", overflow: "hidden" }}>
              <Img src={staticFile("media/ep13/Ep13_Thumb_A.png")} style={{ width: "100%", display: "block" }} />
            </div>
            <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, marginTop: 22, textAlign: "center" }}>
              Full forensic breakdown — link pinned below!
            </div>
          </div>
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
