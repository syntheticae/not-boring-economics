import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedNumberRoll } from "../../../components/nbe/AnimatedNumberRoll";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { LiveTicketDiorama } from "../../../components/nbe/LiveTicketDiorama";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerFlowDiagram, MarkerSplitBar, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { MultiAngleShotDirector } from "../../../components/nbe/MultiAngleShotDirector";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenNote, RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { ContrastPenTag, HeroMetricCard, SafeKicker, SourceBadge } from "../components/ep05Ui";
import { buildBeatSfx, getBeat, getEp05Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp05Chapter("ch05");
const B1 = getBeat(CH05, "float_intro");
const B2 = getBeat(CH05, "bs_numbers");
const B3 = getBeat(CH05, "q3_float_compare");

const S1 = sliceSubShots(B1, 145);
const S2 = sliceSubShots(B2, 145);
const S3 = sliceSubShots(B3, 145);

/** Exact sum of fullbleed & split B-roll <Sequence> durations in ch05 (B1: 102+102+92+125+75+98=594, B2: 92+100=192, B3: 102+113+89+95+102=501). */
export const brollDurationFrames = 1287;

/** Settled global frame for LiveTicketDiorama (mode="float_vault"): B2(916) + S2[3](289) + 84 = 1289. */
export const DIORAMA_FLOAT_STILL_FRAME = 1289;

/**
 * EP05 Chapter 5 — The $7.6B Time-Travel Float Bank (2737f / 91.23s).
 * Beats: float_intro, bs_numbers, q3_float_compare.
 */
export const Ep05Ch05FloatBank: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 10, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.28, durationFrames: 26 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B1.startFrame + S1[5].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B1.startFrame + S1[8].startFrame + 12, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.3, durationFrames: 28 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.32, durationFrames: 38 },
    { frame: B2.startFrame + S2[3].startFrame + 12, src: "audio/sfx/cinema_riser.wav", volume: 0.24, durationFrames: 42 },
    { frame: B3.startFrame + S3[1].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[4].startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.34, durationFrames: 18 },
    { frame: B3.startFrame + S3[5].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.36, durationFrames: 20 },
    { frame: B3.startFrame + S3[5].startFrame + 36, src: "audio/sfx/seismic_impact.wav", volume: 0.4, durationFrames: 28 },
    { frame: B3.startFrame + S3[6].startFrame + 10, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.38, durationFrames: 22 },
    { frame: B3.startFrame + S3[9].startFrame + 12, src: "audio/sfx/sub_drop.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[10].startFrame + 14, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.3, durationFrames: 18 },
    { frame: B3.startFrame + S3[11].startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.32, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 764, endFrame: 782, fadeFrames: 5 }, // Before "$150M interest income"
          { startFrame: B3.startFrame + 428, endFrame: B3.startFrame + 446, fadeFrames: 5 }, // Before "$7.60B float"
          { startFrame: B3.startFrame + 718, endFrame: B3.startFrame + 736, fadeFrames: 5 }, // Before "$457M equity"
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: float_intro (916f) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_10_cash_bills.mp4"
          mode="fullbleed"
          startFrom={10}
        >
          <SafeKicker label="CHAPTER 05 · THE $7.6B FLOAT BANK" />
          <ContrastPenTag text="Costco's cash trick — for concerts." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_02_phone_buy.mp4"
          mode="fullbleed"
          startFrom={10}
        >
          <SafeKicker label="TIME-TRAVEL BANKING" tone="red" />
          <ContrastPenTag text="You pay upfront. The band waits." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[2].durationFrames} entry="whip-left">
              <SafeKicker label="HOW CONCERT FLOAT WORKS" tone="ink" />
              <MarkerFlowDiagram
                title="Nine Months of Free Cash"
                subtitle="Same timing float as Costco memberships & airline tickets"
                layout="horizontal"
                nodes={[
                  { id: "nov", label: "NOV: FAN PAYS", sub: "Card charged today" },
                  { id: "hold", label: "9-MO FLOAT", sub: "Cash earns interest", isRed: true },
                  { id: "aug", label: "AUG: SHOWTIME", sub: "Artist settled" },
                ]}
                edges={[
                  { from: "nov", to: "hold", label: "Day 1", isRed: true },
                  { from: "hold", to: "aug", label: "9 mos later" },
                ]}
                startFrame={2}
                x={120}
                y={180}
                width={1680}
                height={660}
                seed={501}
              />
              <SourceBadge tag="MECHANISM" text="Revenue deferred until event takes place (ASC 606)" left={120} bottom={52} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        {/* broll_06_phone_hands.mp4 is 6.8s (204f); 10 + 92 = 102 <= 198 */}
        <SplitFootageDesk
          src="media/ep05/broll/broll_06_phone_hands.mp4"
          mode="fullbleed"
          startFrom={10}
        >
          <SafeKicker label="ADVANCE TICKET PURCHASES" />
          <ContrastPenTag text="November ticket → August stadium show." left={88} bottom={96} fontSize={50} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_02_phone_buy.mp4"
          mode="split"
          side="left"
          startFrom={60}
          kicker="TIMING GAP"
          markerNote="Cash in hand today."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="TICKET TIMELINE" tone="red" left={68} top={96} />
            <ThermalReceipt
              header="FLOAT CLOCK"
              subHeader="STADIUM TOUR EXAMPLE"
              items={[
                { label: "NOV 1 · CHECKOUT", price: "CHARGED", sublabel: "Card settles instantly" },
                { label: "DEC–JUL · BALANCE SHEET", price: "HELD", sublabel: "Earns bank interest income" },
                { label: "AUG 15 · SHOW NIGHT", price: "RECOGNIZED", sublabel: "Artist settlement & rev" },
              ]}
              footer="0% INTEREST PAID TO FANS"
              highlightIndex={1}
              highlightStartFrame={16}
              framesPerLine={8}
              x={88}
              y={210}
              width={740}
              rotationDeg={-1.0}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S1[5].durationFrames} entry="punch-zoom">
              <SafeKicker label="DEFERRED UNTIL SHOWTIME" tone="ink" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep05/concert_ticket_cutout.png"
                backgroundWord="9 MOS"
                backgroundWordColor={NBE_COLORS.red}
                cutoutWidth={520}
                rotationDeg={-5}
                startFrame={0}
              />
              <SourceBadge tag="TIMING" text="Advance cash sits on Live Nation's balance sheet" right={88} bottom={48} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_10_cash_bills.mp4"
          mode="fullbleed"
          startFrom={70}
        >
          <SafeKicker label="IDLE CASH EARNS INTEREST" tone="red" />
          <ContrastPenTag text="Sitting right on LYV's balance sheet." left={88} bottom={96} fontSize={52} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          mode="split"
          side="right"
          startFrom={25}
          kicker="FY2025 INTEREST"
          markerNote="Free yield on float."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="FY2025 FORM 10-K" tone="red" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 245 }}>
              <HeroMetricCard tag="INTEREST INCOME" sub="Earned on advance ticket & client cash" accent="red" width={780}>
                <RedPenWrap mode="underline" color="#FFFFFF" startFrame={14} durationFrames={14}>
                  $150M
                </RedPenWrap>
              </HeroMetricCard>
              <SourceBadge tag="FY25 10-K" text="FY2025 interest income · ~12% of $1.25B GAAP OI" left={0} top={340} />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S1[8].durationFrames} entry="drop-up">
            <SafeKicker label="FY2025 INTEREST INCOME" tone="red" top={96} />
            <div style={{ position: "absolute", left: 140, top: 270 }}>
              <HeroMetricCard tag="ADVANCE TICKET FLOAT YIELD" sub="Fiscal 2025 alone — before a band plays" accent="ink" width={780}>
                <RedPenWrap mode="circle" startFrame={14} durationFrames={14} padX={24} padY={12}>
                  <AnimatedNumberRoll from={0} to={150} decimals={0} prefix="$" suffix="M" startFrame={0} durationFrames={7} />
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <ThermalReceipt
              header="FLOAT YIELD PROOF"
              subHeader="LYV FY2025 FORM 10-K"
              items={[
                { label: "DEC 31 CASH BALANCE", price: "$7.09B", sublabel: "Includes client ticket cash" },
                { label: "DEFERRED REVENUE", price: "$4.46B", sublabel: "$4.0B future events" },
                { label: "CLIENT AP FLOAT", price: "$1.94B", sublabel: "Owed to venues & teams" },
                { label: "INTEREST INCOME", price: "$150.4M", sublabel: "1.75× Concerts GAAP OI!" },
              ]}
              footer="SOURCE: LYV FY25 10-K"
              highlightIndex={3}
              highlightStartFrame={6}
              printStartFrame={-18}
              framesPerLine={3}
              x={1060}
              y={195}
              width={700}
              rotationDeg={1.4}
            />
            <SourceBadge tag="FY25 10-K" text="Cash & cash equivalents: $7.09B (Dec 31, 2025)" left={140} bottom={56} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: bs_numbers (501f) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          mode="fullbleed"
          startFrom={60}
        >
          <SafeKicker label="AUDITED BALANCE SHEET · FY25 → Q3-26" />
          <ContrastPenTag text="Check the audited balance sheet." left={88} bottom={96} fontSize={54} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MultiAngleShotDirector durationFrames={S2[1].durationFrames} entry="desk-settle">
              <SafeKicker label="TWO ZERO-INTEREST FLOAT BUCKETS" tone="red" />
              <ThermalReceipt
                header="FY25 → Q3-26 FLOAT"
                subHeader="AUDITED BALANCE SHEET ($B)"
                items={[
                  { label: "FY25 DEFERRED REV", price: "$4.46B", sublabel: "$4.0B future events (+21% YoY)" },
                  { label: "FY25 CLIENT AP", price: "$1.94B", sublabel: "Owed to venues & teams" },
                  { label: "FY25 COMBINED FLOAT", price: "$6.40B", sublabel: "Dec 31, 2025 Form 10-K" },
                  { label: "Q3-26 DEFERRED + AP", price: "$7.60B", sublabel: "$4.41B def rev + $3.19B AP" },
                ]}
                footer="Q3 2026 10-Q · SEP 30, 2026"
                highlightIndex={3}
                highlightStartFrame={18}
                circleIndex={3}
                circleStartFrame={24}
                framesPerLine={7}
                x={140}
                y={175}
                width={840}
                rotationDeg={-1.0}
              />
              <div style={{ position: "absolute", left: 1080, top: 270 }}>
                <HeroMetricCard tag="CLIENT + FAN FLOAT GROWTH" sub="+$1.20B added in 9 months of 2026" accent="red" width={700}>
                  <RedPenWrap mode="underline" color="#FFFFFF" startFrame={16} durationFrames={14}>
                    $7.60B
                  </RedPenWrap>
                </HeroMetricCard>
                <RedPenNote text="Up 18.7% from year-end!" x={20} y={320} startFrame={24} fontSize={48} rotationDeg={-2} maxWidth={600} />
              </div>
              <SourceBadge tag="10-K / 10-Q" text="Dec 31, 2025 FY25 10-K & Sep 30, 2026 Q3-26 10-Q" right={88} bottom={48} />
            </MultiAngleShotDirector>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S2[2].durationFrames} entry="punch-zoom">
            <SafeKicker label="FUTURE EVENTS DEFERRED REV" tone="red" />
            <div style={{ position: "absolute", left: 500, top: 260 }}>
              <HeroMetricCard tag="FY2025 EVENT-RELATED DEFERRED" sub="Up 21% YoY — tickets already paid!" accent="light" width={920}>
                <RedPenWrap mode="circle" startFrame={12} durationFrames={14} padX={24} padY={10}>
                  $4.0B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <SourceBadge dark tag="FY25 10-K MD&A" text="Within $4.46B total deferred revenue (Dec 31, 2025)" left={500} bottom={72} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
          <div style={{ position: "absolute", left: 88, top: 148 }}>
            <LiveTicketDiorama
              mode="float_vault"
              width={1744}
              height={820}
              startFrame={0}
              sweepDurationFrames={S2[3].durationFrames}
            />
          </div>
          <SafeKicker label="BRIGHT STUDIO 3D · CUSTOMER FLOAT VAULT" tone="red" left={88} top={96} />
          <SourceBadge
            tag="Q3 2026 10-Q"
            text="Deferred Rev $4.41B + Client AP $3.19B = $7.60B vs Equity $0.46B"
            right={88}
            bottom={46}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_08_office_charts.mp4"
          mode="split"
          side="left"
          startFrom={20}
          kicker="CLIENT AP BUCKET"
          markerNote="Owed to venues & teams."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="ACCOUNTS PAYABLE, CLIENT" tone="red" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 240, display: "flex", flexDirection: "column", gap: 26 }}>
              <HeroMetricCard tag="FY2025 YEAR-END" sub="Dec 31, 2025 Form 10-K" accent="light" width={780}>
                $1.94B
              </HeroMetricCard>
              <HeroMetricCard tag="Q3 2026 JUMP (+64%)" sub="Sep 30, 2026 Form 10-Q" accent="red" width={780} startFrame={8}>
                <RedPenWrap mode="underline" color="#FFFFFF" startFrame={16} durationFrames={14}>
                  $3.19B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: q3_float_compare (1320f) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        {/* broll_06_phone_hands.mp4 is 6.8s (204f); 60 + 102 = 162 <= 198 */}
        <SplitFootageDesk
          src="media/ep05/broll/broll_06_phone_hands.mp4"
          mode="fullbleed"
          startFrom={60}
        >
          <SafeKicker label="SEP 30, 2026 · 133.6M FANS (9M26)" />
          <ContrastPenTag text="A booming summer pumped the float." left={88} bottom={96} fontSize={52} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[1].durationFrames} entry="drop-up">
            <SafeKicker label="COMBINED FLOAT TRAJECTORY" tone="red" />
            <MarkerChart
              title="Deferred Revenue + Client AP ($B)"
              subtitle="Audited Balance Sheets · FY2024 → FY2025 → Q3 2026"
              data={[
                { label: "FY2024", value: 5.58, displayValue: "$5.58B" },
                { label: "FY2025", value: 6.4, displayValue: "$6.40B" },
                { label: "Q3 2026", value: 7.6, displayValue: "$7.60B", isRed: true },
              ]}
              x={280}
              y={175}
              width={1360}
              height={680}
              seed={521}
            />
            <SourceBadge tag="10-K / 10-Q" text="+$2.02B (+36%) expansion since Dec 2024" left={280} bottom={52} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_09_accounting_desk.mp4"
          mode="split"
          side="right"
          startFrom={95}
          kicker="DEFERRED REVENUE"
          markerNote="Near record high."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="Q3 2026 FORM 10-Q" left={68} top={96} />
            <div style={{ position: "absolute", left: 68, top: 245 }}>
              <HeroMetricCard tag="TOTAL DEFERRED REVENUE" sub="Incl. $3.8B record Q3 event-related (+8% YoY)" accent="light" width={780}>
                $4.41B
              </HeroMetricCard>
              <SourceBadge tag="Q3 2026 10-Q" text="Filed Nov 5, 2026 · Sep 30 balance" left={0} top={340} />
            </div>
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_08_office_charts.mp4"
          mode="fullbleed"
          startFrom={105}
        >
          <SafeKicker label="CLIENT ACCOUNTS PAYABLE" tone="red" />
          <ContrastPenTag text="Client AP jumped to $3.19B!" left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[4].durationFrames} entry="desk-settle">
            <SafeKicker label="Q3 2026 COMBINED FLOAT" tone="red" />
            <ThermalReceipt
              header="FLOAT STACK"
              subHeader="SEP 30, 2026 // FORM 10-Q"
              items={[
                { label: "DEFERRED REVENUE", price: "$4.41B", sublabel: "Advance ticket sales" },
                { label: "CLIENT AP", price: "$3.19B", sublabel: "Held for venues & teams" },
                { label: "COMBINED FLOAT", price: "$7.60B", sublabel: "Interest-free funding" },
              ]}
              footer="BEFORE $1 OF LYV EQUITY"
              highlightIndex={2}
              highlightStartFrame={12}
              circleIndex={2}
              circleStartFrame={18}
              framesPerLine={7}
              x={160}
              y={195}
              width={780}
              rotationDeg={-1.5}
            />
            <ForensicStamp
              topLabel="SEP 30, 2026 10-Q"
              text="ZERO-INTEREST FLOAT"
              subLabel="CUSTOMER & CLIENT CASH"
              startFrame={16}
              x={1040}
              y={340}
              width={740}
              rotationDeg={4}
            />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <SafeKicker label="FLOAT VS. STOCKHOLDER EQUITY" tone="red" left={88} top={96} />
            <ComparisonScaleBoard
              leftEyebrow="Q3-26 DEFERRED + CLIENT AP"
              leftValue={7.6}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={2}
              leftSub="Interest-free fan & client cash"
              unitCount={80}
              unitShape="ticket"
              rightEyebrow="LYV STOCKHOLDER EQUITY"
              rightStat="$0.46B"
              rightSub="16.6× smaller than float!"
              rightCutoutSrc="media/ep05/concert_ticket_cutout.png"
              startFrame={0}
              slamFrame={34}
              x={88}
              y={148}
              width={1744}
              height={790}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="$7.603B ÷ $0.457B = 16.6× equity" right={88} bottom={42} />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <MultiAngleShotDirector durationFrames={S3[6].durationFrames} entry="punch-zoom">
            <SafeKicker label="HOW THIN IS ACTUAL EQUITY?" tone="red" />
            <div style={{ position: "absolute", left: 108, top: 270, display: "flex", gap: 64 }}>
              <HeroMetricCard tag="LYV STOCKHOLDER EQUITY" sub="Sep 30, 2026 · Q3 10-Q" accent="red" width={780}>
                <RedPenWrap mode="circle" color="#FFFFFF" startFrame={12} durationFrames={14} padX={18} padY={8}>
                  $457M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="LONG-TERM DEBT (INCL. CURR.)" sub="Sep 30, 2026 · 21.3× equity" accent="light" width={780} startFrame={6}>
                $9.75B
              </HeroMetricCard>
            </div>
            <SourceBadge dark tag="Q3 2026 10-Q" text="Debt rose from $6.44B (FY24) → $8.20B (FY25) → $9.75B (Q3-26)" left={108} bottom={56} />
          </MultiAngleShotDirector>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[7].durationFrames} entry="desk-settle">
            <SafeKicker label="BALANCE SHEET FUNDING RATIO" tone="ink" />
            <MarkerSplitBar
              title="Customer Float vs. Live Nation Equity"
              subtitle="Q3 2026 Form 10-Q · Total $8.06B combined bucket"
              segments={[
                { label: "Fan & Client Float · $7.60B (94.3%)", value: 7.603, displayValue: "94.3%", isRed: true },
                { label: "Equity", value: 0.457, displayValue: "5.7%", isRed: false },
              ]}
              startFrame={4}
              x={120}
              y={260}
              width={1680}
              height={390}
              seed={541}
            />
            <RedPenNote text="Equity is just $457M!" x={1320} y={660} startFrame={22} fontSize={48} rotationDeg={-2} maxWidth={480} />
            <SourceBadge tag="Q3 2026 10-Q" text="94.3% customer/client cash vs 5.7% stockholder equity" left={120} bottom={52} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_08_office_charts.mp4"
          mode="split"
          side="left"
          startFrom={130}
          kicker="DEBT LOAD"
          markerNote="$9.75B total debt."
        >
          <GraphPaperDesk drift={false} vignette={false}>
            <SafeKicker label="TOTAL DEBT CLIMB" left={68} top={96} />
            <MarkerChart
              title="Long-Term Debt ($B)"
              subtitle="Incl. current portion · FY24 → FY25 → Q3-26"
              data={[
                { label: "FY24", value: 6.44, displayValue: "$6.44B" },
                { label: "FY25", value: 8.2, displayValue: "$8.20B" },
                { label: "Q3-26", value: 9.75, displayValue: "$9.75B", isRed: true },
              ]}
              x={56}
              y={200}
              width={830}
              height={620}
              seed={555}
            />
          </GraphPaperDesk>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[9].startFrame} durationInFrames={S3[9].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[9].durationFrames} entry="punch-zoom">
            <SafeKicker label="HEADLINE CASH ILLUSION" tone="red" top={96} />
            <div style={{ position: "absolute", left: 130, top: 235 }}>
              <HeroMetricCard tag="CASH & CASH EQUIVALENTS · Q3 2026" sub="Before subtracting client cash & deferred events" accent="ink" width={780}>
                $8.26B
              </HeroMetricCard>
              <div
                style={{
                  marginTop: 34,
                  textAlign: "center",
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 64,
                  fontWeight: 700,
                  color: NBE_COLORS.ink,
                }}
              >
                <RedPenWrap mode="strike" startFrame={12} durationFrames={12} strokeWidth={8}>
                  ALL FREE TO SPEND?
                </RedPenWrap>
              </div>
            </div>
            <ThermalReceipt
              header="HEADLINE VS. FREE CASH"
              subHeader="Q3 2026 FORM 10-Q ($B)"
              items={[
                { label: "HEADLINE CASH", price: "$8.26B", sublabel: "Cash & cash equivalents" },
                { label: "CLIENT AP FLOAT", price: "-$3.19B", sublabel: "Owed to venues & teams" },
                { label: "DEFERRED REVENUE", price: "-$4.41B", sublabel: "Future events prepaid" },
                { label: "EXCESS CUSHION*", price: "$0.66B", sublabel: "*Illustrative net spread" },
              ]}
              footer="LYV WARNS: SUBTRACT CLIENT CASH"
              highlightIndex={3}
              highlightStartFrame={12}
              framesPerLine={4}
              x={1060}
              y={195}
              width={700}
              rotationDeg={-1.2}
            />
            <SourceBadge tag="Q3 2026 10-Q" text="Cash $8.257B includes ticketing client cash" left={130} bottom={56} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[10].startFrame} durationInFrames={S3[10].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[10].durationFrames} entry="drop-up">
            <SafeKicker label="FILING WARNING · AVAILABLE CASH" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="LIVE NATION · FY2025 FORM 10-K (MD&A)"
              filingMeta="Liquidity & Available Cash Definition"
              excerptLines={[
                {
                  text: "Live Nation distinguishes available cash by subtracting ticketing-related client cash,",
                  highlightPhrase: "subtracting ticketing-related client cash",
                  highlightColor: "red",
                  highlightFrame: 12,
                },
                {
                  text: "event-related deferred revenue, and artist payables from headline cash.",
                  highlightPhrase: "event-related deferred revenue",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="Don't mistake float for free cash!"
              x={190}
              y={210}
              width={1540}
              seed={561}
            />
            <SourceBadge tag="FY25 10-K" text="Summary of Form 10-K Liquidity & Free Cash definition" right={88} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[11].startFrame} durationInFrames={S3[11].durationFrames}>
        <GraphPaperDesk>
          <MultiAngleShotDirector durationFrames={S3[11].durationFrames} entry="desk-settle">
            <SafeKicker label="ILLUSTRATIVE CASH BRIDGE · Q3 2026" tone="ink" />
            <MarkerWaterfallChart
              title="Subtracting Client & Event Float ($B)"
              subtitle="Illustrative bridge from Q3-26 headline cash (excl. artist payables)"
              steps={[
                { label: "Headline Cash", delta: 8.26, displayValue: "$8.26B", kind: "start" },
                { label: "Event Def Rev", delta: -3.8, displayValue: "-$3.80B", kind: "negative" },
                { label: "Client AP", delta: -3.19, displayValue: "-$3.19B", kind: "negative" },
                { label: "Residual*", delta: 1.27, displayValue: "~$1.27B*", kind: "total", isRed: true },
              ]}
              startFrame={4}
              x={180}
              y={175}
              width={1560}
              height={680}
              seed={573}
            />
            <SourceBadge tag="ILLUSTRATIVE" text="*Before artist payables & debt; NOT printed 'available cash'" left={180} bottom={48} />
          </MultiAngleShotDirector>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[12].startFrame} durationInFrames={S3[12].durationFrames}>
        <SplitFootageDesk
          src="media/ep05/broll/broll_04_stadium_day.mp4"
          mode="fullbleed"
          startFrom={120}
        >
          <SafeKicker label="CASH FLOW DISCIPLINE" tone="red" />
          <ContrastPenTag text="Subtract the fans' money first." left={88} bottom={96} fontSize={54} tone="red" />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
