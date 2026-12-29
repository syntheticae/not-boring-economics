import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { IslandDomainDiorama } from "../../../components/nbe/IslandDomainDiorama";
import {
  ContrastPenTag,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep25Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp25Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp25Chapter("ch05");
const B1 = getBeat(CH05, "diorama_3d_toll_stage"); // 0..1024 (1024f)
const B2 = getBeat(CH05, "airport_concrete_upgrade"); // 1024..1649 (625f)
const B3 = getBeat(CH05, "debt_and_services"); // 1649..2178 (529f)

const DIORAMA_3D_FRAMES = 768; // 0..768 (25.60s continuous kinetic Bright Studio 3D stage with 4-stage DioramaEditorialLayer)
const B1_TAIL_A = 128; // 768..896 (4.27s broll_08_ethernet_patch)
const B1_TAIL_B = Math.max(60, B1.durationFrames - DIORAMA_3D_FRAMES - B1_TAIL_A); // 896..1024 (128f broll_03_turquoise_reef)

const S2 = sliceSubShots(B2, 126); // [125, 125, 125, 125, 125]
const S3 = sliceSubShots(B3, 134); // [133, 132, 132, 132]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch04 or Ch06 (+ 768f Kinetic 3D Diorama):
 * B1 tailA(128, broll_08_ethernet_patch) + B1 tailB(128, broll_03_turquoise_reef)
 * + S2[0](125, broll_10_prop_hopper) + S2[3](125, broll_11_jet_runway)
 * + S3[0](133, broll_15_road_roller startFrom=45)
 * = 639f (29.3% of 2178f).
 */
export const brollDurationFrames = 639;

const ISLAND_TOLL_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  notes: [
    {
      badge: "JAN 2025 MIGRATION",
      text: "Moved off hurricane-risk\nisland servers to global DNS!",
      x: 96,
      y: 258,
      arrowStartX: 406,
      arrowStartY: 326,
      targetX: 540,
      targetY: 500,
      curveOffset: -30,
      startFrame: 12,
      endFrame: 210,
      fontSize: 38,
      rotationDeg: -1.6,
      maxWidth: 320,
      seed: 551,
    },
    {
      badge: "THE .AI TOLL ARCH",
      text: "$160 / 2-yr toll splits\n~90% Island / ~10% DNS!",
      x: 96,
      y: 176,
      arrowStartX: 414,
      arrowStartY: 224,
      targetX: 830,
      targetY: 365,
      curveOffset: -62,
      startFrame: 200,
      endFrame: 405,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 315,
      seed: 552,
    },
    {
      badge: "7,000-FT JET RUNWAY",
      text: "$41M in 2027 budget stretches\nthe short island airstrip!",
      x: 96,
      y: 256,
      arrowStartX: 416,
      arrowStartY: 312,
      targetX: 1120,
      targetY: 530,
      curveOffset: -110,
      startFrame: 395,
      endFrame: 590,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 325,
      seed: 553,
    },
    {
      badge: "TREASURY CONCRETE",
      text: "Two digital letters pouring\nreal runways, roads & clinics!",
      x: 96,
      y: 472,
      arrowStartX: 414,
      arrowStartY: 532,
      targetX: 1210,
      targetY: 425,
      curveOffset: 42,
      startFrame: 580,
      endFrame: 760,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 325,
      seed: 554,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 825,
      y: 340,
      width: 230,
      height: 195,
      startFrame: 155,
      endFrame: 405,
      strokeWidth: 5.5,
      seed: 555,
    },
  ],
  stickers: [
    {
      src: "media/nbe/tollgate_booth_cutout.png",
      label: ">90% REGISTRARS",
      sublabel: "Global DNS since Jan 2025!",
      position: "top-right",
      startFrame: 110,
      durationFrames: 260,
      stickerSize: 168,
      accent: "red",
      seed: 556,
    },
  ],
  miniChart: {
    title: "DIGITAL → CONCRETE",
    unitLabel: "ECCB 2023 vs 2027",
    bars: [
      { label: "2023 Capex (EC$30M)", value: 11.2, displayValue: "$11.2M" },
      { label: "2027 Capex (EC$213M)", value: 79.0, displayValue: "$79.0M (>7x!)", isRed: true },
      { label: "Airport Runway Push", value: 40.7, displayValue: "$40.7M", isRed: true },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 125,
    durationFrames: 635,
    width: 416,
  },
  stamp: {
    topLabel: "PHYSICAL TRANSFORMATION",
    text: "PIXELS → CONCRETE",
    subLabel: "7X CAPITAL SPEND · 7,000-FT RUNWAY",
    x: 1436,
    y: 64,
    width: 408,
    rotationDeg: -3.2,
    startFrame: 540,
  },
};

export const Ep25Ch05IslandDiorama: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: 110, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: 540, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc={CH05.bgmSrc}
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B2.startFrame - 14, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: diorama_3d_toll_stage (0..1024) ==================== */}
      <Sequence from={0} durationInFrames={DIORAMA_3D_FRAMES}>
        <IslandDomainDiorama
          width={1920}
          height={1080}
          mode="toll_concrete"
          title="THE SOVEREIGN .AI TOLL-TO-CONCRETE STAGE"
          subtitle="GLOBAL DNS → CRIMSON .AI TOLL ARCH (~90% KEEP) → 7,000-FT RUNWAY & ISLAND TREASURY"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          zoomScale={1.08}
          showCallouts={false}
          showLedgerGrid
          editorialLayer={ISLAND_TOLL_EDITORIAL}
        />
      </Sequence>

      <Sequence from={DIORAMA_3D_FRAMES} durationInFrames={B1_TAIL_A}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_08_ethernet_patch.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · TURNING TWO LETTERS INTO CONCRETE & RUNWAYS"
          badgeText="HURRICANE DNS VULNERABILITY"
          badgeSub="Running 1,000,000+ global startup sites off low-lying local island servers carried a glaring hurricane flaw."
          brightness={1.06}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1060}
            y={250}
            width={700}
            height={300}
            label="SINGLE-POINT HURRICANE RISK"
            startFrame={10}
            durationFrames={108}
            seed={501}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={DIORAMA_3D_FRAMES + B1_TAIL_A} durationInFrames={B1_TAIL_B}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_03_turquoise_reef.mp4"
          mode="fullbleed"
          kicker="JAN 15, 2025 MIGRATION · GLOBAL UPTIME LOCKED"
          badgeText=">90% GLOBAL REGISTRAR REACH"
          badgeSub="Migrating .ai onto Identity Digital's worldwide backbone protected uptime AND Anguilla's majority revenue share."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ai_keycap_cutout.png"
            label="JAN 15, 2025"
            sublabel="Global DNS live!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={108}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: airport_concrete_upgrade (1024..1649) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_10_prop_hopper.mp4"
          mode="fullbleed"
          kicker="CLAYTON J. LLOYD AIRPORT · TODAY'S SHORT 5,358-FT STRIP"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="ANGUILLA CAPITAL SPEND"
            unitLabel="ECCB BUDGET TABLES"
            bars={[
              { label: "2023 Capex (EC$30.2M)", value: 11.2, displayValue: "$11.2M" },
              { label: "2027 Capex (EC$213.2M)", value: 79.0, displayValue: "$79.0M (>7x!)", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={106}
          />
          <ContrastPenTag
            text="No more dumping travelers onto tiny hopper planes!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={505}>
              <SafeKicker label="CENTRAL BANK REVIEWS · >7X CAPITAL SPENDING SURGE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 204 }}>
                <EditorialBarChart
                  title="CAPITAL SPENDING JUMPED *SEVENFOLD*"
                  subtitle="Anguilla annual capital expenditure in USD millions (ECCB June & Nov 2026 reviews)"
                  rows={[
                    { label: "2023 Pre-Boom Capital Spending (EC$30.2M)", value: 11.2, displayValue: "$11.2M" },
                    { label: "2027 Airport Runway Expansion Alone (EC$110M)", value: 40.7, displayValue: "$40.7M", isRed: true, note: "5,358 -> 7,000 ft" },
                    { label: "2027 Total Capital Budget (EC$213.2M)", value: 79.0, displayValue: "$79.0M (>7x!)", isRed: true, note: "Roads, water, clinics" },
                  ]}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={2}
                  rowStaggerFrames={12}
                  barDurationFrames={18}
                  seed={505}
                />
              </div>
              <SourceBadge tag="ECCB 2026" text="Capital Expenditure EC$30.2M (2023) -> EC$213.2M (2027)" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={506}>
            <SafeKicker label="THE CENTERPIECE · CLAYTON J. LLOYD INTERNATIONAL AIRPORT" tone="ink" />
            <ComparisonScaleBoard
              leftEyebrow="LEGACY SHORT AIRSTRIP"
              leftValue={5358}
              leftSuffix=" FT"
              leftSub="Too short for mainline jets — tourists had to transfer in St. Maarten onto tiny propeller hoppers"
              unitCount={6}
              unitShape="box"
              rightEyebrow="EXPANDED JET RUNWAY"
              rightStat="7,000 FT"
              rightSub="Backed by ~$41M (EC$110M) in 2027 alone so full-size commercial jets can land direct!"
              rightCutoutSrc="media/nbe/coral_island_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="2027 BUDGET" text="EC$110M (~$40.7M USD) Runway & Terminal Expansion" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_11_jet_runway.mp4"
          mode="fullbleed"
          kicker="DIRECT COMMERCIAL JETS · PERMANENT TOURISM MULTIPLIER"
          badgeText="7,000-FOOT JET RUNWAY"
          badgeSub="Domain windfall cash builds durable physical infrastructure that strengthens tourism long after hype cycles cool."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/tollgate_booth_cutout.png"
            label="$41M RUNWAY"
            sublabel="2027 budget centerpiece!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={507}>
            <SafeKicker label="FROM DIGITAL FEES TO PHYSICAL CONCRETE" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 238, width: 1744, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
              <SplitFlapCounterNBE
                label="CLAYTON J. LLOYD RUNWAY EXTENSION"
                fromValue="5,358 FT PROP"
                toValue="7,000 FT JETS"
                flipFrame={12}
                flipDuration={16}
                tone="red"
                width={840}
                fontSize={84}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/ai_keycap_cutout.png"
                items={[
                  { label: "2027 AIRPORT LINE", value: "~$41M (EC$110M)", accent: true },
                  { label: "DIRECT JETS", value: "NO HOPPER TRANSFER" },
                  { label: "DEBT RATIO TARGET", value: "~20% OF GDP", accent: true },
                ]}
                bottom={84}
                dark
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: debt_and_services (1649..2178) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep25/broll/broll_15_road_roller.mp4"
          startFrom={45}
          mode="fullbleed"
          kicker="FOLLOW THE REST OF THE CASH LEDGER · ACROSS 35 SQ MILES"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="PUBLIC BALANCE SHEET"
            unitLabel="ECCB DEBT METRIC"
            bars={[
              { label: "2023 Capex Baseline", value: 11.2, displayValue: "$11.2M" },
              { label: "2027 Total Capex", value: 79.0, displayValue: "$79.0M", isRed: true },
              { label: "Public Debt / GDP", value: 19.9, displayValue: "~20% GDP" },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={8}
            durationFrames={112}
          />
          <ContrastPenTag
            text="Paved roads, clean water, expanded clinics & debt paydowns!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={12}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={508}>
              <SafeKicker label="THE ISLAND LEDGER · WHERE THE WINDFALL LANDS" tone="ink" />
              <PnLStatement
                filingTag="ECCB NOV 2026 · CAPITAL & DEBT ALLOCATION"
                title="ANGUILLA PHYSICAL INFRASTRUCTURE LEDGER"
                period="2027 PASSED BUDGET (USD EQUIV. @ EC$2.70)"
                unitNote="Verified ECCB & GoA Budget Estimates"
                valueColLabel="ALLOCATION"
                pctColLabel="IMPACT"
                rows={[
                  { label: "Clayton J. Lloyd Airport Runway (7,000 ft)", value: "$40.7M", pct: "Direct Jets", highlightRed: true },
                  { label: "Total Capital Spending (Roads, Water, Clinics)", value: "$79.0M", pct: ">7x vs 2023", isSubtotal: true },
                  { label: "Debt Paydowns -> Public Debt Ratio", value: "~19.9%", pct: "of GDP", isTotal: true, highlightRed: true },
                ]}
                activeRowIndex={0}
                circleRowIndex={2}
                circleStartFrame={24}
                x={120}
                y={192}
                width={1680}
                startFrame={0}
                framesPerRow={10}
                footnote="Source: Eastern Caribbean Central Bank (ECCB) June & Nov 2026 Anguilla Budget Reviews."
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={509}>
            <SafeKicker label="TWO INVISIBLE LETTERS → TANGIBLE ISLAND ASSETS" tone="red" />
            <MarkerFlowDiagram
              title="FROM *VIRTUAL* SUFFIX TO *REAL* INFRASTRUCTURE"
              subtitle="How a storm-prone territory converted digital startup fees into permanent physical upgrades"
              layout="horizontal"
              nodes={[
                { id: "p1", label: "2 LETTERS", sub: ".ai wholesale toll", isRed: true },
                { id: "p2", label: "GLOBAL DNS", sub: "Hurricane-proof" },
                { id: "p3", label: "7,000-FT JET", sub: "Airport + roads", isRed: true },
                { id: "p4", label: "~20% DEBT", sub: "Stronger balance" },
              ]}
              edges={[
                { from: "p1", to: "p2", label: "Jan 2025" },
                { from: "p2", to: "p3", label: "$79M Capex", isRed: true },
                { from: "p3", to: "p4", label: "Paydowns" },
              ]}
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-36}
              seed={509}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/coral_island_cutout.png"
              items={[
                { label: "2023 CAPEX BASELINE", value: "$11.2M (EC$30.2M)" },
                { label: "2027 CAPEX BUDGET", value: "$79.0M (>7× JUMP!)", accent: true },
                { label: "PUBLIC DEBT RATIO", value: "~19.9% OF GDP", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={510}>
            <SafeKicker label="HOLD ON — DON'T CROWN THIS BULLETPROOF YET" tone="red" />
            <ForensicStamp
              topLabel="CHAPTER 06 · CENTRAL BANK WARNING"
              text="THE CRACK APPEARS"
              subLabel="RENEWALS SLID FROM ~90% DOWN TO ~65%"
              x={510}
              y={292}
              width={900}
              rotationDeg={-3.5}
              startFrame={10}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/tollgate_booth_cutout.png"
              items={[
                { label: "IMF MAY 2024 RATE", value: "~90% RENEWALS" },
                { label: "LATE 2025 MINISTER", value: "64.7% (~65%)", accent: true },
                { label: "2027 CASH CUSHION", value: "ONLY $1.4M!", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
