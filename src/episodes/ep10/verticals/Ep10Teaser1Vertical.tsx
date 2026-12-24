import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { StampScripDecayCard } from "../components/StampScripDecayCard";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep10Ui";
import { buildVerticalSfx, getEp10Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp10Vertical("teaser1");
const B1 = getVBeat(CLIP, "hook_expire"); // 0..187
const B2 = getVBeat(CLIP, "worgl_proof"); // 187..605
const B3 = getVBeat(CLIP, "ban_twist"); // 605..789
const B4 = getVBeat(CLIP, "cta"); // 789..896

const S1 = sliceVSubShots(B1, 110); // [94, 93]
const S2 = sliceVSubShots(B2, 110); // [105, 105, 104, 104]
const S3 = sliceVSubShots(B3, 110); // [92, 92]
const S4 = sliceVSubShots(B4, 110); // [107]

/** Exact sum of B-roll frames: 94 + 105 + 104 + 92 = 395f (44.1% of 896f). */
export const brollDurationFrames = 395;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  sourceRight?: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, sourceRight = "1932–2026", seed = 1 }) => {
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 102, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={14} color={NBE_COLORS.red}>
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
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  sourceRight?: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, sourceRight = "1932–2026", seed = 2 }) => {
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
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 106, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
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

export const Ep10Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
    { frame: B4.startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 760, endFrame: 778, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_expire (0..187) — B-roll -> Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_01_cash_hands.mp4"
          kicker="30-DAY EXPIRING CASH"
          headline="SPEND OR LOSE"
          markerSub="Every bill rots past midnight."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="ECONOMIC THOUGHT EXPERIMENT"
          title="RACE TO SPEND"
          sub="Nobody parks expiring bills in a drawer."
          sourceRight="TRACK 3"
          rows={[
            { label: "Monthly Decay", value: "-1% / MO", accent: true },
            { label: "Annual Holding Tax", value: "-12% / YR", accent: true },
          ]}
          footer="WÖRGL 1932 × MODERN EMPIRICAL DATA"
          seed={3}
        />
      </Sequence>

      {/* Beat 2: worgl_proof (187..605) — B-roll -> Paper (StampScripDecayCard compact!) -> Crimson -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_05_austria_alpine.mp4"
          kicker="WÖRGL, AUSTRIA · 1932"
          headline="REAL LIVE TEST"
          markerSub="One Alpine town printed rotting notes."
          durationFrames={S2[0].durationFrames}
          brightness={1.12}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left, top: 340 }}>
              <StampScripDecayCard
                issuer="WÖRGL · 1932 LABOR CERTIFICATE"
                serialTag="-1%/MO STAMP"
                denomination="100"
                unitLabel="SCHILLINGS"
                monthlyDecayPct={1}
                startFrame={2}
                stampIntervalFrames={7}
                maxStamps={12}
                hoardNote="HOARD: -12%/YR"
                spendNote="SPEND: 9–10× FAST"
                sourceLabel="UNTERGUGGENBERGER ARCHIVE (1932–1933)"
                width={SAFE_9X16.width}
                compact={true}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <CrimsonSlab
          eyebrow="13.5-MONTH SCOREBOARD"
          title="35-POINT GAP"
          sub="Inside the exact same Great Depression."
          sourceRight="1932–1933"
          rows={[
            { label: "Wörgl Jobless", value: "-16%", accent: true },
            { label: "Austria Jobless", value: "+19%" },
          ]}
          footer="UNTERGUGGENBERGER INSTITUTE ARCHIVE"
          seed={5}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_07_road_paving.mp4"
          kicker="CIRCULATION EXPLODED"
          headline="9–10× FASTER"
          markerSub="Funded 7 streets, a bridge & 100 jobs."
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>

      {/* Beat 3: ban_twist (605..789) — Paper Stat -> B-roll */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalStatCard
            kicker="SEPTEMBER 1933 COURT ORDER"
            bigNumber="BANNED"
            unitLabel="Austrian National Bank enforced its monopoly"
            subNote="Fixes a crash — yet wrecks a normal economy"
            tickerText="WÖRGL 1932 · 9–10× VELOCITY · BANNED 1933 · "
            durationFrames={S3[0].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep10/broll/broll_09_bank_colonnade.mp4"
          kicker="MODERN DATA SETTLES IT"
          headline="CRASH VS. BOOM"
          markerSub="Bavaria, ECB/SNB & 1M Hangzhou users."
          durationFrames={S3[1].durationFrames}
          brightness={1.18}
        />
      </Sequence>

      {/* Beat 4: cta (789..896) — Crimson */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <CrimsonSlab
          eyebrow="FULL 90-YEAR LEDGER"
          title="TAP RELATED"
          sub="Watch the full forensic breakdown."
          sourceRight="1932–2026"
          rows={[
            { label: "Wörgl 1932", value: "9–10× VELOCITY", accent: true },
            { label: "Hangzhou 2020", value: "3.4–5.8× SPEND", accent: true },
          ]}
          footer="NOT BORING ECONOMICS · EPISODE 10"
          seed={8}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
