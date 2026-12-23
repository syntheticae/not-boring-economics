import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerDonutChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenArrow, RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { ContrastPenTag, HeroMetricCard, SafeKicker, SourceBadge } from "../components/ep05Ui";
import { buildBeatSfx, getBeat, getEp05Chapter, sliceSubShots } from "./chapterHelpers";

const CH04 = getEp05Chapter("ch04");
const B1 = getBeat(CH04, "sponsor_reveal");
const B2 = getBeat(CH04, "ninety_five_pct");
const B3 = getBeat(CH04, "q3_2026_surge");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch04 (B1: 101+90+108+75+123=497, B2: 91+114+79+105=389, B3: 78+83+82+80+106=429). */
export const brollDurationFrames = 1315;

/** Shared continuous desk world (2600x1480) connecting Q3-26 Sponsorship receipt -> FY25 CapEx split bar -> PA speaker stamp. */
const CapexDeskWorld: React.FC<{
  receiptStart: number;
  splitStart: number;
  stampStart: number;
}> = ({ receiptStart, splitStart, stampStart }) => (
  <>
    {/* STATION 1: Q3 2026 Sponsorship Receipt */}
    <div style={{ position: "absolute", left: 160, top: 150, width: 700, height: 760 }}>
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: NBE_COLORS.red,
          marginBottom: 14,
        }}
      >
        STATION 01 · Q3 2026 FORM 10-Q
      </div>
      <ThermalReceipt
        header="SPONSORSHIP & ADS"
        subHeader="Q3 2026 // ENDED SEP 30, 2026"
        items={[
          { label: "QUARTERLY REVENUE", price: "$505.7M", sublabel: "+14% YoY (5.0% of total)" },
          { label: "GAAP OPERATING INCOME", price: "$325.8M", sublabel: "Profit kept after direct costs" },
          { label: "GAAP OI MARGIN", price: "64.4%", sublabel: "Up from 58.2% in FY2025" },
          { label: "ADJUSTED OI (AOI)", price: "$350.2M", sublabel: "69.3% AOI margin", muted: true },
        ]}
        footer="FILED NOV 5, 2026 · SEC EDGAR"
        printStartFrame={receiptStart}
        framesPerLine={7}
        highlightIndex={2}
        highlightStartFrame={receiptStart + 22}
        circleIndex={2}
        circleStartFrame={receiptStart + 28}
        x={0}
        y={42}
        width={620}
        rotationDeg={-1.4}
      />
    </div>

    <RedPenArrow
      x1={810}
      y1={510}
      x2={1010}
      y2={495}
      curveOffset={-36}
      startFrame={splitStart < 0 ? -999 : splitStart}
      seed={404}
    />
    <RedPenNote
      text="Now look where CapEx went!"
      x={805}
      y={400}
      startFrame={splitStart < 0 ? -999 : splitStart + 4}
      fontSize={38}
      rotationDeg={-3}
      maxWidth={260}
    />

    {/* STATION 2: FY25 CapEx Split Bar ($1.09B) */}
    <div style={{ position: "absolute", left: 1020, top: 240, width: 920, height: 520 }}>
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 2.2,
          color: NBE_COLORS.red,
          marginBottom: 14,
        }}
      >
        STATION 02 · FY2025 CAPEX ALLOCATION
      </div>
      <div
        style={{
          position: "relative",
          width: 900,
          height: 410,
          backgroundColor: NBE_COLORS.receipt,
          border: `3px solid ${NBE_COLORS.ink}`,
          boxShadow: "0 22px 46px rgba(17,17,17,0.14)",
          padding: "26px 28px",
        }}
      >
        <MarkerSplitBar
          title="$1.09B FY25 CapEx Split"
          subtitle="Excl. $21.2M corp/other · Total $1,086.4M (FY25 10-K)"
          segments={[
            { label: "Concerts 87%", value: 942.1, displayValue: "$942.1M", isRed: false },
            { label: "", value: 92.1, displayValue: "$92M", isRed: false },
            { label: "", value: 31.0, displayValue: "", isRed: true },
          ]}
          startFrame={splitStart}
          x={28}
          y={20}
          width={844}
          height={290}
          seed={421}
        />
        <div
          style={{
            position: "absolute",
            right: 34,
            bottom: 26,
            display: "flex",
            gap: 28,
            fontFamily: NBE_FONTS.mono,
            fontSize: 17,
            fontWeight: 700,
          }}
        >
          <span style={{ color: NBE_COLORS.ink }}>■ Ticketing: $92.1M (8.5%)</span>
          <span style={{ color: NBE_COLORS.red }}>■ Sponsorship: $31.0M (2.9%)</span>
        </div>
      </div>
    </div>

    {/* STATION 3: PA Speaker Cutout + 64.4% Stamp */}
    <div style={{ position: "absolute", left: 1900, top: 700, width: 620, height: 640 }}>
      <CutoutStage
        mode="z-depth-sandwich"
        cutoutSrc="media/ep05/pa_speaker_cutout.png"
        backgroundWord="64.4%"
        backgroundWordColor={NBE_COLORS.red}
        x={0}
        y={0}
        width={600}
        height={480}
        cutoutWidth={340}
        rotationDeg={-4}
        startFrame={stampStart < 0 ? -999 : stampStart - 6}
      />
      <ForensicStamp
        topLabel="Q3 2026 SPONSORSHIP"
        text="25× ROI ENGINE"
        subLabel="$31M FY25 CAPEX → $773.5M OI"
        startFrame={stampStart}
        x={20}
        y={420}
        width={560}
        rotationDeg={-3.5}
      />
    </div>
  </>
);

/**
 * EP05 Chapter 4 — Sponsorship & Advertising Goldmine (2742f / 91.4s).
 * Beats: sponsor_reveal, ninety_five_pct, q3_2026_surge.
 */
export const Ep05Ch04SponsorshipGold: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 20 },
    { frame: B1.startFrame + S1[5].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 16, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 28 },
    { frame: B1.startFrame + S1[6].startFrame + 6, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 28 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.36, durationFrames: 20 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 20 },
    { frame: B2.startFrame + S2[3].startFrame + 18, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[5].startFrame + 8, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 22 },
    { frame: B2.startFrame + S2[6].startFrame + 18, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 36 },
    { frame: B3.startFrame + S3[4].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.36, durationFrames: 26 },
    { frame: B3.startFrame + S3[8].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[10].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.36, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 594, endFrame: 612, fadeFrames: 5 }, // Before "58.2% margin"
          { startFrame: B2.startFrame + 449, endFrame: B2.startFrame + 467, fadeFrames: 5 }, // Before "19.6x"
          { startFrame: B3.startFrame + 466, endFrame: B3.startFrame + 484, fadeFrames: 5 }, // Before "64.4%"
          { startFrame: B3.startFrame + 988, endFrame: B3.startFrame + 1006, fadeFrames: 5 }, // Before "87% CapEx"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: sponsor_reveal (805f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_07_stadium_arch.mp4"
          mode="fullbleed"
          startFrom={10}
          brightness={1.08}
          contrast={1.08}
        >
          <SafeKicker label="CHAPTER 04 · SPONSORSHIP & ADS" />
          <ContrastPenTag text="Everyone stares at Ticketmaster. Wrong bar." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[1].durationFrames} entry="punch-zoom">
              <SafeKicker label="THE HIDDEN ENGINE · FY2025 10-K" tone="red" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep05/pa_speaker_cutout.png"
                backgroundWord="58.2%"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={470}
                rotationDeg={-5}
                startFrame={2}
              />
              <SourceBadge tag="FY25 10-K" text="Sponsorship & Advertising segment · 5.3% of revenue" right={88} bottom={48} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_05_live_band.mp4"
          mode="fullbleed"
          startFrom={12}
          brightness={1.18}
          contrast={1.08}
        >
          <SafeKicker label="SPONSORSHIP & ADVERTISING" tone="red" />
          <ContrastPenTag text="Pure brand rent on live crowds." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_04_stadium_day.mp4"
          mode="split"
          side="left"
          startFrom={15}
          kicker="SMALLEST REVENUE BAR"
          markerNote="Only 5.3% of sales."
          brightness={1.08}
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <div style={{ position: "absolute", left: 72, top: 240 }}>
              <HeroMetricCard tag="FY2025 SEGMENT REVENUE" sub="Barely 5.3% of $25.20B total" accent="light" width={780}>
                <RedPenWrap mode="underline" startFrame={14} durationFrames={14}>
                  <AnimatedNumberRoll from={0} to={1.33} decimals={2} prefix="$" suffix="B" startFrame={2} durationFrames={22} />
                </RedPenWrap>
              </HeroMetricCard>
              <SourceBadge tag="FY25 10-K" text="$1,329.2M Sponsorship & Advertising" left={0} top={340} />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_01_concert_crowd.mp4"
          mode="fullbleed"
          startFrom={20}
          brightness={1.14}
          contrast={1.08}
        >
          <SafeKicker label="WAIT FOR THE PROFIT LINE" tone="ink" />
          <ContrastPenTag text="Tiny revenue. Giant profit." left={88} bottom={96} fontSize={56} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="drop-up">
              <SafeKicker label="FY2025 GAAP OPERATING PROFIT" tone="red" />
              <div style={{ position: "absolute", left: 108, top: 270 }}>
                <HeroMetricCard tag="SPONSORSHIP & ADS · FY25 10-K" sub="$1.33B rev (5.3% of sales) → 58.2% GAAP OI" accent="red" width={760}>
                  <RedPenWrap mode="circle" color="#FFFFFF" startFrame={14} durationFrames={14} padX={20} padY={10}>
                    $773.5M
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <ThermalReceipt
                header="3-YEAR OI RAMP"
                subHeader="SPONSORSHIP GAAP ($M)"
                items={[
                  { label: "FY2023", price: "$592.8M", sublabel: "54.1% GAAP margin" },
                  { label: "FY2024", price: "$691.9M", sublabel: "57.9% GAAP margin" },
                  { label: "FY2025", price: "$773.5M", sublabel: "58.2% GAAP margin" },
                ]}
                footer="AUDITED FORM 10-K"
                circleIndex={2}
                circleStartFrame={20}
                framesPerLine={6}
                x={1060}
                y={195}
                width={650}
                rotationDeg={1.6}
              />
              <SourceBadge tag="FY25 10-K" text="GAAP Operating Income before corporate expenses" left={108} bottom={56} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S1[6].durationFrames} entry="punch-zoom">
            <SafeKicker label="GAAP OPERATING MARGIN" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep05/pa_speaker_cutout.png"
              backgroundWord="58.2%"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={430}
              rotationDeg={3}
              startFrame={0}
            />
            <SourceBadge dark tag="FY25 10-K" text="$773.5M GAAP OI ÷ $1,329.2M Rev = 58.2%" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_08_office_charts.mp4"
          mode="split"
          side="right"
          startFrom={15}
          kicker="GAAP VS. ADJUSTED"
          markerNote="Even higher on AOI."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="MANAGEMENT BASIS" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 205, display: "flex", flexDirection: "column", gap: 26 }}>
              <HeroMetricCard tag="GAAP OPERATING MARGIN" sub="$773.5M · audited SEC filing" accent="light" width={780}>
                58.2%
              </HeroMetricCard>
              <HeroMetricCard tag="ADJUSTED OI (AOI) MARGIN" sub="$845.2M · management non-GAAP" accent="ink" width={780} startFrame={8}>
                <RedPenWrap mode="circle" startFrame={18} durationFrames={14} padX={16} padY={8}>
                  63.6%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: ninety_five_pct (712f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_08_office_charts.mp4"
          mode="fullbleed"
          startFrom={45}
        >
          <SafeKicker label="TICKETING + SPONSORSHIP COMBINED" tone="light" />
          <ContrastPenTag text="Put both side by side. Pause." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="desk-settle">
              <SafeKicker label="ONLY 17.5% OF REVENUE" tone="red" />
              <MarkerSplitBar
                title="FY2025 Segment Revenue Share"
                subtitle="Ticketing + Sponsorship = $4.41B (17.5%) vs Concerts $20.86B (82.8%) · incl. intersegment"
                segments={[
                  { label: "Concerts · $20.86B (82.8%)", value: 20.86, displayValue: "82.8%", isRed: false },
                  { label: "TM + Spons · $4.41B", value: 4.41, displayValue: "17.5%", isRed: true },
                ]}
                startFrame={4}
                x={120}
                y={260}
                width={1680}
                height={390}
                seed={411}
              />
              <RedPenNote text="Small slice of sales..." x={1250} y={660} startFrame={22} fontSize={52} rotationDeg={-2} maxWidth={520} />
              <SourceBadge tag="FY25 10-K" text="Consolidated total $25.20B after $(69.7M) eliminations" left={120} bottom={52} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_07_stadium_arch.mp4"
          mode="split"
          side="right"
          startFrom={40}
          kicker="COMBINED PROFIT"
          markerNote="$1.67B GAAP OI."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="FY2025 SEGMENT OI" left={68} top={96} />
            <ThermalReceipt
              header="PROFIT STACK"
              subHeader="FY2025 GAAP OI (PRE-CORP)"
              items={[
                { label: "TICKETING (TM)", price: "$899.0M", sublabel: "29.2% GAAP margin" },
                { label: "SPONSORSHIP", price: "$773.5M", sublabel: "58.2% GAAP margin" },
                { label: "COMBINED TOTAL", price: "$1.67B", sublabel: "95.1% of segment profit" },
                { label: "CONCERTS (82.8% REV)", price: "$85.5M", sublabel: "0.4% GAAP margin", muted: true },
              ]}
              footer="SOURCE: FY2025 FORM 10-K"
              highlightIndex={2}
              highlightStartFrame={16}
              circleIndex={2}
              circleStartFrame={22}
              framesPerLine={6}
              x={88}
              y={185}
              width={740}
              rotationDeg={-1.0}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[3].durationFrames} entry="whip-left">
              <SafeKicker label="SEGMENT OPERATING INCOME · PRE-CORPORATE" tone="red" />
              <MarkerDonutChart
                title="Where 95.1% of Profit Lives"
                subtitle="FY2025 Form 10-K Segment GAAP OI ($1.76B total before corporate)"
                slices={[
                  { label: "Ticketing + Spons. ($899M + $773.5M)", value: 1672.5, displayValue: "$1.67B (95.1%)", isRed: true },
                  { label: "Concerts (82.8% of rev)", value: 85.5, displayValue: "$85.5M (4.9%)", isRed: false },
                ]}
                centerLabel="95.1%"
                centerSub="TM + SPONS"
                startFrame={4}
                x={120}
                y={185}
                width={1540}
                height={680}
                seed={431}
              />
              <RedPenNote text="Concerts barely breaks even!" x={1150} y={640} startFrame={24} fontSize={48} rotationDeg={-2.5} maxWidth={560} />
              <SourceBadge tag="FY25 10-K" text="$1,672.5M ÷ $1,758.1M segment OI before $474.7M corporate" left={120} bottom={48} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_05_live_band.mp4"
          mode="fullbleed"
          startFrom={50}
          brightness={1.18}
        >
          <SafeKicker label="19.6× PROFIT MULTIPLIER" tone="red" />
          <ContrastPenTag text="19.6× more operating profit than Concerts!" left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[5].durationFrames} entry="punch-zoom">
            <SafeKicker label="TM + SPONSORSHIP ÷ CONCERTS OI" tone="red" />
            <CutoutStage
              mode="stack-multiply"
              cutoutSrc="media/ep05/pa_speaker_cutout.png"
              stackCount={4}
              multiplierBadge="19.6×"
              cutoutWidth={440}
              x={88}
              y={190}
              width={1744}
              height={680}
              startFrame={0}
            />
            <SourceBadge dark tag="FY25 10-K" text="$1,672.5M ÷ $85.5M = 19.6× GAAP OI (TM alone = 10.5×)" right={88} bottom={52} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          mode="split"
          side="left"
          startFrom={10}
          kicker="PRE-CORPORATE AUDIT"
          markerNote="Concerts = the funnel."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="SEGMENT VERDICT" left={68} top={96} />
            <ForensicStamp
              topLabel="FY2025 FORM 10-K"
              text="95.1% OF PROFIT"
              subLabel="FROM 17.5% OF REVENUE"
              startFrame={8}
              x={110}
              y={310}
              width={720}
              rotationDeg={-4}
            />
            <SourceBadge tag="AUDITED" text="Before $474.7M corporate expenses" left={110} bottom={72} />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: q3_2026_surge (1225f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_04_stadium_day.mp4"
          mode="fullbleed"
          startFrom={15}
        >
          <SafeKicker label="Q3 2026 UPDATE · NOV 5 FORM 10-Q" />
          <ContrastPenTag text="In 2026, it accelerated even faster." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="drop-up">
            <SafeKicker label="Q3 2026 FORM 10-Q · FILED NOV 5" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="LIVE NATION ENTERTAINMENT · Q3 2026 FORM 10-Q"
              filingMeta="Period Ended September 30, 2026 · Sponsorship & Advertising"
              excerptLines={[
                {
                  text: "Sponsorship revenue rose 14% YoY to $505.7M in Q3 2026.",
                  highlightPhrase: "$505.7M",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "Segment GAAP operating income hit $325.8M — a 64.4% margin.",
                  highlightPhrase: "64.4% margin",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="69.3% on management AOI basis!"
              x={210}
              y={210}
              width={1500}
              seed={441}
            />
            <SourceBadge tag="SEC EDGAR" text="Accession 0001335258-26-000053" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* Seamless 3-Station DeskCameraCanvas continuous glide across S3[2], S3[3], S3[4] (all <= 142f!) */}
      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <DeskCameraCanvas
            worldWidth={2600}
            worldHeight={1480}
            keyframes={[
              { frame: 0, fx: 920, fy: 600, zoom: 0.72 },
              { frame: 36, fx: 500, fy: 530, zoom: 1.04 },
              { frame: S3[2].durationFrames, fx: 520, fy: 520, zoom: 1.06 },
            ]}
          >
            <CapexDeskWorld receiptStart={4} splitStart={160} stampStart={260} />
          </DeskCameraCanvas>
          <SafeKicker label="DESK GLIDE 1/3 · Q3 2026 MARGIN" tone="ink" />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2600}
          worldHeight={1480}
          keyframes={[
            { frame: 0, fx: 520, fy: 520, zoom: 1.06 },
            { frame: 40, fx: 1460, fy: 495, zoom: 1.02 },
            { frame: S3[3].durationFrames, fx: 1480, fy: 505, zoom: 1.04 },
          ]}
        >
          <CapexDeskWorld receiptStart={-999} splitStart={16} stampStart={220} />
        </DeskCameraCanvas>
        <SafeKicker label="DESK GLIDE 2/3 · FY25 CAPEX" tone="ink" />
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <DeskCameraCanvas
          worldWidth={2600}
          worldHeight={1480}
          keyframes={[
            { frame: 0, fx: 1480, fy: 505, zoom: 1.04 },
            { frame: 46, fx: 2180, fy: 960, zoom: 1.08 },
            { frame: 96, fx: 2160, fy: 950, zoom: 1.06 },
            { frame: S3[4].durationFrames, fx: 1320, fy: 740, zoom: 0.72 },
          ]}
        >
          <CapexDeskWorld receiptStart={-999} splitStart={-999} stampStart={20} />
        </DeskCameraCanvas>
        <SafeKicker label="DESK GLIDE 3/3 · 64.4% PAYOFF" tone="red" />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_07_stadium_arch.mp4"
          mode="fullbleed"
          startFrom={80}
        >
          <SafeKicker label="MONETIZING CAPTIVE ATTENTION" />
          <ContrastPenTag text="Cards · Beverages · Naming Rights · Signage" left={88} bottom={96} fontSize={48} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_05_live_band.mp4"
          mode="split"
          side="left"
          startFrom={95}
          brightness={1.18}
          kicker="RENT THE CROWD"
          markerNote="Zero extra stage risk."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="WHO PAYS PURE RENT?" tone="red" left={68} top={96} />
            <ThermalReceipt
              header="BRAND INVENTORY"
              subHeader="SOLD ON TOP OF LIVE TOURS"
              items={[
                { label: "CREDIT CARD PRESALES", price: "INCLUDED" },
                { label: "BEVERAGE POURING RIGHTS", price: "INCLUDED" },
                { label: "FESTIVAL NAMING RIGHTS", price: "INCLUDED" },
                { label: "ONSITE SIGNAGE & ADS", price: "INCLUDED" },
              ]}
              footer="159.2M FANS IN FY2025"
              highlightIndex={3}
              highlightStartFrame={12}
              framesPerLine={5}
              x={88}
              y={200}
              width={720}
              rotationDeg={-1.2}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[7].durationFrames} entry="punch-zoom">
            <SafeKicker label="CAPTIVE AUDIENCE FUNNEL" tone="red" />
            <div style={{ position: "absolute", left: 108, top: 270 }}>
              <HeroMetricCard tag="FY2025 CONCERT ATTENDANCE" sub="55,000 events · 460 venues worldwide" accent="red" width={780}>
                <AnimatedNumberRoll from={0} to={159.2} decimals={1} suffix="M" startFrame={2} durationFrames={22} />
              </HeroMetricCard>
            </div>
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep05/pa_speaker_cutout.png"
              backgroundWord="FANS"
              backgroundWordColor="rgba(255,255,255,0.16)"
              x={960}
              y={160}
              width={860}
              height={760}
              cutoutWidth={440}
              rotationDeg={5}
              startFrame={4}
            />
            <SourceBadge dark tag="FY25 10-K" text="159.17M fans · 133.6M in 9M 2026 alone" left={108} bottom={52} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S3[8].durationFrames} entry="desk-settle">
              <SafeKicker label="WHERE THE CAPITAL BUDGET FLOWS" tone="red" />
              <MarkerSplitBar
                title="FY2025 CapEx: $1.09B Total"
                subtitle="Excl. $21.2M corp/other · Total audited PP&E $1,086.4M"
                segments={[
                  { label: "Concerts · 87%", value: 942.1, displayValue: "$942.1M", isRed: false },
                  { label: "", value: 92.1, displayValue: "$92M", isRed: false },
                  { label: "", value: 31.0, displayValue: "", isRed: true },
                ]}
                startFrame={4}
                x={120}
                y={220}
                width={1680}
                height={380}
                seed={451}
              />
              <RedPenArrow x1={1640} y1={652} x2={1764} y2={498} curveOffset={26} startFrame={24} seed={455} />
              <div
                style={{
                  position: "absolute",
                  right: 120,
                  top: 660,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "16px 26px",
                  display: "flex",
                  gap: 44,
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: NBE_COLORS.ink }}>■ Ticketing: $92.1M (8.5%)</span>
                <span style={{ color: NBE_COLORS.red }}>■ Sponsorship: $31.0M (2.9%)</span>
              </div>
              <SourceBadge tag="FY25 10-K" text="87% of CapEx builds physical venues to feed the ad funnel" left={120} bottom={52} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_04_stadium_day.mp4"
          mode="fullbleed"
          startFrom={90}
        >
          <SafeKicker label="THE PHYSICAL FUNNEL" />
          <ContrastPenTag text="87% of CapEx builds venues." left={88} bottom={96} fontSize={56} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[10].durationFrames} entry="punch-zoom">
            <SafeKicker label="ONLY 2.9% OF CAPEX" tone="red" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep05/pa_speaker_cutout.png"
              backgroundWord="$31M"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={470}
              rotationDeg={-4}
              startFrame={0}
            />
            <SourceBadge tag="FY25 10-K" text="Sponsorship CapEx: $31.0M out of $1,086.4M" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[11].startFrame} durationInFrames={S3[11].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_08_office_charts.mp4"
          mode="split"
          side="right"
          startFrom={70}
          kicker="CAPITAL LIGHT"
          markerNote="25× CapEx in OI."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="THE ASYMMETRY" tone="red" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 245 }}>
              <HeroMetricCard tag="FY25 SPONSORSHIP GAAP OI" sub="On just $31.0M of segment CapEx" accent="red" width={780}>
                <RedPenWrap mode="circle" color="#FFFFFF" startFrame={14} durationFrames={14} padX={18} padY={10}>
                  $773.5M
                </RedPenWrap>
              </HeroMetricCard>
              <SourceBadge tag="FY25 10-K" text="CapEx incl. $21.2M corp/other = $1,086.4M" left={0} top={345} />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
