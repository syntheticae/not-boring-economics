import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { MaranelloScarcityVaultDiorama } from "../../../components/nbe/MaranelloScarcityVaultDiorama";
import { UnitMarginLadderBoard } from "../../../components/nbe/UnitMarginLadderBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp38Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp38Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..119 (119f)
const B2 = getVBeat(CLIP, "b02_volume_vs_margin"); // 119..358 (239f)
const B3 = getVBeat(CLIP, "b03_receipt_comparison"); // 358..988 (630f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 988..1182 (194f)

// Beat 1 (119f): 2 tight hook shots aligned on "67 Toyotas / lose to one Ferrari?" (all <= 72f / 2.40s)
const B1_S0_DUR = 72; // 0..72 (broll_15_supercar_convoy + BrollStickerPopupNBE red_supercar_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 47f: 72..119 (ink 67 TOYOTAS = 1 FERRARI slab)

// Beat 2 (239f): 3 crisp alternating shots (all <= 100f / 3.33s)
const B2_S0_DUR = 100; // 119..219 (broll_13_commuter_traffic + BrollFloatingStatChartNBE "703× MORE CARS")
const B2_S1_DUR = 88; // 219..307 (broll_07_red_steel_factory + BrollStickerPopupNBE "MASS FACTORY SCALE TRAP")
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 51f: 307..358 (cream 9.6M TM vs 13,640 RACE slab)

// Beat 3 (630f): 7 tightly paced shots showcasing ThermalReceipt, HERO UnitMarginLadderBoard, EditorialBarChart & SplitFlap (all <= 105f / 3.50s)
const B3_S0_DUR = 105; // 358..463 (broll_14_cash_counting: "Open audited SEC filings, math flips")
const B3_S1_DUR = 94; // 463..557 (cream ThermalReceipt: $174,779 RACE vs $2,599 TM)
const B3_S2_DUR = 78; // 557..635 (ink CutoutStage callout-pin: red_supercar_cutout per-car audit)
const B3_S3_DUR = 102; // 635..737 (cream HERO UnitMarginLadderBoard width={760} compact="vertical")
const B3_S4_DUR = 96; // 737..833 (ink EditorialBarChart: RACE +$175K vs TM +$2.6K vs F ADJ +$1.5K vs F GAAP -$2.1K)
const B3_S5_DUR = 80; // 833..913 (crimson VerticalForensicSlab: 113 FORDS = 1 RACE)
const B3_S6_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR - B3_S4_DUR - B3_S5_DUR; // 75f: 913..988 (ink SplitFlapCounterNBE: Ford Adj -> GAAP loss)

// Beat 4 (194f): 2 crisp loop-turn shots featuring Bright Studio 3D MaranelloScarcityVaultDiorama (all <= 100f / 3.33s; ZERO promo end-card)
const B4_S0_DUR = 100; // 988..1088 (HERO 9:16 Bright Studio 3D MaranelloScarcityVaultDiorama mode="cash_fortress")
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 94f: 1088..1182 (ink settled editorial summary slab)

/**
 * Strictly disjoint Short 1 B-roll pool (ONLY broll_15, broll_13, broll_07, broll_14; 1 mount each, zero overlap with Short 2):
 * B1_S0(72, broll_15) + B2_S0(100, broll_13) + B2_S1(88, broll_07) + B3_S0(105, broll_14)
 * = 365f (30.9% of 1182f; combined with Short 2 39.3% = 35.2% average).
 */
export const brollDurationFrames = 365;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 298). */
const SafeEvidenceStrip: React.FC<{ badge: string; sourceRight: string }> = ({ badge, sourceRight }) => (
  <div
    style={{
      position: "absolute",
      left: 12,
      top: 0,
      width: SAFE_9X16.width + 120,
      height: 380,
      pointerEvents: "none",
      zIndex: 34,
    }}
  >
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={298} />
  </div>
);

export const Ep38Short1Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;
  const b3S5Start = b3S4Start + B3_S4_DUR;
  const b3S6Start = b3S5Start + B3_S5_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b2S2Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S1Start + 2, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.2, durationFrames: 18 },
    { frame: b3S3Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S4Start + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b3S5Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S6Start + 8, src: "audio/sfx/metal_clank.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 336, endFrame: 354, fadeFrames: 4 },
          { startFrame: 970, endFrame: 986, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..119) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_04_racetrack_aerial.mp4"
          kicker="SEC FORM 20-F · AUDITED"
          headline="67 TOYOTAS"
          markerSub="Still lose to one single Ferrari."
          startFrom={0}
          objectPosition="48% center"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep38/red_supercar_cutout.png"
            label="1 FERRARI = 67 TOYOTAS"
            sublabel="$174,779 EBIT per car!"
            position="bottom-left"
            stickerSize={126}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b1S1Start} durationInFrames={B1_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-14}
          surface="ink"
          eyebrow="AUDITED EBIT PER CAR"
          title="67 TOYOTAS = 1 FERRARI"
          sub="One capped supercar beats an entire dealership floor!"
          sourceRight="SEC FORM 20-F · 10-K"
          rows={[
            { label: "Ferrari FY25 EBIT / Car", value: "$174,779 (€154.7K)", accent: true },
            { label: "Toyota FY26 Cons. EBIT / Car", value: "$2,599 (67 = 1)" },
            { label: "Ford FY25 Adj. EBIT / Car", value: "$1,543 (113 = 1)", accent: true },
          ]}
          footer="RACE FY25 20-F · TM FY26 20-F · FORD FY25 10-K (AUDITED)"
          bottomCallout={{
            label: "SCARCITY MATH",
            note: "13,640 Ferrari deliveries vs 9.60M Toyotas shipped",
            metric: "67×",
          }}
        >
          <SafeEvidenceStrip badge="67 TOYOTAS = 1 FERRARI" sourceRight="SEC FORM 20-F · 10-K" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_volume_vs_margin (119..358) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_13_commuter_traffic.mp4"
          kicker="703× HIGHER VOLUME · 9.6M CARS"
          headline="703× MORE CARS"
          markerSub="Toyota fills highways across the globe."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S0_DUR}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="ANNUAL VEHICLES SHIPPED"
            unitLabel="AUDITED FILINGS"
            bars={[
              { label: "Ferrari (FY25 Cap)", value: 14, displayValue: "13,640", isRed: true },
              { label: "Ford Wholesales", value: 4395, displayValue: "4.40M" },
              { label: "Toyota Consolidated", value: 9595, displayValue: "9.60M" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_07_red_steel_factory.mp4"
          kicker="MASS FACTORY SCALE TRAP"
          headline="SCALE ≠ MARGIN"
          markerSub="Most carmakers pray for factory scale."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S1_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/steel_clamp_cutout.png"
            label="MASS FACTORY SCALE TRAP"
            sublabel="7.4% TM vs 29.5% RACE!"
            position="bottom-left"
            stickerSize={106}
            vertical
            startFrame={-6}
            durationFrames={B2_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-14}
          surface="cream"
          eyebrow="VOLUME VS. PRICING POWER"
          title="9.6M TM vs 13,640 RACE"
          sub="703× more factory output still trails luxury margins!"
          sourceRight="SEC FORM 20-F · FY25–26"
          rows={[
            { label: "Toyota Consolidated Units", value: "9,595,000 (703×)" },
            { label: "Toyota FY26 EBIT Margin", value: "7.43% (6.1% AUTO)" },
            { label: "Ferrari FY25 Capped Units", value: "13,640 → 29.5% EBIT", accent: true },
          ]}
          footer="TM FY26 FORM 20-F (9,595K CONS.) · RACE FY25 FORM 20-F (13,640)"
          bottomCallout={{
            label: "THE SCALE PARADOX",
            note: "Mass carmakers fight on fixed-cost factory volume",
            metric: "703×",
          }}
        >
          <SafeEvidenceStrip badge="9.6M TM vs 13,640 RACE" sourceRight="SEC FORM 20-F · 10-K" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 3: b03_receipt_comparison (358..988) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep38/broll/broll_14_cash_counting.mp4"
          kicker="SEC EDGAR · FORM 20-F AUDIT"
          headline="MATH FLIPS"
          markerSub="Open the filings — per-car profit flips."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="OPERATING PROFIT / CAR"
            sublabel="$174,779 vs $2,599!"
            position="bottom-left"
            stickerSize={106}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 1: ThermalReceipt ($174,779 RACE vs $2,599 TM) on cream */}
      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="PER-CAR PROFIT RECEIPT" sourceRight="SEC FORM 20-F · 10-K" />
            <ThermalReceipt
              header="AUDITED EBIT / VEHICLE"
              subHeader="RACE FY25 20-F · TM FY26 20-F · FORD FY25 10-K"
              items={[
                {
                  label: "FERRARI (RACE)",
                  price: "$174,779",
                  sublabel: "€154,671 / car at €1 = $1.13 · 29.52% EBIT margin",
                },
                {
                  label: "TOYOTA (CONS.)",
                  price: "$2,599",
                  sublabel: "¥392,519 / car at $1 = ¥151 · 67 Toyotas = 1 RACE",
                },
                {
                  label: "TOYOTA AUTO-ONLY",
                  price: "$1,917",
                  sublabel: "Excl. financial services · 91 cars = 1 Ferrari",
                },
                {
                  label: "FORD (ADJ. EBIT)",
                  price: "$1,543",
                  sublabel: "Non-GAAP wholesale avg · 113 Fords = 1 Ferrari",
                },
              ]}
              footer="VERIFIED SEC EDGAR FILINGS · OPERATING PROFIT PER UNIT"
              highlightIndex={0}
              highlightStartFrame={-4}
              circleIndex={0}
              circleStartFrame={6}
              printStartFrame={-18}
              framesPerLine={3}
              x={SAFE_9X16.left + 48}
              y={368}
              width={720}
              rotationDeg={-1.1}
              showBarcode
            />
            <CutoutSpecimenStrip
              src="media/ep38/red_supercar_cutout.png"
              tag="67 TOYOTAS · 91 AUTO-ONLY"
              caption="One Ferrari clears roughly $175,000 in operating profit — an entire Toyota showroom."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="SEC 20-F"
              text="RACE FY25 (€154,671 / $174,779) vs TM FY26 ($2,599)"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 1B: CutoutStage callout-pin on ink — red_supercar_cutout per-car breakdown */}
      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="ONE FERRARI = ONE SHOWROOM" sourceRight="RACE 20-F · TM 20-F" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep38/red_supercar_cutout.png"
            x={92}
            y={464}
            cutoutWidth={330}
            rotationDeg={-3}
            startFrame={-10}
            arrowColor={NBE_SURFACES.ink.accentText}
            noteColor="#FAFAF7"
            callouts={[
              {
                label: "$174,779\nEBIT / CAR",
                noteX: 492,
                noteY: 410,
                fromX: 474,
                fromY: 458,
                toX: 374,
                toY: 494,
                curveOffset: -18,
                startFrame: -10,
              },
              {
                label: "91× TOYOTA\nAUTO-ONLY",
                noteX: 492,
                noteY: 590,
                fromX: 474,
                fromY: 636,
                toX: 368,
                toY: 596,
                curveOffset: 20,
                startFrame: -6,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 846,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#14161C",
              border: "2.5px solid rgba(250,250,247,0.34)",
              borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
              padding: "18px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 1.5,
                color: NBE_SURFACES.ink.accentText,
              }}
            >
              UNIT PROFIT MULTIPLIER · AUDITED FX
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginTop: 10,
                borderBottom: "1.5px dashed rgba(255,255,255,0.22)",
                paddingBottom: 8,
              }}
            >
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                Toyota Consolidated ($2,599)
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                67.2 CARS = 1 RACE
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                Toyota Auto Factories ($1,917)
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                91.2 CARS = 1 RACE
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/cash_brick_cutout.png"
            tag="€2.11B EBIT ON 13,640 CARS"
            caption="Ferrari converts €7.15B revenue into €2.11B operating profit — 29.5% EBIT margin."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SEC 20-F"
            text="RACE FY25 (€1 = $1.13) · TM FY26 ($1 = ¥151)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Sub 2: HERO 9:16 Showcase — Native Unscaled width={760} UnitMarginLadderBoard compact="vertical" */}
      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP38 UNIT-MARGIN LADDER" sourceRight="SEC FORM 20-F · 10-K" />
            <MotionHold seed={381}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 24,
                  top: 350,
                  width: 760,
                }}
              >
                <UnitMarginLadderBoard
                  width={760}
                  compact="vertical"
                  startFrame={-20}
                  stampFrame={8}
                  modelBadge="UNIT-MARGIN LEDGER"
                  sourceTag="RACE 20-F · TM 20-F · FORD 10-K"
                  headline="Why *13,640 Ferraris* Beat *9.6M Toyotas* Per Car"
                  stampLabel="1 FERRARI = 67 TOYOTAS"
                  stampSub="113 FORDS (ADJ. EBIT)"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 3: EditorialBarChart on ink (displayValue <= 10c!) */}
      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="OPERATING PROFIT PER CAR" sourceRight="RACE · TM · FORD FILINGS" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 364 }}>
            <EditorialBarChart
              title="PROFIT PER CAR *EXPOSED*"
              subtitle="Audited EBIT per vehicle shipped (USD, SEC 20-F & 10-K)"
              rows={[
                { label: "FERRARI", value: 174779, displayValue: "+$175K", isRed: true, note: "29.5% EBIT" },
                { label: "TOYOTA", value: 2599, displayValue: "+$2.6K", note: "67 = 1 RACE" },
                { label: "FORD ADJ", value: 1543, displayValue: "+$1.5K", note: "113 = 1 RACE" },
                { label: "FORD GAAP", value: 2086, displayValue: "-$2.1K", note: "EV loss / car" },
              ]}
              maxValue={192000}
              surface="ink"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={530}
              startFrame={-10}
              rowStaggerFrames={5}
              barDurationFrames={14}
              seed={382}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep38/red_supercar_cutout.png"
            tag="113 FORDS = 1 FERRARI"
            caption="Ford wholesaled 4.40M vehicles (322× Ferrari) yet cleared $1,543 Adj. — and lost on GAAP."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="SEC EDGAR"
            text="RACE +$174,779 · TM +$2,599 · F Adj +$1,543 / GAAP -$2,086"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Sub 3B: VerticalForensicSlab on crimson (113 FORDS = 1 RACE) */}
      <Sequence from={b3S5Start} durationInFrames={B3_S5_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="crimson"
            eyebrow="FORD MOTOR · FY25 FORM 10-K"
            title="113 FORDS = 1 RACE"
            sub="Adjusted profit trails 113× — GAAP lost money per car!"
            sourceRight="FORD 10-K · RACE 20-F"
            rows={[
              { label: "Ferrari FY25 EBIT / Car", value: "$174,779 (29.5%)" },
              { label: "Ford FY25 Adj. EBIT / Car", value: "$1,543 (113 = 1)", accent: true },
              { label: "Ford FY25 GAAP Op. Inc / Car", value: "-$2,086 (EV HITS)", accent: true },
            ]}
            footer="FORD FY25 10-K ($6.78B ADJ. / -$9.17B GAAP ON 4.40M WHOLESALES)"
            bottomCallout={{
              label: "SCALE TRAP EXPOSED",
              note: "322× Ferrari's wholesale volume, yet negative GAAP per car",
              metric: "113×",
            }}
          >
            <SafeEvidenceStrip badge="113 FORDS = 1 RACE · GAAP LOSS" sourceRight="SEC FORM 10-K · 20-F" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 3C: SplitFlapCounterNBE on ink — Ford Adj. -> GAAP per-car flip */}
      <Sequence from={b3S6Start} durationInFrames={B3_S6_DUR}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="FORD FY25 · ADJ. TO GAAP FLIP" sourceRight="FORD FY25 FORM 10-K" />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 38,
              top: 394,
              display: "flex",
              flexDirection: "column",
              gap: 34,
            }}
          >
            <SplitFlapCounterNBE
              label="FORD PER-CAR OPERATING PROFIT (FY25)"
              fromValue="+$1,543 ADJ"
              toValue="-$2,086 GAAP"
              flipFrame={8}
              flipDuration={10}
              tone="ink"
              width={740}
              fontSize={76}
            />
            <SplitFlapCounterNBE
              label="FORD FY25 OPERATING INCOME TOTAL"
              fromValue="+$6.78B ADJ"
              toValue="-$9.17B GAAP"
              flipFrame={16}
              flipDuration={10}
              tone="red"
              width={740}
              fontSize={76}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 856,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#14161C",
              border: "2.5px solid rgba(250,250,247,0.3)",
              borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
              padding: "16px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: NBE_SURFACES.ink.accentText,
              }}
            >
              FIXED-COST MASS-MARKET RISK · FORM 10-K
            </div>
            <div
              style={{
                fontFamily: NBE_FONTS.body,
                fontSize: 20,
                fontWeight: 600,
                color: "#FAFAF7",
                marginTop: 8,
                lineHeight: 1.3,
              }}
            >
              Ford absorbed -$17.36B in EV special charges across 4.40M wholesales — flipping GAAP profit negative.
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/red_sedan_cutout.png"
            tag="MODEL E LOSS: -$4.81B"
            caption="Mass-volume OEMs carry massive retooling risk; Ferrari keeps net industrial debt at €32M."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="FORD 10-K"
            text="FY25 GAAP -$9,169M (-4.90%) vs RACE +€2,110M (+29.52%)"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: b04_loop_turn (988..1182) — Bright Studio 3D MaranelloScarcityVaultDiorama + settled summary (ZERO promo spam) */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <AbsoluteFill style={{ backgroundColor: "#F6F3EC" }}>
          <MaranelloScarcityVaultDiorama
            width={1080}
            height={1920}
            mode="cash_fortress"
            zoomScale={0.68}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B4_S0_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 740, w: 720, h: 350 }],
              notes: [
                {
                  badge: "SUPPLY CAP",
                  text: "13,640 cars/yr\n703× below Toyota",
                  x: SAFE_9X16.left + 12,
                  y: 468,
                  arrowStartX: 222,
                  arrowStartY: 586,
                  targetX: 392,
                  targetY: 842,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 336,
                  seed: 383,
                },
                {
                  badge: "PRICING POWER",
                  text: "$174,779 EBIT/car\n30.2% in 9M 2026",
                  x: SAFE_9X16.left + 444,
                  y: 468,
                  arrowStartX: 684,
                  arrowStartY: 586,
                  targetX: 708,
                  targetY: 842,
                  curveOffset: -26,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 348,
                  seed: 384,
                },
              ],
              miniChart: {
                title: "EBIT MARGIN AUDIT",
                unitLabel: "SEC FILINGS",
                bars: [
                  { label: "Ferrari 9M 26", value: 30.2, displayValue: "30.2%", isRed: true },
                  { label: "Toyota FY26", value: 7.4, displayValue: "7.4%" },
                  { label: "Ford FY25 Adj", value: 3.6, displayValue: "3.6%" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B4_S0_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "9M 2026 FORM 6-K",
                text: "30.2% EBIT",
                subLabel: "€1.54B IND. FCF",
                x: 500,
                y: 1124,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="CAPPING VOLUME = 30% MARGINS" sourceRight="RACE FY25 20-F · 9M 26" />
          <SourceBadge
            tag="SEC 20-F / 6-K"
            text="RACE FY25 29.52% EBIT → 9M 26 30.20% · €32M Net Ind. Debt"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="SCARCITY PRICING POWER · AUDIT"
            title="CAPPING VOLUME = 30%"
            sub="Pricing power mass factories can never match!"
            sourceRight="RACE 20-F · TM · FORD"
            rows={[
              { label: "Ferrari FY25 Operating Profit", value: "$174,779 / CAR", accent: true },
              { label: "Toyota & Ford Equivalence", value: "67 TM · 113 F ADJ" },
              { label: "Ferrari EBIT Margin (9M 26)", value: "30.2% (29.5% FY25)", accent: true },
            ]}
            footer="RACE FY25 20-F & 9M 26 6-K · TM FY26 20-F · FORD FY25 10-K"
            bottomCallout={{
              label: "THE SCARCITY LAW",
              note: "One car less than demand flips automotive scale upside down",
              metric: "30.2%",
            }}
          >
            <SafeEvidenceStrip badge="CAPPING VOLUME = 30% MARGINS" sourceRight="SEC FORM 20-F · 6-K" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} displayMap={{ "700x": "700×" }} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
