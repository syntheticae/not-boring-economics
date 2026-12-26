import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerLineChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep16Ui";
import { buildVerticalSfx, getEp16Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp16Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..418 (418f)
const B2 = getVBeat(CLIP, "free_espionage"); // 418..814 (396f)
const B3 = getVBeat(CLIP, "search_magnet"); // 814..1218 (404f)

const S1 = sliceVSubShots(B1, 105); // 4 shots: [105, 105, 104, 104]
const S2 = sliceVSubShots(B2, 105); // 4 shots: [99, 99, 99, 99]
const S3 = sliceVSubShots(B3, 105); // 4 shots: [101, 101, 101, 101]

/**
 * 5 unique daylight B-roll shots, 0 repeats, <= 3.5s per cut:
 * S1[0](105, broll_08_burger_grill) + S1[2](104, broll_07_highway_drive)
 * + S2[1](99, broll_09_fries_basket) + S3[0](101, broll_12_diamond_ring)
 * + S3[2](101, broll_11_auto_dealership) = 510f (41.9% of 1218f).
 */
export const brollDurationFrames = 510;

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
          left: SAFE_9X16.left + 32,
          top: 392,
          width: SAFE_9X16.width - 64,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 92, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={12} color={isRed ? "#FFFFFF" : NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 8 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 43, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep16Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B1.startFrame + S1[3].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.3, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 798, endFrame: 814, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..418) — B-roll -> Crimson -> B-roll -> Paper Waterfall */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_08_burger_grill.mp4"
          kicker="BURGER KING vs. MCDONALD'S"
          headline="SAME EXIT"
          markerSub="Why Burger King always opens right across the highway."
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="ECONOMETRICA (1979)"
          title="PRICE WAR RISK"
          sub="Identical neighbors should go broke cutting prices!"
          sourceRight="SEPT 1979"
          rows={[
            { label: "0 Feet Apart", value: "10¢ STEALS ALL", accent: true },
            { label: "Pure Commodity Profit", value: "$0.00 NET", accent: true },
          ]}
          footer="D'ASPREMONT, GABSZEWICZ & THISSE (1979)"
          seed={21}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_07_highway_drive.mp4"
          kicker="SO WHY DO THEY STILL CLUSTER?"
          headline="2 HIDDEN FORCES"
          markerSub="Two real-world advantages overpower the price-war threat."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerWaterfallChart
              title="Zero-Foot Undercut Spiral"
              subtitle="ECONOMETRICA (1979) · IDENTICAL GOODS"
              steps={[
                { label: "Start", delta: 3.0, displayValue: "$3.00", kind: "start" },
                { label: "Cut 1", delta: -0.9, displayValue: "-$0.90", kind: "negative", isRed: true },
                { label: "Cut 2", delta: -1.25, displayValue: "-$1.25", kind: "negative", isRed: true },
                { label: "Cost", delta: 0.85, displayValue: "$0.85", kind: "total", isRed: true },
              ]}
              x={SAFE_9X16.left + 12}
              y={420}
              width={SAFE_9X16.width - 24}
              height={740}
              startFrame={-24}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 2: free_espionage (418..814) — Ink -> B-roll -> Paper Bar -> Crimson */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="FORCE #1 · SITE HOMEWORK"
          title="FREE ESPIONAGE"
          sub="Auditing traffic, incomes & turn lanes costs a fortune."
          sourceRight="RAND 2005"
          rows={[
            { label: "Leader Demographic Audit", value: "$$$ MONTHS" },
            { label: "Follower Free-Ride Cost", value: "$0.00!", accent: true },
          ]}
          footer="TOIVANEN & WATERSON · RAND JOURNAL (2005)"
          seed={22}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_09_fries_basket.mp4"
          kicker="RAND JOURNAL U.K. AUDIT"
          headline="PROVEN WINNER"
          markerSub="Rival burger presence boosted competing chain entry!"
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerChart
              title="Entry Odds by Rival Presence"
              subtitle="TOIVANEN & WATERSON (2005) · U.K. DISTRICTS"
              data={[
                { label: "Empty Lot", value: 32, displayValue: "RISKY" },
                { label: "Own Store", value: 58, displayValue: "KNOWN" },
                { label: "Rival There", value: 88, displayValue: "FREE R&D!", isRed: true },
              ]}
              maxValue={105}
              x={SAFE_9X16.left + 12}
              y={420}
              width={SAFE_9X16.width - 24}
              height={740}
              startFrame={-20}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="WHERE'S THE BEEF? (2005)"
          title="ZERO GUESSWORK"
          sub="Let McDonald's pay for research — park right next door!"
          sourceRight="1991–1995"
          rows={[
            { label: "Districts Audited", value: "450+ U.K.", accent: true },
            { label: "Demand Spillover", value: "+ENTRY ODDS", accent: true },
          ]}
          footer="RAND JOURNAL OF ECONOMICS 36(3):680–699"
          seed={23}
        />
      </Sequence>

      {/* Beat 3: search_magnet (814..1218) — B-roll -> Paper LineChart -> B-roll -> Ink Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_12_diamond_ring.mp4"
          kicker="FORCE #2 · KONISHI (2005)"
          headline="SEARCH MAGNET"
          markerSub="47th St Diamond District & Auto Rows guarantee fair prices."
          durationFrames={S3[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MarkerLineChart
            title="Time to Compare 5 Rivals"
            subtitle="KONISHI (2005) · CONSUMER SEARCH COST"
            series={[
              {
                name: "Search Minutes",
                isRed: true,
                points: [
                  { label: "1 Store", value: 140, displayValue: "140m" },
                  { label: "3 Stores", value: 85, displayValue: "85m" },
                  { label: "10 on 1 Blk", value: 15, displayValue: "15m" },
                ],
              },
            ]}
            x={SAFE_9X16.left + 8}
            y={420}
            width={SAFE_9X16.width - 16}
            height={740}
            startFrame={-20}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep16/broll/broll_11_auto_dealership.mp4"
          kicker="10 RIVALS ON ONE BLOCK"
          headline="3× BUYER CROWD"
          markerSub="Fair-price trust pulls triple the shoppers onto one street!"
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <ForensicStamp
            topLabel="RAND + J. URBAN ECON (2005)"
            text="3× SEARCH MAGNET"
            subLabel="Free R&D + price trust · Not financial advice"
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
