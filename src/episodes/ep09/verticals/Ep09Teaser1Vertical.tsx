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
import { DoctrineAuditDossier } from "../../../components/nbe/DoctrineAuditDossier";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep09Ui";
import { buildVerticalSfx, getEp09Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp09Vertical("teaser1");
const B1 = getVBeat(CLIP, "hook_myth"); // 0..271
const B2 = getVBeat(CLIP, "doctrine_split"); // 271..557
const B3 = getVBeat(CLIP, "red_flag"); // 557..869
const B4 = getVBeat(CLIP, "cta"); // 869..993

const S1 = sliceVSubShots(B1, 110); // [91, 90, 90]
const S2 = sliceVSubShots(B2, 110); // [96, 95, 95]
const S3 = sliceVSubShots(B3, 110); // [104, 104, 104]
const S4 = sliceVSubShots(B4, 110); // [62, 62]

/** Exact sum of B-roll frames: 91 + 90 + 95 + 104 + 62 = 442f (44.5% of 993f). */
export const brollDurationFrames = 442;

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
          left: SAFE_9X16.left + 36,
          top: 400,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 30).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.red, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.04, marginTop: 22 }}>
          <RedPenWrap mode="underline" startFrame={8} padX={6} padY={14} color={NBE_COLORS.red}>
            <span style={{ display: "inline-block", paddingBottom: 10 }}>{title}</span>
          </RedPenWrap>
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 20 }}>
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
          left: SAFE_9X16.left + 36,
          top: 408,
          width: SAFE_9X16.width - 72,
          transform: `${antiFreezeMotion(frame, seed)} translateY(${((1 - p) * 28).toFixed(1)}px)`,
        }}
      >
        <div style={{ display: "inline-block", backgroundColor: NBE_COLORS.ink, color: "#FFFFFF", fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2, padding: "8px 18px" }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 110, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 22 }}>
          {title}
        </div>
        <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 46, fontWeight: 700, color: "#FFFFFF", marginTop: 20 }}>
          {sub}
        </div>
        <VerticalEvidenceStrip tag={eyebrow} rows={rows} footer={footer} />
      </div>
    </AbsoluteFill>
  );
};

export const Ep09Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 28, src: "audio/sfx/seismic_impact.wav", volume: 0.32, durationFrames: 20 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 840, endFrame: 858, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook_myth (0..271) — B-roll -> Ink -> B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_01_conveyor_boxes.mp4"
          kicker="ADAM SMITH × AMAZON"
          headline="3× VS. 150+×"
          markerSub="Nobody actually read his 1776 book."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <InkSlab
          eyebrow="WEALTH OF NATIONS (1776)"
          title="150+× ATTACKS"
          sub="Invisible hand? Just 3 times."
          rows={[
            { label: "Invisible Hand", value: "3×" },
            { label: "Monopoly Warnings", value: "150+×", accent: true },
          ]}
          footer="1,000+ PAGES · 1776 FIRST EDITION"
          seed={3}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_03_antique_books.mp4"
          kicker="CEO THOUGHT EXPERIMENT"
          headline="AUDIT THE 10-K"
          markerSub="$716.9B sales on Smith's oak desk."
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>

      {/* Beat 2: doctrine_split (271..557) — Crimson -> Paper (Innovation Bet compact!) -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <CrimsonSlab
            eyebrow="VERDICTS #1 & #2 · KEEP SCALE"
            title="KEEP LOGISTICS"
            sub="Pin factory & AWS cloud canal stay intact."
            rows={[
              { label: "Fulfillment + Shipping", value: "$211.8B" },
              { label: "AWS Cloud Revenue", value: "$128.7B", accent: true },
            ]}
            footer="AMZN FY2025 FORM 10-K"
            seed={4}
          />
        </BeatTransitionWrap>
      </Sequence>
      {/* Compact EP09 Innovation Bet in 9:16! */}
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <div style={{ position: "absolute", left: SAFE_9X16.left + 22, top: 350 }}>
            <DoctrineAuditDossier
              compact
              dossierTag="1776 DOCTRINE × AMZN FY2025 10-K"
              treatiseRef="BOOK V · CH. II · 1776"
              treatiseTitle="WEALTH OF NATIONS"
              quoteLead="No two characters seem more inconsistent than "
              quoteEmphasis="trader & sovereign."
              quoteTail=""
              treatiseNote="Never let the rule-maker compete inside its own arena."
              bridgeLabel="RED FLAG"
              filingRef="FY2025 10-K"
              filingTitle="AMAZON MARKETPLACE"
              filingRows={[
                { label: "3P Fees + Ads", value: "$240.8B", tone: "red", highlight: true },
                { label: "1P Competing Store", value: "$269.3B", tone: "ink", highlight: true },
              ]}
              bottomMetricLabel="3P PAID UNITS"
              bottomMetricValue="61%"
              verdictLabel="SPLIT THE TOLL"
              verdictTone="red"
              footerCaption="Keep scale intact · Separate umpire from house merchant."
              startFrame={0}
              stampFrame={26}
            />
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_06_server_cables.mp4"
          kicker="AWS CLOUD CANAL"
          headline="KEEP THE SCALE"
          markerSub="Modern navigable canal — keep intact."
          durationFrames={S2[2].durationFrames}
        />
      </Sequence>

      {/* Beat 3: red_flag (557..869) — StatCard -> B-roll -> Ink */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalStatCard
            kicker="WHERE HE SWINGS THE KNIFE"
            bigNumber="$240.8B"
            unitLabel="3P seller fees + ads (FY2025 10-K)"
            subNote="While competing with $269.3B of own 1P goods"
            tickerText="61% 3P UNITS · $240.8B TOLLS · $269.3B 1P · "
            durationFrames={S3[0].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_10_cash_counting.mp4"
          kicker="INSIDE ONE ARENA"
          headline="UMPIRE = RIVAL"
          markerSub="Rules the store AND sells beside tenants."
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <InkSlab
          eyebrow="VERDICT #3 · SURGICAL CUT"
          title="SPLIT THE TOLL"
          sub="East India Company in cardboard."
          rows={[
            { label: "3P Fees + Ads", value: "$240.8B", accent: true },
            { label: "Own 1P Store", value: "$269.3B" },
          ]}
          footer="AMZN FY2025 FORM 10-K NOTE 10"
          seed={7}
        />
      </Sequence>

      {/* Beat 4: cta (869..993) — B-roll -> Crimson */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep09/broll/broll_09_glass_skyline.mp4"
          kicker="TAP RELATED VIDEO"
          headline="3-PART DECREE"
          markerSub="Adam Smith's full surgical verdict."
          durationFrames={S4[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <CrimsonSlab
          eyebrow="TAP RELATED VIDEO"
          title="FULL 1776 AUDIT"
          sub="Economic history · Never advice"
          rows={[
            { label: "Logistics + AWS", value: "KEEP" },
            { label: "Marketplace Umpire", value: "SPLIT", accent: true },
          ]}
          footer="1776 WEALTH OF NATIONS × AMZN 10-K"
          seed={9}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE EP09 · SMITH × AMAZON" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
