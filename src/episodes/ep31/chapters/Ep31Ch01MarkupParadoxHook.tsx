import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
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
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp31Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH01 = getEp31Chapter("ch01");
const B1 = getBeat(CH01, "b01_cocktail_tab_shock"); // 0..565 (565f)
const B2 = getBeat(CH01, "b02_survival_reality"); // 565..1061 (496f)
const B3 = getBeat(CH01, "b03_industry_scale_paradox"); // 1061..1600 (539f)
const B4 = getBeat(CH01, "b04_gross_vs_net_hook"); // 1600..2111 (511f)

function sliceWithBroll(beat: BeatSpec, brollFrames: number, brollFirst = true, maxGraphicLen = 135) {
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

function sliceBookendBroll(beat: BeatSpec, leadBroll: number, tailBroll: number, maxGraphicLen = 130) {
  const midDur = beat.durationFrames - leadBroll - tailBroll;
  const graphics = sliceSubShots({ ...beat, durationFrames: midDur }, maxGraphicLen);
  return [
    { id: `${beat.id}_broll_lead`, startFrame: 0, durationFrames: leadBroll },
    ...graphics.map((s) => ({ ...s, startFrame: s.startFrame + leadBroll })),
    { id: `${beat.id}_broll_tail`, startFrame: beat.durationFrames - tailBroll, durationFrames: tailBroll },
  ];
}

const S1 = sliceBookendBroll(B1, 158, 156, 130); // [158 (broll_01), 126, 125, 156 (broll_02)]
const S2 = sliceSubShots(B2, 130); // [124, 124, 124, 124]
const S3 = sliceWithBroll(B3, 160, true, 130); // [160 (broll_16), 127, 126, 126]
const S4 = sliceWithBroll(B4, 158, true, 125); // [158 (broll_08), 118, 118, 117]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02:
 * S1[0](158, broll_01_cocktail_pour) + S1[3](156, broll_02_wine_service)
 * + S3[0](160, broll_16_dining_guests) + S4[0](158, broll_08_dollar_fan)
 * = 632f (29.9% of 2111f).
 */
export const brollDurationFrames = 632;

/** Opening Archetype: Form10KLineAuditSlam — crisp bar-tab line-item slam over live cocktail pour footage. */
const Form10KLineAuditSlam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 15, stiffness: 210, mass: 0.78 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        top: 196,
        width: 660,
        backgroundColor: "rgba(253,253,251,0.96)",
        border: `3px solid ${NBE_COLORS.ink}`,
        borderTop: `9px solid ${NBE_COLORS.red}`,
        padding: "24px 30px",
        boxShadow: "0 26px 52px rgba(17,17,17,0.42)",
        transform: `translateY(${((1 - cardP) * 24).toFixed(1)}px) rotate(-0.8deg)`,
        opacity: Math.min(1, cardP * 1.5),
        zIndex: 26,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 13.5,
          fontWeight: 800,
          letterSpacing: 1.8,
          color: NBE_COLORS.red,
          marginBottom: 8,
        }}
      >
        LINE-ITEM BAR TAB AUDIT · TRACK 2 BENCHMARK
      </div>
      <div
        style={{
          fontFamily: NBE_FONTS.serif,
          fontSize: 40,
          fontWeight: 800,
          color: NBE_COLORS.ink,
          lineHeight: 1.04,
          marginBottom: 16,
        }}
      >
        400% Markup on One Glass
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, borderTop: `2px solid ${NBE_COLORS.ink}`, paddingTop: 12 }}>
        {[
          { label: "Cocktail Menu Price", value: "$16.00", accent: false },
          { label: "Wholesale Liquid + Ice + Citrus", value: "-$3.20", accent: true },
          { label: "Gross Margin Before Overhead", value: "80.0% ($12.80)", accent: true },
        ].map((row) => (
          <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft }}>
              {row.label}
            </span>
            <span
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 22,
                fontWeight: 800,
                color: row.accent ? NBE_COLORS.red : NBE_COLORS.ink,
              }}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Ep31Ch01MarkupParadoxHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_cocktail_tab_shock (0..565) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_01_cocktail_pour.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="EVERYDAY PARADOX · WHY 400% DRINK MARKUPS STILL GO BROKE"
          badgeText="400% MARKUP"
          badgeSub="A $16 cocktail costs ~$3.20 in liquid — yet most bars struggle to stay open."
          brightness={1.08}
        >
          <Form10KLineAuditSlam />
          <BrollStickerPopupNBE
            stickerSrc="media/ep31/cocktail_glass_cutout.png"
            label="$16 TAB · $3.20 POUR"
            sublabel="80% gross on paper!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3101}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3102}>
            <SafeKicker label="THE BAR TAB ILLUSION · 5× WHOLESALE ON EVERY POUR" tone="red" />
            <ThermalReceipt
              header="NEIGHBORHOOD BAR TAB"
              subHeader="VERIFIED POUR BENCHMARK · 1.5–2.0 OZ SPIRIT"
              items={[
                { label: "Cocktail Menu Price", price: "$16.00", sublabel: "Customer pays 100% tab" },
                { label: "Wholesale Liquid + Ice", price: "-$3.20", sublabel: "20.0% target pour cost" },
                { label: "Wholesale Markup", price: "400%", sublabel: "5.0× liquid ingredient cost" },
                { label: "Gross Margin Kept", price: "80.0%", sublabel: "$12.80 before operating bills" },
              ]}
              footer="LOOKS LIKE FREE MONEY ON EVERY RECEIPT"
              circleIndex={2}
              circleStartFrame={10}
              x={88}
              y={176}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 820, top: 204 }}>
              <HeroMetricCard
                tag="LIQUID COST PER GLASS"
                sub="Spirit, ice & citrus combined!"
                accent="red"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  $3.20
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div style={{ position: "absolute", left: 1352, top: 204 }}>
              <HeroMetricCard
                tag="ON-PAPER GROSS MARGIN"
                sub="Before staff or rent!"
                accent="ink"
                width={480}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  80%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep31/cocktail_glass_cutout.png"
              tag="WHOLESALE VS. MENU GAP"
              caption="At $3.20 liquid cost and a $16.00 menu tab, every cocktail clears $12.80 before overhead lands."
              right={88}
              bottom={84}
              width={1012}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3103}>
            <SafeKicker label="THE PERFECT BUSINESS ON PAPER · BOTTLE COST vs. TAB PRICE" tone="ink" />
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
              <HeroMetricCard tag="MENU PRICE" sub="Typical urban bar cocktail!" accent="light" width={510}>
                $16.00
              </HeroMetricCard>
              <HeroMetricCard tag="LIQUID POUR" sub="20% pour-cost benchmark!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $3.20
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="GROSS MARKUP" sub="Five times bottle cost!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  400%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep31/cocktail_glass_cutout.png"
              tag="UNBEATABLE ON NAPKIN MATH"
              caption="An 80% gross margin looks richer than almost any grocery store, airline, or retail chain."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep31/liquor_bottle_cutout.png"
              tag="THE HIDDEN CATCH"
              caption="One bottle yields 16+ pours at 5× wholesale — yet most hospitality venues still shut down."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_02_wine_service.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="PACKED COUNTER · HIGH MARKUP DOES NOT MEAN HIGH PROFIT"
          badgeText="80% GROSS MARGIN"
          badgeSub="Every pour looks unbeatable on paper — until you check federal survival records."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={460}
            y={220}
            width={1000}
            height={320}
            label="$16.00 TAB → $3.20 POUR → 400% MARKUP"
            startFrame={-6}
            durationFrames={S1[3].durationFrames + 24}
            seed={3104}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_survival_reality (565..1061) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3105}>
              <SafeKicker label="BUSTING THE VIRAL MYTH · BLS FEDERAL SURVIVAL DATA" tone="red" />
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
                <HeroMetricCard tag="VIRAL MYTH · YR 1" sub="Disproved by BLS records!" accent="ink" width={510}>
                  <RedPenWrap mode="x-strike" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
                    90% FAIL
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="ACTUAL YR-1 SURVIVAL" sub="Most survive year one!" accent="light" width={510}>
                  85.3%
                </HeroMetricCard>
                <HeroMetricCard tag="CLOSED BY YEAR 10" sub="Over half shut down!" accent="red" width={510}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    57.1%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/rubber_stamp_cutout.png"
                tag="SCOPE PRECISION · NAICS 72"
                caption="Federal BLS BED Table 7 covers Accommodation & Food Services broadly — disproving the 90% Yr-1 myth."
                left={88}
                bottom={80}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/red_storefront_cutout.png"
                tag="BRUTAL LONG-TERM ATTRITION"
                caption="Surviving year one is easy; surviving a decade of thin margins claims 57.1% of hospitality establishments."
                right={88}
                bottom={80}
                width={844}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3106}>
            <SafeKicker label="PRIMARY FEDERAL RECORD · BLS BED NAICS 72 TABLE 7 (MAR 2026)" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="BLS BED NAICS 72 TABLE 7 · MAR 2026"
              filingMeta="U.S. BUREAU OF LABOR STATISTICS · ACCOMMODATION & FOOD SERVICES SURVIVAL"
              excerptLines={[
                {
                  text: "Establishment survival tracks 85.3% in Year 1, drops to 56.3% by Year 5, and falls to 42.9% by Year 10.",
                  highlightPhrase: "85.3% in Year 1, drops to 56.3% by Year 5, and falls to 42.9% by Year 10",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Across a full ten-year cohort, 57.1% of hospitality venues close their doors permanently.",
                  highlightPhrase: "57.1% of hospitality venues close",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="85.3% Yr 1 → 56.3% Yr 5 → 42.9% Yr 10 (57.1% CLOSED)!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "YEAR 1 SURVIVAL", value: "85.3% OPEN" },
                { label: "YEAR 5 SURVIVAL", value: "56.3% OPEN" },
                { label: "YEAR 10 CLOSED", value: "57.1% GONE", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3107}>
            <SafeKicker label="THE DECADE DROP-OFF · HOSPITALITY SURVIVAL CURVE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 180 }}>
              <StagedMarkerLineChart
                title="HOSPITALITY SURVIVAL CURVE (NAICS 72 · MAR 2026)"
                subtitle="BLS Business Employment Dynamics Table 7: Year 1 (85.3%) → Year 5 (56.3%) → Year 10 (42.9%)"
                surface="ink"
                framed={false}
                width={1744}
                height={540}
                maxValue={112}
                series={[
                  {
                    name: "Establishments Still Operating (%)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 24,
                    points: [
                      { label: "Year 1", value: 85.3, displayValue: "85.3%" },
                      { label: "Year 5", value: 56.3, displayValue: "56.3%" },
                      { label: "Year 10", value: 42.9, displayValue: "42.9%" },
                    ],
                  },
                ]}
                calloutText="57.1% SHUT THEIR DOORS WITHIN A DECADE"
                calloutFrame={8}
                seed={3107}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "YR 1 → YR 5 DROP", value: "-29.0 PTS" },
                { label: "STILL OPEN AT YR 10", value: "42.9% SURVIVE" },
                { label: "DECADE CLOSURES", value: "57.1% CLOSED", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3108}>
            <SafeKicker label="TEN-YEAR VERDICT · MORE THAN HALF GONE" tone="red" />
            <MarkerSplitBar
              title="TEN-YEAR HOSPITALITY LEDGER: *57.1% CLOSED*"
              subtitle="BLS BED Table 7 (Mar 2016 → Mar 2026 cohort · NAICS 72 Accommodation & Food Services)"
              segments={[
                { label: "Closed Within 10 Years (57.1%)", value: 57.1, displayValue: "57.1% CLOSED", isRed: true },
                { label: "Still Standing at Year 10 (42.9%)", value: 42.9, displayValue: "42.9% OPEN" },
              ]}
              surface="ink"
              x={88}
              y={220}
              width={1744}
              height={380}
              startFrame={-12}
              seed={3108}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "OPENING YEAR", value: "85.3% SURVIVE" },
                { label: "FIVE-YEAR MARK", value: "56.3% SURVIVE" },
                { label: "TEN-YEAR RESULT", value: "57.1% CLOSED", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_industry_scale_paradox (1061..1600) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep31/broll/broll_16_dining_guests.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="U.S. CENSUS & QCEW · NAICS 722410 DRINKING PLACES"
            badgeText="40,835 U.S. BARS"
            badgeSub="America supports over 40,000 drinking places employing ~408,000 workers."
            brightness={1.08}
          >
            <BrollFloatingStatChartNBE
              title="40,835 U.S. BARS · 408K JOBS"
              unitLabel="NAICS 722410"
              bars={[
                { label: "3–5 Yr Turnover", value: 60, displayValue: "~57–60%", isRed: true },
                { label: "U.S. Bar Units", value: 40.8, displayValue: "40,835" },
                { label: "Bar Workforce", value: 40.8, displayValue: "~408K" },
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
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3109}>
            <SafeKicker label="PARSA ET AL. (2005, CORNELL HRAQ) · INDEPENDENT TURNOVER" tone="red" />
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
              <HeroMetricCard tag="YR-1 TURNOVER" sub="Independent venue panel!" accent="light" width={510}>
                26.2%
              </HeroMetricCard>
              <HeroMetricCard tag="3–5 YR TURNOVER" sub="Sales, exits & closures!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  ~57–60%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="U.S. BAR SCALE" sub="40,835 employer bars!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  ~408K
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="NOT ALL BANKRUPTCY — CONSTANT CHURN"
              caption="Parsa et al. (2005) tracked ownership transfers, retirements, and closures hitting ~57%–60% inside 3–5 years."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/tip_jar_cutout.png"
              tag="MASSIVE FOOTPRINT, THIN CUSHION"
              caption="40,835 U.S. drinking places (Census NAICS 722410) keep ~408,000 workers busy across packed weekend shifts."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3110}>
            <SafeKicker label="ACADEMIC EVIDENCE · CORNELL HRAQ LONGITUDINAL PANEL" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="PARSA, SELF, NJITE & KING (2005) · CORNELL HRAQ"
              filingMeta="LONGITUDINAL HEALTH & DUN & BRADSTREET INDEPENDENT HOSPITALITY PANEL"
              excerptLines={[
                {
                  text: "Independent local food and bar venues averaged 26.16% ownership turnover in Year 1 and ~57% to 60% inside 3 to 5 years.",
                  highlightPhrase: "~57% to 60% inside 3 to 5 years",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Because turnover includes sales and retirements alongside closures, not every exit is bankruptcy — yet operator churn never stops.",
                  highlightPhrase: "sales and retirements alongside closures",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Massive weekend crowds — nonstop operator churn!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "CORNELL HRAQ YR 1", value: "26.16% TURNOVER" },
                { label: "CORNELL HRAQ YR 3–5", value: "~57%–60% CHURN", accent: true },
                { label: "U.S. DRINKING PLACES", value: "40,835 UNITS / ~408K JOBS" },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3111}>
            <SafeKicker label="ATTRITION SNAPSHOT · CHURN OUTPACES EASY MARKUP MATH" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 180 }}>
              <EditorialBarChart
                title="HOSPITALITY TURNOVER vs. *TEN-YEAR CLOSURES*"
                subtitle="Independent panel turnover (Parsa et al. 2005) & federal survival (BLS BED NAICS 72, Mar 2026)"
                rows={[
                  { label: "3–5 Yr Turnover", value: 60.0, displayValue: "~57–60%", isRed: true, note: "Cornell HRAQ" },
                  { label: "10-Yr Closed", value: 57.1, displayValue: "57.1%", note: "BLS NAICS 72" },
                  { label: "Yr-1 Turnover", value: 26.2, displayValue: "26.2%", note: "Indep. panel" },
                  { label: "Yr-1 Closed", value: 14.7, displayValue: "14.7%", note: "85.3% survive" },
                ]}
                maxValue={70}
                surface="cream"
                framed={false}
                width={1744}
                height={590}
                startFrame={-10}
                rowStaggerFrames={4}
                barDurationFrames={14}
                seed={3111}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tip_jar_cutout.png"
              items={[
                { label: "CENSUS NAICS 722410", value: "40,835 U.S. BARS" },
                { label: "QCEW EMPLOYERS", value: "~42,249 UNITS" },
                { label: "CORE QUESTION", value: "WHERE DOES THE $16 GO?", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_gross_vs_net_hook (1600..2111) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep31/broll/broll_08_dollar_fan.mp4"
            playbackRate={0.9}
            mode="split"
            side="left"
            kicker="WHERE DOES THE CASH GO?"
            markerNote="Steep markups disguise a nonstop fixed-cost machine!"
            brightness={1.06}
          >
            <SafeKicker label="THE GROSS-TO-NET CRUSH" tone="red" left={44} top={112} />
            <div style={{ position: "absolute", left: 44, top: 212 }}>
              <HeroMetricCard
                tag="SURVIVING BAR · PRE-TAX NET"
                sub="Less than $1 per $16 cocktail!"
                accent="red"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  $0.96
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 44,
                right: 44,
                top: 604,
                backgroundColor: NBE_COLORS.ink,
                borderLeft: `6px solid ${NBE_COLORS.red}`,
                padding: "16px 20px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                $15.04 SWALLOWED BEFORE TAXES
              </div>
              <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                Rent, payroll, bottle shrinkage, card swipes, and permits strip 94% of every drink tab.
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="TOAST POS · NRA BENCHMARK"
              caption="Healthy surviving bars keep 3%–10% pre-tax net — roughly 6% ($0.96) on a $16 cocktail."
              left={44}
              bottom={68}
              width={872}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3112}>
            <SafeKicker label="THE REAL TAKE-HOME · FROM $16.00 TAB TO $0.96 PROFIT" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 204,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="BENCHMARK $16.00 COCKTAIL → PRE-TAX NET KEPT"
                fromValue="$16.00 TAB"
                toValue="$0.96 NET"
                flipFrame={8}
                flipDuration={12}
                tone="ink"
                width={940}
                fontSize={80}
              />
              <HeroMetricCard
                tag="SURVIVING NET BAND"
                sub="Under a dollar per drink!"
                accent="light"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={12}>
                  6.0%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 632,
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 20,
              }}
            >
              {[
                { label: "COGS + SHRINK", val: "-$3.84 (24%)" },
                { label: "TOTAL LABOR", val: "-$5.28 (33%)" },
                { label: "NIGHTLIFE RENT", val: "-$1.92 (12%)" },
                { label: "SWIPE·INS·OPEX·DEBT", val: "-$4.00 (25%)" },
              ].map((tile) => (
                <div
                  key={tile.label}
                  style={{
                    backgroundColor: "rgba(17,17,17,0.92)",
                    border: "2px solid rgba(255,255,255,0.28)",
                    padding: "16px 20px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    {tile.label}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
                    {tile.val}
                  </div>
                </div>
              ))}
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep31/cocktail_glass_cutout.png"
              items={[
                { label: "CUSTOMER PAYS", value: "$16.00 (100%)" },
                { label: "TOTAL COSTS DRAINED", value: "-$15.04 (94%)" },
                { label: "PRE-TAX NET KEPT", value: "$0.96 (6.0%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3113}>
            <SafeKicker label="THE COST FUNNEL · WHY STEEP MARKUPS DISGUISE THIN NET" tone="ink" />
            <MarkerFlowDiagram
              title="HOW A *$16.00 COCKTAIL* SHRINKS TO $0.96"
              subtitle="Reconciled Toast POS / NRA / Sculpture Hospitality surviving urban bar unit ledger"
              layout="horizontal"
              surface="crimson"
              nodes={[
                { id: "c1", label: "$16.00 TAB", sub: "100% menu price" },
                { id: "c2", label: "-$9.12 PRIME", sub: "COGS + Labor (57%)" },
                { id: "c3", label: "-$5.92 FIXED", sub: "Rent + Opex (37%)" },
                { id: "c4", label: "$0.96 NET", sub: "6.0% pre-tax", isRed: true },
              ]}
              edges={[
                { from: "c1", to: "c2", label: "57% Prime" },
                { from: "c2", to: "c3", label: "37% Overhead" },
                { from: "c3", to: "c4", label: "6% Left", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-20}
              seed={3113}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 660,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(17,17,17,0.92)",
                  border: "2px solid rgba(255,255,255,0.28)",
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                  WHAT CUSTOMERS SEE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  $3.20 liquid sold for $16.00 — a headline 400% markup and 80% gross margin.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "rgba(17,17,17,0.92)",
                  border: "2px solid rgba(255,255,255,0.28)",
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: "#FAFAF7" }}>
                  WHAT OWNERS ACTUALLY KEEP
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  94% vanishes into payroll, rent, leakage, swipes &amp; permits — leaving $0.96 pre-tax.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "GROSS MARGIN", value: "80.0% ($12.80)" },
                { label: "OPERATING DRAIN", value: "-74.0% (-$11.84)" },
                { label: "PRE-TAX NET", value: "6.0% ($0.96)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3114}>
            <SafeKicker label="LET'S TEAR OPEN THE TAB · GROSS ILLUSION vs. NET REALITY" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="ON PAPER · 400% MARKUP"
              leftValue={16}
              leftPrefix="$"
              leftDecimals={2}
              leftSub="80% gross margin ($12.80) before payroll, rent, leakage, swipes, or permits"
              unitCount={40}
              unitShape="coin"
              rightEyebrow="SURVIVING PRE-TAX NET"
              rightStat="$0.96"
              rightSub="Under $1 per glass — let's tear open the tab!"
              rightCutoutSrc="media/ep31/cocktail_glass_cutout.png"
              startFrame={-8}
              slamFrame={10}
              x={88}
              y={182}
              width={1744}
              height={610}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "MENU COCKTAIL", value: "$16.00 PAID" },
                { label: "ALL BILLS COMBINED", value: "-$15.04 (94.0%)" },
                { label: "SURVIVING PROFIT", value: "$0.96 (6.0%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
