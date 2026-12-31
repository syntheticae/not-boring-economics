import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerDonutChart,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp31Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH02 = getEp31Chapter("ch02");
const B1 = getBeat(CH02, "b01_markup_vs_margin"); // 0..529 (529f)
const B2 = getBeat(CH02, "b02_gross_illusion"); // 529..1051 (522f)
const B3 = getBeat(CH02, "b03_invisible_shrinkage"); // 1051..1684 (633f)
const B4 = getBeat(CH02, "b04_effective_cogs_floor"); // 1684..2206 (522f)

function sliceWithBroll(beat: BeatSpec, brollFrames: number, brollFirst = true, maxGraphicLen = 130) {
  const graphics = sliceSubShots(
    { ...beat, durationFrames: beat.durationFrames - brollFrames },
    maxGraphicLen,
  );
  if (brollFirst) {
    return [
      { id: `${beat.id}_broll`, startFrame: 0, durationFrames: brollFrames },
      ...graphics.map((s) => ({ ...s, startFrame: s.startFrame + brollFrames })),
    ];
  }
  const offset = beat.durationFrames - brollFrames;
  return [
    ...graphics,
    { id: `${beat.id}_broll`, startFrame: offset, durationFrames: brollFrames },
  ];
}

const S1 = sliceWithBroll(B1, 162, false, 130); // [123, 122, 122, 162 (broll_03)]
const S2 = sliceWithBroll(B2, 160, false, 125); // [121, 121, 120, 160 (broll_15)]
const S3 = sliceWithBroll(B3, 162, true, 125); // [162 (broll_09), 118, 118, 118, 117]
const S4 = sliceWithBroll(B4, 162, false, 125); // [120, 120, 120, 162 (broll_10)]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch01 or Ch03:
 * S1[3](162, broll_03_draft_beer_mug) + S2[3](160, broll_15_ledger_review)
 * + S3[0](162, broll_09_counting_bills) + S4[3](162, broll_10_cash_register_count)
 * = 646f (29.3% of 2206f).
 */
export const brollDurationFrames = 646;

export const Ep31Ch02PourCostIllusion: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 4, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_markup_vs_margin (0..529) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3120}>
            <SafeKicker label="MARKUP vs. MARGIN · THE MATH THAT FOOLS EVERY OUTSIDER" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="400% MARKUP = 5× WHOLESALE"
              leftValue={400}
              leftSuffix="%"
              leftDecimals={0}
              leftSub="($16.00 - $3.20) / $3.20 = 400% markup over wholesale bottle cost"
              unitCount={40}
              unitShape="coin"
              rightEyebrow="80% GROSS MARGIN"
              rightStat="$12.80"
              rightSub="Before any operating bill lands on the desk!"
              rightCutoutSrc="media/ep31/cocktail_glass_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={182}
              width={1744}
              height={610}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep31/liquor_bottle_cutout.png"
              items={[
                { label: "MARKUP RATIO", value: "5.0× COST (400%)" },
                { label: "TARGET POUR COST", value: "20.0% ($3.20 / $16)" },
                { label: "GROSS MARGIN", value: "80.0% ($12.80)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3121}>
            <SafeKicker label="COCKTAILS & DRAFT BEER · SAME 5× WHOLESALE SPREAD" tone="ink" />
            <ThermalReceipt
              header="POUR-COST AUDIT"
              subHeader="RCI HOSPITALITY 10-K (15%–19%) · BAR BENCHMARK"
              items={[
                { label: "$16 Cocktail · $3.20 Pour", price: "400% MKP", sublabel: "20.0% pour → 80.0% gross" },
                { label: "$8 Draft Pint · $1.60 Pour", price: "400% MKP", sublabel: "20.0% pour → 80.0% gross" },
                { label: "4× Pricing (25% Pour)", price: "300% MKP", sublabel: "75.0% gross margin" },
                { label: "Operating Bills Paid So Far", price: "$0.00", sublabel: "Zero labor, rent, or swipes" },
              ]}
              footer="GROSS MARGIN IS NOT TAKE-HOME PROFIT"
              circleIndex={0}
              circleStartFrame={10}
              x={88}
              y={176}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 820, top: 204 }}>
              <HeroMetricCard tag="TARGET POUR BAND" sub="18%–22% industry standard!" accent="ink" width={500}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  20.0%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div style={{ position: "absolute", left: 1352, top: 204 }}>
              <HeroMetricCard tag="GROSS BEFORE OPEX" sub="Looks effortless on paper!" accent="red" width={480}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  80.0%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep31/cocktail_glass_cutout.png"
              tag="DRAFT BEER LOOKS JUST AS LUCRATIVE"
              caption="An $8 draft pint poured at $1.60 wholesale carries the exact same 400% markup and 80% gross margin."
              right={88}
              bottom={132}
              width={1012}
            />
            <SourceBadge
              tag="TRACK 2 BENCHMARK"
              text="Toast POS · Sculpture Hospitality · RCI Hospitality 10-K"
              right={88}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3122}>
            <SafeKicker label="THE GROSS SPREAD · BEFORE OPERATING BILLS ARRIVE" tone="red" />
            <MarkerSplitBar
              title="THEORETICAL *$16.00 COCKTAIL* SPLIT ON PAPER"
              subtitle="20.0% liquid cost ($3.20) vs. 80.0% gross margin ($12.80) before shrinkage, payroll, rent, or swipes"
              segments={[
                { label: "Liquid Pour Cost (20%)", value: 20, displayValue: "$3.20" },
                { label: "Gross Margin Before Opex (80%)", value: 80, displayValue: "$12.80 (80%)", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={220}
              width={1744}
              height={380}
              startFrame={-12}
              seed={3122}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "MARKUP FORMULA", value: "(PRICE - COST) / COST" },
                { label: "MARGIN FORMULA", value: "(PRICE - COST) / PRICE" },
                { label: "MISSING FROM NAPKIN", value: "ALL BUILDING OVERHEAD", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_03_draft_beer_mug.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="DRAFT BEER BENCHMARK · IDENTICAL 5× WHOLESALE MATH"
          badgeText="400% DRAFT MARKUP"
          badgeSub="An $8 draft pint poured for $1.60 looks just as lucrative on paper."
          brightness={1.14}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={440}
            y={220}
            width={1040}
            height={320}
            label="$8 DRAFT · $1.60 POUR = 400%"
            startFrame={-6}
            durationFrames={S1[3].durationFrames + 24}
            seed={3123}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_gross_illusion (529..1051) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3124}>
              <SafeKicker label="NRA HOSPITALITY TRACKER (JUL 2026) · 2019–2026 COST SURGE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 180 }}>
                <EditorialBarChart
                  title="SURGING COSTS vs. *THIN HOSPITALITY MARGINS*"
                  subtitle="National Restaurant Association (Jul 2026): 2019–26 expense jump vs. surviving pre-tax net margins"
                  rows={[
                    { label: "Hourly Wages", value: 41.0, displayValue: "+41%", isRed: true, note: "2019–26 (NRA)" },
                    { label: "Total Costs", value: 36.0, displayValue: "+36%", note: "All expenses" },
                    { label: "Bar Net Band", value: 6.0, displayValue: "6.0%", note: "3%–10% range" },
                    { label: "Dining Median", value: 2.8, displayValue: "2.8%", note: "Tableservice" },
                  ]}
                  maxValue={48}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={590}
                  startFrame={-10}
                  rowStaggerFrames={4}
                  barDurationFrames={14}
                  seed={3124}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "HOURLY WAGES (2019–26)", value: "+41% SURGE", accent: true },
                  { label: "TOTAL EXPENSES", value: "+36% HIGHER" },
                  { label: "SURVIVING PRE-TAX NET", value: "2.8%–6.0% BAND" },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3125}>
            <SafeKicker label="THE BARSTOOL TRAP · NAPKIN MATH MISSES +36% OPERATING BILLS" tone="red" />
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
              <HeroMetricCard tag="TOTAL OPEX SURGE" sub="Across U.S. hospitality!" accent="light" width={510}>
                +36%
              </HeroMetricCard>
              <HeroMetricCard tag="HOURLY WAGE JUMP" sub="NRA 2019–2026 tracking!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  +41%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="TABLESERVICE NET" sub="Pre-tax median margin!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  2.8%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="SEDUCTIVE NAPKIN MATH"
              caption="Guests see glowing backbars and packed patios — never the insurance, ice, rent, and payroll spikes."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/tip_jar_cutout.png"
              tag="THIN INDUSTRY BASELINE"
              caption="NRA benchmarks put pre-tax profit around ~5% industry-wide and just 2.8% median for tableservice."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3126}>
            <SafeKicker label="PRIMARY BENCHMARK · NATIONAL RESTAURANT ASSOCIATION (JUL 2026)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="NATIONAL RESTAURANT ASSOCIATION · JUL 8, 2026"
              filingMeta="ELEVATED COSTS CONTINUE TO PRESSURE PROFITABILITY (2019–2026)"
              excerptLines={[
                {
                  text: "Total hospitality operating expenses jumped 36% since before the pandemic, led by a 41% surge in hourly wages.",
                  highlightPhrase: "jumped 36% since before the pandemic",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Compressed margins leave full-service dining near a 2.8% median and surviving bars inside a 3% to 10% pre-tax band.",
                  highlightPhrase: "2.8% median and surviving bars inside a 3% to 10%",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Packed room + 400% markup ≠ easy profit!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "EXPENSES (2019–26)", value: "+36% HIGHER" },
                { label: "HOURLY WAGES", value: "+41% HIGHER", accent: true },
                { label: "SURVIVING BAR NET", value: "3%–10% PRE-TAX" },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_15_ledger_review.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="REAL LEDGER CHECK · OPERATING COSTS UP 36% SINCE 2019"
          badgeText="+36% COST SURGE"
          badgeSub="Aspiring owners see glowing bottles and miss bills up 36% across hospitality."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="HOSPITALITY COST JUMP"
            unitLabel="NRA JUL 2026"
            bars={[
              { label: "Hourly Wages", value: 41, displayValue: "+41%", isRed: true },
              { label: "Total Expenses", value: 36, displayValue: "+36%" },
              { label: "Bar Net Band", value: 6, displayValue: "6.0%" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S2[3].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_invisible_shrinkage (1051..1684) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep31/broll/broll_09_counting_bills.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="SCULPTURE HOSPITALITY AUDITS · INVISIBLE LIQUOR LEAKAGE"
            badgeText="20%–25% BOTTLE LOSS"
            badgeSub="Uncontrolled bars lose up to a quarter of every bottle before tabs close."
            brightness={1.02}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep31/liquor_bottle_cutout.png"
              label="UP TO 25% BOTTLE BLEED"
              sublabel="85% of owners miss it!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
              seed={3127}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3128}>
            <SafeKicker label="SCULPTURE HOSPITALITY SHRINKAGE BREAKDOWN · WHERE LIQUOR GOES" tone="red" />
            <MarkerDonutChart
              title="ANATOMY OF *BAR INVENTORY* SHRINKAGE"
              subtitle="Share of poured-liquor loss inside uncontrolled venues (Sculpture Hospitality audits)"
              centerLabel="25%"
              centerSub="BOTTLE BLEED"
              slices={[
                { label: "Free-Pour Over-Pour", value: 43, displayValue: "43%", isRed: true },
                { label: "Comps & Staff Theft", value: 38, displayValue: "38%" },
                { label: "Spillage & Waste", value: 10, displayValue: "10%" },
                { label: "Other Shrinkage", value: 9, displayValue: "9%" },
              ]}
              surface="cream"
              x={88}
              y={176}
              width={1180}
              height={600}
              startFrame={-12}
              seed={3128}
            />
            <div style={{ position: "absolute", left: 1332, top: 248 }}>
              <HeroMetricCard tag="OWNER BLIND SPOT" sub="Understate real shrinkage!" accent="ink" width={500}>
                <RedPenWrap mode="circle" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  85%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep31/liquor_bottle_cutout.png"
              tag="FREE-POUR OVER-POURING (#1 LEAK · 43%)"
              caption="Heavy pours plus unrecorded comps and staff theft (38%) account for over 80% of missing liquor."
              left={88}
              bottom={68}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/pos_tip_screen_cutout.png"
              tag="MISSING FROM THE POS REGISTER"
              caption="Best-in-class operators weigh bottles weekly to push shrinkage from 20%–25% down to 2%–4%."
              right={88}
              bottom={68}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3129}>
            <SafeKicker label="THE LEAK GAP · UNCONTROLLED BAR vs. DISCIPLINED GOAL" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="UNCONTROLLED BAR BLEED"
              leftValue={25}
              leftSuffix="%"
              leftDecimals={0}
              leftSub="Up to 25% of every purchased bottle disappears to over-pours, comps & theft"
              unitCount={40}
              unitShape="dot"
              rightEyebrow="BEST-IN-CLASS GOAL"
              rightStat="2%–4%"
              rightSub="Measured jiggers recover massive hidden cash!"
              rightCutoutSrc="media/ep31/liquor_bottle_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={182}
              width={1744}
              height={610}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep31/cocktail_glass_cutout.png"
              items={[
                { label: "UNCONTROLLED LOSS", value: "20%–25% BOTTLE", accent: true },
                { label: "FREE-POUR SHARE", value: "40%–45% OF BLEED" },
                { label: "TARGET BENCHMARK", value: "2%–4% SHRINKAGE" },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3130}>
            <SafeKicker label="WHY THE BLEED CONTINUES · 85% OF OWNERS UNDERESTIMATE LOSS" tone="ink" />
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
              <HeroMetricCard tag="OVER-POUR SHARE" sub="Heavy free-pour wrist!" accent="light" width={510}>
                43%
              </HeroMetricCard>
              <HeroMetricCard tag="COMPS & THEFT" sub="Unrung drinks for friends!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  38%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="OWNERS IN THE DARK" sub="Understate bottle loss!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  85%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep31/liquor_bottle_cutout.png"
              tag="SCULPTURE HOSPITALITY AUDITS"
              caption="Without weekly bottle weigh-ins, a quarter of paid inventory evaporates straight down the drain."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="SILENT MARGIN EROSION"
              caption="Missing liquor never shows up as a dramatic invoice — it quietly inflates effective pour cost every night."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3131}>
            <SafeKicker label="THE HIDDEN DRAIN · BEFORE THE ICE EVEN MELTS" tone="red" />
            <MarkerSplitBar
              title="*81% OF SHRINKAGE* COMES FROM OVER-POURS & UNRUNG COMPS"
              subtitle="Sculpture Hospitality bar audit distribution: 43% free-pour + 38% comps/theft + 10% spillage + 9% other"
              segments={[
                { label: "Free-Pour Over-Pour (43%)", value: 43, displayValue: "43%", isRed: true },
                { label: "Comps & Theft (38%)", value: 38, displayValue: "38%" },
                { label: "Spill + Other (19%)", value: 19, displayValue: "19%" },
              ]}
              surface="cream"
              x={88}
              y={220}
              width={1744}
              height={380}
              startFrame={-12}
              seed={3131}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep31/liquor_bottle_cutout.png"
              items={[
                { label: "FREE-POUR LEAK", value: "43% SHARE", accent: true },
                { label: "COMPS & THEFT", value: "38% SHARE" },
                { label: "BLIND OWNERS", value: "85% UNDERSTATE", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_effective_cogs_floor (1684..2206) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3132}>
              <SafeKicker label="EFFECTIVE POUR COST · REAL COGS CLIMBS TO 24% ($3.84)" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep31/liquor_bottle_cutout.png"
                x={688}
                y={196}
                cutoutWidth={440}
                rotationDeg={-4}
                callouts={[
                  {
                    fromX: 460,
                    fromY: 360,
                    toX: 744,
                    toY: 344,
                    label: "20% → 24% POUR",
                    noteX: 108,
                    noteY: 300,
                    curveOffset: -36,
                    startFrame: 2,
                  },
                  {
                    fromX: 1368,
                    fromY: 332,
                    toX: 1076,
                    toY: 356,
                    label: "$3.20→$3.84/DRINK",
                    noteX: 1372,
                    noteY: 268,
                    curveOffset: 34,
                    startFrame: 8,
                  },
                  {
                    fromX: 1368,
                    fromY: 576,
                    toX: 1080,
                    toY: 536,
                    label: "85% UNDERSTATE",
                    noteX: 1372,
                    noteY: 544,
                    curveOffset: -32,
                    startFrame: 14,
                  },
                ]}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep31/cocktail_glass_cutout.png"
                items={[
                  { label: "THEORETICAL POUR", value: "20.0% ($3.20)" },
                  { label: "SHRINKAGE BLEED", value: "+4.0% (+$0.64)", accent: true },
                  { label: "EFFECTIVE COGS FLOOR", value: "24.0% ($3.84)", accent: true },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3133}>
            <SafeKicker label="THE REAL LIQUID FLOOR · +$0.64 SILENT SHRINKAGE TAX" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 220,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="EFFECTIVE INGREDIENT COST PER $16 COCKTAIL"
                fromValue="20.0% ($3.20)"
                toValue="24.0% ($3.84)"
                flipFrame={8}
                flipDuration={12}
                tone="ink"
                width={940}
                fontSize={72}
              />
              <HeroMetricCard tag="HIDDEN SHRINK TAX" sub="Before staff or rent!" accent="red" width={500}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  +$0.64
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/contactless_terminal_cutout.png"
              items={[
                { label: "BARTENDER PAID YET?", value: "$0.00 SO FAR" },
                { label: "LANDLORD PAID YET?", value: "$0.00 SO FAR" },
                { label: "CARD SWIPE PAID YET?", value: "$0.00 SO FAR", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3134}>
            <SafeKicker label="STEP 1 OF THE DRAIN · LIQUID + SHRINKAGE TAKE $3.84" tone="red" />
            <MarkerWaterfallChart
              title="EFFECTIVE *LIQUID COST* BEFORE DOORS EVEN OPEN"
              subtitle="Shrinkage adds -$0.64 per $16 drink, pushing true ingredient COGS from 20% ($3.20) to 24% ($3.84)"
              steps={[
                { label: "Menu Tab", delta: 16.0, displayValue: "$16.00", kind: "start" },
                { label: "Liquid Pour", delta: -3.2, displayValue: "-$3.20", kind: "negative" },
                { label: "Shrinkage", delta: -0.64, displayValue: "-$0.64", kind: "negative", isRed: true },
                { label: "After COGS", delta: 12.16, displayValue: "$12.16", kind: "total" },
              ]}
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={600}
              startFrame={-14}
              seed={3134}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep31/liquor_bottle_cutout.png"
              items={[
                { label: "EFF. LIQUID COGS", value: "24.0% ($3.84)", accent: true },
                { label: "LEFT FOR ALL OPEX", value: "$12.16 (76.0%)" },
                { label: "UP NEXT ON LEDGER", value: "PAYROLL & PRIME COST", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_10_cash_register_count.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="ZERO OVERHEAD PAID YET · $3.84 ALREADY GONE PER DRINK"
          badgeText="24% EFFECTIVE COGS"
          badgeSub="And the bar still hasn't paid a bartender, unlocked the door, or swiped your card."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/pos_tip_screen_cutout.png"
            label="PAYROLL HITS NEXT"
            sublabel="$3.84 already gone!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S4[3].durationFrames + 24}
            seed={3135}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
