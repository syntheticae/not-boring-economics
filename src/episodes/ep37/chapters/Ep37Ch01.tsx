import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp37Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH01 = getEp37Chapter("ch01");
const B1 = getBeat(CH01, "b01_efficiency_paradox_hook"); // 0..672 (672f)
const B2 = getBeat(CH01, "b02_coal_to_compute_arc"); // 672..1004 (332f)
const B3 = getBeat(CH01, "b03_ai_price_collapse"); // 1004..1593 (589f)
const B4 = getBeat(CH01, "b04_open_loop_fridge_question"); // 1593..2244 (651f)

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

const S1 = sliceSubShots(B1, 140); // [135, 135, 134, 134, 134]
const S2 = sliceSubShots(B2, 140); // [111, 111, 110]
const S3 = makeSlices(B3.durationFrames, [132, 112, 112, 132, 101]); // sum = 589f
const S4 = sliceSubShots(B4, 140); // [131, 130, 130, 130, 130]

/**
 * Strictly disjoint B-roll clips for Ch01 (1 mount each, 5 clips):
 * S1[0](135, broll_04) + S1[2](134, broll_08) + S3[0](132, broll_11)
 * + S3[3](132, broll_14) + S4[1](130, broll_09)
 * = 663f (29.55% of 2244f).
 */
export const brollDurationFrames = 663;

/** Opening Archetype: PriceTagParadoxSplit — -75% Engineering Bill Promise vs. Rising Total Demand Reality. */
const PriceTagParadoxSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame + 6),
    fps,
    config: { damping: 15, stiffness: 205, mass: 0.78 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 190,
        display: "grid",
        gridTemplateColumns: "1fr 96px 1fr",
        alignItems: "stretch",
        gap: 16,
        transform: `translateY(${((1 - enter) * 20).toFixed(1)}px)`,
        opacity: Math.min(1, enter * 1.4),
      }}
    >
      {/* Left Promise Tag */}
      <div
        style={{
          backgroundColor: "#FFFFFF",
          border: `3.5px solid ${NBE_COLORS.ink}`,
          borderTop: `10px solid ${NBE_COLORS.ink}`,
          padding: "28px 34px",
          boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 374,
        }}
      >
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.8 }}>
            ENGINEERING PROMISE · STATIC MATH
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.94, marginTop: 14 }}>
            -75% BILL
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 700, color: NBE_COLORS.inkSoft, marginTop: 16, lineHeight: 1.3 }}>
            Swap an old factory boiler for a sleek modern model — monthly fuel deliveries should drop off a cliff.
          </div>
        </div>
        <div
          style={{
            marginTop: 18,
            paddingTop: 12,
            borderTop: `2px dashed rgba(17,17,17,0.2)`,
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: NBE_COLORS.muted,
          }}
        >
          ASSUMES FIXED OUTPUT &amp; ZERO NEW USES
        </div>
      </div>

      {/* Center VS Divider */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            backgroundColor: NBE_COLORS.red,
            color: "#FFFFFF",
            fontFamily: NBE_FONTS.condensed,
            fontSize: 48,
            fontWeight: 800,
            padding: "12px 18px",
            border: `3px solid ${NBE_COLORS.ink}`,
            boxShadow: "6px 6px 0px rgba(17,17,17,0.18)",
          }}
        >
          VS
        </div>
      </div>

      {/* Right Reality Tag */}
      <div
        style={{
          backgroundColor: NBE_COLORS.ink,
          border: `3.5px solid ${NBE_COLORS.red}`,
          borderTop: `10px solid ${NBE_COLORS.red}`,
          padding: "28px 34px",
          boxShadow: "10px 10px 0px rgba(215,38,30,0.22)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 374,
        }}
      >
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.8 }}>
            ECONOMIC REALITY · JEVONS PARADOX
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 96, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.96, marginTop: 14 }}>
            <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={6}>
              DEMAND RISES
            </RedPenWrap>
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 24, fontWeight: 600, color: "rgba(250,250,247,0.9)", marginTop: 18, lineHeight: 1.3 }}>
            Lower cost per unit unlocks brand-new workloads — pushing total consumption higher than before.
          </div>
        </div>
        <div
          style={{
            marginTop: 18,
            paddingTop: 12,
            borderTop: "2px dashed rgba(250,250,247,0.24)",
            fontFamily: NBE_FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: NBE_SURFACES.ink.accentText,
          }}
        >
          STEAM (+12× COAL) · AI (+2.3× DATA CENTER POWER)
        </div>
      </div>
    </div>
  );
};

export const Ep37Ch01: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[3].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 22 },
    { frame: B4.startFrame + S4[4].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[4].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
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

      {/* ==================== BEAT 1: b01_efficiency_paradox_hook (0..672) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_04.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="fullbleed"
          kicker="THE EFFICIENCY PARADOX · MICROECONOMICS AUDIT"
          badgeText="-75% FUEL → +12× DEMAND"
          badgeSub="Engineers promise a 75% lower bill — yet better efficiency can still raise total consumption."
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="-75% UNIT FUEL VS. +12× DEMAND"
            unitLabel="JEVONS PARADOX"
            bars={[
              { label: "Watt Coal / hp", value: 25, displayValue: "-75% Unit" },
              { label: "GPT-3.5 Token Cost", value: 12, displayValue: ">280× Cut" },
              { label: "England Coal Energy", value: 100, displayValue: "+12× Total", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3701}>
              <SafeKicker label="PRICE-TAG PARADOX SPLIT · ENGINEERING ARITHMETIC VS. ECONOMIC REALITY" tone="red" />
              <PriceTagParadoxSplit />
              <CutoutSpecimenStrip
                src="media/ep37/brass_gauge_cutout.png"
                tag="THE COMMON-SENSE TRAP"
                caption="Tidy engineering math treats total output as fixed — ignoring how buyers respond when unit power gets cheap."
                left={88}
                bottom={236}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/gpu_chip_cutout.png"
                tag="THE HISTORICAL REVERSAL"
                caption="From 18th-century steam boilers to 2020s AI accelerators, cheaper unit costs repeatedly drove surging total load."
                right={88}
                bottom={236}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "UNIT PROMISE", value: "-75% PER-UNIT BILL" },
                  { label: "MARKET RESPONSE", value: "NEW WORKLOADS OPEN", accent: true },
                  { label: "NET RESULT", value: "TOTAL DEMAND CLIMBS", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_08.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="left"
          kicker="FACTORY FLOOR · BOILER UPGRADE ARITHMETIC"
          markerNote="Swap an old boiler — deliveries should drop!"
          brightness={1.18}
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
                WHY TIDY ARITHMETIC BREAKS DOWN
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                LEANER MACHINES CHANGE THE PRICE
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
                  STEP 1 · WHAT ENGINEERS SEE
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  LESS FUEL PER UNIT OF WORK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Replace a leaky boiler with a modern model — fuel burned per ton of output drops immediately.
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
                  STEP 2 · WHAT MARKETS DO NEXT
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  CHEAPER POWER EXPANDS PRODUCTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Lower energy cost per unit makes new factories, shifts, and industries profitable overnight.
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
                src={staticFile("media/ep37/brass_gauge_cutout.png")}
                style={{ width: 92, height: 72, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  MICROECONOMIC LAW · DEMAND RESPONSE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                  Efficiency slashes effective cost — and buyers react to price.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3702}>
            <SafeKicker label="THE REBOUND CHAIN · HOW UNIT SAVINGS TRIGGER TOTAL SURGES" tone="red" />
            <MarkerFlowDiagram
              title="WHY *10× EFFICIENCY* CAN RAISE *TOTAL DEMAND*"
              subtitle="When a general-purpose input gets cheaper per unit of work, total usage expands faster than fuel per unit drops"
              layout="horizontal"
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={560}
              startFrame={-12}
              seed={3702}
              nodes={[
                { id: "eff", label: "10× EFFICIENCY", sub: "Lower fuel / unit" },
                { id: "price", label: "UNIT PRICE ↓", sub: "Cheaper service" },
                { id: "surge", label: "TOTAL DEMAND ↑", sub: "New uses explode", isRed: true },
              ]}
              edges={[
                { from: "eff", to: "price", label: "Cuts Effective Cost" },
                { from: "price", to: "surge", label: "Unlocks Elastic Volume", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "STEP 1 · MACHINE", value: "UNIT FUEL FALLS" },
                { label: "STEP 2 · COST", value: "EFFECTIVE PRICE DROPS", accent: true },
                { label: "STEP 3 · SCALE", value: "TOTAL USAGE CLIMBS", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3703}>
            <SafeKicker label="HISTORICAL RECORD · THREE CENTURIES OF EFFICIENCY SHOCKS" tone="red" />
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
              <HeroMetricCard tag="1750s–1850s COAL" sub="Wrigley (2013) England!" accent="light" width={510} startFrame={-12}>
                12×
              </HeroMetricCard>
              <HeroMetricCard tag="1800–2000 LIGHT" sub="UK light per person!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  6,500×
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="2030 DATA CENTERS" sub="IEA Base projection!" accent="red" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  ~945 TWh
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/led_bulb_cutout.png"
              tag="LIGHTING EFFICIENCY: ~1,000× BETTER"
              caption="UK real lighting cost fell below 1/3,000th of 1800 — sparking a 25,000× leap in total national illumination."
              left={88}
              bottom={252}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/server_rack_cutout.png"
              tag="AI INFERENCE: >280× CHEAPER IN TWO YEARS"
              caption="Mainstream chatbot tokens dropped from $20 to $0.07/1M while global data center load heads from 415 to ~945 TWh."
              right={88}
              bottom={252}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "1865 STEAM", value: "12× COAL ENERGY" },
                { label: "1800–2000 LIGHT", value: "6,500× PER PERSON", accent: true },
                { label: "2024–2030 GRID", value: "415 → ~945 TWh", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_coal_to_compute_arc (672..1004) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3704}>
              <SafeKicker label="1865 ORIGIN · WILLIAM STANLEY JEVONS — THE COAL QUESTION" tone="ink" />
              <CutoutStage
                mode="z-depth-sandwich"
                cutoutSrc="media/ep37/brass_gauge_cutout.png"
                backgroundWord="JEVONS"
                backgroundWordColor={NBE_COLORS.red}
                x={88}
                y={166}
                width={1744}
                height={640}
                cutoutWidth={520}
                rotationDeg={-3}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/office_stamp_cutout.png"
                items={[
                  { label: "PUBLISHED 1865", value: "THE COAL QUESTION" },
                  { label: "STEAM GAIN", value: "≥10× EFFICIENCY", accent: true },
                  { label: "TODAY'S ECHO", value: "MODERN AI COMPUTE", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3705}>
            <SafeKicker label="COAL TO COMPUTE · SAME ECONOMIC SHOCKWAVE, 160 YEARS APART" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="TWO GENERAL-PURPOSE ENGINES: *COAL* THEN, *COMPUTE* NOW"
                subtitle="Verified efficiency gains paired with macro demand surges (Wrigley 2013 · Stanford HAI 2025 · IEA 2025)"
                rows={[
                  { label: "Watt Steam Condenser (1776)", value: 75, displayValue: "-75% coal/hp", note: "Cut coal per horsepower ~4× vs. standard Newcomen engines" },
                  { label: "England Coal Surge (1750s–1850s)", value: 100, displayValue: "12× energy", isRed: true, note: "140,810 TJ → 1,689,100 TJ as steam escaped the pithead" },
                  { label: "GPT-3.5 Inference Cost (2022–24)", value: 94, displayValue: ">280× drop", note: "$20.00 → $0.07 per 1M tokens (MMLU ≥ 64.8%)" },
                  { label: "Global Data Centers (2024→2030)", value: 84, displayValue: "415→945 TWh", isRed: true, note: "IEA base forecast: >2× power load before the decade closes" },
                ]}
                maxValue={112}
                surface="cream"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3705}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "1865 ENGINE", value: "WATT STEAM BOILERS" },
                { label: "2025 ENGINE", value: "AI INFERENCE CLUSTERS" },
                { label: "SHARED RESULT", value: "DEMAND OUTRUNS SAVINGS", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3706}>
            <SafeKicker label="THE 1865 VERDICT · STILL REPEATING INSIDE AI DATA CENTERS" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="WILLIAM STANLEY JEVONS (1865) · THE COAL QUESTION · CHAPTER VII"
              filingMeta="1ST ED. 1865 (2ND ED. 1866) · VERIFIED PRIMARY TEXT"
              excerptLines={[
                {
                  text: "It is wholly a confusion of ideas to suppose that the economical use of fuel is equivalent to a diminished consumption. The very contrary is the truth.",
                  highlightPhrase: "The very contrary is the truth.",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "One hundred and sixty years later, collapsing AI token prices are testing the exact same economic feedback loop inside global electric grids.",
                  highlightPhrase: "collapsing AI token prices are testing the exact same economic feedback loop",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Smarter engines expanded Britain's coal piles!"
              x={140}
              y={176}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              items={[
                { label: "PRIMARY TEXT", value: "JEVONS (1865) CH. VII" },
                { label: "BRITISH COAL", value: "10M → ~95M TONS" },
                { label: "MODERN TEST", value: "AI INFERENCE SURGE", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_ai_price_collapse (1004..1593) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep37/broll/broll_11.mp4"
            playbackRate={0.85}
            startFrom={0}
            mode="fullbleed"
            kicker="AI PRICE COLLAPSE · STANFORD HAI & EPOCH AI (2022–2024)"
            badgeText=">280× CHEAPER"
            badgeSub="Mainstream chatbot inference plunged from $20.00 down to $0.07 per million tokens."
            brightness={1.06}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/gpu_chip_cutout.png"
              label="$20 → $0.07 / 1M TOKENS"
              sublabel="Over 280× price collapse!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S3[0].durationFrames + 20}
              seed={3707}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3708}>
            <SafeKicker label="STANFORD HAI 2025 AI INDEX · TOKEN PRICE VS. GRID DEMAND" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="INFERENCE DROPPED *>280×* — DATA CENTERS *DOUBLED*"
                subtitle="GPT-3.5-level cost per 1M tokens (MMLU ≥ 64.8%, Nov 2022–Oct 2024) vs. IEA global data center power (excl. crypto)"
                rows={[
                  { label: "Nov 2022 · GPT-3.5 Cost", value: 20.0, displayValue: "$20.00 / 1M", note: "Frontier chatbot inference benchmark" },
                  { label: "Oct 2024 · Equivalent Cost", value: 1.0, displayValue: "$0.07 / 1M", isRed: true, note: ">280× cheaper in under two years (Stanford HAI / Epoch)" },
                  { label: "2024 Data Center Load", value: 8.8, displayValue: "~415 TWh", note: "~1.5% of world electricity (IEA Energy & AI 2025)" },
                  { label: "2030 IEA Base Forecast", value: 20.0, displayValue: "~945 TWh", isRed: true, note: "~3% of world electricity — >2× before decade closes" },
                ]}
                maxValue={23}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3708}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/server_rack_cutout.png"
              items={[
                { label: "GPT-3.5 DROP", value: "$20 → $0.07 (>280×)", accent: true },
                { label: "GPT-4 DROP", value: "$37.50 → $0.18 (>200×)" },
                { label: "2030 IEA BASE", value: "~945 TWh (~3% GRID)", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3709}>
            <SafeKicker label="IEA ENERGY & AI (2025–2026) · GLOBAL DATA CENTER ELECTRICITY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <StagedMarkerLineChart
                title="DATA CENTERS DIDN'T POWER DOWN: *415* → *~945 TWh*"
                subtitle="Global data center electricity consumption excluding crypto (IEA Energy & AI Apr 2025; IEA 2026 Key Questions)"
                surface="ink"
                width={1744}
                height={580}
                maxValue={1120}
                calloutText=">2× GLOBAL DATA CENTER POWER BY 2030 (IEA BASE)"
                calloutFrame={-4}
                seed={3709}
                series={[
                  {
                    name: "Global Data Center Power (TWh, excl. crypto)",
                    isRed: true,
                    revealStartFrame: -18,
                    revealDurationFrames: 18,
                    points: [
                      { label: "2024 Actual", value: 415, displayValue: "~415 TWh" },
                      { label: "2025 Actual (+17%)", value: 485, displayValue: "485 TWh" },
                      { label: "2030 IEA Base", value: 945, displayValue: "~945 TWh" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "2024 BASELINE", value: "~415 TWh (~1.5%)" },
                { label: "2025 JUMP", value: "485 TWh (+17% YOY)", accent: true },
                { label: "2030 BASE CASE", value: "~945–950 TWh (~3%)", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_14.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="right"
          kicker="WORLD ELECTRICITY DEMAND · IEA 2025–2026 BENCHMARK"
          markerNote="Cheaper tokens unlocked agents & video!"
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
                STANFORD HAI 2025 &amp; EPOCH AI AUDIT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                CHEAPER TOKENS EXPANDED THE WORKLOAD
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { k: "EPOCH AI PRICE TREND", v: "LLM inference fell 9× to 900× per year (median 50×/yr across 6 benchmarks)." },
                { k: "ENTERPRISE ADOPTION (STANFORD HAI)", v: "Organizations using AI jumped from 55% in 2023 to 78% in 2024." },
                { k: "HEAVIER QUERIES (IEA 2026)", v: "Reasoning, video & agentic workflows burn 100×–1,000× more energy than plain text." },
              ].map((row, idx) => (
                <div
                  key={row.k}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2.5px solid ${idx === 2 ? NBE_COLORS.red : NBE_COLORS.ink}`,
                    padding: "16px 22px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: idx === 2 ? NBE_COLORS.red : NBE_COLORS.muted }}>
                    {row.k}
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 4, lineHeight: 1.25 }}>
                    {row.v}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: NBE_COLORS.receipt,
                border: `2.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 20px",
              }}
            >
              <Img
                src={staticFile("media/nbe/server_rack_cutout.png")}
                style={{ width: 88, height: 70, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
                  SCOPE BOUNDARY · IEA (EXCL. CRYPTO)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 18, fontWeight: 700, color: NBE_COLORS.ink }}>
                  415–945 TWh spans cloud, streaming &amp; AI — AI servers grow +30%/yr.
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3710}>
            <SafeKicker label="THE GRID REALITY · NO DATA CENTER POWER-DOWN IN SIGHT" tone="red" />
            <MarkerSplitBar
              title="DATA CENTER ELECTRICITY: *415 TWh* (2024) + *~530 TWh* ADDED BY 2030"
              subtitle="IEA Energy & AI Base Case (excluding crypto): global data center share climbs from ~1.5% to ~3%"
              segments={[
                { label: "2024 Existing Data Center Load (~1.5% Grid)", value: 44, displayValue: "415 TWh" },
                { label: "Projected Net Load Growth to 2030 (+128%)", value: 56, displayValue: "+530 TWh", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={340}
              startFrame={-12}
              seed={3710}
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
                  WHAT CHIP EFFICIENCY DID
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6 }}>
                  +40%/YR ENERGY EFFICIENCY
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 6, lineHeight: 1.3 }}>
                  Stanford HAI tracked AI hardware cost falling 30%/yr while energy efficiency climbed 40%/yr.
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
                  WHAT TOTAL DEMAND DID
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginTop: 6 }}>
                  AI SERVERS GROW +30%/YR
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.86)", marginTop: 6, lineHeight: 1.3 }}>
                  Every efficiency leap made heavier reasoning, video, and enterprise agents affordable at scale.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/ai_keycap_cutout.png"
              items={[
                { label: "HARDWARE COST", value: "-30% PER YEAR" },
                { label: "CHIP EFFICIENCY", value: "+40% PER YEAR" },
                { label: "2030 BASE LOAD", value: "~945 TWh (IEA)", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_open_loop_fridge_question (1593..2244) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3711}>
              <SafeKicker label="THE STUBBORN PUZZLE · WHY YOUR FRIDGE BILL ACTUALLY DROPPED" tone="ink" />
              <ComparisonScaleBoard
                leftEyebrow="NEW US FRIDGE LOAD (1974 → 2001/09)"
                leftValue={75}
                leftPrefix="-"
                leftSuffix="%"
                leftSub="1,800 → 450 kWh/yr (EIA / Rosenfeld) — Bill genuinely dropped!"
                unitCount={30}
                unitShape="box"
                rightEyebrow="STEAM & AI COMPUTE (ELASTIC INPUTS)"
                rightStat="SURGED"
                rightSub="Total demand climbed faster!"
                rightCutoutSrc="media/ep37/brass_gauge_cutout.png"
                startFrame={-12}
                slamFrame={16}
                x={88}
                y={178}
                width={1744}
                height={660}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/house_key_cutout.png"
                items={[
                  { label: "US FRIDGES", value: "-75% LOAD → BILL DROPS" },
                  { label: "STEAM & AI", value: "DEMAND SURGES HIGHER", accent: true },
                  { label: "THE QUESTION", value: "WHY DO OUTCOMES SPLIT?", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep37/broll/broll_09.mp4"
          playbackRate={0.85}
          startFrom={0}
          mode="split"
          side="left"
          kicker="SATIATED VS. OPEN DEMAND · THE SPLIT OUTCOME"
          markerNote="Nobody buys 5 fridges — but everyone buys compute!"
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
                HOLD ON BEFORE YOU BLAME EVERY UPGRADE
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
                TWO UPGRADES. OPPOSITE RESULTS.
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
                  OUTCOME A · KITCHEN REFRIGERATORS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
                  -75% POWER → BILL SHRANK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Nobody packed spare fridges into the hallway just because cold storage got cheap.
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
                  OUTCOME B · STEAM ENGINES &amp; AI CHIPS
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 42, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
                  CHEAPER INPUT → RUNAWAY BOOM
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 4 }}>
                  Both powered endless new tasks once efficiency broke the cost barrier.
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
                  THE OPEN LOOP WE ARE ABOUT TO CRACK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
                  What exact line separates a bill-cutting fridge from a Jevons boom?
                </div>
              </div>
            </div>
          </div>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3712}>
            <SafeKicker label="THE KITCHEN COUNTER-EXAMPLE · VERIFIED US EIA DATA" tone="red" />
            <ThermalReceipt
              header="US FRIDGE AUDIT · EIA"
              subHeader="NEW REFRIGERATOR EFFICIENCY (1974–2022)"
              items={[
                { label: "1974 NEW FRIDGE", price: "1,800 kWh", sublabel: "Annual electricity baseline (Rosenfeld 1999)" },
                { label: "2001/09 STANDARD", price: "450 kWh", sublabel: "75% lower load — larger ~20 cu ft cabinet" },
                { label: "2022 STANDARD", price: "411 kWh", sublabel: "Continued gains with lower real retail price" },
                { label: "EXTRA FRIDGES BOUGHT", price: "ZERO", sublabel: "Cold storage stayed satiated at ~1 per home" },
              ]}
              footer="US EIA TODAY IN ENERGY · ROSENFELD (1999)"
              highlightIndex={1}
              highlightStartFrame={4}
              circleIndex={1}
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
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "24px 30px",
                  boxShadow: "10px 10px 0px rgba(17,17,17,0.12)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.4 }}>
                  THE CRUCIAL DISTINCTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 64, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 8 }}>
                  NOT EVERY UPGRADE BACKFIRES
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 10, lineHeight: 1.28 }}>
                  A kitchen fridge serves one satiated task. Steam engines and AI chips serve an economy with bottomless appetite.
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
                    TO SOLVE THE SPLIT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "#FAFAF7", marginTop: 6, lineHeight: 1.28 }}>
                    First, we step back into a flooded English coal mine in 1712 where the paradox began.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 58, fontWeight: 800, color: NBE_SURFACES.ink.accentText, flexShrink: 0 }}>
                  1712
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/house_key_cutout.png"
              items={[
                { label: "FRIDGE LOAD", value: "1,800 → 411 kWh/YR" },
                { label: "HOUSEHOLD BILL", value: "GENUINELY DROPPED" },
                { label: "WHY IT SPLIT", value: "SATIATION VS. ELASTICITY", accent: true },
              ]}
              bottom={100}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3713}>
            <SafeKicker label="THE FORENSIC ROADMAP · FOUR HISTORICAL & EMPIRICAL CHECKS" tone="red" />
            <MarkerFlowDiagram
              title="THE SPLIT: *SATIATED APPLIANCE* VS. *GENERAL-PURPOSE ENGINE*"
              subtitle="Same -75% engineering efficiency gain — completely opposite total energy trajectories"
              layout="horizontal"
              surface="ink"
              x={88}
              y={176}
              width={1744}
              height={560}
              startFrame={-12}
              seed={3713}
              nodes={[
                { id: "cut", label: "-75% UNIT LOAD", sub: "Better engineering" },
                { id: "fridge", label: "KITCHEN FRIDGE", sub: "Bill shrinks" },
                { id: "engine", label: "STEAM & AI", sub: "Demand explodes", isRed: true },
              ]}
              edges={[
                { from: "cut", to: "fridge", label: "Satiated Need" },
                { from: "cut", to: "engine", label: "Unsaturated Uses", isRed: true },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/gpu_chip_cutout.png"
              items={[
                { label: "CH02 · 1712–1865", value: "ENGLISH COAL MINES" },
                { label: "CH03 · 1300–2023", value: "6,500× LIGHT SURGE" },
                { label: "CH04 · MECHANISM", value: "ELASTICITY FORMULA", accent: true },
              ]}
              bottom={100}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[4].startFrame} durationInFrames={S4[4].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3714}>
              <SafeKicker label="CHAPTER 02 NEXT · BACK INTO A FLOODED ENGLISH COAL MINE" tone="ink" />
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
                <HeroMetricCard tag="1712 NEWCOMEN" sub="Heat lost as waste!" accent="light" width={510} startFrame={-12}>
                  ~99%
                </HeroMetricCard>
                <HeroMetricCard tag="1776 WATT ENGINE" sub="Less coal per horsepower!" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    -75%
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="1850s ENGLAND" sub="Total coal energy boom!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    12×
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep37/brass_gauge_cutout.png"
                tag="THE ORIGINAL PARADOX LAB"
                caption="Newcomen's 1712 pump burned mountains of fuel right at the coal pithead — until James Watt rewrote the math."
                left={88}
                bottom={252}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/steel_clamp_cutout.png"
                tag="WHY COAL MERCHANTS WON BIG"
                caption="Cutting coal per horsepower by ~75% didn't shrink British mining — it unleashed an industrial boom."
                right={88}
                bottom={252}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/office_stamp_cutout.png"
                items={[
                  { label: "START DATE", value: "1712 COAL PITHEAD" },
                  { label: "BREAKTHROUGH", value: "WATT CONDENSER (1776)", accent: true },
                  { label: "NEXT CHAPTER", value: "THE COAL EXPLOSION", accent: true },
                ]}
                bottom={100}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
