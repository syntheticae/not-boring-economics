import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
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
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { EquipmentRefreshDiorama } from "../components/EquipmentRefreshDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp35Chapter,
} from "./chapterHelpers";

const CH05 = getEp35Chapter("ch05");
const B1 = getBeat(CH05, "b01_captive_gear_hook"); // 0..463 (463f)
const B2 = getBeat(CH05, "b02_diorama_equipment_cycle"); // 463..1094 (631f)
const B3 = getBeat(CH05, "b03_equipment_margin_proof"); // 1094..1588 (494f)
const B4 = getBeat(CH05, "b04_reequip_engine"); // 1588..2084 (496f)

/** Beat 1 (463f): broll_05 dumbbell workout (186f) + crimson CutoutStage treadmill callout-pin (277f). */
const S1_A = 186;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 277f

/**
 * Beat 2 (631f): SINGLE continuous EquipmentRefreshDiorama hero mount starting right at B2.startFrame (463)
 * with DIORAMA_3D_FRAMES = 580 (<= 580f cloud 3D budget so BOTH _diorama_3d stills hit luma >= 230)
 * + 51f broll_06 gym barbell rack tail.
 */
const DIORAMA_3D_FRAMES = 580;
const S2_B_BROLL = Math.max(30, B2.durationFrames - DIORAMA_3D_FRAMES); // 51f

/** Beat 3 (494f): ink MarkerFlowDiagram (200f) + broll_07 sunlit jogger (176f) + cream 10-K Note 19 proof (118f). */
const S3_A = 200;
const S3_B_BROLL = 176;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B_BROLL); // 118f

/** Beat 4 (496f): broll_08 $100 bills (186f) + cream EditorialBarChart + HeroMetricCard 31.2% GM (310f). */
const S4_A = 186;
const S4_B = Math.max(60, B4.durationFrames - S4_A); // 310f

/**
 * 4 unique allocated Ch05 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch04 or Ch06:
 * S1_A(186, broll_05) + S2_B_BROLL(51, broll_06) + S3_B_BROLL(176, broll_07) + S4_A(186, broll_08) = 599f (28.7% of 2084f).
 */
export const brollDurationFrames = 599;

/** Route DioramaEditorialLayer spidol arrows clear of top-left header plate & central 3D stage. */
const EQUIPMENT_AVOID_RECTS = [
  { x: 44, y: 32, w: 980, h: 126 },
  { x: 460, y: 185, w: 1000, h: 520 },
];

const B2_EQUIP_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: EQUIPMENT_AVOID_RECTS,
  notes: [
    {
      badge: "BINDING 10-K CLAUSE",
      text: "Franchisees must buy branded\nPF gear straight from HQ!",
      x: 78,
      y: 702,
      arrowStartX: 416,
      arrowStartY: 784,
      targetX: 675,
      targetY: 590,
      curveOffset: 42,
      startFrame: -12,
      endFrame: 210,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 344,
      seed: 3551,
    },
    {
      badge: "REPLACEMENT CLOCK",
      text: "Mandatory 5–9 yr swap cycle\nplus full Year-12 remodel!",
      x: 78,
      y: 702,
      arrowStartX: 416,
      arrowStartY: 784,
      targetX: 830,
      targetY: 465,
      curveOffset: 48,
      startFrame: 198,
      endFrame: 400,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 344,
      seed: 3552,
    },
    {
      badge: "CAPTIVE CASH FLOW",
      text: "$310.1M FY25 gear sales\nat 31.2% gross margin!",
      x: 78,
      y: 702,
      arrowStartX: 416,
      arrowStartY: 784,
      targetX: 1245,
      targetY: 520,
      curveOffset: 52,
      startFrame: 390,
      endFrame: 590,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 344,
      seed: 3553,
    },
  ],
  stickers: [
    {
      src: "media/ep35/gym_treadmill_cutout.png",
      label: "MANDATORY GEAR",
      sublabel: "Zero third-party swaps!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 216,
      stickerSize: 158,
      accent: "red",
      seed: 3554,
    },
    {
      src: "media/nbe/warehouse_cutout.png",
      label: "5–9 YR CYCLE",
      sublabel: "Clock never stops!",
      position: "top-right",
      startFrame: 198,
      durationFrames: 206,
      stickerSize: 158,
      accent: "ink",
      seed: 3555,
    },
    {
      src: "media/nbe/cash_brick_cutout.png",
      label: "31.2% GROSS MGN",
      sublabel: "$96.6M gross profit!",
      position: "top-right",
      startFrame: 394,
      durationFrames: 196,
      stickerSize: 158,
      accent: "red",
      seed: 3556,
    },
  ],
  miniChart: {
    title: "FY25 GEAR GROWTH (+$54M)",
    unitLabel: "10-K NOTE 19",
    bars: [
      { label: "Existing Re-Equips", value: 47.4, displayValue: "$47.4M (88%)", isRed: true },
      { label: "New Club Openings", value: 6.6, displayValue: "$6.6M (12%)" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 600,
    width: 444,
  },
  stamp: {
    topLabel: "PLNT FY25 FORM 10-K · ITEM 1 & NOTE 19",
    text: "5–9 YR MANDATORY REFRESH",
    subLabel: "2,604 FRANCHISED CLUBS · YR-12 REMODEL",
    x: 682,
    y: 856,
    width: 536,
    rotationDeg: -1.4,
    startFrame: -12,
    endFrame: 595,
  },
};

export const Ep35Ch05EquipmentRefreshMachine: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 6, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 202, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 394, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 4, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B_BROLL + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B4.startFrame + S4_A - 12, endFrame: B4.startFrame + S4_A, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_captive_gear_hook (0..463) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · THE MANDATORY TREADMILL REPLACEMENT CYCLE"
          badgeText="CAPTIVE GEAR"
          badgeSub="Empty machines rarely wear out — so why do franchisees keep buying?"
          playbackRate={0.86}
          brightness={1.16}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep35/gym_dumbbell_cutout.png"
            label="UNUSED CARDIO"
            sublabel="Contract seals loophole!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S1_A + 20}
            seed={3557}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3558}>
              <SafeKicker label="THE CAPTIVE HARDWARE CLAUSE · PLNT FRANCHISE AGREEMENT (FORM 10-K)" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep35/gym_treadmill_cutout.png"
                cutoutWidth={600}
                rotationDeg={-3}
                x={176}
                y={228}
                arrowColor="#FFFFFF"
                noteColor="#FFFFFF"
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1170,
                    fromY: 266,
                    toX: 760,
                    toY: 356,
                    label: "BUY ONLY FROM HQ",
                    noteX: 1200,
                    noteY: 236,
                    curveOffset: -22,
                    startFrame: -8,
                  },
                  {
                    fromX: 1170,
                    fromY: 462,
                    toX: 775,
                    toY: 478,
                    label: "5–9 YR REPLACE RULE",
                    noteX: 1200,
                    noteY: 432,
                    curveOffset: -8,
                    startFrame: -2,
                  },
                  {
                    fromX: 1170,
                    fromY: 654,
                    toX: 750,
                    toY: 590,
                    label: "YEAR-12 FULL REMODEL",
                    noteX: 1200,
                    noteY: 624,
                    curveOffset: 22,
                    startFrame: 4,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_dumbbell_cutout.png"
                items={[
                  { label: "EQUIPMENT VENDOR", value: "PLNT HQ EXCLUSIVE" },
                  { label: "REPLACEMENT CYCLE", value: "EVERY 5–9 YEARS", accent: true },
                  { label: "TERM MILESTONE", value: "YR-12 CLUB REMODEL", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_diorama_equipment_cycle (463..1094) ==================== */}
      {/* STRICTLY SINGLE continuous 3D mount starting at B2.startFrame (463), 580f <= 580f cloud budget */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <EquipmentRefreshDiorama
          width={1920}
          height={1080}
          mode="refresh_cycle"
          title="Mandatory 5–9 Year Equipment Replacement Engine"
          subtitle="PLNT FY2025 Form 10-K · $310.1M Equipment Sales · 31.2% Gross Margin · 87.8% of YoY Growth From Re-Equips"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_EQUIP_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_3D_FRAMES} durationInFrames={S2_B_BROLL}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_06.mp4"
          mode="fullbleed"
          kicker="CONTRACTUAL HARDWARE CLOCK · NEW GROWTH MODEL"
          badgeText="5–9 YR CLOCK"
          badgeSub="Franchisees replace cardio and strength gear on corporate's clock."
          playbackRate={0.94}
          brightness={1.14}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/rubber_stamp_cutout.png"
            label="YR-12 REMODEL"
            sublabel="Calendar never stops!"
            position="top-right"
            stickerSize={164}
            startFrame={-8}
            durationFrames={S2_B_BROLL + 20}
            seed={3559}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_equipment_margin_proof (1094..1588) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3560}>
              <SafeKicker label="THE RECURRING STEEL LOOP · PLNT FY2025 EQUIPMENT SEGMENT (NOTE 19)" tone="red" />
              <MarkerFlowDiagram
                title="HOW CONTRACT TERMS TURN *STEEL* INTO RECURRING CASH"
                subtitle="Franchisees pay upfront deposits plus $22.9M in placement fees — eliminating cyclical hardware guesswork"
                layout="horizontal"
                nodes={[
                  { id: "clubs", label: "2,604 CLUBS", sub: "Captive buyers" },
                  { id: "clock", label: "5–9 YR CLOCK", sub: "Binding 10-K term", isRed: true },
                  { id: "hub", label: "PLNT GEAR HUB", sub: "$310.1M FY25" },
                  { id: "margin", label: "31.2% MARGIN", sub: "$96.6M gross profit", isRed: true },
                ]}
                edges={[
                  { from: "clubs", to: "clock", label: "MANDATE" },
                  { from: "clock", to: "hub", label: "UPFRONT ORDER", isRed: true },
                  { from: "hub", to: "margin", label: "$213.5M COGS" },
                  { from: "margin", to: "clubs", label: "YEAR-12 REMODEL RESET", isRed: true },
                ]}
                surface="ink"
                x={88}
                y={168}
                width={1744}
                height={580}
                startFrame={-12}
                seed={3560}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep35/gym_treadmill_cutout.png"
                items={[
                  { label: "FY25 EQUIPMENT REV", value: "$310.1M (+21.1%)" },
                  { label: "GROSS PROFIT / MARGIN", value: "$96.6M (31.2% GM)", accent: true },
                  { label: "SEGMENT EBITDA", value: "$94.5M (30.5% MGN)", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B_BROLL}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_07.mp4"
          mode="fullbleed"
          kicker="ZERO DOWNTURN GUESSWORK · CAPTIVE HARDWARE ECONOMICS"
          badgeText="$310.1M SALES"
          badgeSub="Mandatory club refreshes turned heavy steel into recurring sales."
          playbackRate={0.86}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="FY25 EQUIPMENT P&L"
            unitLabel="FORM 10-K"
            bars={[
              { label: "Equipment Revenue", value: 310.1, displayValue: "$310.1M" },
              { label: "Equipment COGS", value: 213.5, displayValue: "$213.5M" },
              { label: "Gross Profit (31.2%)", value: 96.6, displayValue: "$96.6M GM", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S3_B_BROLL + 20}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B_BROLL} durationInFrames={S3_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3561}>
              <SafeKicker label="PLNT FY2025 FORM 10-K · ITEM 7 & NOTE 19 SEGMENT AUDIT" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="PLANET FITNESS FY25 FORM 10-K · EQUIPMENT SEGMENT DISCLOSURE"
                filingMeta="23.4% OF CONSOLIDATED REVENUE · $213.5M COGS · $22.9M PLACEMENT FEES"
                excerptLines={[
                  {
                    text: "Franchisees are required to purchase fitness equipment from Planet Fitness and replace machines approximately every five to nine years based on club volume.",
                    highlightPhrase: "approximately every five to nine years",
                    highlightColor: "red",
                    highlightFrame: -6,
                  },
                  {
                    text: "FY2025 Equipment sales jumped +$54.0 million (+21.1%) to $310.1 million, yielding $96.6 million in gross profit (31.2% GM) and $94.5 million in segment EBITDA.",
                    highlightPhrase: "$96.6 million in gross profit (31.2% GM)",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                ]}
                marginNote="No guessing when buyers reorder — it's written into the contract!"
                x={140}
                y={172}
                width={1640}
                startFrame={-12}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/warehouse_cutout.png"
                items={[
                  { label: "PLACEMENT FEES", value: "$22.9M EXTRA FEE" },
                  { label: "SHARE OF TOTAL REV", value: "23.4% OF $1.32B" },
                  { label: "SEGMENT EBITDA", value: "$94.5M (30.5%)", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_reequip_engine (1588..2084) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep35/broll/broll_08.mp4"
          mode="fullbleed"
          kicker="EXISTING-CLUB LEVERAGE · MANDATORY RE-EQUIP ENGINE"
          badgeText="87.8% RE-EQUIP"
          badgeSub="Existing clubs drove 87.8% of Planet Fitness's new hardware growth."
          playbackRate={0.86}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="$47.4M OF $54M"
            sublabel="Existing owners pay!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S4_A + 20}
            seed={3562}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3563}>
              <SafeKicker label="THE RE-EQUIP GROWTH ENGINE · PLNT FY2025 & 9M 2026 SEC FILINGS" tone="red" />

              <div style={{ position: "absolute", left: 88, top: 174 }}>
                <EditorialBarChart
                  title="EXISTING CLUBS DROVE *87.8%* OF HARDWARE GROWTH"
                  subtitle="FY2025 Equipment revenue rose +$54.0M YoY — nearly 9 of every 10 new hardware dollars came from scheduled refreshes"
                  rows={[
                    {
                      label: "Existing-Club Re-Equips",
                      value: 47.4,
                      displayValue: "$47.4M (88%)",
                      isRed: true,
                      note: "87.8% of FY25 hardware growth · scheduled 5–9 yr swaps",
                    },
                    {
                      label: "New Club Equipment",
                      value: 6.6,
                      displayValue: "$6.6M (12%)",
                      note: "12.2% of growth · opening-day franchise orders",
                    },
                    {
                      label: "Total FY25 Segment Jump",
                      value: 54.0,
                      displayValue: "+$54.0M YoY",
                      note: "Lifted Equipment revenue +21.1% to $310.1M",
                    },
                  ]}
                  maxValue={60}
                  surface="cream"
                  framed={false}
                  width={1180}
                  height={610}
                  startFrame={-12}
                  rowStaggerFrames={5}
                  barDurationFrames={14}
                  seed={3563}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  right: 88,
                  top: 236,
                  width: 480,
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                }}
              >
                <HeroMetricCard
                  tag="FY25 EQUIPMENT GROSS MARGIN"
                  sub="$96.6M GP on $310.1M"
                  accent="red"
                  width={480}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                    31.2% GM
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderLeft: `9px solid ${NBE_COLORS.red}`,
                    padding: "18px 22px",
                    boxShadow: "0 16px 32px rgba(17,17,17,0.12)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: NBE_FONTS.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: 1.5,
                      color: NBE_COLORS.red,
                    }}
                  >
                    9M 2026 10-Q CONFIRMATION
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.condensed,
                      fontSize: 42,
                      fontWeight: 700,
                      color: NBE_COLORS.ink,
                      lineHeight: 1.04,
                      marginTop: 6,
                    }}
                  >
                    $43.2M OF +$46.5M
                  </div>
                  <div
                    style={{
                      fontFamily: NBE_FONTS.body,
                      fontSize: 19,
                      fontWeight: 600,
                      color: NBE_COLORS.inkSoft,
                      lineHeight: 1.26,
                      marginTop: 6,
                    }}
                  >
                    Re-equips stayed the dominant engine through Q3 2026 ($235.3M YTD sales).
                  </div>
                </div>
              </div>

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "RE-EQUIP GROWTH SHARE", value: "$47.4M / $54.0M (87.8%)", accent: true },
                  { label: "NEW-CLUB EQUIPMENT", value: "$6.6M (12.2%)" },
                  { label: "EQUIPMENT GROSS MARGIN", value: "31.2% ($96.6M GP)", accent: true },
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
