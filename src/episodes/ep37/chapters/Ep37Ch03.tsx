import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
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
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp37Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH03 = getEp37Chapter("ch03");
const B1 = getBeat(CH03, "b01_medieval_darkness_cost"); // 0..535 (535f)
const B2 = getBeat(CH03, "b02_efficacy_ladder"); // 535..1051 (516f)
const B3 = getBeat(CH03, "b03_lumen_explosion"); // 1051..1816 (765f)
const B4 = getBeat(CH03, "b04_led_saturation_twist"); // 1816..2459 (643f)

const makeSlices = (total: number, parts: readonly number[]) => {
  const out: Array<{ startFrame: number; durationFrames: number }> = [];
  let cursor = 0;
  parts.forEach((d, idx) => {
    const dur = idx === parts.length - 1 ? total - cursor : d;
    out.push({ startFrame: cursor, durationFrames: dur });
    cursor += dur;
  });
  return out;
};

const S1 = sliceSubShots(B1, 140); // [134, 134, 134, 133]
const S2 = makeSlices(B2.durationFrames, [125, 140, 126, 125]); // sum = 516f
const S3 = makeSlices(B3.durationFrames, [140, 122, 122, 121, 140, 120]); // sum = 765f
const S4 = makeSlices(B4.durationFrames, [126, 140, 126, 126, 125]); // sum = 643f

/**
 * Strictly disjoint B-roll clips for Ch03 (1 mount each, 5 clips):
 * S1[1](134, broll_14) + S2[1](140, broll_15) + S3[0](140, broll_10)
 * + S3[4](140, broll_05) + S4[1](140, broll_06)
 * = 694f (28.22% of 2459f).
 */
export const brollDurationFrames = 554;

export const Ep37Ch03: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 10, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[0].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 22 },
    { frame: B4.startFrame + S4[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="master"
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH03.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_medieval_darkness_cost (0..535) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3731}>
            <SafeKicker label="1300 ENGLAND · WHEN ARTIFICIAL LIGHT WAS A ROYAL LUXURY" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep37/led_bulb_cutout.png"
              x={710}
              y={208}
              cutoutWidth={430}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 344,
                  toX: 730,
                  toY: 382,
                  label: "1300 HOME: 3,000 LM-H/YR",
                  noteX: 98,
                  noteY: 254,
                  curveOffset: -26,
                  startFrame: -18,
                },
                {
                  fromX: 1280,
                  fromY: 312,
                  toX: 1110,
                  toY: 368,
                  label: "~8.4 LUMEN-HRS / DAY",
                  noteX: 1296,
                  noteY: 236,
                  curveOffset: 26,
                  startFrame: -14,
                },
                {
                  fromX: 1280,
                  fromY: 548,
                  toX: 1110,
                  toY: 506,
                  label: "<1 HR OF ONE MODERN LED",
                  noteX: 1296,
                  noteY: 498,
                  curveOffset: -24,
                  startFrame: -10,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/led_bulb_cutout.png"
              items={[
                { label: "1300 HOME LIGHT", value: "~3,000 LM-H / YEAR" },
                { label: "MODERN EQUIVALENT", value: "<1 HR OF 1 LED BULB", accent: true },
                { label: "PRIMARY DATASET", value: "FOUQUET & PEARSON (OWID)", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep37/broll/broll_14.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="split"
            side="left"
            kicker="SEVEN CENTURIES OF LIGHT · FOUQUET & PEARSON / OWID"
            markerNote="Artificial light was once reserved for royalty!"
            brightness={1.08}
          >
            <div
              style={{
                position: "absolute",
                left: 52,
                right: 52,
                top: 112,
                bottom: 100,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  borderLeft: `8px solid ${NBE_COLORS.red}`,
                  padding: "16px 22px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  HISTORICAL REAL COST OF ILLUMINATION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  DARKNESS OWNED THE EVENING
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "20px 24px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                    MEDIEVAL ENGLAND · YEAR 1300
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                    ~£34,000 PER 1M LUMEN-HRS
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                    Measured in year-2000 pounds — families averaged barely ~8.4 lumen-hours per day.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "20px 24px",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    MODERN UK BENCHMARK · 2000–2023
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                    £1.70 TO £2.15 PER 1M LM-H
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                    Over 1800–2000 alone, real UK lighting cost fell below 1/3,000th of its starting price.
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "14px 20px",
                }}
              >
                <Img
                  src={staticFile("media/ep37/led_bulb_cutout.png")}
                  style={{ width: 88, height: 72, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    OUR WORLD IN DATA · FOUQUET &amp; PEARSON
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                    One modern LED outperforms a medieval home's entire annual lighting budget in under an hour.
                  </div>
                </div>
              </div>
            </div>
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3732}>
            <SafeKicker label="THE COST COLLAPSE · REAL UK PRICE PER 1M LUMEN-HOURS (2000 £)" tone="red" />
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
              <HeroMetricCard tag="YEAR 1300 PRICE" sub="2000 £ per 1M lm-h!" accent="light" width={510} startFrame={-12}>
                ~£34,000
              </HeroMetricCard>
              <HeroMetricCard tag="YEAR 2000 PRICE" sub="<1/3,000th of 1800!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  £1.70
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="YEAR 2023 PRICE" sub="Modern LED era (OWID)!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  £2.15
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/led_bulb_cutout.png"
              tag="MOST OF HUMAN HISTORY WAS DIM"
              caption="Before industrial lighting, ordinary households went to sleep at dusk because wax and tallow cost a fortune."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/shilling_note_cutout.png"
              tag="MASSIVE LATENT DEMAND WAITING"
              caption="Human appetite for safe, bright nights was deeply starved — priming artificial light for a historic rebound."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "1300 REAL PRICE", value: "~£34,000 / 1M LM-H" },
                { label: "1800→2000 DROP", value: "<1/3,000TH REAL COST", accent: true },
                { label: "2023 REAL PRICE", value: "£2.15 / 1M LM-H", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3733}>
            <SafeKicker label="THE SCALE SHOCK · ONE MEDIEVAL YEAR VS. ONE HOUR OF MODERN LED" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="1300 ENGLISH HOUSEHOLD (ENTIRE YEAR)"
              leftValue={3000}
              leftSuffix=" lm-h"
              leftSub="~8.4 lumen-hours/day · Fouquet & Pearson (OWID)"
              unitCount={30}
              unitShape="dot"
              rightEyebrow="ONE MODERN LED LAMP"
              rightStat="<1 HOUR"
              rightSub="Beats a whole medieval year!"
              rightCutoutSrc="media/ep37/led_bulb_cutout.png"
              startFrame={-12}
              slamFrame={16}
              x={88}
              y={178}
              width={1744}
              height={660}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "1300 ANNUAL USE", value: "~3,000 LM-H / HOME" },
                { label: "DAILY MEDIEVAL AVG", value: "~8.4 LUMEN-HOURS" },
                { label: "1 MODERN LED", value: "SURPASSES IN <1 HR", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_efficacy_ladder (535..1051) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3734}>
              <SafeKicker label="LUMINOUS EFFICACY LADDER · NORDHAUS (1997) & US DOE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="FROM *0.1 lm/W* CANDLES TO *100+ lm/W* LEDs"
                  subtitle="Verified luminous efficacy (lumens per watt): UK average lighting efficiency jumped ~1,000× (1700–2000)"
                  rows={[
                    { label: "Tallow Candle (1800)", value: 0.1, displayValue: "0.10 lm/W", note: "Tiny fraction of a lumen per watt" },
                    { label: "Town Gas Lamp", value: 0.25, displayValue: "0.25 lm/W", note: "Early 19th-century street & factory lighting" },
                    { label: "1883 Carbon Filament Bulb", value: 2.6, displayValue: "2.6 lm/W", note: "First commercial electric bulb (Nordhaus 1997)" },
                    { label: "Incandescent Bulb", value: 14.2, displayValue: "13–14.2 lm/W", note: "20th-century standard household lamp" },
                    { label: "Compact Fluorescent (CFL)", value: 68, displayValue: "68 lm/W", note: "Major late-20th-century efficiency jump" },
                    { label: "Modern LED (2020s)", value: 108, displayValue: "100–166 lm/W", isRed: true, note: "Over 1,000× brighter per watt than candles (DOE)" },
                  ]}
                  maxValue={118}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={610}
                  startFrame={-12}
                  rowStaggerFrames={4}
                  barDurationFrames={12}
                  seed={3734}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/led_bulb_cutout.png"
                items={[
                  { label: "CANDLE (1800)", value: "0.10 LUMENS / WATT" },
                  { label: "MODERN LED", value: "100–166 LM / W", accent: true },
                  { label: "UK MIX (1700–2000)", value: "~1,000× EFFICIENCY", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_15.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="right"
          kicker="1700–2000 BRITAIN · ~1,000× AVERAGE MIX EFFICIENCY"
          markerNote="Darkness lost its monopoly over the evening!"
          brightness={1.16}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                FOUQUET &amp; PEARSON · UK NATIONAL MIX
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                HOW FUEL TURNED INTO BRIGHTNESS
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  1700 BRITISH LIGHTING MIX
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  30 LM-H PER KWH
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Note: 1,000 lumen-hours per kWh equals 1 lumen per watt — candles wasted nearly all heat.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  2000 BRITISH LIGHTING MIX
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  25,000 LM-H PER KWH (~1,000×)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Every leap from tallow to gas, filament, CFL, and LED crushed the cost of staying awake past sunset.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/ep37/led_bulb_cutout.png")}
                style={{ width: 88, height: 72, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  THREE-CENTURY ENGINEERING TRIUMPH
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                  Higher efficacy turned nighttime into usable economic hours.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3735}>
            <SafeKicker label="THE THREE-CENTURY FLIP · EFFICACY, PRICE & OUTPUT" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 236,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="UK MIX EFFICIENCY (LM-H / KWH)"
                fromValue="30"
                toValue="25,000"
                flipFrame={10}
                flipDuration={10}
                tone="ink"
                width={548}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="REAL UK LIGHT PRICE (1800→2000)"
                fromValue="1.00×"
                toValue="<1/3,000"
                flipFrame={18}
                flipDuration={10}
                tone="red"
                width={548}
                fontSize={82}
              />
              <SplitFlapCounterNBE
                label="SINGLE LAMP EFFICACY"
                fromValue="0.1 lm/W"
                toValue="100+ lm/W"
                flipFrame={26}
                flipDuration={10}
                tone="paper"
                width={548}
                fontSize={74}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/led_bulb_cutout.png"
              tag="CONVERSION SCALE: ~1,000×"
              caption="Across Britain's entire lighting mix, energy-to-light conversion climbed from 30 to 25,000 lumen-hours per kWh."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep37/brass_gauge_cutout.png"
              tag="WHAT HAPPENS NEXT?"
              caption="When the true price of a core human need falls below 1/3,000th, consumption explodes far beyond naive models."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "1700 UK MIX", value: "30 LM-H / KWH" },
                { label: "2000 UK MIX", value: "25,000 LM-H / KWH", accent: true },
                { label: "REAL COST DROP", value: "<1/3,000TH OF 1800", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3736}>
            <SafeKicker label="THE CPI BLINDSPOT · WILLIAM NORDHAUS (1997 NBER)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="WILLIAM NORDHAUS (1997) · DO REAL-OUTPUT AND REAL-WAGE MEASURES CAPTURE REALITY?"
              filingMeta="NBER HISTORY OF LIGHTING · QUALITY-ADJUSTED PRICE AUDIT"
              excerptLines={[
                {
                  text: "Standard consumer price indexes tracked the price of candles or electricity rather than lumens — missing a roughly 1,000-fold quality-adjusted collapse in the true price of illumination.",
                  highlightPhrase: "missing a roughly 1,000-fold quality-adjusted collapse in the true price of illumination",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Once darkness lost its monopoly over the evening, households and cities did not pocket the savings — they flooded the night with light.",
                  highlightPhrase: "flooded the night with light",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Track the price of service, not raw fuel!"
              x={140}
              y={176}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/led_bulb_cutout.png"
              items={[
                { label: "ECONOMIST", value: "WILLIAM NORDHAUS (1997)" },
                { label: "CPI MISS", value: "~1,000× QUALITY DROP", accent: true },
                { label: "UNIT MEASURED", value: "TRUE COST PER LUMEN" },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_lumen_explosion (1051..1816) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep37/broll/broll_10.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="1800–2000 EXPLOSION · DID HOUSEHOLDS KEEP ROOMS DIM?"
            badgeText="6,500× LIGHT / PERSON"
            badgeSub="British light output per person jumped 6,500× while real GDP per capita rose just 15×."
            brightness={1.16}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep37/led_bulb_cutout.png"
              label="6,500× LIGHT / PERSON"
              sublabel="vs. just 15× real GDP/cap!"
              position="top-right"
              stickerSize={184}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 20}
              seed={3737}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 936, fy: 536, zoom: 1.02 },
            { frame: 60, fx: 984, fy: 544, zoom: 1.04 },
            { frame: S3[1].durationFrames - 1, fx: 960, fy: 540, zoom: 1.01 },
          ]}
        >
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 112,
              width: 1724,
              height: 856,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Header Bar */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `10px solid ${NBE_COLORS.red}`,
                padding: "16px 26px",
                boxShadow: "0 14px 28px rgba(17,17,17,0.18)",
              }}
            >
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.6 }}>
                  NORDHAUS (1997 NBER) &amp; FOUQUET / PEARSON (OWID) · ILLUMINATION LEDGER
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, lineHeight: 1.0, marginTop: 4 }}>
                  5.4 HOURS OF WAGES → 0.4 SECONDS → 6,500× LIGHT PER PERSON
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: NBE_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  padding: "8px 16px",
                  letterSpacing: 1.1,
                }}
              >
                1800 – 2000 AUDIT
              </div>
            </div>

            {/* 3-Column Evidence Desk */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.06fr 0.92fr 1.06fr",
                gap: 24,
                alignItems: "stretch",
              }}
            >
              {/* Col 1: Nordhaus Labor Time */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.ink}`,
                  padding: "22px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2 }}>
                  01 · WORK TIME FOR 1,000 LM-H (NORDHAUS)
                </div>
                {[
                  { yr: "1800 · TALLOW CANDLE", val: "5.4 HOURS", note: "Over half a workday of average wages" },
                  { yr: "1900 · EARLY ELECTRIC", val: "0.22 HOURS", note: "Roughly 13 minutes of wages" },
                  { yr: "1992 · MODERN BULB", val: "~0.4 SECONDS", note: "0.00012 hrs — literally a blink of work" },
                ].map((row, idx) => (
                  <div
                    key={row.yr}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      borderLeft: `6px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                      padding: "12px 16px",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: idx === 2 ? NBE_COLORS.red : NBE_COLORS.muted }}>
                      {row.yr}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 800, color: idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink, lineHeight: 1.0, marginTop: 2 }}>
                      {row.val}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 3 }}>
                      {row.note}
                    </div>
                  </div>
                ))}
              </div>

              {/* Col 2: Income vs Light Divergence */}
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3.5px solid ${NBE_COLORS.red}`,
                  padding: "24px 26px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "center",
                  textAlign: "center",
                  boxShadow: "10px 10px 0px rgba(215,38,30,0.18)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.4 }}>
                  02 · INCOME VS. LIGHT (1800–2000)
                </div>
                <div style={{ width: "100%", padding: "14px 16px", backgroundColor: "#181B22", border: "1.5px solid rgba(250,250,247,0.24)" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "rgba(250,250,247,0.72)" }}>
                    UK REAL GDP PER CAPITA
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.0 }}>
                    15×
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 900, color: NBE_SURFACES.ink.accentText }}>
                  VS.
                </div>
                <div style={{ width: "100%", padding: "16px 16px", backgroundColor: NBE_COLORS.red, border: "2px solid #FFFFFF" }}>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: "#FFFFFF" }}>
                    UK LIGHT PER PERSON (OWID)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 74, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96 }}>
                    6,500×
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: "#FAFAF7" }}>
                  TOTAL UK LIGHT: 25,000× HIGHER
                </div>
              </div>

              {/* Col 3: Where The Extra Light Went */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "22px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.10)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.2 }}>
                  03 · BRAND-NEW DEMAND UNLOCKED
                </div>
                {[
                  { zone: "HIGHWAYS & STREETS", desc: "24/7 urban transit corridors lit coast to coast" },
                  { zone: "OFFICES & FACTORIES", desc: "Multi-shift industrial & commercial skylines" },
                  { zone: "RETAIL STOREFRONTS", desc: "Evening shopping districts & glowing signage" },
                  { zone: "EVERY HOME ROOM", desc: "From one dim candle to bright rooms all night" },
                ].map((z) => (
                  <div
                    key={z.zone}
                    style={{
                      backgroundColor: NBE_COLORS.receipt,
                      border: `2px solid ${NBE_COLORS.ink}`,
                      borderLeft: `6px solid ${NBE_COLORS.red}`,
                      padding: "11px 16px",
                    }}
                  >
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 28, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0 }}>
                      {z.zone}
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 3 }}>
                      {z.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Summary Tape */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: NBE_COLORS.receipt,
                border: `3px solid ${NBE_COLORS.ink}`,
                borderTop: `6px solid ${NBE_COLORS.red}`,
                padding: "14px 24px",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Img
                  src={staticFile("media/ep37/led_bulb_cutout.png")}
                  style={{ width: 64, height: 64, objectFit: "contain", flexShrink: 0 }}
                />
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: NBE_COLORS.ink }}>
                  Households didn't sit in dim rooms and pocket the savings — cheaper lumens rewired modern cities.
                </div>
              </div>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.red, whiteSpace: "nowrap" }}>
                NORDHAUS 1997 · OWID
              </div>
            </div>
          </div>
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3738}>
            <SafeKicker label="NORDHAUS (1997 NBER) · LABOR TIME TO BUY 1,000 LUMEN-HOURS" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="FROM *5.4 HOURS* OF WAGES DOWN TO *~0.4 SECONDS*"
                subtitle="Work hours required at average US wages to buy 1,000 lumen-hours of light (William Nordhaus, 1997)"
                rows={[
                  { label: "1800 · Tallow Candle", value: 5.4, displayValue: "5.4 hours", note: "Over half a full workday for 1,000 lumen-hours" },
                  { label: "1900 · Early Electric Lamp", value: 0.22, displayValue: "0.22 hrs", note: "~13 minutes of wages as grids expanded" },
                  { label: "1992 · Modern Bulb", value: 0.05, displayValue: "~0.4 sec", isRed: true, note: "0.00012 hours — literally a blink of work" },
                ]}
                maxValue={6.0}
                surface="ink"
                framed={false}
                width={1744}
                height={570}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3738}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_watch_cutout.png"
              items={[
                { label: "1800 WAGE COST", value: "5.4 HOURS WORK" },
                { label: "1900 WAGE COST", value: "0.22 HOURS (~13M)" },
                { label: "1992 WAGE COST", value: "0.00012 HRS (~0.4S)", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3739}>
            <SafeKicker label="FOUQUET & PEARSON (OWID) · LIGHT OUTRAN INCOME GROWTH BY 400×+" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="UK REAL GDP PER CAPITA (1800–2000)"
              leftValue={15}
              leftSuffix="×"
              leftSub="Real income per person climbed 15× over two centuries"
              unitCount={25}
              unitShape="coin"
              rightEyebrow="UK LIGHT OUTPUT PER PERSON (1800–2000)"
              rightStat="6,500×"
              rightSub="Total UK light hit 25,000×!"
              rightCutoutSrc="media/ep37/led_bulb_cutout.png"
              startFrame={-12}
              slamFrame={16}
              x={88}
              y={178}
              width={1744}
              height={660}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/led_bulb_cutout.png"
              items={[
                { label: "REAL GDP / CAP", value: "15× (1800–2000)" },
                { label: "LIGHT / CAPITA", value: "6,500× HIGHER", accent: true },
                { label: "TOTAL UK LIGHT", value: "25,000× HIGHER", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_05.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="left"
          kicker="ALL-NIGHT CITIES · HIGHWAYS, OFFICES & STOREFRONTS"
          markerNote="Highways, offices, storefronts & bedrooms!"
          brightness={1.08}
        >
          <div
            style={{
              position: "absolute",
              left: 52,
              right: 52,
              top: 112,
              bottom: 100,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                backgroundColor: NBE_COLORS.ink,
                color: "#FFFFFF",
                borderLeft: `8px solid ${NBE_COLORS.red}`,
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                WHERE 25,000× MORE LIGHT WENT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                CITIES LIT EVERY CORNER ALL NIGHT
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
                  PUBLIC &amp; COMMERCIAL EXPANSION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  HIGHWAYS, OFFICES &amp; RETAIL
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Cheap lumens turned night streets, ports, and factories into productive work hours.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${NBE_COLORS.red}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "20px 24px",
                  boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  RESIDENTIAL TRANSFORMATION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 40, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  EVERY BEDROOM BRIGHT AT DUSK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Homes went from rationing one flickering candle to illuminating every room effortlessly.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/nbe/warehouse_cutout.png")}
                style={{ width: 88, height: 72, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  CRITICAL UNIT CHECK NEXT
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                  25,000× tracks lumen-hours of light — NOT raw kilowatt-hours of power.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3740}>
            <SafeKicker label="THE ESSENTIAL BOUNDARY · SEPARATE LUMEN-HOURS FROM RAW WATTS" tone="red" />
            <MarkerSplitBar
              title="KEEP THE UNITS CLEAR: *25,000× LUMENS* ≠ RAW ENERGY"
              subtitle="Fouquet & Pearson measure illumination delivered (lumen-hours) — once rooms saturated, LEDs actually cut bills"
              segments={[
                { label: "Efficacy Multiplier (~1,000× lm/W)", value: 44, displayValue: "~1,000× LM/W" },
                { label: "Service Delivered (6,500×/cap · 25,000× Total)", value: 56, displayValue: "25,000× LIGHT", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3740}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 552,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.3 }}>
                  1800–2000 · STARVED DEMAND
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  DARK HOMES BOUGHT 6,500× MORE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  When night rooms were pitch black, cheaper lighting sparked massive expansion in brightness.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  border: `3px solid ${NBE_COLORS.red}`,
                  padding: "20px 26px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                  2015–2020 · SATIATED ROOMS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  LEDS CUT US BILLS $147 → $91
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 6, lineHeight: 1.3 }}>
                  Once wealthy homes lit every corner, switching to LEDs shrank household lighting spend directly.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/led_bulb_cutout.png"
              items={[
                { label: "UNIT CHECK", value: "25,000× = LUMEN-HOURS" },
                { label: "2015 US SPEND", value: "$147 / YR (EIA RECS)" },
                { label: "2020 US SPEND", value: "$91 / YR (-38% BILL)", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_led_saturation_twist (1816..2459) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3741}>
              <SafeKicker label="THE LED SATURATION TWIST · US EIA RECS (2015 → 2020)" tone="ink" />
              <ThermalReceipt
                header="US LIGHTING BILL · EIA"
                subHeader="AVERAGE ANNUAL HOUSEHOLD SPEND (RECS)"
                items={[
                  { label: "2015 ANNUAL SPEND", price: "$147 / YR", sublabel: "Pre-LED incandescent & CFL baseline" },
                  { label: "LED EFFICIENCY SWAP", price: "-$56 / YR", sublabel: "100+ lm/W LEDs vs. ~14 lm/W bulbs" },
                  { label: "2020 ANNUAL SPEND", price: "$91 / YR", sublabel: "-38% real household bill drop!" },
                  { label: "ROOM BRIGHTNESS", price: "SATIATED", sublabel: "Already lit — no need for 50 extra lamps" },
                ]}
                footer="US EIA RESIDENTIAL ENERGY CONSUMPTION SURVEY"
                highlightIndex={2}
                highlightStartFrame={4}
                circleIndex={2}
                circleStartFrame={8}
                printStartFrame={-18}
                framesPerLine={3}
                x={108}
                y={176}
                width={640}
                rotationDeg={-1.4}
              />
              <div
                style={{
                  position: "absolute",
                  left: 816,
                  right: 88,
                  top: 192,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderTop: `8px solid ${NBE_COLORS.ink}`,
                    padding: "24px 30px",
                    boxShadow: "10px 10px 0px rgba(17,17,17,0.22)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                    THE SAME SERVICE SWITCHED REGIMES
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                    SATURATION FLIPPED THE BILL
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.28 }}>
                    Once wealthy homes had already lit every corner, LED upgrades cut average US household lighting spend from $147 down to $91.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: "3px solid #FFFFFF",
                    padding: "22px 30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13.5, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.3 }}>
                      THE MILLION-DOLLAR QUESTION
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                      What exact mathematical line separates a bill-shrinking LED from a 6,500× runaway boom?
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_SURFACES.ink.accentText, flexShrink: 0 }}>
                    $91
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/led_bulb_cutout.png"
                items={[
                  { label: "1800–2000 TOTAL", value: "25,000× LUMEN-HOURS" },
                  { label: "2015→2020 US BILL", value: "$147 → $91 (EIA RECS)", accent: true },
                  { label: "KEY VARIABLE", value: "ROOM SATIATION", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3739}>
            <SafeKicker label="US EIA RECS · WHEN LEDS SHRUNK THE ELECTRIC BILL ($147 → $91)" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 120,
                right: 120,
                top: 162,
                bottom: 96,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.ink,
                  color: "#FFFFFF",
                  borderLeft: `8px solid ${NBE_COLORS.red}`,
                  padding: "16px 24px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  SAME LIGHT. DIFFERENT SATIATION POINT.
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                  WHEN EFFICIENCY CUTS THE BILL
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.ink}`,
                    padding: "24px 28px",
                    boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted }}>
                    ERA 1 · DARK ROOMS (1800–1960)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 6 }}>
                    ELASTIC DEMAND → HUGE BOOM
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8 }}>
                    People desperately wanted brighter evenings — cheaper light unleashed 6,500× more per person.
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `3px solid ${NBE_COLORS.red}`,
                    borderTop: `8px solid ${NBE_COLORS.red}`,
                    padding: "24px 28px",
                    boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red }}>
                    ERA 2 · BRIGHT ROOMS (2015–2020)
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 6 }}>
                    SATIATED → $147 DOWN TO $91
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8 }}>
                    Once bedrooms were bright enough, LEDs slashed annual US household lighting spend by $56.
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  padding: "16px 24px",
                }}
              >
                <Img
                  src={staticFile("media/nbe/thermal_receipt_cutout.png")}
                  style={{ width: 88, height: 72, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                    US EIA RECS · VERIFIED HOUSEHOLD AUDIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                    Even lighting stops backfiring once human appetite fills up.
                  </div>
                </div>
              </div>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3742}>
            <SafeKicker label="HOUSEHOLD BILL BRIDGE · US ANNUAL LIGHTING SPEND (EIA RECS)" tone="ink" />
            <MarkerWaterfallChart
              title="SATIATED HOMES SAVED CASH: *$147* → *$91* / YEAR"
              subtitle="Switching from incandescent to LED cut US household lighting spend by -$56/yr once rooms were lit (EIA RECS)"
              steps={[
                { label: "2015 Baseline", delta: 147, displayValue: "$147", kind: "start" },
                { label: "LED Upgrade Cut", delta: -56, displayValue: "-$56 (-38%)", kind: "negative" },
                { label: "2020 Annual Spend", delta: 91, displayValue: "$91 / yr", kind: "total", isRed: true },
              ]}
              surface="crimson"
              x={88}
              y={174}
              width={1744}
              height={600}
              startFrame={-12}
              seed={3742}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/led_bulb_cutout.png"
              items={[
                { label: "2015 US BILL", value: "$147 / YEAR" },
                { label: "LED SAVINGS", value: "-$56 (-38%)" },
                { label: "2020 US BILL", value: "$91 / YEAR (EIA RECS)", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3743}>
            <SafeKicker label="TWO LIGHTING OUTCOMES · SAME PHYSICS, DIFFERENT DEMAND CURVES" tone="red" />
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
              <HeroMetricCard tag="1800–2000 UK TOTAL" sub="Lumen-hours delivered!" accent="light" width={510} startFrame={-12}>
                25,000×
              </HeroMetricCard>
              <HeroMetricCard tag="2015 US LIGHTING" sub="EIA RECS household!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $147/yr
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="2020 LED SPEND" sub="Satiated net savings!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  $91/yr
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/led_bulb_cutout.png"
              tag="DON'T CONFLATE LUMENS WITH WATTS"
              caption="Total UK illumination surged 25,000× over two centuries — yet LED adoption in bright US homes cut dollar spend."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="THE MISSING ECONOMIC RULE"
              caption="Microeconomics draws one sharp mathematical boundary explaining why some upgrades save and others boom."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "UNSATIATED LIGHT", value: "6,500× PER CAPITA" },
                { label: "SATIATED LED HOME", value: "$147 → $91 BILL", accent: true },
                { label: "EXACT LINE NEXT", value: "PRICE ELASTICITY |Ed|", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3744}>
              <SafeKicker label="CHAPTER 04 NEXT · THE EXACT LINE SEPARATING SAVINGS FROM BOOM" tone="red" />
              <MarkerFlowDiagram
                title="THE EXACT BOUNDARY: *SATIATED SAVINGS* VS. *RUNAWAY BOOM*"
                subtitle="One formal microeconomic rule — price elasticity of demand — predicts which outcome wins every time"
                layout="horizontal"
                surface="ink"
                x={88}
                y={176}
                width={1744}
                height={560}
                startFrame={-12}
                seed={3744}
                nodes={[
                  { id: "sat", label: "SATIATED |E|<1", sub: "LEDs $147 → $91" },
                  { id: "rule", label: "ELASTICITY TEST", sub: "η(E) = |Ed| - 1", isRed: true },
                  { id: "boom", label: "ELASTIC |E|>1", sub: "Coal 12× · Light 6,500×" },
                ]}
                edges={[
                  { from: "sat", to: "rule", label: "Bills Shrink" },
                  { from: "rule", to: "boom", label: "Jevons Backfire", isRed: true },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                items={[
                  { label: "FORMULA", value: "η(E) = |Ed| - 1" },
                  { label: "BELOW 1.0", value: "NET SAVINGS WIN" },
                  { label: "ABOVE 1.0", value: "TRUE BACKFIRE ZONE", accent: true },
                ]}
                bottom={100}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
