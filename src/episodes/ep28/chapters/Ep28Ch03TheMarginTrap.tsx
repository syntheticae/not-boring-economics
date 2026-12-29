import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerLineChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import { CheckoutLeakageLedgerBoard } from "../../../components/nbe/CheckoutLeakageLedgerBoard";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp28Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp28Chapter("ch03");
const B1 = getBeat(CH03, "b01_beck_shrink_audit"); // 0..534 (534f)
const B2 = getBeat(CH03, "b02_double_loss_gap"); // 534..1008 (474f)
const B3 = getBeat(CH03, "b03_razor_thin_margin"); // 1008..1438 (430f)
const B4 = getBeat(CH03, "b04_breakeven_wipeout"); // 1438..1943 (505f)

const S1 = sliceSubShots(B1, 136); // [134, 134, 133, 133]
const S2 = sliceSubShots(B2, 136); // [119, 119, 118, 118]
const S3 = sliceSubShots(B3, 146); // [144, 143, 143]
const S4 = sliceSubShots(B4, 136); // [127, 126, 126, 126]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02 or Ch04:
 * S1[0](134, broll_11_apples_produce) + S1[3](133, broll_12_produce_fresh)
 * + S2[3](118, broll_13_warehouse_forklift) + S3[0](144, broll_14_lumber_warehouse)
 * + S4[0](127, broll_15_mall_escalators)
 * = 656f (33.8% of 1943f).
 */
export const brollDurationFrames = 656;

export const Ep28Ch03TheMarginTrap: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 18, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_beck_shrink_audit (0..534) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_11_apples_produce.mp4"
          playbackRate={0.94}
          mode="fullbleed"
          kicker="CHAPTER 03 · HOW THIN GROCERY MARGINS FLIP INTO NET LOSS"
          badgeText="ECR RETAIL LOSS AUDIT"
          badgeSub="University of Leicester criminologist Adrian Beck audited billions in fixed self-checkout sales."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            label="ECR AUDIT"
            sublabel="+33% to +147% loss!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={118}
            seed={2834}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2835}>
            <SafeKicker label="ECR RETAIL LOSS · PROF. ADRIAN BECK (UNIV. OF LEICESTER)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="PROF. ADRIAN BECK · UNIVERSITY OF LEICESTER · ECR RETAIL LOSS"
              filingMeta="LANDMARK U.S. & EUROPEAN AUDIT · BILLIONS IN FIXED SELF-CHECKOUT SALES"
              excerptLines={[
                {
                  text: "Audited billions in fixed self-checkout sales directly against traditional staffed checkout stores across major U.S. and European retail chains.",
                  highlightPhrase: "billions in fixed self-checkout sales",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "The inventory gap shocked retail operators: fixed self-checkout lanes pushed store losses 33% to 147% higher.",
                  highlightPhrase: "33% to 147% higher",
                  highlightColor: "red",
                  highlightFrame: 18,
                },
              ]}
              marginNote="Fixed SCO losses jumped well past double!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "LEAD CRIMINOLOGIST", value: "PROF. ADRIAN BECK" },
                { label: "RESEARCH GROUP", value: "ECR RETAIL LOSS" },
                { label: "FIXED SCO SHRINK", value: "+33% TO +147% HIGHER", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2836}>
            <SafeKicker label="THE SHRINK MULTIPLIER · STAFFED BASELINE vs. FIXED KIOSKS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 182 }}>
              <StagedMarkerLineChart
                title="FIXED SELF-CHECKOUT LOSSES JUMP *+33% TO +147%*"
                subtitle="ECR Retail Loss indexed loss scale (Staffed Store Baseline = 100; unweighted fixed SCO formats climb past 2x)"
                surface="ink"
                framed={false}
                width={1744}
                height={540}
                maxValue={275}
                series={[
                  {
                    name: "Staffed Lane Baseline (100)",
                    isRed: false,
                    revealStartFrame: -14,
                    revealDurationFrames: 24,
                    points: [
                      { label: "Staffed", value: 100, displayValue: "1.0x" },
                      { label: "Low SCO", value: 100, displayValue: "1.0x" },
                      { label: "Mid SCO", value: 100, displayValue: "1.0x" },
                      { label: "Peak SCO", value: 100, displayValue: "1.0x" },
                    ],
                  },
                  {
                    name: "Fixed SCO Loss Index",
                    isRed: true,
                    revealStartFrame: 4,
                    revealDurationFrames: 26,
                    points: [
                      { label: "Staffed", value: 100, displayValue: "Baseline" },
                      { label: "Low SCO", value: 133, displayValue: "+33%" },
                      { label: "Mid SCO", value: 200, displayValue: "2.0x" },
                      { label: "Peak SCO", value: 247, displayValue: "+147%" },
                    ],
                  },
                ]}
                calloutText="UNWEIGHTED SELF-CHECKOUT LOSSES RAN WELL PAST DOUBLE"
                calloutFrame={16}
                seed={2836}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "STAFFED STORE BASELINE", value: "1.0X INDEX" },
                { label: "LOW-END FIXED SCO", value: "+33% HIGHER LOSS" },
                { label: "HIGH-END FIXED SCO", value: "+147% (2.47X LOSS)", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_12_produce_fresh.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="WITHOUT WEIGHT SCALES · LOSSES RAN WELL PAST DOUBLE"
          badgeText="2X+ INVENTORY LEAK"
          badgeSub="Without strict bagging weight scales, store inventory losses surged past double staffed lanes."
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={220}
            width={960}
            height={340}
            label="NO STRICT WEIGHT SCALE → WELL PAST 2X LOSS"
            startFrame={10}
            durationFrames={112}
            seed={2837}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_double_loss_gap (534..1008) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2838}>
              <SafeKicker label="THE DOUBLE-LOSS GAP · NRF 1.6% AVG vs. ~4.0% HIGH-SCO" tone="red" />
              <MarkerLineChart
                title="HIGH-SCO FORMATS HIT *~4.0%* vs. 1.6% U.S. AVG"
                subtitle="Inventory shrink (% of sales): National Retail Federation U.S. average (1.6%) vs. heavy SCO grocery formats (~4.0%)"
                surface="ink"
                fillGapBetweenFirstTwo
                series={[
                  {
                    name: "High-SCO Format Loss (~4.0%)",
                    isRed: true,
                    points: [
                      { label: "Staffed", value: 1.6, displayValue: "1.6%" },
                      { label: "30% SCO", value: 2.4, displayValue: "2.4%" },
                      { label: "50% SCO", value: 3.2, displayValue: "3.2%" },
                      { label: "Heavy SCO", value: 4.0, displayValue: "~4.0%" },
                    ],
                  },
                  {
                    name: "NRF U.S. Retail Avg (1.6%)",
                    isRed: false,
                    points: [
                      { label: "Staffed", value: 1.6, displayValue: "1.6%" },
                      { label: "30% SCO", value: 1.6, displayValue: "1.6%" },
                      { label: "50% SCO", value: 1.6, displayValue: "1.6%" },
                      { label: "Heavy SCO", value: 1.6, displayValue: "1.6%" },
                    ],
                  },
                ]}
                annotation={{ pointIndex: 3, seriesIndex: 0, text: "2.5x U.S. Avg!" }}
                startFrame={-6}
                x={88}
                y={172}
                width={1744}
                height={616}
                seed={2838}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                items={[
                  { label: "NRF U.S. RETAIL AVG", value: "1.6% OF SALES" },
                  { label: "HEAVY SCO GROCERY", value: "~4.0% OF SALES", accent: true },
                  { label: "UNCOVERED GAP", value: "+2.4 PTS LEAKAGE", accent: true },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2839}>
            <SafeKicker label="NRF NRSS vs. ECR AUDIT · SMALL ON A SLIDE, FATAL IN GROCERY" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="NRF U.S. RETAIL AVERAGE"
              leftValue={1.6}
              leftDecimals={1}
              leftSuffix="%"
              leftSub="National Retail Federation industry average inventory shrink across U.S. stores"
              unitCount={16}
              unitShape="box"
              rightEyebrow="HEAVY SELF-CHECKOUT FORMATS"
              rightStat="~4.0%"
              rightSub="2.5x the U.S. average — a gap that wrecks a supermarket income statement!"
              rightCutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              startFrame={0}
              slamFrame={12}
              x={88}
              y={184}
              width={1744}
              height={632}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "NRF BASELINE", value: "1.6% SHRINK" },
                { label: "HIGH-SCO FORMATS", value: "~4.0% SHRINK", accent: true },
                { label: "P&L IMPACT", value: "WIPES OUT NET PROFIT", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2840}>
            <SafeKicker label="INCOME STATEMENT SHOCK · WHY 2.4 POINTS IS FATAL" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="SHRINK JUMP ON HEAVY SCO FORMATS"
                fromValue="1.6% US AVG"
                toValue="~4.0% LOSS"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={74}
              />
              <HeroMetricCard
                tag="SMALL ON A SLIDE"
                sub="Devastating inside a 2% margin store!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  2.5X AVG
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "NRF RETAIL BENCHMARK", value: "1.6% OF SALES" },
                { label: "HEAVY SELF-CHECKOUT", value: "~4.0% OF SALES", accent: true },
                { label: "SUPERMARKET NET MARGIN", value: "ONLY ~2.0% (FMI)", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_13_warehouse_forklift.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="WAREHOUSE-TO-AISLE ECONOMICS · EVERY MISSING BOX HURTS"
          badgeText="WRECKS THE INCOME STATEMENT"
          badgeSub="That shrink gap looks small on a slide — until you measure it against a grocery store's thin net margin."
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="SHRINK % OF SALES"
            unitLabel="NRF vs. ECR"
            bars={[
              { label: "NRF U.S. Retail Avg", value: 1.6, displayValue: "1.6%" },
              { label: "High-SCO Format Loss", value: 4.0, displayValue: "~4.0%", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={112}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_razor_thin_margin (1008..1438) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_14_lumber_warehouse.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="NOT SOFTWARE GIANTS · FMI FOOD RETAILING SPEAKS"
          badgeText="BARELY 2 PENNIES PER $1"
          badgeSub="American grocers averaged roughly 2% in after-tax net profit margins — zero cushion for missing food."
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="~2% NET MARGIN"
            sublabel="2 pennies per $1!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={124}
            seed={2841}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2842}>
              <SafeKicker label="THE $100 BASKET BRIDGE · ZERO CUSHION FOR MISSING FOOD" tone="red" />
              <MarkerWaterfallChart
                title="HOW *$2* OF EXTRA SHRINK WIPES OUT A $100 BASKET"
                subtitle="Illustrative supermarket unit economics (FMI ~2% after-tax net margin): $100 basket → $0 store profit"
                steps={[
                  { label: "Basket Sales", delta: 100, displayValue: "$100", kind: "start" },
                  { label: "Wholesale COGS", delta: -74, displayValue: "-$74", kind: "negative" },
                  { label: "Store Ops", delta: -24, displayValue: "-$24", kind: "negative" },
                  { label: "Net Margin", delta: 2, displayValue: "$2", kind: "total" },
                  { label: "Extra Shrink", delta: -2, displayValue: "-$2", kind: "negative", isRed: true },
                  { label: "Final Net", delta: 0, displayValue: "$0", kind: "total", isRed: true },
                ]}
                surface="cream"
                x={88}
                y={172}
                width={1744}
                height={620}
                startFrame={-8}
                seed={2842}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/banana_bunch_cutout.png"
                items={[
                  { label: "SUPPLIER + OPS COST", value: "$98 OF EVERY $100" },
                  { label: "GROCER KEEPS (FMI)", value: "ONLY ~$2 (~2% NET)" },
                  { label: "EXTRA SCO SHRINK", value: "-$2 → $0 PROFIT", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2843}>
            <SafeKicker label="FMI FOOD RETAILING SPEAKS · PENNIES ON THE DOLLAR" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 204,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard
                tag="AVG GROCERY NET MARGIN"
                sub="Barely two pennies on every dollar!"
                accent="light"
                width={510}
              >
                ~2.0%
              </HeroMetricCard>
              <HeroMetricCard
                tag="COSTS PAID UPFRONT"
                sub="Suppliers, freight, rent & power!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  98¢ / $1
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="CUSHION FOR MISSING FOOD"
                sub="One bad leak wipes out the cart!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  ZERO
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="GROCERY vs. SOFTWARE ECONOMICS"
              caption="Software giants can shrug off 2% friction — supermarkets keep ~$0.02 per dollar, so missing groceries drain profit immediately."
              left={88}
              bottom={80}
              width={1180}
            />
            <SourceBadge
              tag="FMI SPEAKS"
              text="U.S. Supermarket After-Tax Net Profit Margin (~1.6%–2.1%)"
              right={88}
              bottom={80}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_breakeven_wipeout (1438..1943) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_15_mall_escalators.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="THE $8 MILLION POD STRESS TEST · WAGE WIN vs. SHRINK DRAIN"
          badgeText="$8M / YR BUSY KIOSK POD"
          badgeSub="On a busy self-checkout pod moving $8 million a year in groceries, losing an extra 1.5% drains $120,000."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="$8M/YR POD P&L FLIP"
            unitLabel="ANNUAL USD"
            bars={[
              { label: "3-FTE Base Wages Saved", value: 98.64, displayValue: "+$98,640" },
              { label: "Extra 1.5% Shrink Drain", value: 120.0, displayValue: "-$120,000", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={120}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* INNOVATION BET: CheckoutLeakageLedgerBoard wrapped in <MotionHold> on surface="cream" */}
      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2844}>
              <SafeKicker label="THE $8M POD BREAK-EVEN AUDIT · PAYROLL WIN vs. SHRINK LEAK" tone="red" />
              <div style={{ position: "absolute", left: 150, top: 186 }}>
                <CheckoutLeakageLedgerBoard
                  width={1620}
                  startFrame={-12}
                  stampFrame={18}
                />
              </div>
              <SourceBadge
                tag="ECR + BLS + FMI"
                text="$8M/yr 4-kiosk pod: +$98,640 base wages cut vs. -$120,000 extra 1.5% shrink"
                right={150}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2845}>
            <SafeKicker label="$8M POD ANNUAL RECEIPT · PAYROLL WIN EVAPORATES OVERNIGHT" tone="red" />
            <ThermalReceipt
              header="$8M POD ANNUAL P&L AUDIT"
              subHeader="4-KIOSK BANK · BEFORE CAPEX & AI CAMERAS"
              items={[
                { label: "Annual Pod Volume", price: "$8,000,000", sublabel: "Busy supermarket bank" },
                { label: "Base Wage Savings", price: "+$98,640", sublabel: "3 cashiers cut (BLS)" },
                { label: "Extra 1.5% Shrink", price: "-$120,000", sublabel: "Unscanned food drain" },
                { label: "Net Annual Balance", price: "-$21,360", sublabel: "Straight into the red!" },
              ]}
              footer="ENTIRE PAYROLL WIN EVAPORATES BEFORE HARDWARE COSTS"
              circleIndex={2}
              circleStartFrame={14}
              x={104}
              y={184}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard
                tag="EXTRA 1.5% SHRINK ON $8M"
                sub="Drains $120K/yr — erasing all wage gains!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                  -$120,000
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep28/cutouts/barcode_scanner_cutout.png"
              tag="FLIPPED STRAIGHT INTO THE RED"
              caption="+$98,640 saved in cashier base pay minus -$120,000 in extra shrink leaves -$21,360/yr — before $125K pod CapEx."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="ECR + BLS AUDIT"
              text="$8M × 1.5% Extra Shrink = -$120,000 vs. +$98,640 Base Payroll Cut"
              right={88}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2846}>
            <SafeKicker label="THE MARGIN TRAP VERDICT · STRAIGHT INTO THE RED" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 248 }}>
              <SplitFlapCounterNBE
                label="$8M/YR SELF-CHECKOUT POD BALANCE"
                fromValue="+$98,640 WIN"
                toValue="-$21,360 RED"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={72}
              />
            </div>
            <ForensicStamp
              topLabel="$8M POD BREAK-EVEN AUDIT"
              text="INTO THE RED"
              subLabel="PAYROLL SAVINGS WIPED OUT"
              startFrame={10}
              x={1020}
              y={248}
              width={810}
              rotationDeg={-3}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "3-FTE BASE WAGE WIN", value: "+$98,640 / YR" },
                { label: "EXTRA 1.5% SHRINK", value: "-$120,000 / YR", accent: true },
                { label: "NEXT QUESTION (CH04)", value: "WHO CAUSES THE LEAK?", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
