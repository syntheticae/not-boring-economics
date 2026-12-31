import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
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
import { antiFreezeMotion, DarkLedgerGrid, VerticalEvidenceStrip } from "../components/ep12Ui";
import { buildVerticalSfx, getEp12Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp12Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..275
const B2 = getVBeat(CLIP, "mechanism"); // 275..692
const B3 = getVBeat(CLIP, "audit"); // 692..1140

const S1 = sliceVSubShots(B1, 110); // [92, 92, 91]
const S2 = sliceVSubShots(B2, 110); // [105, 104, 104, 104]
const S3 = sliceVSubShots(B3, 110); // [90, 90, 90, 89, 89]

/** Exact sum of B-roll frames: 92 + 91 + 104 + 104 + 90 = 481f (42.2% of 1140f). */
export const brollDurationFrames = 481;

const InkSlab: React.FC<{
  eyebrow: string;
  title: string;
  sub: string;
  sourceRight: string;
  rows: Array<{ label: string; value: string; accent?: boolean }>;
  footer: string;
  seed?: number;
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 11 }) => {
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
}> = ({ eyebrow, title, sub, sourceRight, rows, footer, seed = 12 }) => {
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

export const Ep12Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/cinema_riser.wav", volume: 0.22, durationFrames: 30 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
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
        silenceDips={[{ startFrame: 668, endFrame: 684, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..275) — B-roll → Crimson → B-roll */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_11_phone_bid.mp4"
          kicker="UC BERKELEY HAAS AUDIT"
          headline="$2.04 FOR $1"
          markerSub="Real online auctions for literal cash."
          durationFrames={S1[0].durationFrames}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <CrimsonSlab
          eyebrow="LITERAL CASH PRIZES"
          title="204% PAID"
          sub="Across 2,000+ direct cash auctions."
          sourceRight="AUGENBLICK 2016"
          rows={[
            { label: "Cash Prize Value", value: "$1.00" },
            { label: "Average Revenue", value: "$2.04", accent: true },
          ]}
          footer="REVIEW OF ECONOMIC STUDIES 83(1)"
          seed={13}
        />
      </Sequence>
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_01_cash_fan.mp4"
          kicker="NO VALUATION EXCUSE"
          headline="PURE CASH"
          markerSub="Shoppers paid double for dollar bills."
          durationFrames={S1[2].durationFrames}
          brightness={1.18}
        />
      </Sequence>

      {/* Beat 2: mechanism (275..692) — Stat (Paper) → B-roll → Ink → B-roll */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <VerticalStatCard
            kicker="SWOOPO PENNY AUCTION FEE"
            bigNumber="75¢ / BID"
            unitLabel="Non-refundable fee — win or lose!"
            subNote="Item price ticks +1¢ and the timer resets"
            tickerText="75¢ PER CLICK · +1¢ TICK · NON-REFUNDABLE · "
            durationFrames={S2[0].durationFrames}
          />
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_02_dollar_calc.mp4"
          kicker="SUNK-COST ENGINE"
          headline="ONE MORE CLICK"
          markerSub="Already $20 deep — quitting locks the loss."
          durationFrames={S2[1].durationFrames}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <InkSlab
          eyebrow="ALL-PAY MECHANIC"
          title="CLOCK RESETS"
          sub="Every rival click forces another 75¢."
          sourceRight="SWOOPO DATA"
          rows={[
            { label: "Fee Per Click", value: "$0.75 (SUNK)", accent: true },
            { label: "Display Price Tick", value: "+$0.01" },
          ]}
          footer="COMMERCIAL DIGITAL DOLLAR AUCTION"
          seed={15}
        />
      </Sequence>
      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_10_analyst_desk.mp4"
          kicker="4 YEARS OF RAW DATA"
          headline="166,000 AUCTIONS"
          markerSub="Audited by UC Berkeley's Ned Augenblick."
          durationFrames={S2[3].durationFrames}
        />
      </Sequence>

      {/* Beat 3: audit (692..1140) — Paper (MarkerSplitBar) → Crimson → B-roll → Ink → Paper (VerticalStatCard) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MarkerSplitBar
              title="Cash Auctions: 204% Revenue"
              subtitle="AUGENBLICK (2016) · >2,000 CASH AUCTIONS"
              segments={[
                { label: "Prize Face", value: 100, displayValue: "100%" },
                { label: "Bidder Overpay", value: 104, displayValue: "+104%", isRed: true },
              ]}
              x={SAFE_9X16.left}
              y={430}
              width={SAFE_9X16.width}
              height={460}
              startFrame={-28}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <CrimsonSlab
          eyebrow="THEORY VS. REALITY"
          title=">50% MARGIN"
          sub="Rational equilibrium predicted 0% profit."
          sourceRight="REVIEW OF ECON."
          rows={[
            { label: "Theory Prediction", value: "0.0% Profit" },
            { label: "Audited Reality", value: ">50% Margin", accent: true },
          ]}
          footer="AUGENBLICK (2016) · 166,000 AUCTIONS"
          seed={17}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep12/broll/broll_04_gavel_contract.mp4"
          kicker="WHO WINS PENNY AUCTIONS?"
          headline="THE HOUSE"
          markerSub="Both winners and losers pay 75¢ per click."
          durationFrames={S3[2].durationFrames}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <InkSlab
          eyebrow="SMOKING GUN"
          title="204% ON CASH"
          sub="Proof sunk costs beat rational math live."
          sourceRight="UC BERKELEY"
          rows={[
            { label: "Cash Auctions Audited", value: ">2,000" },
            { label: "Revenue / Face Value", value: "204%", accent: true },
          ]}
          footer="REVIEW OF ECONOMIC STUDIES · 2016"
          seed={18}
        />
      </Sequence>
      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalStatCard
          kicker="NOT BORING ECONOMICS"
          bigNumber="204%"
          unitLabel="Paid for pure cash in online penny auctions"
          subNote="Follow for economics backed by receipts"
          tickerText="166,000 AUCTIONS · >50% MARGIN · 204% CASH · "
          durationFrames={S3[4].durationFrames}
        />
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
