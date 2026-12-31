import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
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
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp34Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH04 = getEp34Chapter("ch04");
const B1 = getBeat(CH04, "b01_beef_egg_surge"); // 0..610 (610f)
const B2 = getBeat(CH04, "b02_wage_and_margin"); // 610..1117 (507f)
const B3 = getBeat(CH04, "b03_sec_buffet_cushion"); // 1117..1659 (542f)

const S1 = [
  { id: "b01_broll_steaks", startFrame: 0, durationFrames: 166 },
  { id: "b01_protein_line", startFrame: 166, durationFrames: 150 },
  { id: "b01_broll_egg", startFrame: 316, durationFrames: 164 },
  { id: "b01_protein_metrics", startFrame: 480, durationFrames: B1.durationFrames - 480 }, // 130f
];

const S2 = sliceSubShots(B2, 130); // [127, 127, 127, 126] = 507f

const S3 = [
  { id: "b03_broll_butcher", startFrame: 0, durationFrames: 166 },
  { id: "b03_sec_evidence", startFrame: 166, durationFrames: 136 },
  { id: "b03_tongs_callout", startFrame: 302, durationFrames: 120 },
  { id: "b03_armor_verdict", startFrame: 422, durationFrames: B3.durationFrames - 422 }, // 120f
];

/**
 * 3 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch03/Ch05:
 * S1[0](166, broll_08) + S1[2](164, broll_11) + S3[0](166, broll_09)
 * = 496f (29.9% of 1659f).
 */
export const brollDurationFrames = 496;

export const Ep34Ch04BeefEggsWageSqueeze: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH04.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_beef_egg_surge (0..610) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_08.mp4"
          playbackRate={0.88}
          mode="fullbleed"
          kicker="BLS PROTEIN SHOCK · GROUND BEEF & MULTI-DECADE HERD LOWS"
          badgeText="+77% GROUND BEEF"
          badgeSub="U.S. beef jumped from $3.82 to $6.76/lb on multi-decade herd lows."
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="BLS GROUND BEEF (PER LB)"
            unitLabel="APU0000703112"
            bars={[
              { label: "2019 Average", value: 3.82, displayValue: "$3.82/lb" },
              { label: "Nov 2026 (+77%)", value: 6.76, displayValue: "$6.76/lb", isRed: true },
              { label: "Aug 2026 Peak", value: 6.92, displayValue: "$6.92/lb" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3442}>
              <SafeKicker label="THE PROTEIN BILL · EVERY HOT STEAM PAN GREW EXPENSIVE" tone="red" />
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
                <HeroMetricCard tag="GROUND BEEF ('19→'26)" sub="$3.82 → $6.76/lb (BLS)!" accent="red" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                    +77.0%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="EGGS PEAK (MAR '25)" sub="$1.40 → $6.23/doz!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                    +345%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="WHOLESALE FOOD" sub="NRA '19–'26 cost jump!" accent="light" width={510} startFrame={-10}>
                  +35%
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/burger_cutout.png"
                tag="SMALLEST U.S. COW HERD SINCE 1960S"
                caption="Tight cattle supply drove ground beef to a $6.92/lb peak in Aug 2026 and $6.76/lb in Nov 2026."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep34/chafing_dish_cutout.png"
                tag="HOT PROTEIN PANS BLEED"
                caption="Even after eggs cooled to $2.30/doz (+64.4% vs. '19), beef, seafood (+5.5% YoY), and steaks kept climbing."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/buffet_plate_cutout.png"
                items={[
                  { label: "BEEF PEAK", value: "$6.92/LB (AUG '26)" },
                  { label: "EGGS NOV '26", value: "$2.30 (+64.4% VS '19)" },
                  { label: "NEXT SQUEEZE", value: "KITCHEN PAYROLL +33.8%", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_11.mp4"
          playbackRate={0.88}
          mode="fullbleed"
          kicker="GRADE A EGGS · BREAKFAST & STEAM-TABLE PROTEIN SQUEEZE"
          badgeText="$1.40 → $6.23 EGGS"
          badgeSub="Grade A eggs surged +345% before easing to $2.30 in Nov '26."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/chafing_dish_cutout.png"
            label="EGGS HIT $6.23/DOZ"
            sublabel="+345% Mar '25 shock!"
            position="top-right"
            stickerSize={192}
            startFrame={-6}
            durationFrames={S1[2].durationFrames + 24}
            seed={3441}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3440}>
            <SafeKicker label="THE PROTEIN WALL · BLS RETAIL BEEF ($/LB) & EGGS ($/DOZ)" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="STEAM-TABLE PROTEIN SHOCK: *BEEF +77%* & EGGS +345%"
                subtitle="BLS retail averages: Ground Beef (APU0000703112, $/lb) vs. Grade A Eggs (APU0000708111, $/doz)"
                surface="ink"
                width={1744}
                height={610}
                maxValue={9.2}
                calloutText="BEEF +77% TO $6.76/LB · EGGS SPIKED TO $6.23/DOZ"
                calloutFrame={-4}
                seed={3440}
                series={[
                  {
                    name: "Ground Beef ($/lb)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "2019 Avg", value: 3.82, displayValue: "$3.82/lb" },
                      { label: "Cycle Peak", value: 6.92, displayValue: "$6.92 (Aug '26)" },
                      { label: "Nov 2026", value: 6.76, displayValue: "$6.76 (+77%)" },
                    ],
                  },
                  {
                    name: "Grade A Eggs ($/doz)",
                    isRed: false,
                    revealStartFrame: -12,
                    revealDurationFrames: 18,
                    points: [
                      { label: "2019 Avg", value: 1.4, displayValue: "$1.40/doz" },
                      { label: "Cycle Peak", value: 6.23, displayValue: "$6.23 (Mar '25)" },
                      { label: "Nov 2026", value: 2.3, displayValue: "$2.30 (+64%)" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep34/chafing_dish_cutout.png"
              items={[
                { label: "GROUND BEEF", value: "$3.82 → $6.76/LB (+77%)", accent: true },
                { label: "GRADE A EGGS", value: "$1.40 → $6.23 PEAK", accent: true },
                { label: "CATTLE SUPPLY", value: "LOWEST HERD SINCE '60S" },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_wage_and_margin (610..1117) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3446}>
              <SafeKicker label="THE TRIPLE COST SQUEEZE · NO BUFFER LEFT FOR BUFFETS" tone="ink" />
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
                <HeroMetricCard tag="COOK MEDIAN PAY" sub="Up +33.8% (OEWS '19–'25)!" accent="light" width={510} startFrame={-10}>
                  $17.87
                </HeroMetricCard>
                <HeroMetricCard tag="TYPICAL NET MARGIN" sub="Full-service dining avg!" accent="red" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                    2.8%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="IN THE RED (2025)" sub="Full-service operators!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                    42%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/red_fries_cutout.png"
                tag="NRA '19–'26 COST SURGE"
                caption="Across the U.S. restaurant sector, wages jumped +41% and wholesale food jumped +35%, pushing total costs +36%."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/thermal_receipt_cutout.png"
                tag="AND BUFFETS HAD EVEN LESS ARMOR"
                caption="Historic SEC filings show buffet kitchens walked into that storm running structurally hotter food costs."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/serving_tongs_cutout.png"
                items={[
                  { label: "NRA TOTAL COSTS", value: "+36% ('19–'26)" },
                  { label: "TYPICAL MARGIN", value: "2.8% FULL-SERVICE" },
                  { label: "BUFFET ARMOR", value: "EVEN THINNER (SEC)", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3444}>
            <SafeKicker label="FEDERAL PAYROLL & NRA AUDIT · THIN PROFIT ARMOR" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="BLS NAICS 722 (OEWS/CES) · NATIONAL RESTAURANT ASSOCIATION (JUL '26)"
              filingMeta="OCCUPATION 35-2014 COOKS ('19–'25) · >900 FULL-SERVICE RESTAURANT BENCHMARK"
              excerptLines={[
                {
                  text: "Federal OEWS data shows median restaurant cook pay jumped +33.8% ($13.36 to $17.87/hr), while CES NAICS 722 avg earnings reached $22.34/hr.",
                  highlightPhrase: "median restaurant cook pay jumped +33.8% ($13.36 to $17.87/hr)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "With prime costs at 68.5% of revenue (36.5% labor + 32% F&B), typical full-service dining earns just 2.8% net, leaving 42% unprofitable.",
                  highlightPhrase: "earns just 2.8% net, leaving 42% unprofitable",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="2.8% profit leaves zero shock room!"
              x={140}
              y={176}
              width={1540}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "NAICS 722 AVG WAGE", value: "$22.34/HR (OCT '26)" },
                { label: "PRIME COST SHARE", value: "68.5% OF SALES" },
                { label: "UNPROFITABLE SHARE", value: "42% FULL-SERVICE", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3445}>
            <SafeKicker label="THE THIN CUSHION · 68.5% PRIME COST VS. 2.8% NET MARGIN" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="PRIME COST SHARE (NRA)"
              leftValue={68.5}
              leftSuffix="%"
              leftDecimals={1}
              leftSub="36.5% labor + 32.0% food & bev eat the check first"
              unitCount={40}
              unitShape="box"
              rightEyebrow="FULL-SERVICE NET MARGIN"
              rightStat="2.8%"
              rightSub="42% of restaurants ran unprofitable!"
              rightCutoutSrc="media/nbe/thermal_receipt_cutout.png"
              startFrame={-12}
              slamFrame={16}
              x={88}
              y={176}
              width={1744}
              height={636}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "LABOR SHARE", value: "36.5% OF REVENUE" },
                { label: "FOOD & BEV SHARE", value: "32.0% OF REVENUE" },
                { label: "NET PROFIT LEFT", value: "JUST 2.8¢ PER $1", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3443}>
            <SafeKicker label="THE MARGIN SQUEEZE · BLS PAYROLL & NRA PROFIT BENCHMARKS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="WAGES SURGED *+33.8%* INTO A 2.8% MARGIN"
                subtitle="BLS OEWS cook wages ('19–'25) & National Restaurant Association full-service benchmark (>900 units)"
                rows={[
                  { label: "Cook Median Pay Jump", value: 33.8, displayValue: "+33.8%", note: "$13.36 → $17.87/hr (BLS 35-2014)" },
                  { label: "Full-Service Margin", value: 2.8, displayValue: "2.8% NET", isRed: true, note: "Typical full-service profit cushion" },
                  { label: "Unprofitable Units", value: 42, displayValue: "42% RED", note: "42% of full-service units in 2025" },
                  { label: "Prime Cost Share", value: 68.5, displayValue: "68.5% REV", note: "36.5% labor + 32.0% food & bev" },
                ]}
                maxValue={80}
                surface="cream"
                framed={false}
                width={1744}
                height={590}
                startFrame={-10}
                rowStaggerFrames={4}
                barDurationFrames={14}
                seed={3443}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "COOK MEDIAN PAY", value: "$13.36 → $17.87/HR" },
                { label: "NET PROFIT CUSHION", value: "2.8% FULL-SERVICE", accent: true },
                { label: "LOSING MONEY ('25)", value: "42% OF RESTAURANTS", accent: true },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_sec_buffet_cushion (1117..1659) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep34/broll/broll_09.mp4"
            playbackRate={0.88}
            mode="fullbleed"
            kicker="HISTORIC SEC FILINGS · BUFFETS RAN 34–35% STRUCTURAL FOOD COST"
            badgeText="34–35% FOOD COST"
            badgeSub="Buffets enter inflation hotter than standard 32% table service."
            brightness={1.0}
          >
            <BrollFloatingStatChartNBE
              title="STRUCTURAL FOOD COST %"
              unitLabel="OF TOTAL SALES"
              bars={[
                { label: "Full-Service Avg (NRA)", value: 32, displayValue: "32.0%" },
                { label: "Buffets Inc. (FY06)", value: 34, displayValue: "34.0%" },
                { label: "Ryan's Buffet (FY05)", value: 35, displayValue: "35.0%", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3447}>
              <SafeKicker label="SEC EDGAR FILING · BUFFETS INC. FORM S-4 & FY08 FORM 10-K" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="BUFFETS INC. · SEC FORM S-4 (2006) & FY08 FORM 10-K"
                filingMeta="CIK 0000355622 · 668–675 UNITS NATIONWIDE (~10,000 SQ FT · ~5,900 GUESTS/WK)"
                excerptLines={[
                  {
                    text: "Historic SEC filings from America's largest buffet chain show structural food costs hitting 34%–35% of sales (Buffets 34%, Ryan's 35%).",
                    highlightPhrase: "structural food costs hitting 34%–35% of sales",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Running 2–3 percentage points hotter than standard ~32% full-service dining left unlimited halls exposed when beef and wages jumped.",
                    highlightPhrase: "2–3 percentage points hotter than standard ~32% full-service",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="You hold the tongs — kitchen eats the loss!"
                x={140}
                y={176}
                width={1540}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/serving_tongs_cutout.png"
                items={[
                  { label: "TABLE SERVICE F&B", value: "~32.0% OF SALES" },
                  { label: "BUFFETS INC. / RYAN'S", value: "34%–35% OF SALES", accent: true },
                  { label: "PORTION CONTROL", value: "DINER HOLDS TONGS", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3448}>
            <SafeKicker label="ZERO PORTION CONTROL · CHEF CAN'T SHAVE AN OUNCE OFF THE STEAM TABLE" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep34/serving_tongs_cutout.png"
              x={690}
              y={216}
              cutoutWidth={480}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 730,
                  toY: 382,
                  label: "DINER CONTROLS",
                  noteX: 112,
                  noteY: 256,
                  curveOffset: -26,
                  startFrame: -6,
                },
                {
                  fromX: 1280,
                  fromY: 312,
                  toX: 1120,
                  toY: 368,
                  label: "NO PORTION SHAVE",
                  noteX: 1296,
                  noteY: 236,
                  curveOffset: 26,
                  startFrame: -2,
                },
                {
                  fromX: 1280,
                  fromY: 548,
                  toX: 1120,
                  toY: 506,
                  label: "KITCHEN EATS IT",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: 2,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep34/buffet_plate_cutout.png"
              items={[
                { label: "A LA CARTE CHEF", value: "SHAVES 1 OZ OFF STEAK" },
                { label: "UNLIMITED BUFFET", value: "GUEST LOADS OWN PLATE", accent: true },
                { label: "COST SHOCK", value: "KITCHEN ABSORBS LOSS", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3449}>
              <SafeKicker label="THE THINNER ARMOR · WHY PROTEIN INFLATION CRUSHED BUFFETS" tone="ink" />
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
                <HeroMetricCard tag="BUFFET FOOD COST" sub="SEC Form S-4 (FY05–06)!" accent="light" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={8}>
                    35%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="NORMAL TABLE SVC" sub="NRA F&B benchmark!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                    32%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="PORTION CONTROL" sub="Diner holds the tongs!" accent="light" width={510} startFrame={-10}>
                  ZERO
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep34/serving_tongs_cutout.png"
                tag="NO QUIET SHRINKFLATION"
                caption="A regular steakhouse can trim portion weight when beef jumps +77%. An open steam table puts serving size in your hands."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep34/chafing_dish_cutout.png"
                tag="NEXT · THE ABUNDANCE PENALTY"
                caption="Worse still, every pan must stay piled high from opening bell to close — turning slow nights into pure steam-table waste."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/buffet_plate_cutout.png"
                items={[
                  { label: "BEEF + EGGS + PAY", value: "+77% / +345% / +33.8%" },
                  { label: "BUFFET FOOD COST", value: "34–35% STRUCTURAL", accent: true },
                  { label: "NEXT CHAPTER", value: "STEAM-TABLE WASTE TRAP", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
