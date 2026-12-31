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
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  MarkerFlowDiagram,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  type BeatSpec,
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp31Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH04 = getEp31Chapter("ch04");
const B1 = getBeat(CH04, "b01_fixed_clock_ticking"); // 0..530 (530f)
const B2 = getBeat(CH04, "b02_saturday_spike"); // 530..1089 (559f)
const B3 = getBeat(CH04, "b03_tuesday_burn_math"); // 1089..1635 (546f)
const B4 = getBeat(CH04, "b04_operating_leverage_cliff"); // 1635..2169 (534f)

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

const S1 = sliceWithBroll(B1, 162, true, 125); // [162 (broll_04), 123, 123, 122]
const S2 = sliceWithBroll(B2, 162, false, 135); // [133, 132, 132, 162 (broll_07)]
const S3 = sliceWithBroll(B3, 162, false, 130); // [128, 128, 128, 162 (broll_05)]
const S4 = sliceWithBroll(B4, 162, true, 128); // [162 (broll_06), 124, 124, 124]

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch03 or Ch05:
 * S1[0](162, broll_04_empty_bar_tables) + S2[3](162, broll_07_empty_cafe_seats)
 * + S3[3](162, broll_05_empty_lounge) + S4[0](162, broll_06_empty_dining_room)
 * = 648f (29.9% of 2169f).
 */
export const brollDurationFrames = 648;

export const Ep31Ch04EmptyTuesdayBurn: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B3.startFrame + S3[2].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_fixed_clock_ticking (0..530) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_04_empty_bar_tables.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="THE FIXED CLOCK · COMMERCIAL LEASES BILL EVERY MINUTE"
          badgeText="168-HR LEASE"
          badgeSub="Coolers hum overnight and rent runs nonstop — yet crowds arrive in ~10 peak hours."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="168 HRS LEASE · 10 PEAK HRS"
            sublabel="Fixed bills tick 24/7!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3141}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3142}>
            <SafeKicker label="THE TIMING MISMATCH · 168 HOURS BILLED vs. 10 PEAK EARNING HOURS" tone="red" />
            <MarkerSplitBar
              title="PAY FOR *168 HOURS* — EARN SURVIVAL IN *10*"
              subtitle="Commercial lease, coolers, insurance & loans accrue 168 hrs/wk vs. ~10 peak weekend hours"
              segments={[
                { label: "158 Non-Peak / Closed Hours (94%)", value: 158, displayValue: "158 HRS (94%)" },
                { label: "Peak Rush (6%)", value: 10, displayValue: "10 HRS", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={220}
              width={1744}
              height={380}
              startFrame={-12}
              seed={3142}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/property_deed_cutout.png"
              items={[
                { label: "FIXED LEASE CLOCK", value: "168 HRS / WEEK" },
                { label: "PEAK EARNING WINDOW", value: "~10 HRS / WEEK", accent: true },
                { label: "DAILY FIXED BURN", value: "$971 / DAY ($6,800/WK)" },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3143}>
            <SafeKicker label="NONSTOP OVERHEAD · COOLERS, INSURANCE & LOANS NEVER PAUSE" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="FIXED LEASE BILLING CLOCK"
              leftValue={168}
              leftSuffix=" HRS"
              leftDecimals={0}
              leftSub="Commercial rent, refrigeration, liquor liability & loan payments tick 24/7"
              unitCount={40}
              unitShape="box"
              rightEyebrow="PEAK EARNING WINDOW"
              rightStat="10 HRS"
              rightSub="Under 6% of the week funds the entire building!"
              rightCutoutSrc="media/nbe/house_key_cutout.png"
              startFrame={-8}
              slamFrame={12}
              x={88}
              y={182}
              width={1744}
              height={610}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "FIXED OVERHEAD SHARE", value: "34% OF $20K/WK" },
                { label: "DAILY FIXED FLOOR", value: "$971 BEFORE DOOR OPENS", accent: true },
                { label: "CROWD ARRIVAL", value: "CRUSHED INTO WEEKENDS" },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3144}>
            <SafeKicker label="WHY 6% MARGIN BREAKS · DEMAND NEVER ARRIVES EVENLY" tone="red" />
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
              <HeroMetricCard tag="LEASE HOURS BILLED" sub="Every minute of the week!" accent="light" width={510}>
                168H
              </HeroMetricCard>
              <HeroMetricCard tag="PEAK EARNING HOURS" sub="Carries survival math!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  ~10H
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FIXED DAILY BURN" sub="Even with zero customers!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  $971/d
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/property_deed_cutout.png"
              tag="COMMERCIAL LEASE RIGIDITY"
              caption="Your lease charges the exact same dollar per square foot at 3 PM Tuesday as midnight Saturday."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/steel_clamp_cutout.png"
              tag="UNEVEN TRAFFIC REALITY"
              caption="Because crowds pack into two weekend nights, register volume splits sharply across the week."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_saturday_spike (530..1089) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3145}>
              <SafeKicker label="UNION HOSPITALITY REGISTER DATA · WEEKLY BAR REVENUE SHARE" tone="red" />
              <MarkerChart
                title="WEEKLY BAR SALES: *FRIDAY & SATURDAY CARRY FIVE NIGHTS*"
                subtitle="Union Hospitality OnPrem Insights (>25% Sat alone) & industry POS benchmark weekly share"
                data={[
                  { label: "Mon–Wed (3d)", value: 20, displayValue: "20%" },
                  { label: "Thu + Sun (2d)", value: 30, displayValue: "30%" },
                  { label: "Fri–Sat (2d)", value: 50, displayValue: "50%" },
                  { label: "Sat Alone", value: 26, displayValue: "25%+", isRed: true },
                ]}
                maxValue={60}
                surface="cream"
                x={88}
                y={176}
                width={1744}
                height={590}
                startFrame={-24}
                seed={3145}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep31/cocktail_glass_cutout.png"
                items={[
                  { label: "MON–WED SHARE", value: "20% (3 SLOW DAYS)" },
                  { label: "FRI–SAT SHARE", value: "~50% (2 PEAK NIGHTS)" },
                  { label: "SATURDAY ALONE", value: ">25% (UNION POS)", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3146}>
            <SafeKicker label="EMPIRICAL POS RECORD · UNION ONPREM INSIGHTS & WOMPLY" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="UNION HOSPITALITY ONPREM INSIGHTS · BAR REGISTER TRACKING"
              filingMeta="HIGH-VOLUME BAR POS BENCHMARK + WOMPLY DINING REVENUE DISTRIBUTION"
              excerptLines={[
                {
                  text: "Saturday night alone generates more than 25% of weekly sales at high-volume bars, with spirits orders peaking after midnight.",
                  highlightPhrase: "more than 25% of weekly sales",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Friday and Saturday deliver ~50% of weekly bar sales (54% Fri–Sun in Womply dining), yet a bar cannot shrink its room on Tuesday.",
                  highlightPhrase: "~50% of weekly bar sales",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Fixed walls on Tuesday — packed ceiling on Saturday!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/pos_tip_screen_cutout.png"
              items={[
                { label: "UNION HIGH-VOL BARS", value: "SAT ALONE > 25%", accent: true },
                { label: "WOMPLY DINING", value: "54% FRI–SUN SHARE" },
                { label: "SQUARE FOOTAGE", value: "CANNOT SHRINK MIDWEEK" },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3147}>
            <SafeKicker label="LOPSIDED NIGHTLIFE DEMAND · TWO NIGHTS SUBSIDIZE FIVE" tone="red" />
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
              <HeroMetricCard tag="MON–WED COMBINED" sub="Three slow weekdays!" accent="light" width={510}>
                20%
              </HeroMetricCard>
              <HeroMetricCard tag="FRI + SAT COMBINED" sub="Half of the whole week!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  ~50%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="SATURDAY ALONE" sub="Union high-volume bars!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  &gt;25%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep31/cocktail_glass_cutout.png"
              tag="POST-MIDNIGHT SPIRITS SURGE"
              caption="High-margin cocktail orders bunch up in a tiny weekend window — not spread evenly across seven evenings."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="FIXED WALLS, VARIABLE CROWDS"
              caption="You can't fold away 60% of your barroom on Tuesday night and unfold it back out on Friday at 10 PM."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_07_empty_cafe_seats.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="UNION REGISTER DATA · YOU CAN'T SHRINK THE ROOM ON TUESDAY"
          badgeText="SATURDAY > 25%"
          badgeSub="Friday and Saturday deliver ~50% of sales while midweek rooms sit quiet."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={450}
            y={220}
            width={1020}
            height={320}
            label="SATURDAY ALONE > 25%"
            startFrame={-6}
            durationFrames={S2[3].durationFrames + 24}
            seed={3148}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_tuesday_burn_math (1089..1635) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3149}>
              <SafeKicker label="$20,000/WK RECONCILED BAR LEDGER · THE MIDWEEK OPERATING HOLE" tone="red" />
              <PnLStatement
                filingTag="WEEKLY BAR P&L · $20,000 / WK SALES"
                title="Reconciled Weekly Bar Ledger"
                period="73% CONTRIB · $971/D FIXED"
                unitNote="24% COGS + 3% swipe · 33% labor"
                valueColLabel="PERIOD NET"
                pctColLabel="DAILY P&L"
                rows={[
                  { label: "Mon–Wed (20% · $4,000 sales)", value: "-$1,644", pct: "-$548 / day", highlightRed: true },
                  { label: "Thu + Sun (30% · $6,000 sales)", value: "+$338", pct: "+$169 / day" },
                  { label: "Fri–Sat (50% · $10,000 sales)", value: "+$2,508", pct: "+$1,254 / day", isSubtotal: true },
                  { label: "Weekly Pre-Tax Net Profit", value: "+$1,200", pct: "6.0% net", isTotal: true },
                ]}
                startFrame={-22}
                framesPerRow={3}
                circleRowIndex={0}
                circleStartFrame={8}
                x={88}
                y={176}
                width={1140}
              />
              <div style={{ position: "absolute", left: 1322, top: 204 }}>
                <HeroMetricCard tag="BY WEDNESDAY NIGHT" sub="-$548 lost every midweek day!" accent="red" width={510}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                    -$1,644
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "DAILY FIXED BURN", value: "$971 / DAY ($6,800/WK)" },
                  { label: "MON–WED HOLE", value: "-$1,644 (-$548/DAY)", accent: true },
                  { label: "WEEKLY NET KEPT", value: "+$1,200 (6.0%)" },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3150}>
            <SafeKicker label="TWO NIGHTS SUBSIDIZE FIVE · WEEKEND SURPLUS PLUGS MIDWEEK LOSS" tone="red" />
            <MarkerWaterfallChart
              title="HOW *MON–WED LOSSES* DRAIN WEEKEND PROFITS"
              subtitle="$20,000/wk bar P&L bridge: -$1,644 Mon–Wed hole + $338 Thu/Sun + $2,508 Fri–Sat = +$1,200 net"
              steps={[
                { label: "Mon–Wed", delta: -1644, displayValue: "-$1,644", kind: "negative", isRed: true },
                { label: "Thu + Sun", delta: 338, displayValue: "+$338", kind: "positive" },
                { label: "Fri–Sat", delta: 2508, displayValue: "+$2,508", kind: "positive" },
                { label: "Week Net", delta: 1200, displayValue: "+$1,200", kind: "total" },
              ]}
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={600}
              startFrame={-14}
              seed={3150}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "MON–WED DAILY", value: "-$548 / DAY LOST", accent: true },
                { label: "FRI–SAT SURPLUS", value: "+$1,254 / NIGHT" },
                { label: "WHOLE-WEEK NET", value: "+$1,200 (6.0%)" },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3151}>
            <SafeKicker label="WEDNESDAY NIGHT REALITY · DEEP IN THE RED BEFORE THURSDAY" tone="red" />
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
                label="CUMULATIVE MON–WED CASH POSITION ($20K/WK BAR)"
                fromValue="$0 MONDAY"
                toValue="-$1,644 HOLE"
                flipFrame={8}
                flipDuration={12}
                tone="ink"
                width={940}
                fontSize={76}
              />
              <HeroMetricCard tag="DAILY MIDWEEK BLEED" sub="Mon, Tue & Wed each!" accent="red" width={500}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  -$548/d
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "MON–WED CONTRIB.", value: "$973 / DAY" },
                { label: "FIXED + LABOR COST", value: "-$1,521 / DAY" },
                { label: "NET DAILY LOSS", value: "-$548 / DAY", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep31/broll/broll_05_empty_lounge.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="MIDWEEK OPERATING HOLE · -$548 LOST EVERY SLOW DAY"
          badgeText="MON–WED: -$1,644"
          badgeSub="Before a customer even orders water, fixed daily overhead burns $971."
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="MON–WED HOLE: -$1,644"
            unitLabel="$20K/WK BAR"
            bars={[
              { label: "Fri–Sat Surplus", value: 2508, displayValue: "+$2,508" },
              { label: "Mon–Wed Hole", value: 1644, displayValue: "-$1,644", isRed: true },
              { label: "Weekly Net", value: 1200, displayValue: "+$1,200" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S3[3].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_operating_leverage_cliff (1635..2169) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep31/broll/broll_06_empty_dining_room.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="HIGH OPERATING LEVERAGE · ZERO CUSHION FOR ONE LOST WEEKEND"
            badgeText="PERISHABLE SEATS"
            badgeSub="If a blizzard or street construction wipes out Saturday, those hours vanish forever."
            brightness={1.1}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/steel_clamp_cutout.png"
              label="ZERO BUFFER"
              sublabel="Can't bottle empty stools!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 24}
              seed={3152}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3153}>
            <SafeKicker label="HIGH OPERATING LEVERAGE · WHY ONE STORM BREAKS THE MONTH" tone="ink" />
            <MarkerFlowDiagram
              title="THE *OPERATING LEVERAGE* CLIFF"
              subtitle="Rigid fixed costs turn empty midweek nights into a trap with zero weekend margin of safety"
              layout="horizontal"
              surface="crimson"
              nodes={[
                { id: "t1", label: "168H FIXED LEASE", sub: "$971/day nonstop" },
                { id: "t2", label: "EMPTY TUESDAYS", sub: "-$1,644 Mon–Wed", isRed: true },
                { id: "t3", label: "ZERO BUFFER", sub: "1 storm = red ink", isRed: true },
              ]}
              edges={[
                { from: "t1", to: "t2", label: "Rigid Burn", isRed: true },
                { from: "t2", to: "t3", label: "No Cushion", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-20}
              seed={3153}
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
                  WHY FIXED COSTS TRAP BARS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  Packed weekends just climb back to zero — leaving zero cushion for weather or road closures.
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
                  PERISHABLE TIME INVENTORY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6 }}>
                  Unlike bottled spirits on a shelf, an empty Tuesday barstool cannot be saved and sold tomorrow.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "FIXED OVERHEAD", value: "100% NON-NEGOTIABLE" },
                { label: "ONE LOST SATURDAY", value: "-$1,254 PEAK SURPLUS", accent: true },
                { label: "UNSOLD STOOLS", value: "EXPIRE AT CLOSING TIME" },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3154}>
            <SafeKicker label="THE CLIFF MATH · ONE BAD SATURDAY WIPES OUT A WHOLE WEEK" tone="ink" />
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
              <HeroMetricCard tag="MIDWEEK HOLE TO CLIMB" sub="Mon–Wed deficit first!" accent="light" width={510} startFrame={-10}>
                -$1,644
              </HeroMetricCard>
              <HeroMetricCard tag="ONE SATURDAY SURPLUS" sub="Lost to a single storm!" accent="ink" width={510} startFrame={-10}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={-6}>
                  +$1,254
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="RESALE VALUE TOMORROW" sub="Empty barstools vanish!" accent="light" width={510} startFrame={-10}>
                <RedPenWrap mode="circle" padY={10} startFrame={-4}>
                  $0.00
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="HIGH OPERATING LEVERAGE"
              caption="When fixed costs dominate, small revenue dips trigger massive profit swings straight into red ink."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/house_key_cutout.png"
              tag="ZERO INVENTORY STORAGE"
              caption="You can store liquor bottles for years, but every unsold hour inside a leased barroom expires forever."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3155}>
            <SafeKicker label="THE PERISHABILITY RULE · YOU CAN'T BOTTLE AN EMPTY BARSTOOL" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="ONE LOST SATURDAY NIGHT"
              leftValue={1254}
              leftPrefix="-$"
              leftDecimals={0}
              leftSub="One blizzard, street closure, or quiet holiday wipes out peak Saturday contribution"
              unitCount={40}
              unitShape="box"
              rightEyebrow="ENTIRE WEEK'S NET PROFIT"
              rightStat="$1,200"
              rightSub="One missed Saturday erases the whole week's profit!"
              rightCutoutSrc="media/nbe/steel_clamp_cutout.png"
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
                { label: "ENTIRE WEEK NET", value: "+$1,200 (6.0%)" },
                { label: "ONE MISSED SATURDAY", value: "-$1,254 SURPLUS GONE", accent: true },
                { label: "CORE REALITY", value: "ZERO OPERATING CUSHION" },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
