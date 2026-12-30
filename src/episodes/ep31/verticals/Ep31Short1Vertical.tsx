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
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { BarFloorLeverageDiorama } from "../components/BarFloorLeverageDiorama";
import { PrimeCostSqueezeBoard } from "../../../components/nbe/PrimeCostSqueezeBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp31Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp31Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..217 (217f)
const B2 = getVBeat(CLIP, "b02_prime_cost_bite"); // 217..589 (372f)
const B3 = getVBeat(CLIP, "b03_empty_tuesday_trap"); // 589..1163 (574f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1163..1348 (185f)

const S1 = sliceVSubShots(B1, 105); // [73, 72, 72] (<= 2.43s)
const S2 = sliceVSubShots(B2, 93); // [93, 93, 93, 93] (<= 3.10s)
const S3 = sliceVSubShots(B3, 96); // [96, 96, 96, 96, 95, 95] (<= 3.20s)
const S4 = sliceVSubShots(B4, 93); // [93, 92] (<= 3.10s)

/**
 * 7 unique daylight B-roll shots (0 duplicates, strictly <= 3.20s per cut):
 * S1[0](73, broll_01_cocktail_pour) + S2[1](93, broll_11_counter_staff) + S2[3](93, broll_08_dollar_fan)
 * + S3[0](96, broll_04_empty_bar_tables) + S3[2](96, broll_16_dining_guests) + S3[3](96, broll_05_empty_lounge)
 * + S4[0](93, broll_03_draft_beer_mug)
 * = 640f (47.5% of 1348f).
 */
export const brollDurationFrames = 640;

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

export const Ep31Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[1].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[1].startFrame + 14, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[5].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.26}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 569, endFrame: 584, fadeFrames: 4 },
          { startFrame: 1143, endFrame: 1158, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..217) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_01_cocktail_pour.mp4"
          kicker="BAR UNIT ECONOMICS · TOAST POS"
          headline="$16 COCKTAIL"
          markerSub="Only $3.20 of liquid inside the glass."
          durationFrames={S1[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep31/cocktail_glass_cutout.png"
            label="$16 TAB · $3.20 POUR"
            sublabel="400% markup on liquid!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink" vertical>
          <SafeEvidenceStrip badge="MARKUP ILLUSION VS. NET REALITY" sourceRight="TOAST · SCULPTURE" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep31/cocktail_glass_cutout.png"
            x={108}
            y={412}
            cutoutWidth={248}
            rotationDeg={-5}
            startFrame={-10}
            callouts={[
              {
                label: "400% MARKUP\n5.0× LIQUID",
                noteX: 468,
                noteY: 422,
                fromX: 452,
                fromY: 470,
                toX: 344,
                toY: 492,
                curveOffset: -18,
                startFrame: -10,
              },
              {
                label: "80% GROSS\nLOOKS HUGE",
                noteX: 468,
                noteY: 604,
                fromX: 452,
                fromY: 650,
                toX: 348,
                toY: 622,
                curveOffset: 20,
                startFrame: -8,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 856,
              width: SAFE_9X16.width - 16,
              backgroundColor: "#181B22",
              border: "2px solid rgba(250,250,247,0.24)",
              borderLeft: `8px solid ${NBE_SURFACES.ink.accentText}`,
              padding: "18px 22px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: NBE_FONTS.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: 1.5,
                color: NBE_SURFACES.ink.accentText,
              }}
            >
              GROSS VS. NET · SURVIVING BAR BENCHMARK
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
                Menu Price vs. Pour Cost
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                $16 → $3.20
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                Pre-Tax Cash Actually Kept
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                $0.96 (6%)
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/ep31/liquor_bottle_cutout.png"
            tag="THE 80% GROSS TRAP"
            caption="400% liquid markup (20% pour cost) vanishes once payroll and 168-hr rent hit."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="TOAST POS · NRA"
            text="Target 18%–22% Pour Cost · 3%–10% Surviving Net"
            left={SAFE_9X16.left + 8}
            bottom={636}
            dark
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="cream"
          eyebrow="THE $16 COCKTAIL PARADOX"
          title="$16 COCKTAIL → <$1 NET"
          sub="High liquid markup leaves bars under a dollar in cash!"
          sourceRight="TOAST POS · NRA 2026"
          rows={[
            { label: "Menu Cocktail Tab", value: "$16.00" },
            { label: "Theoretical Liquid Pour", value: "-$3.20 (20%)" },
            { label: "Surviving Pre-Tax Net", value: "$0.96 (6%)", accent: true },
          ]}
          footer="REPRESENTATIVE SURVIVING URBAN BAR P&L · TOAST POS & NRA BENCHMARK"
          bottomCallout={{
            label: "400% MARKUP · 6% NET",
            note: "Fixed overhead eats 94% of every tab",
            metric: "<$1 KEPT",
          }}
        />
      </Sequence>

      {/* Beat 2: b02_prime_cost_bite (217..589) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP31 FORENSIC BOARD · PRIME SQUEEZE" sourceRight="TOAST · NRA · SCULPTURE" />
            <MotionHold seed={311}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 39,
                  top: 364,
                  width: 820,
                  transform: "scale(0.90)",
                  transformOrigin: "top left",
                }}
              >
                <PrimeCostSqueezeBoard
                  compact
                  width={820}
                  startFrame={-24}
                  stampFrame={6}
                  sourceTag="TOAST POS · NRA JUL 2026 · SCULPTURE"
                  modelBadge="PRIME COST 57%"
                  headline="80% Gross Margin. *Under $1 Net.*"
                  footerLeft="57% prime cost + 168-hr fixed lease drain 94%."
                  footerRight="6% NET"
                />
              </div>
            </MotionHold>
            <SourceBadge
              tag="TOAST · NRA · SCULPTURE"
              text="$16.00 Tab − $15.04 Costs = $0.96 Pre-Tax Net"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_11_counter_staff.mp4"
          kicker="OVER-POURS + STAFF PAYROLL"
          headline="PRIME COST: 57%"
          markerSub="Shrinkage & wages eat $9.12 before rent."
          durationFrames={S2[1].durationFrames}
          brightness={1.14}
        >
          <BrollFloatingStatChartNBE
            title="PRIME COST: 57%"
            unitLabel="PER $16 TAB"
            bars={[
              { label: "Total Labor + Tax (33%)", value: 5.28, displayValue: "-$5.28", isRed: true },
              { label: "Liquid + Shrink (24%)", value: 3.84, displayValue: "-$3.84", isRed: true },
              { label: "Pre-Tax Net Kept (6%)", value: 0.96, displayValue: "$0.96" },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S2[1].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="WHERE A $16 COCKTAIL GOES" sourceRight="TOAST · SCULPTURE" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="PRIME *COST BITE*"
                subtitle="Per-$16 cocktail cost blocks before pre-tax net"
                rows={[
                  { label: "Labor + Tax", value: 33, displayValue: "-$5.28", isRed: true, note: "33% of tab" },
                  { label: "Liquid + Shrink", value: 24, displayValue: "-$3.84", isRed: true, note: "24% eff." },
                  { label: "Rent + Ins + Utl", value: 27, displayValue: "-$4.32", note: "27% fixed" },
                  { label: "Swipe + Debt", value: 10, displayValue: "-$1.60", note: "10% fees" },
                ]}
                maxValue={38}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={552}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={311}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="SHRINKAGE & WAGE SQUEEZE"
              caption="20%–25% bottle bleed plus +41% hospitality wage growth drive prime cost to 57%."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="NRA JUL 2026 · SCULPTURE"
              text="Wages +41% (2019–26) · 20%–25% Bar Shrinkage"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_08_dollar_fan.mp4"
          kicker="BEFORE RENT OR CARD SWIPES"
          headline="$9.12 GONE"
          markerSub="Then 1.5%–3.5% card fees hit tab + tax + tip."
          durationFrames={S2[3].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/thermal_receipt_cutout.png"
            label="LABOR + LIQUID = $9.12"
            sublabel="57% gone before rent!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S2[3].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_empty_tuesday_trap (589..1163) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_06_empty_dining_room.mp4"
          kicker="THE REAL KILLER · FIXED CLOCK"
          headline="168-HOUR LEASE"
          markerSub="Rent, coolers & insurance run all week."
          durationFrames={S3[0].durationFrames}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="168 HRS FIXED RENT"
            sublabel="$971/day fixed burn!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: "#F6F4EC" }}>
          <BarFloorLeverageDiorama
            width={1080}
            height={1920}
            mode="week_split"
            startFrame={-24}
            sweepDurationFrames={180}
            zoomScale={0.84}
            showCallouts={false}
            showLedgerGrid={false}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 260, y: 720, w: 560, h: 300 }],
              notes: [
                {
                  badge: "MON–WED EMPTY",
                  text: "Fixed burn\n-$548 / day",
                  x: SAFE_9X16.left + 12,
                  y: 384,
                  arrowStartX: 232,
                  arrowStartY: 506,
                  targetX: 350,
                  targetY: 825,
                  curveOffset: 30,
                  startFrame: -12,
                  fontSize: 33,
                  maxWidth: 330,
                  seed: 311,
                },
                {
                  badge: "FRI–SAT PEAK",
                  text: "2 nights earn\n+$1,254 / day",
                  x: SAFE_9X16.left + 448,
                  y: 384,
                  arrowStartX: 690,
                  arrowStartY: 506,
                  targetX: 735,
                  targetY: 825,
                  curveOffset: -40,
                  startFrame: -6,
                  fontSize: 33,
                  maxWidth: 348,
                  seed: 312,
                },
              ],
              miniChart: {
                title: "WEEKLY CASH SPLIT",
                unitLabel: "$20K/WK BAR",
                bars: [
                  { label: "Fri–Sat Peak", value: 1254, displayValue: "+$1,254/d" },
                  { label: "Mon–Wed Burn", value: 548, displayValue: "-$548/d", isRed: true },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -6,
                durationFrames: S3[1].durationFrames + 24,
                width: 396,
              },
              stamp: {
                topLabel: "OPERATING LEVERAGE",
                text: "6% NET",
                subLabel: "2 NIGHTS PAY FOR 5",
                x: 504,
                y: 1094,
                width: 374,
                rotationDeg: -2.0,
                startFrame: -4,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D BAR FLOOR · 168H VS. 10H RUSH" sourceRight="UNION · WOMPLY · NRA" />
          <SourceBadge
            tag="WEEKLY $20K BAR MODEL"
            text="Fri–Sat +$1,254/d Subsidizes Mon–Wed -$548/d"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_16_dining_guests.mp4"
          kicker="WEEKEND DEMAND SPIKE · UNION"
          headline="FRI–SAT RUSH"
          markerSub="Saturday alone tops 25% of weekly bar sales."
          durationFrames={S3[2].durationFrames}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep31/cocktail_glass_cutout.png"
            label="FRI–SAT: 50% SALES"
            sublabel="+$1,254/day peak profit!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S3[2].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_05_empty_lounge.mp4"
          kicker="THE TUESDAY OPERATING HOLE"
          headline="-$548 / DAY"
          markerSub="Mon–Wed drains $1,644 in 3 empty shifts."
          durationFrames={S3[3].durationFrames}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="MON–WED: -$548/DAY"
            unitLabel="$20K/WK BAR"
            bars={[
              { label: "Fri–Sat Net / Day", value: 1254, displayValue: "+$1,254" },
              { label: "Thu + Sun Net / Day", value: 169, displayValue: "+$169" },
              { label: "Mon–Wed Burn / Day", value: 548, displayValue: "-$548", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={S3[3].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="WEEKEND VS. MIDWEEK SHARE" sourceRight="UNION · BLS BED 2026" />
            <MarkerSplitBar
              title="2 NIGHTS *PAY FOR 5*"
              subtitle="Weekly bar revenue share: Fri–Sat rush vs. rest of week"
              segments={[
                { label: "Fri–Sat Rush", value: 50, displayValue: "50% REV", isRed: true },
                { label: "Thu + Sun", value: 30, displayValue: "30%" },
                { label: "Mon–Wed", value: 20, displayValue: "20%" },
              ]}
              surface="cream"
              x={SAFE_9X16.left + 6}
              y={376}
              width={SAFE_9X16.width - 12}
              height={356}
              startFrame={-16}
              seed={312}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 786,
                width: SAFE_9X16.width - 16,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.red}`,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_COLORS.red,
                  }}
                >
                  10-YR CLOSURE
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 54,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: NBE_COLORS.ink,
                    marginTop: 6,
                  }}
                >
                  57.1%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                  NAICS 72 (Mar 2026)
                </div>
              </div>
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `2.5px solid ${NBE_COLORS.ink}`,
                  borderTop: `6px solid ${NBE_COLORS.ink}`,
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1.4,
                    color: NBE_COLORS.muted,
                  }}
                >
                  SURVIVING NET
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 54,
                    fontWeight: 700,
                    lineHeight: 0.98,
                    color: NBE_COLORS.ink,
                    marginTop: 6,
                  }}
                >
                  6.0%
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 16, fontWeight: 600, color: NBE_COLORS.muted, marginTop: 6 }}>
                  Barely $0.96 / $16 tab
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep31/liquor_bottle_cutout.png"
              tag="THIN MARGIN CLIFF"
              caption="One rainy Saturday wipes out an entire month of 6% pre-tax bar profit."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="BLS BED · UNION"
              text="57.1% Closed Yr 10 (NAICS 72) · Sat >25% Bar Sales"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="crimson"
            eyebrow="PRE-TAX SURVIVAL MATH"
            title="$0.96 KEPT"
            sub="Out of a $16 drink, healthy bars keep barely 96 cents!"
            sourceRight="TOAST POS · NRA 2026"
            rows={[
              { label: "Menu Cocktail Tab", value: "$16.00" },
              { label: "Prime + Fixed + Debt", value: "-$15.04", accent: true },
              { label: "Pre-Tax Net Profit", value: "$0.96 (6%)", accent: true },
            ]}
            footer="3%–10% SURVIVING BAR MARGIN · ~5% HOSPITALITY BASELINE (NRA)"
            bottomCallout={{
              label: "RAZOR SLIVER",
              note: "Prime cost + empty shifts absorb 94%",
              metric: "6% NET",
            }}
          />
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1163..1348) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep31/broll/broll_03_draft_beer_mug.mp4"
          headline="NOT JUST BOOZE"
          markerSub="Your weekend tab pays empty Tuesday rent."
          headlineTop={428}
          durationFrames={S4[0].durationFrames}
          brightness={1.12}
        >
          <SafeEvidenceStrip badge="FIXED OVERHEAD SUBSIDY" sourceRight="BLS BED · TOAST · NRA" />
          <BrollStickerPopupNBE
            stickerSrc="media/ep31/cocktail_glass_cutout.png"
            label="400% MARKUP"
            sublabel="Pays the 168-hr lease!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={-6}
            durationFrames={S4[0].durationFrames + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-46}
            surface="ink"
            eyebrow="SUBSIDIZING TUESDAY"
            title="$0.96 NET / $16 DRINK"
            sub="You're subsidizing an empty Tuesday room — which is why..."
            sourceRight="BLS BED · TOAST · NRA"
            rows={[
              { label: "Menu Tab → Liquid Cost", value: "$16 → $3.20" },
              { label: "Prime Cost + Fixed Burn", value: "94% ABSORBED", accent: true },
              { label: "Pre-Tax Net Kept", value: "$0.96 (<$1)", accent: true },
            ]}
            footer="10-YR CLOSURE: 57.1% (BLS BED NAICS 72, MAR 2026) · LOOP SEAM"
            bottomCallout={{
              label: "BLS BED · TOAST · NRA",
              note: "Friday's tab pays Tuesday's empty room",
              metric: "$16 → $0.96",
            }}
          >
            <SafeEvidenceStrip badge="SUBSIDIZING TUESDAY" sourceRight="BLS BED · TOAST · NRA" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
