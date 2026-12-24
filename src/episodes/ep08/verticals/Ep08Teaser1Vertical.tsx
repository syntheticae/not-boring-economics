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
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep08Ui";
import { buildVerticalSfx, getEp08Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp08Vertical("teaser1");
const B1 = getVBeat(CLIP, "hook_paradox"); // 0..260
const B2 = getVBeat(CLIP, "paper_vs_cash"); // 260..583
const B3 = getVBeat(CLIP, "debt_blitz"); // 583..876
const B4 = getVBeat(CLIP, "cta"); // 876..981

const S1 = sliceVSubShots(B1, 110); // [87, 87, 86]
const S2 = sliceVSubShots(B2, 110); // [108, 108, 107]
const S3 = sliceVSubShots(B3, 110); // [98, 98, 97]
const S4 = sliceVSubShots(B4, 110); // [105]

/** Exact sum of B-roll frames: 87 + 86 + 107 + 98 = 378f (38.5% of 981f). */
export const brollDurationFrames = 378;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, seed = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 200, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, overflow: "hidden" }}>
      <DarkLedgerGrid />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 38,
          top: 410,
          width: SAFE_9X16.width - 76,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 32).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 24 }}>
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={16} color={NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 12 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 22 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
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
  seed?: number;
}> = ({ eyebrow, title, sub, rows, footer, seed = 2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 205, mass: 0.78 } });
  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, overflow: "hidden" }}>
      <DarkLedgerGrid opacity={0.75} />
      <div
        style={{
          position: "absolute",
          left: SAFE_9X16.left + 38,
          top: 420,
          width: SAFE_9X16.width - 76,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 114, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 24 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 22 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep08Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 842, endFrame: 860, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_paradox (0..260) — alternates B-roll -> Ink -> B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_06_counting_dollars.mp4"
          kicker="ALPHABET · Q3 2026 10-Q"
          headline="$201.2B PROFIT"
          markerSub="Yet free cash flow hit -$4.8B."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="4 PAGES LATER IN 10-Q"
          title="-$4.8B CASH"
          sub="Record profit. Negative free cash."
          rows={[
            { label: "9M 2026 Net Income", value: "$201.2B" },
            { label: "9M Free Cash Flow", value: "-$4.8B", accent: true },
          ]}
          footer="ALPHABET Q3 2026 FORM 10-Q"
          seed={3}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_07_dollar_calculator.mp4"
          kicker="WHY THE GAP?"
          headline="63% WAS PAPER"
          markerSub="Never touched Google's bank."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: paper_vs_cash (260..583) — Crimson -> Paper (Innovation Bet!) -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab
            eyebrow="NOTE 3 · SPACEX LOCKUP"
            title="$75.2B LOCKED"
            sub="Restricted stock can't pay server bills."
            rows={[
              { label: "Non-Cash Equity Gain", value: "-$126.8B", accent: true },
              { label: "Restricted SpaceX Shares", value: "$75.2B" },
            ]}
            footer="Q3 2026 10-Q · NOTE 3"
            seed={4}
          />
        </BeatTransitionWrap>
      </Sequence>
      {/* Compact Innovation Bet in 9:16! */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 18, top: 332 }}>
            <PaperVsCashReconciler compact startFrame={0} stampFrame={38} />
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_01_server_rack.mp4"
          kicker="AI SERVER SPEND"
          headline="$132B CAPEX"
          markerSub="Devoured every dollar of OCF."
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>

      {/* Beat 3: debt_blitz (583..876) — StatCard -> B-roll -> Ink */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalStatCard
            kicker="NOTE 6 · 7-CURRENCY BONDS"
            bigNumber="$85.2B"
            unitLabel="7 currencies incl. 100-yr GBP bonds"
            subNote="Maturities out to 2126 · Buybacks at $0"
            tickerText="7 CURRENCIES · DUE 2126 · ZERO BUYBACKS · "
            durationFrames={S3[0].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          kicker="PLUS NEW EQUITY"
          headline="$61.9B STOCK"
          markerSub="Incl. $10B Berkshire + 6.25% Pref."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <InkSlab
          eyebrow="9M OUTSIDE CAPITAL"
          title="$147.2B RAISED"
          sub="Bonds, common & 6.25% preferred."
          rows={[
            { label: "Net Debt (7 FX)", value: "$85.2B", accent: true },
            { label: "New Stock + Pref.", value: "$61.9B" },
          ]}
          footer="ALPHABET Q3 2026 10-Q"
          seed={7}
        />
      </Sequence>

      {/* Beat 4: cta (876..981) — Crimson */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <CrimsonSlab
          eyebrow="TAP RELATED VIDEO"
          title="FULL 10-Q AUDIT"
          sub="Accounting education · Not advice"
          rows={[
            { label: "Paper Profit", value: "$201.2B" },
            { label: "Real Free Cash", value: "-$4.8B", accent: true },
          ]}
          footer="SEC EDGAR · ACCESSION 0001652044-26-000084"
          seed={9}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE EP08 · ALPHABET 10-Q" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
