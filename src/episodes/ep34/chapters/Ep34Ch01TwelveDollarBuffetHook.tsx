import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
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
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PerforatedStubTeardown } from "../../../components/nbe/PerforatedStubTeardown";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp34Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH01 = getEp34Chapter("ch01");
const B1 = getBeat(CH01, "b01_buffet_price_shock"); // 0..489 (489f)
const B2 = getBeat(CH01, "b02_modern_check_reality"); // 489..997 (508f)
const B3 = getBeat(CH01, "b03_hidden_paradox"); // 997..1531 (534f)

const S1 = sliceSubShots(B1, 165); // [163, 163, 163] = 489f

const S2 = [
  { id: "b02_thermal_check", startFrame: 0, durationFrames: 125 },
  { id: "b02_broll_cash", startFrame: 125, durationFrames: 148 },
  { id: "b02_cpi_bar", startFrame: 273, durationFrames: 120 },
  { id: "b02_bls_evidence", startFrame: 393, durationFrames: B2.durationFrames - 393 }, // 115f
];

const S3 = [
  { id: "b03_broll_apps", startFrame: 0, durationFrames: 150 },
  { id: "b03_plate_callout", startFrame: 150, durationFrames: 134 },
  { id: "b03_flat_split", startFrame: 284, durationFrames: 125 },
  { id: "b03_ledger_open", startFrame: 409, durationFrames: B3.durationFrames - 409 }, // 125f
];

/**
 * 3 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02:
 * S1[0](163, broll_01) + S2[1](148, broll_12) + S3[0](150, broll_03)
 * = 461f (30.1% of 1531f).
 */
export const brollDurationFrames = 461;

export const Ep34Ch01TwelveDollarBuffetHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 8, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 24 },
    { frame: B2.startFrame + S2[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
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
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_buffet_price_shock (0..489) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_01.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="THE $12 BUFFET PARADOX · PRICES DOUBLED, YET CHAINS COLLAPSED"
          badgeText="$12 → $20+ BUFFET"
          badgeSub="Dinner nearly doubled in a decade — yet big chains still collapsed."
          brightness={1.16}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep34/buffet_plate_cutout.png"
            label="$11.99 → $20+ CHECK"
            sublabel="Why did chains still go bust?"
            position="top-right"
            stickerSize={192}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3401}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3402}>
              <SafeKicker label="PHYSICAL TICKET TEARDOWN · 2015 NATIONAL AD VS. 2026 DOOR CHECK" tone="red" />
              <div style={{ position: "absolute", left: 220, top: 214 }}>
                <PerforatedStubTeardown
                  faceLabel="2015 TV AD DINNER"
                  faceValue="$11.99"
                  stubTag="UNLIMITED"
                  revealTitle="2026 REAL DOOR CHECK"
                  rows={[
                    { label: "Weekday Dinner Ticket", amount: "$16–$19", note: "Golden Corral Mar '26 menu" },
                    { label: "Separate Fountain Soda", amount: "+$3.99", note: "Unbundled ($2.79–$3.99)" },
                    { label: "Pre-Tax / Pre-Tip Total", amount: "$20+", note: "Nearly double the 2015 ad", accent: true },
                  ]}
                  footerNote="NOT NOSTALGIA: GOLDEN CORRAL NATIONAL TV AD ($11.99, 2014–15)"
                  tearStartFrame={8}
                  width={1480}
                  playSfx={false}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/buffet_plate_cutout.png"
                items={[
                  { label: "2014–15 NATIONAL AD", value: "$11.99 DINNER" },
                  { label: "OLD COUNTRY BUFFET", value: "$9.99–$10.99 ('10–'11)" },
                  { label: "2026 CHECK + DRINK", value: "$20+ PRE-TAX", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3403}>
            <SafeKicker label="DOCUMENTED MENU HISTORY · BEFORE THE FLAT-FEE MATH BROKE" tone="red" />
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
              <HeroMetricCard tag="OLD COUNTRY ('10–'11)" sub="Rival flat dinner plates!" accent="light" width={510} startFrame={-10}>
                $9.99
              </HeroMetricCard>
              <HeroMetricCard tag="GOLDEN CORRAL ('14–'15)" sub="150+ choices national TV!" accent="ink" width={510} startFrame={-10}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $11.99
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="2026 DINNER + DRINK" sub="Before sales tax or tip!" accent="red" width={510} startFrame={-10}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  $20+
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep34/buffet_plate_cutout.png"
              tag="ADWEEK DEC '14 · NRN FEB '15"
              caption="Golden Corral advertised unlimited dinner for $11.99 nationwide, with Thanksgiving buffets at $12.99 in 2016."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="STILL BLEEDING UNITS"
              caption="Even after hiking door tickets past $20 with a drink, major buffet chains kept filing bankruptcy and closing halls."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "2015 BENCHMARK", value: "$11.99 UNLIMITED" },
                { label: "2026 REAL CHECK", value: "$19–$23+ PRE-TAX", accent: true },
                { label: "PARADOX", value: "HIGHER BILL, FEWER HALLS", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_modern_check_reality (489..997) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3404}>
              <SafeKicker label="THE 2026 RECEIPT · WALK IN TODAY AND CLEAR $20 BEFORE TIP" tone="ink" />
              <ThermalReceipt
                header="BUFFET CHECK AUDIT"
                subHeader="MAR 2026 WEEKDAY DINNER + DRINK"
                items={[
                  { label: "ADULT DINNER", price: "$16–$19", sublabel: "Golden Corral weekday range (up from $11.99)" },
                  { label: "FOUNTAIN SODA", price: "$3.99", sublabel: "Sold separately ($2.79–$3.99)" },
                  { label: "PRE-TAX TOTAL", price: "$20+", sublabel: "Easily clears $20 before tax or tip" },
                  { label: "BLS CPI SCALED", price: "$18.82", sublabel: "Jan '15 $12.00 × +56.8% Food Away CPI" },
                ]}
                footer="PRE-TAX / PRE-TIP · BLS CUSR0000SEFV"
                highlightIndex={2}
                highlightStartFrame={4}
                circleIndex={2}
                circleStartFrame={8}
                printStartFrame={-18}
                framesPerLine={3}
                x={108}
                y={178}
                width={640}
                rotationDeg={-1.6}
              />
              <div
                style={{
                  position: "absolute",
                  left: 816,
                  right: 88,
                  top: 194,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "24px 30px",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                    BLS FOOD AWAY FROM HOME CPI (CUSR0000SEFV)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 78, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                    $12.00 → $18.82
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.28 }}>
                    Federal restaurant inflation jumped +56.8% from Jan 2015 to Jul 2026 — scaling the classic $12 meal past $18 before adding a drink.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3px solid ${NBE_COLORS.red}`,
                    padding: "22px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                      YET DINING ROOMS KEPT EMPTYING OUT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                      Steep price hikes did not rescue the old buffet chains — instead, traffic thinned out.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_SURFACES.ink.accentText, flexShrink: 0 }}>
                    +56.8%
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/iced_coffee_cup_cutout.png"
                items={[
                  { label: "WEEKDAY DINNER", value: "$16–$19 BASE" },
                  { label: "SEPARATE SODA", value: "+$2.79–$3.99" },
                  { label: "BLS CPI SCALED", value: "$18.82 (+56.8%)", accent: true },
                ]}
                bottom={104}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep34/broll/broll_12.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="FEDERAL DINING INFLATION · BLS FOOD AWAY FROM HOME CPI"
          badgeText="+56.8% DINING CPI"
          badgeSub="BLS Food Away inflation scales a $12 meal straight to $18.82."
          brightness={0.96}
        >
          <BrollFloatingStatChartNBE
            title="THE $12 MEAL SCALED TO 2026"
            unitLabel="PRE-TAX CHECK"
            bars={[
              { label: "2015 TV Ad Dinner", value: 11.99, displayValue: "$11.99" },
              { label: "BLS CPI Scaled (+56.8%)", value: 18.82, displayValue: "$18.82" },
              { label: "2026 Dinner + Soda", value: 20.5, displayValue: "$20+", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3405}>
            <SafeKicker label="THE CHECK CLIMB · INFLATION ALONE KILLED THE $12 SIGN" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="HOW A *$12 BUFFET* BECAME A $20+ CHECK"
                subtitle="Golden Corral 2015 national TV ad vs. BLS Food Away CPI (253 → 396.9) and 2026 dinner plus separate soda"
                rows={[
                  { label: "2015 National Ad", value: 11.99, displayValue: "$11.99", note: "150+ choices TV campaign" },
                  { label: "BLS CPI Scaled '26", value: 18.82, displayValue: "$18.82", note: "+56.8% Food Away (Jan '15–Jul '26)" },
                  { label: "2026 Check + Soda", value: 20.48, displayValue: "$20.48+", isRed: true, note: "$16–$19 dinner + $2.79–$3.99 drink" },
                ]}
                maxValue={24}
                surface="cream"
                framed={false}
                width={1744}
                height={590}
                startFrame={-10}
                rowStaggerFrames={4}
                barDurationFrames={14}
                seed={3405}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "JAN '15 CPI INDEX", value: "253.0 (SEFV)" },
                { label: "JUL '26 CPI INDEX", value: "396.9 (+56.8%)", accent: true },
                { label: "NOV '26 YOY PACE", value: "+3.9% FOOD AWAY" },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3406}>
            <SafeKicker label="PRIMARY FEDERAL DATA · BLS CPI & 2026 MENU AUDIT" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="BUREAU OF LABOR STATISTICS · CPI FOOD AWAY FROM HOME (CUSR0000SEFV)"
              filingMeta="JAN 2015 – JUL 2026 CUMULATIVE INDEX (253 → 396.9) · NOV 2026 YOY +3.9%"
              excerptLines={[
                {
                  text: "Food Away from Home prices climbed +56.8% from Jan 2015 to Jul 2026 (+39.5% vs. 2019), scaling a $12.00 buffet meal to $18.82.",
                  highlightPhrase: "climbed +56.8% from Jan 2015 to Jul 2026",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Add a separate $2.79–$3.99 fountain drink onto a $16–$19 dinner ticket and the check clears $20 before tax — yet halls still emptied.",
                  highlightPhrase: "clears $20 before tax — yet halls still emptied",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Higher checks couldn't save the rooms!"
              x={140}
              y={176}
              width={1540}
              startFrame={-10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "CPI VS. 2015", value: "+56.8% ($18.82)" },
                { label: "CPI VS. 2019", value: "+39.5% MENU JUMP" },
                { label: "RESULT", value: "EMPTYING DINING HALLS", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_hidden_paradox (997..1531) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep34/broll/broll_03.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="THE REAL TRAP · WHY HIGHER GROCERIES ALONE DON'T EXPLAIN IT"
            badgeText="THE HIDDEN TRAP"
            badgeSub="Normal grills reprice one steak — buffets reprice the whole room."
            brightness={1.04}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep34/chafing_dish_cutout.png"
              label="NOT JUST GROCERIES"
              sublabel="Flat-fee math turns hostile!"
              position="top-right"
              stickerSize={192}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 24}
              seed={3407}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3408}>
            <SafeKicker label="THE PRICING TRAP · ONE FLAT DOOR FEE FOR EVERY APPETITE" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep34/buffet_plate_cutout.png"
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
                  label: "FLAT DOOR TICKET",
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
                  label: "UNLIMITED PLATES",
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
                  label: "HOSTILE MATH",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: 2,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep34/serving_tongs_cutout.png"
              items={[
                { label: "A LA CARTE GRILL", value: "REPRICES ONE STEAK" },
                { label: "FLAT-FEE BUFFET", value: "CHANGES WHO WALKS IN", accent: true },
                { label: "TRIGGER", value: "HIGHER DOOR TICKET", accent: true },
              ]}
              bottom={104}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3409}>
            <SafeKicker label="THE STRUCTURAL SPLIT · GRILL MENU VS. FLAT-FEE BUFFET" tone="ink" />
            <MarkerSplitBar
              title="WHY RAISING A FLAT TICKET *BACKFIRES*"
              subtitle="Unlike a normal steakhouse, an all-you-can-eat door hike shifts the mix of appetites inside the room"
              segments={[
                { label: "Normal Grill: Per-Item Pass-Through", value: 50, displayValue: "PER-ITEM" },
                { label: "Buffet: Flat Ticket Alters Guest Mix", value: 50, displayValue: "LIGHT EXITS", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3409}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 556,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.ink}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                  1. NORMAL GRILL · PER-ITEM MENU
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  PASS COST TO ONE STEAK ORDER
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  When beef climbs, the kitchen adds $2 to the steak line or trims 1 oz — salad diners never leave.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.red}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.3 }}>
                  2. FLAT-FEE BUFFET · ADVERSE SELECTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.red, marginTop: 6 }}>
                  PRICE HIKE EXPELS LIGHT EATERS
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  Raising one flat door fee chases off modest diners first, leaving heavier plates that push food cost higher.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/burger_cutout.png"
              items={[
                { label: "REGULAR GRILL", value: "KEEPS SAME CROWD" },
                { label: "FLAT BUFFET HIKE", value: "PRICES OUT LIGHT EATERS", accent: true },
                { label: "NEXT CHAPTER", value: "GYM VS. BUFFET MATH" },
              ]}
              bottom={104}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3410}>
              <SafeKicker label="OPEN THE LEDGER · THE MATH THAT KILLED THE $12 BUFFET" tone="ink" />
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
                <HeroMetricCard tag="2015 DOOR SIGN" sub="National TV bargain!" accent="light" width={510} startFrame={-10}>
                  $11.99
                </HeroMetricCard>
                <HeroMetricCard tag="2026 CHECK + SODA" sub="BLS CPI +56.8% surge!" accent="ink" width={510} startFrame={-10}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    $20+
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="REAL CULPRIT" sub="Let's open the ledger!" accent="light" width={510} startFrame={-10}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    MATH
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep34/buffet_plate_cutout.png"
                tag="THE FLAT-FEE PARADOX"
                caption="When an unlimited kitchen raises its door price to survive inflation, its own cross-subsidy turns hostile."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/ep34/serving_tongs_cutout.png"
                tag="NEXT · THE GYM BENCHMARK"
                caption="Why flat-fee pricing prints reliable cash for gyms — and flips upside down inside a buffet."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep34/chafing_dish_cutout.png"
                items={[
                  { label: "CLASSIC PRICE", value: "$11.99 ('14–'15)" },
                  { label: "2026 REALITY", value: "$20+ WITH SODA", accent: true },
                  { label: "ROOT CAUSE", value: "FLAT-FEE ADVERSE SELECTION", accent: true },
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
