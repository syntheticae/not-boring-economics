import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DollarAuctionDiorama } from "../../../components/nbe/DollarAuctionDiorama";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerLineChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep12Ui";
import { buildVerticalSfx, getEp12Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp12Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..359
const B2 = getVBeat(CLIP, "trap"); // 359..701
const B3 = getVBeat(CLIP, "hangover"); // 701..1137

const S1 = sliceVSubShots(B1, 110); // [90, 90, 90, 89]
const S2 = sliceVSubShots(B2, 110); // [86, 86, 85, 85]
const S3 = sliceVSubShots(B3, 110); // [109, 109, 109, 109]

/** Exact sum of B-roll frames: 90 + 90 + 86 + 85 + 109 = 460f (40.5% of 1137f). */
export const brollDurationFrames = 460;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 21 }) => {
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
          top: 400,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 30).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 100, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={6} padX={6} padY={14} color={NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 10 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 20 }}>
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
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 22 }) => {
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
          top: 408,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 102, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} sourceRight={sourceRight} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep12Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 676, endFrame: 692, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..359) — B-roll → Crimson → B-roll → Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_07_cell_tower.mp4"
          kicker="UK 3G SPECTRUM · YEAR 2000"
          headline="£3B → £22.5B"
          markerSub="150 rounds of corporate escalation."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <CrimsonSlab
          eyebrow="UK NAO ARCHIVE (2001)"
          title="£22.5 BILLION"
          sub="7.5× above Britain's top £3B forecast."
          sourceRight="UK NAO / BINMORE"
          rows={[
            { label: "Treasury Forecast", value: "£1B–£3B" },
            { label: "Winning 3G Total", value: "£22.5B", accent: true },
          ]}
          footer="2.5% OF BRITAIN'S ENTIRE GNP"
          seed={23}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_12_skyline.mp4"
          kicker="FIVE 20-YEAR LICENSES"
          headline="150 ROUNDS"
          markerSub="Telecoms blew past every forecast."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <InkSlab
          eyebrow="GERMANY FOLLOWED"
          title="€50.8 BILLION"
          sub="Shattered Britain's record 4 months later."
          sourceRight="CESIFO WP 584"
          rows={[
            { label: "UK 3G (Apr 2000)", value: "£22.5B" },
            { label: "Germany 3G (Aug 2000)", value: "€50.8B", accent: true },
          ]}
          footer="99.37 BILLION DEUTSCHE MARKS"
          seed={24}
        />
      </Sequence>

      {/* Beat 2: trap (359..701) — B-roll → 3D Diorama → Crimson → B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_08_boardroom.mp4"
          kicker="WHY BOARDS COULDN'T WALK"
          headline="SUNK TOWERS"
          markerSub="Losing stranded tens of billions built."
          durationFrames={S2[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <DollarAuctionDiorama
            width={1080}
            height={1920}
            mode="spectrum_overpay"
            title="The Spectrum Debt Stack"
            subtitle="£22.5B 3G VS. £1.38B 5G"
            startFrame={-30}
            sweepDurationFrames={140}
            showCallouts={false}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <CrimsonSlab
          eyebrow="IMPLICIT ALL-PAY TRAP"
          title="STRANDED RISK"
          sub="Overpay slightly vs. lose your whole grid."
          sourceRight="SUNK NETWORKS"
          rows={[
            { label: "Existing Cell Towers", value: "SUNK COST" },
            { label: "Exit Without 3G", value: "OBSOLETE", accent: true },
          ]}
          footer="DOLLAR AUCTION AT CORPORATE SCALE"
          seed={25}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_09_exec_meeting.mp4"
          kicker="THE TELECOM HANGOVER"
          headline="-60% CRASH"
          markerSub="European telecom values plunged 60%."
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>

      {/* Beat 3: hangover (701..1137) — Paper (MarkerLineChart) → Ink → B-roll → Crimson */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerLineChart
              title="UK Spectrum (-94%)"
              subtitle="UK NAO & OFCOM · 3G → 4G → 5G (£B)"
              series={[
                {
                  name: "Proceeds (£B)",
                  isRed: true,
                  points: [
                    { label: "3G '00", value: 22.5, displayValue: "£22.5B" },
                    { label: "4G '13", value: 2.3, displayValue: "£2.3B" },
                    { label: "5G '18", value: 1.37, displayValue: "£1.37B" },
                    { label: "5G '21", value: 1.38, displayValue: "£1.38B" },
                  ],
                },
              ]}
              x={SAFE_9X16.left}
              y={390}
              width={SAFE_9X16.width}
              height={620}
              startFrame={-28}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <InkSlab
          eyebrow="LESSONS LEARNED"
          title="-94% RESET"
          sub="Faster 5G airwaves cost a tiny fraction."
          sourceRight="UK OFCOM"
          rows={[
            { label: "UK 3G (2000)", value: "£22.50B", accent: true },
            { label: "UK 5G (2021)", value: "£1.38B" },
          ]}
          footer="BOARDS LOCKED HARD STOP-LOSSES"
          seed={26}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_10_analyst_desk.mp4"
          kicker="THE ONLY WAY OUT"
          headline="HARD STOP-LOSS"
          markerSub="Write your walk-away limit before Round 1."
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <CrimsonSlab
          eyebrow="GAME-THEORY RULE"
          title="LOCK THE CAP"
          sub="Write your exit price before the clock starts."
          sourceRight="UK NAO / OFCOM"
          rows={[
            { label: "3G Peak (2000)", value: "£22.5B", accent: true },
            { label: "5G Disciplined (2021)", value: "£1.38B", accent: true },
          ]}
          footer="FOLLOW FOR ECONOMICS WITH RECEIPTS"
          seed={27}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
