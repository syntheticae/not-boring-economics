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
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  MarkerDonutChart,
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
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp39Chapter,
} from "./chapterHelpers";

const CH06 = getEp39Chapter("ch06");
const B1 = getBeat(CH06, "b01_sticker_shock_brochure"); // 0..516 (516f)
const B2 = getBeat(CH06, "b02_net_price_reveal"); // 516..988 (472f)
const B3 = getBeat(CH06, "b03_price_discrimination_engine"); // 988..1559 (571f)
const B4 = getBeat(CH06, "b04_total_cost_squeeze"); // 1559..2243 (684f)

/** Beat 1 (516f): S0 broll_09 caps launch (170f, startFrom=58) + S1 ThermalReceipt (124f) + S2 ink private sticker (112f) + S3 crimson myth (110f). */
const B1_S0_DUR = 170;
const B1_S1_DUR = 124;
const B1_S2_DUR = 112;
const B1_S3_DUR = Math.max(80, B1.durationFrames - B1_S0_DUR - B1_S1_DUR - B1_S2_DUR); // 110f

/** Beat 2 (472f): S0 broll_10 (180f) + S1 Public MarkerSplitBar (158f) + S2 Private MarkerSplitBar ink (134f). */
const B2_S0_DUR = 180;
const B2_S1_DUR = 158;
const B2_S2_DUR = Math.max(90, B2.durationFrames - B2_S0_DUR - B2_S1_DUR); // 134f

/** Beat 3 (571f): S0 broll_11 (172f) + S1 MarkerDonutChart ink (140f) + S2 Airline MarkerFlowDiagram (135f) + S3 CutoutStage diploma (124f). */
const B3_S0_DUR = 172;
const B3_S1_DUR = 140;
const B3_S2_DUR = 135;
const B3_S3_DUR = Math.max(90, B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR); // 124f

/** Beat 4 (684f): S0 broll_12 (168f) + S1 StagedMarkerLineChart (150f) + S2 Budget Squeeze ink (136f) + S3 SplitFlapCounterNBE (120f) + S4 crimson bridge (110f). */
const B4_S0_DUR = 168;
const B4_S1_DUR = 150;
const B4_S2_DUR = 136;
const B4_S3_DUR = 120;
const B4_S4_DUR = Math.max(90, B4.durationFrames - B4_S0_DUR - B4_S1_DUR - B4_S2_DUR - B4_S3_DUR); // 110f

/**
 * 4 unique disjoint Ch06 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch05 or Ch07:
 * B1_S0(170, broll_09) + B2_S0(180, broll_10) + B3_S0(172, broll_11) + B4_S0(168, broll_12)
 * = 690f (30.8% of 2243f).
 */
export const brollDurationFrames = 690;

export const Ep39Ch06: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + B1_S0_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + B1_S0_DUR + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 24 },
    { frame: B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR + 6, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B2.startFrame + B2_S0_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + B2_S0_DUR + B2_S1_DUR + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + B3_S0_DUR + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_S0_DUR + B3_S1_DUR + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + 12, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH06.beats)}
        silenceDips={[
          { startFrame: B2.startFrame - 10, endFrame: B2.startFrame, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_sticker_shock_brochure (0..516, 516f) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_09.mp4"
          mode="fullbleed"
          kicker="CHAPTER 06 · THE STICKER PRICE ILLUSION"
          badgeText="STICKER SHOCK"
          badgeSub="Headline brochure prices look crushing — but who pays them?"
          startFrom={0}
          playbackRate={0.58}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/graduation_cap_cutout.png"
            label="COLLEGE BOARD 2026"
            sublabel="$12,290 pub · $46,350 priv!"
            position="top-right"
            stickerSize={160}
            startFrame={52}
            durationFrames={B1_S0_DUR - 42}
            seed={3961}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR} durationInFrames={B1_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3962}>
              <SafeKicker label="COLLEGE BOARD TRENDS 2026 · 2026–27 PUBLISHED STICKER PRICES" tone="red" />

              <ThermalReceipt
                header="2026–27 STICKER LIST"
                subHeader="COLLEGE BOARD TRENDS IN COLLEGE PRICING (2026$)"
                items={[
                  { label: "PUBLIC 4-YR IN-STATE T&F", price: "$12,290", sublabel: "+94% real over 30 yrs ($6,320 in 1996–97)" },
                  { label: "PUBLIC 4-YR OUT-OF-STATE", price: "$32,730", sublabel: "Nonresident tuition & mandatory fees" },
                  { label: "PUBLIC 4-YR TOTAL BUDGET", price: "$32,030", sublabel: "In-state tuition, housing, meals & books" },
                  { label: "PRIVATE NONPROFIT T&F", price: "$46,350", sublabel: "+68% real over 30 yrs ($27,530 in 1996–97)" },
                  { label: "PRIVATE TOTAL BUDGET", price: "$67,610", sublabel: "Full published annual cost of attendance" },
                ]}
                footer="HEADLINE BROCHURE RATES · BEFORE GRANT AID"
                printStartFrame={-18}
                framesPerLine={3}
                highlightIndex={0}
                highlightStartFrame={6}
                circleIndex={3}
                circleStartFrame={24}
                x={88}
                y={168}
                width={790}
                rotationDeg={-1.2}
                showBarcode={false}
              />

              <div
                style={{
                  position: "absolute",
                  right: 88,
                  top: 178,
                  width: 890,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_COLORS.ink}`,
                    padding: "26px 32px",
                    boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    PUBLIC FOUR-YEAR IN-STATE (2026–27)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.96, marginTop: 8 }}>
                    $12,290 STICKER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.32 }}>
                    Add dorm housing, meals, books, and living costs and the published annual public budget hits $32,030.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `9px solid ${NBE_COLORS.red}`,
                    padding: "26px 32px",
                    boxShadow: "0 18px 36px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    PRIVATE NONPROFIT FOUR-YEAR (2026–27)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 0.96, marginTop: 8 }}>
                    $46,350 STICKER
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.32 }}>
                    Full private cost of attendance reaches $67,610 a year on the brochure before grants enter the picture.
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "PUBLIC IN-STATE T&F", value: "$12,290 ($32,030 TOTAL)" },
                  { label: "PRIVATE NONPROFIT T&F", value: "$46,350 ($67,610 TOTAL)", accent: true },
                  { label: "30-YR REAL STICKER", value: "+94% PUB · +68% PRIV", accent: true },
                ]}
                bottom={90}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR} durationInFrames={B1_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3963}>
            <SafeKicker label="THE BROCHURE BENCHMARK · PUBLISHED 30-YEAR CLIMB (2026$)" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 36,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.72)",
                  padding: "28px 34px",
                  minHeight: 390,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                    PUBLIC FOUR-YEAR (1996–97 → 2026–27)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                    $6,320 → $12,290
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                    Published in-state sticker tuition jumped +94% over three decades in constant 2026 dollars; nonresident sticker hit $32,730.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                  FULL PUBLIC BUDGET: $32,030 / YR
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "28px 34px",
                  minHeight: 390,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    PRIVATE NONPROFIT (1996–97 → 2026–27)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                    $27,530 → $46,350
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                    Private nonprofit list prices climbed +68% in real terms, pushing headline four-year budgets past a quarter-million dollars.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                  FULL PRIVATE BUDGET: $67,610 / YR
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="THE BROCHURE ASSUMPTION"
              caption="Glance at $12,290 or $46,350 and it looks like every incoming freshman writes that full headline check."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "PUBLIC 30-YR", value: "$6,320 → $12,290 (+94%)" },
                { label: "PRIVATE 30-YR", value: "$27,530 → $46,350 (+68%)", accent: true },
                { label: "REALITY CHECK", value: "MOST STUDENTS PAY FAR LESS", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + B1_S0_DUR + B1_S1_DUR + B1_S2_DUR} durationInFrames={B1_S3_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3964}>
            <SafeKicker label="THE HEADLINE MYTH · WHO ACTUALLY WRITES THE FULL CHECK?" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="BROCHURE LIST PRICE"
                sub="Most freshmen never pay it!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="x-strike" padY={12} startFrame={4} color="#FFFFFF">
                  $46,350
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  STICKER PRICE ≠ NET TUITION
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  Almost anyone glancing at a financial aid brochure assumes every freshman pays full list.
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Strip out federal, state, and institutional grants — and average net tuition collapses dramatically.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="COLLEGE BOARD NET-PRICE AUDIT (2026–27)"
              caption="Next: subtract $184.4B in combined grant aid from $12,290 public and $46,350 private sticker prices."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "HEADLINE PUBLIC", value: "$12,290 LIST" },
                { label: "HEADLINE PRIVATE", value: "$46,350 LIST" },
                { label: "ACTUAL NET BILL", value: "REVEALED AFTER GRANTS →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_net_price_reveal (516..988, 472f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="NET PRICE REVEAL · COLLEGE BOARD TRENDS 2026"
          badgeText="NOT FULL PRICE"
          badgeSub="Subtract federal, state & campus grants — net tuition plunges."
          playbackRate={0.82}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/desk_calculator_cutout.png"
            label="84.4% PUBLIC CUT"
            sublabel="Average net drops to $1,920!"
            position="top-right"
            stickerSize={156}
            startFrame={58}
            durationFrames={B2_S0_DUR - 48}
            seed={3965}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3966}>
              <SafeKicker label="PUBLIC FOUR-YEAR IN-STATE · STICKER VS. NET TUITION (2026–27)" tone="red" />
              <MarkerSplitBar
                title="PUBLIC IN-STATE NET TUITION DROPS TO *$1,920* (84.4% OFF)"
                subtitle="College Board Trends 2026 (FTFT in-state students): $12,290 sticker minus $10,370 combined federal, state & campus grants"
                segments={[
                  { label: "Combined Grants & Tax Aid ($10,370)", value: 84.4, displayValue: "84.4% CUT", isRed: true },
                  { label: "Avg Net Tuition Paid ($1,920)", value: 15.6, displayValue: "$1,920 NET" },
                ]}
                surface="cream"
                x={88}
                y={174}
                width={1744}
                height={310}
                startFrame={-12}
                seed={3966}
              />

              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 506,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 32,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "22px 28px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                    PUBLIC 4-YR IN-STATE NET T&amp;F
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 6 }}>
                    $1,920 (DOWN FROM $4,600 PEAK)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                    Average net in-state tuition fell sharply from its $4,600 real peak in 2012–13 after expanded grants.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `8px solid ${NBE_COLORS.ink}`,
                    padding: "22px 28px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                    PUBLIC TWO-YEAR COMMUNITY COLLEGES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 6 }}>
                    $0 AVG NET TUITION SINCE 09–10
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                    Grants have covered 100% of average public two-year tuition and fees for over fifteen years.
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep39/graduation_cap_cutout.png"
                items={[
                  { label: "PUBLIC STICKER", value: "$12,290 PUBLISHED" },
                  { label: "COMBINED GRANT CUT", value: "84.4% DISCOUNT", accent: true },
                  { label: "AVG NET TUITION", value: "$1,920 IN-STATE", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_S0_DUR + B2_S1_DUR} durationInFrames={B2_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3967}>
            <SafeKicker label="PRIVATE NONPROFIT FOUR-YEAR · STICKER VS. NET TUITION (2026–27)" tone="red" />
            <MarkerSplitBar
              title="PRIVATE NONPROFIT NET TUITION DROPS TO *$17,280* (62.7% OFF)"
              subtitle="College Board Trends 2026: $46,350 published list price minus $29,070 in combined grants & campus scholarships"
              segments={[
                { label: "Combined Grants & Discounts ($29,070)", value: 62.7, displayValue: "62.7% CUT", isRed: true },
                { label: "Avg Net Tuition Paid ($17,280)", value: 37.3, displayValue: "$17,280 NET" },
              ]}
              surface="ink"
              x={88}
              y={174}
              width={1744}
              height={310}
              startFrame={-12}
              seed={3967}
            />

            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 506,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  borderTop: "8px solid rgba(250,250,247,0.72)",
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                  PUBLIC VS. PRIVATE DISCOUNT RATE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: "#FAFAF7", lineHeight: 1.0, marginTop: 6 }}>
                  84.4% PUB · 62.7% PRIV
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 8, lineHeight: 1.28 }}>
                  Both sectors post towering retail list prices and discount steeply for aid-eligible freshmen.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  WHO FUNDS THAT MASSIVE GAP?
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 1.0, marginTop: 6 }}>
                  $88.9B FROM SCHOOLS THEMSELVES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 8, lineHeight: 1.28 }}>
                  Nearly half of all grant dollars are campuses cutting their own headline sticker price.
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "PRIVATE STICKER", value: "$46,350 PUBLISHED" },
                { label: "GRANT DISCOUNT", value: "62.7% ($29,070 OFF)", accent: true },
                { label: "AVG NET TUITION", value: "$17,280 PRIVATE NP", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_price_discrimination_engine (988..1559, 571f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_11.mp4"
          mode="fullbleed"
          kicker="THE DISCOUNT ENGINE · COLLEGE BOARD 2025–26 AID"
          badgeText="$88.9B GRANTS"
          badgeSub="Schools themselves fund 48% of all grant aid via tuition discounts."
          playbackRate={0.85}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/diploma_scroll_cutout.png"
            label="48% INSTITUTIONAL"
            sublabel="$88.9B of $184.4B grants!"
            position="top-right"
            stickerSize={160}
            startFrame={50}
            durationFrames={B3_S0_DUR - 40}
            seed={3968}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3969}>
              <SafeKicker label="2025–26 TOTAL STUDENT AID ($285.8B) · GRANT BREAKDOWN" tone="red" />
              <MarkerDonutChart
                title="*$88.9B* (48%) OF ALL GRANTS ARE CAMPUS DISCOUNTS"
                subtitle="College Board Trends 2026: Out of $184.4B in total 2025–26 grants, universities funded nearly half themselves"
                slices={[
                  { label: "Institutional Tuition Discounts ($88.9B)", value: 88.9, displayValue: "$88.9B (48%)", isRed: true },
                  { label: "Federal, State & Private Grants ($95.5B)", value: 95.5, displayValue: "$95.5B (52%)" },
                ]}
                centerLabel="48%"
                centerSub="CAMPUS AID"
                surface="ink"
                x={120}
                y={170}
                width={1680}
                height={595}
                startFrame={-24}
                seed={3969}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "TOTAL 25–26 AID", value: "$285.8B ALL SOURCES" },
                  { label: "TOTAL GRANT AID", value: "$184.4B (NON-LOAN)" },
                  { label: "INSTITUTIONAL CUTS", value: "$88.9B (48% OF GRANTS)", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR} durationInFrames={B3_S2_DUR}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3970}>
            <SafeKicker label="PRICE DISCRIMINATION ENGINE · THE COMMERCIAL AIRLINE PLAYBOOK" tone="red" />
            <MarkerFlowDiagram
              title="THE *AIRLINE PRICING* ENGINE ON CAMPUS"
              subtitle="Post a towering sticker for wealthy, nonresident & loan-backed payers — then customize grants to fill every seat"
              layout="horizontal"
              nodes={[
                { id: "list", label: "1. HIGH LIST", sub: "$46,350 sticker", isRed: true },
                { id: "meter", label: "2. AID FORM", sub: "Income meter" },
                { id: "grant", label: "3. CUSTOM GRANT", sub: "$88.9B pool" },
                { id: "seat", label: "4. FULL CHAIRS", sub: "Max net revenue", isRed: true },
              ]}
              edges={[
                { from: "list", to: "meter", label: "FULL PAYERS" },
                { from: "meter", to: "grant", label: "SLIDING DISCOUNT", isRed: true },
                { from: "grant", to: "seat", label: "FILL EVERY SEAT", isRed: true },
                { from: "seat", to: "list", label: "RAISE NEXT LIST" },
              ]}
              surface="cream"
              x={88}
              y={168}
              width={1744}
              height={545}
              startFrame={-12}
              seed={3970}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              items={[
                { label: "TOP TIER", value: "WEALTHY, OOS & LOAN PAYERS" },
                { label: "PRICING METER", value: "FINANCIAL AID APPLICATIONS", accent: true },
                { label: "CAMPUS DISCOUNT POOL", value: "$88.9B / YR INSTITUTIONAL", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_S0_DUR + B3_S1_DUR + B3_S2_DUR} durationInFrames={B3_S3_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3971}>
            <SafeKicker label="THE HOUSEHOLD PRICING METER · PERSONALIZED TUITION CHECKS" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep39/diploma_scroll_cutout.png"
              cutoutWidth={490}
              rotationDeg={-3}
              x={186}
              y={224}
              arrowColor={NBE_SURFACES.ink.accentText}
              noteColor="#FAFAF7"
              startFrame={-10}
              callouts={[
                {
                  fromX: 1125,
                  fromY: 274,
                  toX: 730,
                  toY: 348,
                  label: "LIVE PRICING METER",
                  noteX: 1155,
                  noteY: 232,
                  curveOffset: -18,
                  startFrame: -8,
                },
                {
                  fromX: 1125,
                  fromY: 466,
                  toX: 745,
                  toY: 478,
                  label: "OOS & FULL-PAY STICKER",
                  noteX: 1155,
                  noteY: 424,
                  curveOffset: -4,
                  startFrame: -4,
                },
                {
                  fromX: 1125,
                  fromY: 646,
                  toX: 725,
                  toY: 590,
                  label: "CUSTOM GRANTS FILL SEATS",
                  noteX: 1155,
                  noteY: 604,
                  curveOffset: 16,
                  startFrame: 0,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "SAME DEGREE", value: "DIFFERENT CHECK PER FAMILY" },
                { label: "AID APPLICATIONS", value: "REVEAL WILLINGNESS TO PAY", accent: true },
                { label: "NEXT TWIST", value: "REAL STICKER ACTUALLY PEAKED", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_total_cost_squeeze (1559..2243, 684f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <SplitFootageDesk
          src="media/ep39/broll/broll_12.mp4"
          mode="fullbleed"
          kicker="THE HIDDEN TURNING POINT · REAL STICKER PLATEAU"
          badgeText="-8% REAL"
          badgeSub="Inflation-adjusted public sticker tuition actually fell since 2016."
          playbackRate={0.86}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="REAL 10-YR CHANGE (2016–26)"
            unitLabel="COLLEGE BOARD"
            bars={[
              { label: "Public 4-Yr Real Sticker", value: 8, displayValue: "-8% REAL", isRed: true },
              { label: "Private NP Real Sticker", value: 1, displayValue: "0% REAL" },
              { label: "Family Income (1995–2025)", value: 38, displayValue: "+38% REAL" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={B4_S0_DUR + 16}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3972}>
              <SafeKicker label="REAL STICKER PLATEAU VS. BUDGET SQUEEZE · NCES 330.10 & COLLEGE BOARD" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <StagedMarkerLineChart
                  title="REAL STICKER *PEAKED & COOLED* — YET TOTAL BUDGETS STAYED HIGH"
                  subtitle="Constant 2023–24$ NCES Table 330.10 published tuition ($K) — public 4-yr fell -8% real over 2016–26 (College Board)"
                  series={[
                    {
                      name: "All 4-Yr T&F (NCES)",
                      isRed: true,
                      revealStartFrame: -10,
                      revealDurationFrames: 34,
                      points: [
                        { label: "1980–81", value: 6.0, displayValue: "$6.0K" },
                        { label: "Peak (19–20)", value: 20.0, displayValue: "$20.0K" },
                        { label: "2023–24", value: 18.0, displayValue: "$18.0K" },
                      ],
                    },
                    {
                      name: "Public 4-Yr T&F (NCES)",
                      isRed: false,
                      revealStartFrame: 12,
                      revealDurationFrames: 34,
                      points: [
                        { label: "1980–81", value: 2.9, displayValue: "$2.9K" },
                        { label: "Peak (15–16)", value: 11.4, displayValue: "$11.4K" },
                        { label: "2023–24", value: 9.9, displayValue: "$9.9K" },
                      ],
                    },
                  ]}
                  maxValue={24}
                  calloutText="PUBLIC STICKER -8% REAL (2016–26) · FULL BUDGET STILL $32,030"
                  calloutFrame={34}
                  surface="cream"
                  width={1744}
                  height={590}
                  seed={3972}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep39/desk_calculator_cutout.png"
                items={[
                  { label: "REAL PUBLIC STICKER", value: "-8% (2016–26) · PRIV 0%", accent: true },
                  { label: "PUBLIC FULL BUDGET", value: "$32,030 (NET COA $21,660)", accent: true },
                  { label: "FAMILY INCOME (95–25)", value: "+38% ($79.8K → $110.5K)" },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR} durationInFrames={B4_S2_DUR}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3973}>
            <SafeKicker label="THE CHECKOUT SQUEEZE · HOUSING, MEALS & LIVING COSTS" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 28,
              }}
            >
              {[
                {
                  tag: "PUBLIC 4-YR FULL BUDGET",
                  stat: "$32,030 / YR",
                  body: "Even with $1,920 average net tuition, dorm housing, food & books push public net cost of attendance to $21,660.",
                  accent: false,
                },
                {
                  tag: "PRIVATE NP FULL BUDGET",
                  stat: "$67,610 / YR",
                  body: "Campus housing rose +51% and textbooks +88% vs +21% CPI (BLS 2006–16), keeping full four-year budgets steep.",
                  accent: true,
                },
                {
                  tag: "MEDIAN FAMILY INCOME",
                  stat: "+38% (30 YRS)",
                  body: "Real U.S. family income rose from $79,840 to $110,500 (1995–2025) — far slower than +94% public sticker growth.",
                  accent: true,
                },
              ].map((col) => (
                <div
                  key={col.tag}
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${col.accent ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.28)"}`,
                    borderTop: `9px solid ${col.accent ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.72)"}`,
                    padding: "26px 28px",
                    minHeight: 380,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: 1.5,
                        color: col.accent ? NBE_SURFACES.ink.accentText : "rgba(250,250,247,0.72)",
                      }}
                    >
                      {col.tag}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.condensed,
                        fontSize: 54,
                        fontWeight: 800,
                        color: col.accent ? NBE_SURFACES.ink.accentText : "#FAFAF7",
                        lineHeight: 0.98,
                        marginTop: 10,
                      }}
                    >
                      {col.stat}
                    </div>
                    <div
                      style={{
                        fontFamily: NBE_FONTS.body,
                        fontSize: 20,
                        fontWeight: 600,
                        color: "rgba(250,250,247,0.88)",
                        lineHeight: 1.32,
                        marginTop: 14,
                      }}
                    >
                      {col.body}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: col.accent ? NBE_SURFACES.ink.accentText : "#FAFAF7",
                      borderTop: "1.5px dashed rgba(250,250,247,0.24)",
                      paddingTop: 12,
                    }}
                  >
                    COLLEGE BOARD TRENDS 2026
                  </div>
                </div>
              ))}
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="WHY CHECKOUT STILL HURTS"
              caption="Headline tuition cooled -8% real since 2016, yet full living budgets still tower over household paychecks."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/graduation_cap_cutout.png"
              items={[
                { label: "PUB NET COA", value: "$21,660 / YR (AFTER GRANTS)" },
                { label: "TEXTBOOKS & HOUSING", value: "+88% & +51% (BLS 06–16)", accent: true },
                { label: "FAMILY INCOME", value: "$79,840 → $110,500 (+38%)", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR} durationInFrames={B4_S3_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3974}>
              <SafeKicker label="U.S. DEPT. OF ED. FSA (GENERAL-26-74 · SEP 30, 2026)" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 214,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 44,
                }}
              >
                <SplitFlapCounterNBE
                  label="FEDERAL STUDENT DEBT (SEP 2026)"
                  fromValue="$364B"
                  toValue="> $1.7T"
                  flipFrame={12}
                  flipDuration={14}
                  tone="red"
                  width={820}
                  fontSize={106}
                />
                <SplitFlapCounterNBE
                  label="FEDERAL STUDENT AID RECIPIENTS"
                  fromValue="2004 BASE"
                  toValue="42.8M"
                  flipFrame={20}
                  flipDuration={14}
                  tone="paper"
                  width={820}
                  fontSize={106}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 504,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 32,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.28)",
                    borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "22px 28px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                    4.56× NOMINAL SURGE SINCE 2004
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 8, lineHeight: 1.32 }}>
                    Federal balances climbed from $364B (2004 NY Fed) past $1.7 trillion ($1.67T managed; NY Fed Q3 2026 HHDC: $1.66T).
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.28)",
                    borderLeft: "8px solid #FAFAF7",
                    padding: "22px 28px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "#FAFAF7", letterSpacing: 1.5 }}>
                    REPAYMENT STRAIN (FSA &amp; NY FED)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 8, lineHeight: 1.32 }}>
                    9.8 million borrowers sit in default owing over $250B, with a 7.72% serious-delinquency transition rate.
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/ep39/graduation_cap_cutout.png"
                items={[
                  { label: "FEDERAL DEBT", value: "> $1.7T (4.56× VS 2004)", accent: true },
                  { label: "RECIPIENTS", value: "42.8M BORROWERS", accent: true },
                  { label: "DEFAULT POOL", value: "9.8M (> $250B OWED)" },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_S0_DUR + B4_S1_DUR + B4_S2_DUR + B4_S3_DUR} durationInFrames={B4_S4_DUR}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3975}>
            <SafeKicker label="THE FINAL PARADOX · WHY HAVEN'T FAMILIES WALKED AWAY?" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "510px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="FEDERAL DEBT BALANCE"
                sub="42.8M recipients still sign!"
                accent="ink"
                width={510}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  &gt; $1.7T
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderLeft: `10px solid ${NBE_COLORS.ink}`,
                  padding: "30px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 14,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                  INELASTIC DEMAND · THE PAYCHECK MAGNET
                </div>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                  With student debt past $1.7 trillion, why haven&apos;t millions of families simply walked away?
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                  Open the Bureau of Labor Statistics earnings ledger — skipping a degree carries a massive weekly penalty.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep39/diploma_scroll_cutout.png"
              tag="NEXT EXHIBIT · WHY YOU STILL SIGN"
              caption="BLS 2025 earnings data shows a +63.4% weekly wage gap that locks in university pricing power."
              left={88}
              bottom={246}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep39/desk_calculator_cutout.png"
              items={[
                { label: "FEDERAL DEBT", value: "> $1.7T (42.8M BORROWERS)" },
                { label: "BA VS HS PAY GAP", value: "+63.4% WEEKLY PREMIUM", accent: true },
                { label: "FINAL CHAPTER", value: "WHY YOU STILL SIGN →", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
