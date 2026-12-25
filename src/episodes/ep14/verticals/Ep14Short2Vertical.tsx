import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep14Ui";
import { buildVerticalSfx, getEp14Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp14Vertical("short2");
const B1 = getVBeat(CLIP, "hook"); // 0..355 (355f)
const B2 = getVBeat(CLIP, "tax_mirage"); // 355..869 (514f)
const B3 = getVBeat(CLIP, "cash_truth"); // 869..1134 (265f)

const S1 = sliceVSubShots(B1, 105); // 4 shots: [89, 89, 89, 88]
const S2 = sliceVSubShots(B2, 105); // 5 shots: [103, 103, 103, 103, 102]
const S3 = sliceVSubShots(B3, 105); // 3 shots: [89, 88, 88]

/**
 * 5 unique daylight B-roll shots, 0 repeats, < 4.0s per cut:
 * S1[0](89, broll_13_laptop_hands) + S1[2](89, broll_08_downtown_towers)
 * + S2[1](103, broll_07_one_dollar_macro) + S2[4](102, broll_11_scenic_drive)
 * + S3[1](88, broll_03_aerial_interstate) = 471f (41.5% of 1134f).
 */
export const brollDurationFrames = 471;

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
        <div
          style={{
            display: "inline-block",
            backgroundColor: isRed ? NBE_COLORS.ink : NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 2,
            padding: "8px 18px",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 98, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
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

export const Ep14Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.3, durationFrames: 20 },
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
        silenceDips={[{ startFrame: 853, endFrame: 869, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..355) — B-roll -> Crimson -> B-roll -> Ink */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_13_laptop_hands.mp4"
          kicker="UBER Q3 2026 FORM 10-Q"
          headline="-92% NET DROP?"
          markerSub="$6.63B down to $512M on headlines."
          durationFrames={S1[0].durationFrames}
          brightness={1.06}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="HEADLINE WHIPLASH"
          title="-92% NET PROFIT"
          sub="$6.63B → $512M in Q3 2026 GAAP net income!"
          sourceRight="Q3 '26 10-Q"
          rows={[
            { label: "Q3 2025 Net Income", value: "$6,626M" },
            { label: "Q3 2026 Net Income", value: "$512M (-92%)", accent: true },
          ]}
          footer="YET RIDERS BOOKED $59.8B IN 90 DAYS!"
          seed={21}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_08_downtown_towers.mp4"
          kicker="SAME EXACT QUARTER"
          headline="+30% REAL EBIT"
          markerSub="How can both numbers be true at once?"
          durationFrames={S1[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <VerticalSlab
          bg="ink"
          eyebrow="REAL OPERATING PROFIT"
          title="+30% SURGE"
          sub="Operating profit climbed $1.11B → $1.45B!"
          sourceRight="9M +39%"
          rows={[
            { label: "Q3 2025 Operating Profit", value: "$1,113M" },
            { label: "Q3 2026 Operating Profit", value: "$1,447M (+30%)", accent: true },
          ]}
          footer="OPEN UBER'S FY2025 FORM 10-K NOTE 13"
          seed={22}
        />
      </Sequence>

      {/* Beat 2: tax_mirage (355..869) — Paper Chart -> B-roll -> Paper Reconciler -> Crimson -> B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <GraphPaperDesk>
          <MarkerChart
            title="FY2025 Operating vs Net Profit ($B)"
            subtitle="UBER FORM 10-K · -$4.35B NEGATIVE TAX BILL"
            data={[
              { label: "Operating", value: 5.57, displayValue: "$5.57B" },
              { label: "Pre-Tax", value: 5.8, displayValue: "$5.80B" },
              { label: "GAAP Net", value: 10.05, displayValue: "$10.05B", isRed: true },
            ]}
            x={SAFE_9X16.left + 16}
            y={430}
            width={SAFE_9X16.width - 32}
            height={740}
            startFrame={-28}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_07_one_dollar_macro.mp4"
          kicker="NEGATIVE TAX BILL"
          headline="+$4.35B BOOST"
          markerSub="Net profit finished higher than pre-tax profit!"
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <div style={{ position: "absolute", left: SAFE_9X16.left + 20, top: 380 }}>
              <PaperVsCashReconciler
                compact
                filingTag="UBER FY2025 FORM 10-K · NOTE 13"
                leftTitle="PAPER GAAP NET"
                leftSubtitle="NETHERLANDS TAX SHIELD"
                leftRows={[
                  { label: "Operating Profit", value: "$5.57B", tone: "ink" },
                  { label: "Tax Shield Unlock", value: "+$4.35B", tone: "strike" },
                ]}
                leftTotalLabel="REPORTED NET"
                leftTotalValue="$10.05B"
                bridgeLabel="CASH"
                rightTitle="REAL CASH FLOW"
                rightSubtitle="CASH TAXES ONLY $345M"
                rightRows={[
                  { label: "Operating Cash", value: "$10.10B", tone: "ink", highlight: true },
                  { label: "Equipment CapEx", value: "-$0.34B", tone: "red" },
                ]}
                rightTotalLabel="FREE CASH FLOW"
                rightTotalValue="$9.76B"
                stampLabel="PAPER TAX BOOST"
                footerCaption="$5.0B Netherlands deferred-tax allowance release inflated FY25 net income."
                startFrame={-20}
                stampFrame={10}
              />
            </div>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalSlab
          bg="red"
          eyebrow="NETHERLANDS SHIELD"
          title="$5.0B UNLOCKED"
          sub="Old startup losses turned into a one-time boost!"
          sourceRight="$345M CASH"
          rows={[
            { label: "Netherlands Allowance", value: "+$5.00B", accent: true },
            { label: "Actual Cash Taxes Paid", value: "$345M", accent: true },
          ]}
          footer="YOU CAN ONLY UNLOCK THE TAX VAULT ONCE"
          seed={24}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_11_scenic_drive.mp4"
          kicker="2026 SNAP-BACK"
          headline="ONE-TIME LAP"
          markerSub="Paper net income fell while real cash climbed."
          durationFrames={S2[4].durationFrames}
        />
      </Sequence>

      {/* Beat 3: cash_truth (869..1134) — Paper Chart -> B-roll -> Paper Stamp */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerChart
              title="Q3 '26 Paper Drop vs 9M Free Cash ($B)"
              subtitle="UBER Q3 2026 FORM 10-Q · REAL CASH SURGED"
              data={[
                { label: "Q3 Net", value: 0.51, displayValue: "$0.51B" },
                { label: "9M EBIT", value: 5.26, displayValue: "$5.26B", isRed: true },
                { label: "9M FCF", value: 7.61, displayValue: "$7.61B", isRed: true },
              ]}
              x={SAFE_9X16.left + 16}
              y={430}
              width={SAFE_9X16.width - 32}
              height={740}
              startFrame={-28}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep14/broll/broll_03_aerial_interstate.mp4"
          kicker="9M 2026 CASH FLOW"
          headline="$7.6B FREE CASH"
          markerSub="Always read the cash flow sheet — not headlines!"
          durationFrames={S3[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <ForensicStamp
            topLabel="FORENSIC VERDICT"
            text="CASH > HEADLINES"
            subLabel="$7.61B 9M FCF · Never financial advice"
            x={SAFE_9X16.left + 86}
            y={580}
            width={660}
            startFrame={4}
            rotationDeg={-3}
          />
        </GraphPaperDesk>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
