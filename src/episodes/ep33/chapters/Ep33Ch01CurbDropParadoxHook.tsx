import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp33Chapter,
} from "./chapterHelpers";

const CH01 = getEp33Chapter("ch01");
const B1 = getBeat(CH01, "b01_curb_drop_hook"); // 0..709 (709f)
const B2 = getBeat(CH01, "b02_sticker_reality"); // 709..1324 (615f)
const B3 = getBeat(CH01, "b03_asymmetric_twist"); // 1324..1886 (562f)

const S1 = [
  { id: "b01_broll_lot", startFrame: 0, durationFrames: 150 },
  { id: "b01_myth_vs_real_bar", startFrame: 150, durationFrames: 140 },
  { id: "b01_evidence_myth", startFrame: 290, durationFrames: 140 },
  { id: "b01_broll_keys", startFrame: 430, durationFrames: 145 },
  { id: "b01_day1_metrics", startFrame: 575, durationFrames: B1.durationFrames - 575 }, // 134f
];

const S2 = [
  { id: "b02_split_flap", startFrame: 0, durationFrames: 158 },
  { id: "b02_broll_pov", startFrame: 158, durationFrames: 145 },
  { id: "b02_key_fob_callout", startFrame: 303, durationFrames: 162 },
  { id: "b02_retained_split", startFrame: 465, durationFrames: B2.durationFrames - 465 }, // 150f
];

const S3 = [
  { id: "b03_broll_desert", startFrame: 0, durationFrames: 140 },
  { id: "b03_suspicion_flow", startFrame: 140, durationFrames: 220 },
  { id: "b03_nobel_tease", startFrame: 360, durationFrames: B3.durationFrames - 360 }, // 202f
];

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02:
 * S1[0](150, broll_01) + S1[3](145, broll_02) + S2[1](145, broll_03) + S3[0](140, broll_05)
 * = 580f (30.8% of 1886f).
 */
export const brollDurationFrames = 580;

/** Opening Archetype: CounterintuitiveNumberReveal — $51,091 -> -$5,100 in 10 FT (Myth 20% Yr-1 vs Reality ~10% Day-1). */
const CounterintuitiveNumberReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 15, stiffness: 210, mass: 0.78 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        top: 196,
        width: 788,
        backgroundColor: "rgba(253,253,251,0.97)",
        border: `3px solid ${NBE_COLORS.ink}`,
        borderTop: `9px solid ${NBE_COLORS.red}`,
        padding: "22px 26px",
        boxShadow: "0 26px 52px rgba(17,17,17,0.42)",
        transform: `translateY(${((1 - cardP) * 20).toFixed(1)}px) rotate(-0.7deg)`,
        opacity: Math.min(1, cardP * 1.6),
        zIndex: 26,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 13.5,
          fontWeight: 800,
          letterSpacing: 1.7,
          color: NBE_COLORS.red,
          marginBottom: 10,
        }}
      >
        KBB NOV 2026 AVG · COUNTERINTUITIVE CURB DROP
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 48px 1.25fr", alignItems: "center", gap: 12 }}>
        <div
          style={{
            backgroundColor: "#F2EFE7",
            border: `2px solid ${NBE_COLORS.ink}`,
            padding: "14px 16px",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.muted }}>
            SHOWROOM PRICE
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 4 }}>
            $51,091
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_COLORS.inkSoft, marginTop: 6 }}>
            MYTH: -20% (TAKES 1 YR)
          </div>
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.red, textAlign: "center" }}>
          →
        </div>
        <div
          style={{
            backgroundColor: NBE_COLORS.ink,
            border: `2.5px solid ${NBE_COLORS.red}`,
            padding: "14px 18px",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
            10 FEET PAST EXIT
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 54, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98, marginTop: 4 }}>
            -$5,100
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 6 }}>
            REALITY: ~10% DAY-1 HIT
          </div>
        </div>
      </div>
    </div>
  );
};

export const Ep33Ch01CurbDropParadoxHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2[3].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_curb_drop_hook (0..709) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_01.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="THE 10-FOOT PARADOX · ZERO WEAR, INSTANT $5,100 LOSS"
          badgeText="-$5,100 IN 10 FT"
          badgeSub="Nothing broke inside the engine — yet rolling past the lot exit immediately slashes resale value ~10%."
          brightness={1.1}
        >
          <CounterintuitiveNumberReveal />
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/car_key_fob_cutout.png"
            label="MYTH 20% VS REAL ~10%"
            sublabel="Day-1 title-transfer hit!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3301}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3302}>
            <SafeKicker label="MYTH VS. TRACKED DATA · HOW DEEP IS THE INSTANT CURB DROP?" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="THE 20% RUMOR: *HALF AS DEEP* ON DAY ONE"
                subtitle="Edmunds & CARFAX depreciation benchmarks applied to KBB's $51,091 average U.S. new-car price"
                rows={[
                  { label: "10-Ft Showroom Myth", value: 20, displayValue: "-20% MYTH", note: "Debunked by Edmunds" },
                  { label: "Actual Day-1 Curb", value: 10, displayValue: "~10% REAL", isRed: true, note: "9-11% (~$5,109) title drop" },
                  { label: "Actual Full Year 1", value: 20, displayValue: "~20% YR 1", note: "KBB / Edmunds (~$10,218)" },
                ]}
                maxValue={24}
                surface="cream"
                framed={false}
                width={1744}
                height={590}
                startFrame={-10}
                rowStaggerFrames={4}
                barDurationFrames={14}
                seed={3302}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/red_sedan_cutout.png"
              items={[
                { label: "SHOWROOM RUMOR", value: "20% OFF LOT (MYTH)" },
                { label: "ACTUAL DAY-1 DROP", value: "9-11% (~$5,109)", accent: true },
                { label: "ACTUAL YEAR-1 DROP", value: "~20% (~$10,218)" },
              ]}
              bottom={108}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3303}>
              <SafeKicker label="PRIMARY AUTO DATA · EDMUNDS, CARFAX & KBB BENCHMARKS" tone="ink" />
              <EvidenceHighlightCard
                sourceHeader="EDMUNDS & CARFAX DEPRECIATION AUDIT · KBB NOV 2026 ATP"
                filingMeta="EMPIRICAL U.S. NEW-VEHICLE RESALE BENCHMARK ($51,091 AVG PRICE)"
                excerptLines={[
                  {
                    text: "Auto trackers debunk the 20%-off-the-lot rumor: immediate title-transfer depreciation runs roughly 9% to 11% (~$5,109 on $51,091).",
                    highlightPhrase: "immediate title-transfer depreciation runs roughly 9% to 11%",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "The steeper ~20% drop (~$10,218) unfolds over the full first year — while CARFAX tracks over 10% vanishing in Month 1 alone.",
                    highlightPhrase: "CARFAX tracks over 10% vanishing in Month 1 alone",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Half the rumor — still $5,100 gone in 10 feet!"
                x={140}
                y={176}
                width={1540}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "KBB AVG NEW CAR", value: "$51,091 (NOV 2026)" },
                  { label: "CARFAX MONTH-1", value: ">10% INSTANT DROP", accent: true },
                  { label: "EDMUNDS / KBB YR-1", value: "15% TO 20% LOSS" },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_02.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="TITLE TRANSFER · THE MOMENT KEYS CHANGE HANDS"
          badgeText="9%–11% INSTANT HIT"
          badgeSub="Signing the title turns a showroom car into a used vehicle — slicing ~$5,109 before tax."
          brightness={1.0}
        >
          <BrollFloatingStatChartNBE
            title="NEW-CAR DROP MILESTONES"
            unitLabel="ON $51,091"
            bars={[
              { label: "Day-1 Curb (~10%)", value: 10, displayValue: "-$5,109", isRed: true },
              { label: "End Year 1 (~20%)", value: 20, displayValue: "-$10,218" },
              { label: "5-Yr Avg (41.8%)", value: 41.8, displayValue: "-$21,356" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[3].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3304}>
            <SafeKicker label="THE REAL CURB MATH · $51,091 STICKER MEETS TITLE TRANSFER" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 200,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="AVG NEW-CAR ATP" sub="KBB Nov 2026 benchmark!" accent="light" width={510} startFrame={-10}>
                $51,091
              </HeroMetricCard>
              <HeroMetricCard tag="10-FOOT HAIRCUT" sub="~10% off before sales tax!" accent="red" width={510} startFrame={-10}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  -$5,109
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="DAY-1 RESALE" sub="Identical engine & tires!" accent="ink" width={510} startFrame={-10}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  $45,982
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 564,
                backgroundColor: "#181B22",
                border: "2px solid rgba(250,250,247,0.22)",
                borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                padding: "22px 30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 24,
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: "0.08em" }}>
                  BEFORE NON-REFUNDABLE SALES TAX &amp; DOC FEES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, fontWeight: 700, color: "#FAFAF7", marginTop: 6, lineHeight: 1.24 }}>
                  Even after debunking the 20% myth, crossing the dealer curb wipes roughly $5,100 off an average $51,091 U.S. car.
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 42, fontWeight: 900, color: NBE_SURFACES.ink.accentText, lineHeight: 1.0 }}>
                  ~10%
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "#FAFAF7", letterSpacing: "0.08em", marginTop: 4 }}>
                  DAY-1 DROP
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep33/car_key_fob_cutout.png"
              tag="NEW-TO-USED BOUNDARY"
              caption="The odometer barely moves, yet registering the title puts the car in a totally different market."
              left={88}
              bottom={108}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="RECORD $53,167 MSRP"
              caption="KBB Nov 2026 shows incentives averaged 6.8% (~$3,464), leaving a $51,091 transaction price."
              right={88}
              bottom={108}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_sticker_reality (709..1324) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3305}>
              <SafeKicker label="THE STICKER REALITY · ROLL PAST THE EXIT, WATCH $5,109 VANISH" tone="red" />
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
                  label="KBB AVG NEW-CAR VALUE · 10 FEET PAST EXIT GATE"
                  fromValue="$51,091"
                  toValue="$45,982"
                  flipFrame={8}
                  flipDuration={10}
                  tone="ink"
                  width={1060}
                  fontSize={86}
                />
                <HeroMetricCard tag="INSTANT HAIRCUT" sub="Before sales tax & fees!" accent="red" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    -$5,109
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep33/red_sedan_cutout.png"
                tag="MECHANICALLY IDENTICAL"
                caption="Fresh rubber, spotless synthetic oil, and zero dings — indistinguishable from the car behind it on the lot."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/thermal_receipt_cutout.png"
                tag="TAX & FEES ON TOP"
                caption="Non-refundable state sales tax and registration fees pile extra unrecoverable cash onto the Day-1 dip."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "DEALER EXIT PRICE", value: "$51,091 ATP" },
                  { label: "10-FOOT RESALE", value: "$45,982 (~90%)", accent: true },
                  { label: "MECHANICAL WEAR", value: "ZERO (0 MILES)" },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_03.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="SPOTLESS MECHANICS · TIRES FRESH, ENGINE OIL CLEAN"
          badgeText="0% WEAR · -10% PRICE"
          badgeSub="Mechanically identical to the showroom floor — yet resale buyers demand a $5,100 discount."
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/red_sedan_cutout.png"
            label="IDENTICAL HARDWARE"
            sublabel="So why the instant -$5,100?"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
            seed={3306}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3307}>
            <SafeKicker label="THE PARADOX · SAME CAR, SAME ENGINE, TOTALLY DIFFERENT PRICE" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep33/car_key_fob_cutout.png"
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
                  label: "0% TIRE WEAR",
                  noteX: 112,
                  noteY: 256,
                  curveOffset: -26,
                  startFrame: -6,
                },
                {
                  fromX: 1300,
                  fromY: 312,
                  toX: 1125,
                  toY: 368,
                  label: "SPOTLESS ENGINE",
                  noteX: 1320,
                  noteY: 236,
                  curveOffset: 26,
                  startFrame: -2,
                },
                {
                  fromX: 1300,
                  fromY: 548,
                  toX: 1120,
                  toY: 506,
                  label: "-$5,109 TITLE HIT",
                  noteX: 1320,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: 2,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/red_sedan_cutout.png"
              items={[
                { label: "ENGINE & OIL", value: "FACTORY FRESH" },
                { label: "SHOWROOM TWIN", value: "$51,091 STICKER" },
                { label: "CURB RESALE BID", value: "~$45,982 (-10%)", accent: true },
              ]}
              bottom={108}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3308}>
            <SafeKicker label="THE DAY-1 SPLIT · 90% RETAINED VS. 10% INSTANT EVAPORATION" tone="red" />
            <MarkerSplitBar
              title="DAY-1 VALUE SPLIT: *10% EVAPORATES* AT THE EXIT"
              subtitle="KBB Nov 2026 average ($51,091) after immediate title transfer — before non-refundable sales tax"
              segments={[
                { label: "Retained Resale Value (~90%)", value: 90, displayValue: "90% ($45,982)" },
                { label: "Instant Curb Drop (~10%)", value: 10, displayValue: "-10%", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={212}
              width={1744}
              height={390}
              startFrame={-12}
              seed={3308}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/car_key_fob_cutout.png"
              items={[
                { label: "PHYSICAL WEAR", value: "0.0% (10 FEET)" },
                { label: "TITLE-TRANSFER DROP", value: "~10% (-$5,109)", accent: true },
                { label: "THE REAL CULPRIT", value: "NOT RUBBER OR OIL", accent: true },
              ]}
              bottom={108}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_asymmetric_twist (1324..1886) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep33/broll/broll_05.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="THE ASYMMETRIC TWIST · STRANGERS ASSUME YOU FOUND A FLAW"
            badgeText="THE LEMON SUSPICION"
            badgeSub="Buyers can't see inside your transmission — yet the second you resell, they suspect you already did."
            brightness={1.16}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep33/fresh_lemon_cutout.png"
              label="WHY SELL SO FAST?"
              sublabel="Hidden defect suspicion!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
              seed={3309}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3310}>
            <SafeKicker label="THE ECONOMIC TRAP · INFORMATION TILTS THE INSTANT YOU RESELL" tone="ink" />
            <MarkerFlowDiagram
              title="WHY A STRANGER *WON'T PAY* SHOWROOM PRICE"
              subtitle="Even a spotless car looks suspicious the moment a private seller offers it back for sale"
              layout="horizontal"
              surface="cream"
              nodes={[
                { id: "n1", label: "YOU RESELL", sub: "Barely touched car" },
                { id: "n2", label: "BUYER DOUBT", sub: "Can't see inside" },
                { id: "n3", label: "LEMON FEAR", sub: "Assumes hidden flaw", isRed: true },
                { id: "n4", label: "-$5,100 BID", sub: "Risk discount priced", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "Private Info" },
                { from: "n2", to: "n3", label: "Suspicion", isRed: true },
                { from: "n3", to: "n4", label: "Haircut", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-12}
              seed={3310}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 664,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2px solid ${NBE_COLORS.ink}`,
                  borderLeft: `6px solid ${NBE_COLORS.ink}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.2 }}>
                  SELLER&apos;S PRIVATE KNOWLEDGE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.3 }}>
                  You know the engine oil, transmission, and suspension are factory fresh after 10 feet.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `2px solid ${NBE_COLORS.red}`,
                  borderLeft: `6px solid ${NBE_COLORS.red}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2 }}>
                  STRANGER&apos;S RATIONAL DISCOUNT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.3 }}>
                  Buyers assume an immediate reseller spotted a hidden flaw—and slash ~$5,100 upfront.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/fresh_lemon_cutout.png"
              items={[
                { label: "WHAT YOU KNOW", value: "TRUE CAR HEALTH" },
                { label: "WHAT BUYER FEARS", value: "HIDDEN ENGINE FLAW", accent: true },
                { label: "MARKET RESULT", value: "INSTANT -$5,100 TAX", accent: true },
              ]}
              bottom={108}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3311}>
              <SafeKicker label="THE NOBEL NAME · ADVERSE SELECTION SHAPES FAR MORE THAN CARS" tone="ink" />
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
                <HeroMetricCard tag="1970 PAPER" sub="Rejected 3 times first!" accent="light" width={510} startFrame={-10}>
                  13 PAGES
                </HeroMetricCard>
                <HeroMetricCard tag="2001 NOBEL PRIZE" sub="Asymmetric information!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    LEMONS
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="INSTANT CURB TAX" sub="Let's run the math!" accent="light" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    -$5,100
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep33/fresh_lemon_cutout.png"
                tag="GEORGE AKERLOF (1970)"
                caption="One playful used-car metaphor exposed how hidden information breaks insurance, credit, and retail markets."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/rubber_stamp_cutout.png"
                tag="NEXT UP · THE 3 REJECTIONS"
                caption="Before winning the 2001 Nobel Prize, top economics editors dismissed Akerlof's paper as trivial or flat-out wrong."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep33/car_key_fob_cutout.png"
                items={[
                  { label: "CURB HAIRCUT", value: "~10% (-$5,109)" },
                  { label: "THEORY NAME", value: "MARKET FOR LEMONS", accent: true },
                  { label: "SCOPE", value: "CARS, HEALTH & LOANS" },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
