import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { PositionalCoastDiorama } from "../components/PositionalCoastDiorama";
import { PositionalScarcityBoard } from "../components/PositionalScarcityBoard";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep18Ui";
import { buildVerticalSfx, getEp18Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp18Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..257 (257f)
const B2 = getVBeat(CLIP, "lottery_and_dacha_trap"); // 257..961 (704f)
const B3 = getVBeat(CLIP, "dividend_fix"); // 961..1366 (405f)

const S1 = sliceVSubShots(B1, 90); // 3 shots: [86, 86, 85]
const S2 = sliceVSubShots(B2, 102); // 7 shots: [101, 101, 101, 101, 100, 100, 100]
const S3 = sliceVSubShots(B3, 102); // 4 shots: [102, 101, 101, 101]

/**
 * 5 unique daylight B-roll shots, 0 repeats, <= 3.40s per cut:
 * S1[0](86, broll_03_turquoise_cove) + S2[0](101, broll_09_waterfront_homes)
 * + S2[3](101, broll_16_canyon_cliffs) + S2[6](100, broll_13_desk_clock)
 * + S3[0](102, broll_17_key_handover) = 490f (35.9% of 1366f).
 */
export const brollDurationFrames = 490;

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
          left: SAFE_9X16.left + 28,
          top: 390,
          width: SAFE_9X16.width - 56,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 26).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: isRed ? NBE_COLORS.ink : NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 1.9,
            padding: "8px 18px",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 88, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={isRed ? "#FFFFFF" : NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep18Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.18, durationFrames: 30 },
    { frame: B2.startFrame + S2[4].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 4, src: "audio/sfx/sub_drop.wav", volume: 0.22, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[{ startFrame: 945, endFrame: 961, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..257) — B-roll -> Ink -> Crimson */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_03_turquoise_cove.mp4"
          kicker="POST-PAYCHECK WORLD"
          headline="BAN MONEY?"
          markerSub="How do you ration Malibu without creating an elite?"
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="SCARCITY WITHOUT CASH"
          title="3,000 : 1"
          sub="3,000 families still want the same beachfront deck!"
          sourceRight="CENSUS × NOAA"
          rows={[
            { label: "Paychecks & Cash Tags", value: "ABOLISHED" },
            { label: "Beachfront Contenders", value: "3,000 / LOT", accent: true },
          ]}
          footer="BANNING DOLLARS NEVER BANS POSITIONAL SCARCITY"
          seed={21}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="TRAP #1 · MERIT BOARDS"
          title="NEW ELITE"
          sub="Try a committee or social score — history shows who wins!"
          sourceRight="KORNAI 1980"
          rows={[
            { label: "Soviet Black Sea Villas", value: "0 RUBLES" },
            { label: "Who Grabbed Every Key?", value: "INSIDERS", accent: true },
          ]}
          footer="NOMENKLATURA RANK REPLACED OPEN BIDDING"
          seed={22}
        />
      </Sequence>

      {/* Beat 2: lottery_and_dacha_trap (257..961) — B-roll -> Ink -> Paper Donut -> B-roll -> Paper Bet -> Crimson -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_09_waterfront_homes.mp4"
          kicker="SOVIET GOSDACHI PROOF"
          headline="TOP 1% KEYS"
          markerSub="Zero-ruble Crimea villas went straight to insiders."
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="TRAP #2 · RANDOM LOTTERY"
          title="2-WAY TRAP"
          sub="Flip a coin and you hit Alvin Roth's market fork!"
          sourceRight="ROTH 2015"
          rows={[
            { label: "Ban Winner Trading", value: "WRONG MATCH", accent: true },
            { label: "Allow Winner Trading", value: "SHADOW CASH", accent: true },
          ]}
          footer="NEITHER FORK ESCAPES ECONOMIC REALITY"
          seed={23}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MarkerDonutChart
            title="Untradeable Lottery Odds"
            subtitle="BLM 'THE WAVE' PERMIT CAP (64 / DAY)"
            slices={[
              { label: "Winners", value: 2, displayValue: "2%", isRed: true },
              { label: "Locked Out", value: 98, displayValue: "98%" },
            ]}
            centerLabel="2%"
            centerSub="WIN ODDS"
            x={SAFE_9X16.left + 8}
            y={420}
            width={SAFE_9X16.width - 16}
            height={700}
            startFrame={-20}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_16_canyon_cliffs.mp4"
          kicker="FORK A · NO TRADING"
          headline="MISMATCH"
          markerSub="Sand-haters win Malibu while surfers stay inland."
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 318 }}>
              <PositionalScarcityBoard
                compact
                width={SAFE_9X16.width}
                startFrame={-18}
                stampFrame={6}
                stampLabel="SHADOW $ IN <24H"
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="FORK B · ALLOW SWAPS"
          title="< 24 HOURS"
          sub="Tradeable beach permits reinvent shadow money!"
          sourceRight="RADFORD 1945"
          rows={[
            { label: "1 Malibu Week Permit", value: "3 SKI WEEKS", accent: true },
            { label: "Unit of Account Reborn", value: "WITHIN 24H", accent: true },
          ]}
          footer="EQUAL POW PARCELS CREATED LIVE PRICE BOARDS"
          seed={24}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_13_desk_clock.mp4"
          kicker="SPONTANEOUS PRICES"
          headline="CASH REBORN"
          markerSub="Voluntary swaps recreate money before sunset."
          durationFrames={S2[6].durationFrames}
        />
      </Sequence>

      {/* Beat 3: dividend_fix (961..1366) — B-roll -> 3D Diorama -> Crimson -> Ink Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep18/broll/broll_17_key_handover.mp4"
          kicker="GEORGE × VICKREY FIX"
          headline="100% BACK"
          markerSub="Equal citizen credits + recycled beachfront leases."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <PositionalCoastDiorama
            mode="dividend_recycle"
            width={1080}
            height={1920}
            startFrame={0}
            sweepDurationFrames={S3[1].durationFrames}
            showCallouts={false}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="GEORGE (1879) × VICKREY (1961)"
          title="2,999 PAID"
          sub="Surfer wins the deck — everyone else gets paid!"
          sourceRight="ALASKA $91.9B"
          rows={[
            { label: "Annual Commons Credit", value: "100% EQUAL" },
            { label: "Beach Lease Recycled", value: "100% TO ALL", accent: true },
          ]}
          footer="SINGAPORE 90% LAND · ALASKA $91.9B DIVIDEND FUND"
          seed={25}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <ForensicStamp
            topLabel="GEORGE × VICKREY MECHANISM"
            text="RECYCLE RENT"
            subLabel="Equal credits · Open lease auction · Forensic economics"
            x={SAFE_9X16.left + 98}
            y={590}
            width={620}
            startFrame={4}
            rotationDeg={-3}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
