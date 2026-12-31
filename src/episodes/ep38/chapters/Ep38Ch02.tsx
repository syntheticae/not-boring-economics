import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import {
  ContrastPenTag,
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { UnitMarginLadderBoard } from "../../../components/nbe/UnitMarginLadderBoard";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp38Chapter,
} from "./chapterHelpers";

const CH02 = getEp38Chapter("ch02");
const B1 = getBeat(CH02, "b01_volume_chasm_intro"); // 0..617 (617f)
const B2 = getBeat(CH02, "b02_per_car_receipt_slam"); // 617..1186 (569f)
const B3 = getBeat(CH02, "b03_multiplier_verdict"); // 1186..1726 (540f)
const B4 = getBeat(CH02, "b04_ford_gaap_reality"); // 1726..2479 (753f)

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

const S1 = makeSlices(B1.durationFrames, [220, 235, 162]); // sum = 617f
const S2 = makeSlices(B2.durationFrames, [195, 188, 186]); // sum = 569f
const S3 = makeSlices(B3.durationFrames, [185, 180, 175]); // sum = 540f
const S4 = makeSlices(B4.durationFrames, [245, 175, 165, 168]); // sum = 753f

/**
 * Strictly disjoint B-roll clips for Ch02 (1 mount each, 3 clips):
 * S1[0](220, broll_13_commuter_traffic) + S1[1](235, broll_12_auto_port_freight)
 * + S4[0](245, broll_07_red_steel_factory) = 700f (28.24% of 2479f).
 */
export const brollDurationFrames = 700;

/** Right-side staggered split panel for Ford 4.4M freight scale (S1[1], 235f). */
const FordFreightSplitPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const phaseTwo = frame >= 108;

  return (
    <div
      style={{
        position: "absolute",
        left: 52,
        right: 52,
        top: 112,
        bottom: 98,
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
          GLOBAL SCALE CHASM · SEC 20-F &amp; 10-K VOLUMES
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
          {phaseTwo ? "BOUTIQUE OUTPUT VS. AUTO GIANTS" : "4.4M FORD WHOLESALES · 322× VOL"}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "18px 24px",
            boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
            FORD MOTOR CO. · FY25 FORM 10-K WHOLESALES
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
            4,395,000 VEHICLES (322× FERRARI)
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
            Ford Blue (2.73M), Ford Pro (1.49M), and Model e (178K) dwarf Maranello.
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.red}`,
            borderTop: `8px solid ${NBE_COLORS.red}`,
            padding: "18px 24px",
            boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
            {phaseTwo ? "MARANELLO BOUTIQUE CAP · FY25 FORM 20-F" : "TOYOTA CONSOLIDATED · FY26 FORM 20-F"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
            {phaseTwo ? "13,640 FERRARIS (1× BASELINE)" : "9,595,000 TOYOTAS (703× FERRARI)"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
            {phaseTwo
              ? "Less than one-third of 1% of Ford's factory volume — and barely 0.14% of Toyota's."
              : "Consolidated shipments hit 9.6M vehicles (11.3M global retail across Toyota & Lexus)."}
          </div>
        </div>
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
          src={staticFile("media/nbe/red_sedan_cutout.png")}
          style={{ width: 96, height: 70, objectFit: "contain", flexShrink: 0 }}
        />
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
            NEXT · DIVIDE EBIT BY VEHICLES SHIPPED
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
            Scale wins the highway — until you inspect operating profit per car.
          </div>
        </div>
      </div>
    </div>
  );
};

/** Left-side staggered split panel for Ford GAAP EV write-down reality (S4[0], 245f). */
const FordGaapSplitPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const phaseTwo = frame >= 115;

  return (
    <div
      style={{
        position: "absolute",
        left: 52,
        right: 52,
        top: 112,
        bottom: 98,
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
          FORD MOTOR FY25 FORM 10-K · STANDARD GAAP REALITY
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 52, fontWeight: 800, lineHeight: 0.98, marginTop: 6 }}>
          {phaseTwo ? "VOLUME CANNOT BUY PRICING POWER" : "GAAP LOSS: -$2,086 PER VEHICLE"}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.red}`,
            borderTop: `8px solid ${NBE_COLORS.red}`,
            padding: "18px 24px",
            boxShadow: "8px 8px 0px rgba(215,38,30,0.14)",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
            FY25 GAAP OPERATING LOSS (AFTER EV CHARGES)
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.red, marginTop: 4 }}>
            -$9,169M TOTAL · -$2,086 / CAR
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
            GAAP absorbed -$17.36B in special items ($10.66B EV write-downs + $3.2B BOSK JV).
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${NBE_COLORS.ink}`,
            padding: "18px 24px",
            boxShadow: "8px 8px 0px rgba(17,17,17,0.12)",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.muted }}>
            {phaseTwo ? "THE CROWDED-LOT PENALTY" : "EVEN ON NON-GAAP ADJUSTED EBIT"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, marginTop: 4 }}>
            {phaseTwo ? "CONSTANT REBATES ON EVERY HOOD" : "+$6,780M ADJ. · +$1,543 / CAR"}
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 2 }}>
            {phaseTwo
              ? "Running colossal stamping plants 24/7 still leaves razor-thin margins when supply floods dealer lots."
              : "Model e lost -$4.81B even on adjusted EBIT — wiping out profits from Ford Blue trucks."}
          </div>
        </div>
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
          src={staticFile("media/nbe/steel_clamp_cutout.png")}
          style={{ width: 92, height: 70, objectFit: "contain", flexShrink: 0 }}
        />
        <div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.red }}>
            MASS MANUFACTURING FIXED-COST TRAP
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: NBE_COLORS.ink }}>
            4.4M wholesales produced -4.90% GAAP operating margin in FY25.
          </div>
        </div>
      </div>
    </div>
  );
};

export const Ep38Ch02: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 22 },
    { frame: B2.startFrame + S2[1].startFrame + 12, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[2].startFrame + 12, src: "audio/sfx/metal_clank.wav", volume: 0.17, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + 32, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 24, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4[3].startFrame + 10, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_volume_chasm_intro (0..617) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep38/broll/broll_13_commuter_traffic.mp4"
          playbackRate={0.65}
          startFrom={0}
          mode="fullbleed"
          kicker="HIGHWAY VOLUME REALITY · TOYOTA FY26 SEC FORM 20-F"
          badgeText="9.6M TM · 703× VOL"
          badgeSub="Toyota shipped 9.595M consolidated vehicles — more than 700× Ferrari's entire yearly output."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_sedan_cutout.png"
            label="9.6M TM · 703× VOL"
            sublabel="Mass automakers own the highway!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={124}
            seed={3821}
          />
          <BrollFloatingStatChartNBE
            title="ANNUAL VOLUME CHASM"
            unitLabel="UNITS SHIPPED"
            bars={[
              { label: "Toyota Cons. (FY26)", value: 100, displayValue: "9,595,000" },
              { label: "Ford Wholesales (FY25)", value: 46, displayValue: "4,395,000" },
              { label: "Ferrari (FY25)", value: 4, displayValue: "13,640", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={110}
            durationFrames={118}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep38/broll/broll_12_auto_port_freight.mp4"
            playbackRate={0.68}
            startFrom={0}
            mode="split"
            side="left"
            kicker="GLOBAL AUTO FREIGHT · 4.4M FORD · 322× VOL"
            markerNote="703× Toyota & 322× Ford volume!"
            brightness={1.04}
          >
            <FordFreightSplitPanel />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3822}>
            <SafeKicker label="FACTORY VOLUME SCALE · MARANELLO BARELY REGISTERS ON THE AXIS" tone="ink" />
            <MarkerChart
              title="ANNUAL SHIPMENTS: *13.6K* VS. *4.4M* &amp; *9.6M*"
              subtitle="Audited SEC shipments (RACE FY25 20-F · F FY25 10-K · TM FY26 20-F consolidated)"
              data={[
                { label: "Ferrari (1×)", value: 14, displayValue: "13.6K", isRed: true },
                { label: "Ford (322×)", value: 4395, displayValue: "4.40M" },
                { label: "Toyota (703×)", value: 9595, displayValue: "9.60M" },
              ]}
              maxValue={10800}
              surface="cream"
              x={88}
              y={176}
              width={1744}
              height={590}
              startFrame={-12}
              seed={3822}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "FERRARI FY25", value: "13,640 CARS (1×)", accent: true },
                { label: "FORD FY25", value: "4,395,000 (322×)" },
                { label: "TOYOTA FY26", value: "9,595,000 (703×)" },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_per_car_receipt_slam (617..1186) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3823}>
              <SafeKicker label="FORENSIC PER-CAR AUDIT · PURE OPERATING PROFIT (BEFORE INTEREST & TAX)" tone="red" />
              <ThermalReceipt
                header="FERRARI N.V. (RACE)"
                subHeader="FY25 FORM 20-F · PER-VEHICLE EBIT"
                items={[
                  { label: "TOTAL SHIPMENTS", price: "13,640", sublabel: "Audited global deliveries (FY25)" },
                  { label: "CONSOLIDATED EBIT", price: "€2,110M", sublabel: "$2.38B @ €1 = $1.1300 filing avg" },
                  { label: "EBIT MARGIN", price: "29.52%", sublabel: "9M 2026 reached 30.20%" },
                  { label: "EBIT PER CAR", price: "$174,779", sublabel: "€154,671 operating profit per hood" },
                ]}
                footer="SEC FORM 20-F (FILED FEB 19, 2026)"
                highlightIndex={3}
                highlightStartFrame={4}
                circleIndex={3}
                circleStartFrame={8}
                printStartFrame={-18}
                framesPerLine={3}
                x={140}
                y={176}
                width={730}
                rotationDeg={-1.2}
              />
              <ThermalReceipt
                header="TOYOTA MOTOR (TM)"
                subHeader="FY26 FORM 20-F · PER-VEHICLE EBIT"
                items={[
                  { label: "CONS. VOLUME", price: "9,595,000", sublabel: "703× Ferrari factory output" },
                  { label: "CONS. EBIT", price: "$24.94B", sublabel: "¥3,766B @ ¥151/$ (7.43% margin)" },
                  { label: "CONS. EBIT / CAR", price: "$2,599", sublabel: "Includes financing & lending arm" },
                  { label: "AUTO-ONLY EBIT", price: "$1,917", sublabel: "¥289,427 / car (6.11% factory margin)" },
                ]}
                footer="SEC FORM 20-F (FILED JUN 10, 2026)"
                highlightIndex={2}
                highlightStartFrame={8}
                printStartFrame={-18}
                framesPerLine={3}
                x={1050}
                y={176}
                width={730}
                rotationDeg={1.2}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "FERRARI EBIT / CAR", value: "$174,779 (€154.7K)", accent: true },
                  { label: "TOYOTA CONS. / CAR", value: "$2,599 (7.43% MGN)" },
                  { label: "TOYOTA AUTO-ONLY", value: "$1,917 (EX-LENDING)" },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3824}>
            <SafeKicker label="THE RECEIPT INVERSION · NEAR $175,000 OPERATING PROFIT ON EVERY FERRARI" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="FERRARI FY25 OPERATING PROFIT / CAR"
              leftValue={174779}
              leftPrefix="$"
              leftSub="€154,671 EBIT per car before interest or taxes (Form 20-F)"
              unitCount={36}
              unitShape="box"
              rightEyebrow="TOYOTA FY26 CONSOLIDATED EBIT / CAR"
              rightStat="$2,599"
              rightSub="$1,917 auto factories alone!"
              rightCutoutSrc="media/nbe/red_sedan_cutout.png"
              startFrame={-12}
              slamFrame={16}
              x={88}
              y={178}
              width={1744}
              height={640}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep38/red_supercar_cutout.png"
              items={[
                { label: "FERRARI PER CAR", value: "$174,779 EBIT", accent: true },
                { label: "TOYOTA PER CAR", value: "$2,599 CONS. / $1,917 AUTO" },
                { label: "PURE PROFIT RATIO", value: "67.2× CONS. · 91.2× AUTO", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3825}>
            <SafeKicker label="STRIP OUT LENDING · TOYOTA'S FACTORY PROFIT DROPS EVEN FURTHER" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 214,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 36,
              }}
            >
              <SplitFlapCounterNBE
                label="FERRARI EBIT / CAR (USD)"
                fromValue="€154.7K"
                toValue="$174,779"
                flipFrame={8}
                flipDuration={10}
                tone="red"
                width={548}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="TOYOTA CONSOLIDATED / CAR"
                fromValue="¥392.5K"
                toValue="$2,599"
                flipFrame={16}
                flipDuration={10}
                tone="ink"
                width={548}
                fontSize={86}
              />
              <SplitFlapCounterNBE
                label="TOYOTA AUTO-ONLY (EX-FINANCE)"
                fromValue="$2,599"
                toValue="$1,917"
                flipFrame={24}
                flipDuration={10}
                tone="paper"
                width={548}
                fontSize={86}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep38/red_supercar_cutout.png"
              tag="ONE CONSOLIDATED LUXURY ENGINE"
              caption="Ferrari reports one consolidated segment — U.S. financial services sit in Other at just 4.5% of total revenue."
              left={88}
              bottom={248}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/marble_bank_cutout.png"
              tag="TOYOTA'S FINANCE CUSHION"
              caption="Strip away Toyota Financial Services and pure automotive operating profit falls from $2,599 to $1,917 per car."
              right={88}
              bottom={248}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "FILING FX (RACE)", value: "€1 = $1.1300 (FY25 AVG)" },
                { label: "FILING FX (TM)", value: "$1 = ¥151 (FY26 AVG)" },
                { label: "NEXT · RUN THE DIVISION", value: "67 TOYOTAS = 1 FERRARI", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_multiplier_verdict (1186..1726) — HERO INNOVATION BET ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3826}>
              <SafeKicker label="HERO UNIT-MARGIN LEDGER · ONE FERRARI EQUALS 67 TOYOTAS" tone="red" />
              <SourceBadge
                tag="SEC 20-F · 10-K"
                text="RACE $174,779 ÷ TM $2,599 = 67.2× (91.2× Auto-Only)"
                right={88}
                top={112}
              />
              <div style={{ position: "absolute", left: 110, top: 184 }}>
                <UnitMarginLadderBoard
                  width={1700}
                  cutoutSrc="media/ep38/red_supercar_cutout.png"
                  stampLabel="1 FERRARI = 67 TOYOTAS"
                  stampSub="91× AUTO-ONLY · 113 FORDS (ADJ)"
                  startFrame={-12}
                  stampFrame={32}
                />
              </div>
              <ContrastPenTag
                text="Build & ship 67 Toyotas just to match ONE Ferrari!"
                left={110}
                bottom={72}
                fontSize={34}
                rotateDeg={-0.8}
                startFrame={42}
                tone="ink"
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3827}>
            <SafeKicker label="FORD MULTIPLIER CHECK · 113 ADJUSTED FORDS EQUAL ONE FERRARI" tone="red" />
            <SourceBadge
              tag="FORD FY25 10-K"
              text="Adj. EBIT $6,780M ÷ 4.395M = $1,543 / car (113.3× gap)"
              right={88}
              top={112}
              dark
            />
            <div style={{ position: "absolute", left: 110, top: 184 }}>
              <UnitMarginLadderBoard
                width={1700}
                modelBadge="FORD 113× AUDIT"
                headline="113 Adjusted Fords Just to Match One Single Ferrari"
                leftHeader="SCALE VS. MARGIN COLLAPSE"
                leftBadge="322× HIGHER VOLUME"
                rightHeader="ADJUSTED EBIT PER CAR LADDER"
                rightBadge="$174,779 VS. $1,543"
                stampLabel="1 FERRARI = 113 FORDS"
                stampSub="ON NON-GAAP ADJUSTED EBIT"
                footerLeft="Even excluding $17.36B of EV special items, Ford cleared just $1,543 adjusted EBIT per wholesale vehicle."
                footerRight="FY25 FORM 10-K · NON-GAAP"
                cutoutSrc="media/ep38/red_supercar_cutout.png"
                startFrame={-12}
                stampFrame={24}
              />
            </div>
            <ContrastPenTag
              text="And on standard GAAP, Ford actually lost money!"
              right={110}
              bottom={72}
              fontSize={34}
              rotateDeg={0.8}
              startFrame={36}
              tone="red"
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3828}>
            <SafeKicker label="THE MULTIPLIER VERDICT · HOW MANY MASS CARS EQUAL ONE MARANELLO BUILD" tone="ink" />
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
              <HeroMetricCard tag="TOYOTA CONSOLIDATED" sub="$174,779 ÷ $2,599!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={10}>
                  67 CARS
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="TOYOTA AUTO-ONLY" sub="Stripping out lending!" accent="ink" width={510} startFrame={-12}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  91 CARS
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="FORD ADJUSTED EBIT" sub="$174,779 ÷ $1,543!" accent="light" width={510} startFrame={-12}>
                <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={14}>
                  113 CARS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep38/red_supercar_cutout.png"
              tag="THE GAP HITS LIKE A BRICK"
              caption="Toyota must build, ship, and sell 67 vehicles (or 91 ex-financing) to match the operating profit of one Ferrari."
              left={88}
              bottom={248}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="DEEPER SHOCK IN FORD'S 10-K"
              caption="113 Fords is only the non-GAAP number — standard GAAP accounting flips Ford deep into the red."
              right={88}
              bottom={248}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/office_stamp_cutout.png"
              items={[
                { label: "TOYOTA RATIO", value: "67.2× CONS. (91.2× AUTO)" },
                { label: "FORD ADJ RATIO", value: "113.3× ($1,543 / CAR)", accent: true },
                { label: "FORD GAAP NEXT", value: "-$2,086 LOSS / CAR", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_ford_gaap_reality (1726..2479) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep38/broll/broll_07_red_steel_factory.mp4"
            playbackRate={0.65}
            startFrom={0}
            mode="split"
            side="right"
            kicker="MASS STAMPING PLANTS · FORD FY25 FORM 10-K GAAP REALITY"
            markerNote="EV write-downs pushed GAAP to -$2,086!"
            brightness={1.08}
          >
            <FordGaapSplitPanel />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3829}>
            <SafeKicker label="PER-CAR OPERATING PROFIT AUDIT · FERRARI VS. TOYOTA VS. FORD" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 176 }}>
              <EditorialBarChart
                title="PER-CAR EBIT: *+$174.8K* VS. *-$2.1K* GAAP"
                subtitle="Audited operating profit per vehicle shipped (RACE FY25 20-F · TM FY26 20-F · F FY25 10-K)"
                rows={[
                  { label: "Ferrari (13,640 cars · 29.5% EBIT)", value: 174.8, displayValue: "+$174.8K", isRed: true, note: "€154,671 / car" },
                  { label: "Toyota Cons. (9.60M cars · 7.4% EBIT)", value: 2.6, displayValue: "+$2.6K", note: "$1,917 auto-only" },
                  { label: "Ford Adj. EBIT (4.40M · 3.6% Non-GAAP)", value: 1.54, displayValue: "+$1.5K", note: "Excludes $17.36B EV charges" },
                  { label: "Ford GAAP Op Loss (4.40M · -4.9% GAAP)", value: 2.09, displayValue: "-$2.1K", note: "-$9,169M GAAP loss on EV hits" },
                ]}
                maxValue={198}
                surface="ink"
                framed={false}
                width={1744}
                height={580}
                startFrame={-12}
                rowStaggerFrames={5}
                barDurationFrames={14}
                seed={3829}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/steel_clamp_cutout.png"
              items={[
                { label: "FERRARI FY25", value: "+$174,779 / CAR", accent: true },
                { label: "FORD ADJ / GAAP", value: "+$1,543 / -$2,086", accent: true },
                { label: "CORE LESSON", value: "VOLUME ≠ PRICING POWER" },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3830}>
            <SafeKicker label="FORD FY25 FORM 10-K · WHY MASS SCALE STILL BLEEDS ON RETOOLING" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="FORD MOTOR COMPANY (NYSE: F) · FORM 10-K · FY2025"
              filingMeta="FILED FEB 11, 2026 · ACCESSION 0000037996-26-000015 · SEGMENT & GAAP RECONCILIATION"
              excerptLines={[
                {
                  text: "Across 4,395K wholesale units and $187.27B revenue, Non-GAAP Adjusted EBIT reached $6,780M ($1,543/car), with Ford Model e posting -$4.81B.",
                  highlightPhrase: "Adjusted EBIT reached $6,780M ($1,543/car)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "On standard GAAP accounting, -$17.36B in special items (including $10.66B EV impairments & cancellations) drove a -$9,169M operating loss (-$2,086/car).",
                  highlightPhrase: "drove a -$9,169M operating loss (-$2,086/car)",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="4.4M wholesales still lost -$2,086/car on GAAP!"
              x={140}
              y={180}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/warehouse_cutout.png"
              items={[
                { label: "FORD REVENUE", value: "$187.27B (4.4M UNITS)" },
                { label: "SPECIAL ITEMS", value: "-$17.36B EV WRITE-DOWNS", accent: true },
                { label: "DEALER REALITY", value: "CROWDED LOTS = REBATES", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3831}>
              <SafeKicker label="THE RIVAL OPEN LOOP · WHY DIDN'T PORSCHE JUST COPY THIS BLUEPRINT?" tone="ink" />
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
                <HeroMetricCard tag="PORSCHE FY25 VOL" sub="279,449 cars shipped!" accent="light" width={510} startFrame={-12}>
                  20.5×
                </HeroMetricCard>
                <HeroMetricCard tag="THE RIVAL QUESTION" sub="Why not cap output too?" accent="ink" width={510} startFrame={-12}>
                  <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                    HOLD THAT
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard tag="CHAPTER 03 NEXT" sub="2013 → 2025 SEC 20-Fs!" accent="light" width={510} startFrame={-12}>
                  <RedPenWrap mode="circle" padY={10} color={NBE_COLORS.red} startFrame={12}>
                    13 YRS
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/ep38/red_supercar_cutout.png"
                tag="PARK THE PORSCHE PUZZLE FOR CH06"
                caption="If capping output unlocks 30% margins, why couldn't rival sports-car makers copy Ferrari? We audit Porsche's crash later."
                left={88}
                bottom={248}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/property_deed_cutout.png"
                tag="FIRST: OPEN 13 YEARS OF FERRARI 20-FS"
                caption="The real margin engine hides inside Maranello's own filings from 2013 through 2025 — where profit jumped nearly 6×."
                right={88}
                bottom={248}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/office_stamp_cutout.png"
                items={[
                  { label: "OPEN LOOP PARKED", value: "WHY RIVALS COULDN'T COPY" },
                  { label: "CHAPTER 03 AUDIT", value: "2013 → 2025 SEC FILINGS", accent: true },
                  { label: "PROFIT JUMP", value: "5.8× EBIT ON <2× CARS", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
