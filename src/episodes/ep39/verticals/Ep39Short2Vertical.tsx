import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SourceBadge,
  VerticalEvidenceStrip,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { CampusTuitionScaleDiorama } from "../components/CampusTuitionScaleDiorama";
import { CreditPassThroughBoard } from "../../../components/nbe/CreditPassThroughBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp39Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp39Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..140 (140f)
const B2 = getVBeat(CLIP, "b02_sticker_illusion"); // 140..464 (324f)
const B3 = getVBeat(CLIP, "b03_net_discount_engine"); // 464..1018 (554f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 1018..1175 (157f)

// Beat 1 (140f): Hook — "Grants slash your public tuition bill 84%, yet debt still climbs."
const B1_S0_DUR = 84; // 0..84 (broll_13 US $100 bills + desk_calculator_cutout)
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 56f: 84..140 (crimson -84.4% PUBLIC BILL slab)

// Beat 2 (324f): Sticker Illusion — "Open a college brochure... $12,290 vs $46,350... Most freshmen never pay list."
const B2_S0_DUR = 108; // 140..248 (broll_10 classroom students + BrollFloatingStatChartNBE sticker tuition)
const B2_S1_DUR = 108; // 248..356 (cream ThermalReceipt Public $12,290 vs Private NP $46,350)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 108f: 356..464 (broll_12 admin towers + diploma_scroll_cutout)

// Beat 3 (554f): Net Discount Engine — MarkerSplitBar, broll_15, native unscaled CreditPassThroughBoard, broll_16, Bright Studio 3D Diorama
const B3_S0_DUR = 110; // 464..574 (ink MarkerSplitBar $12,290 → $1,920 Net / -84.4% Grants)
const B3_S1_DUR = 102; // 574..676 (broll_15 counting dollar bills + cash_brick_cutout $88.9B grants)
const B3_S2_DUR = 118; // 676..794 (cream HERO native unscaled CreditPassThroughBoard width={760} compact="vertical" discounting props)
const B3_S3_DUR = 110; // 794..904 (broll_16 counting bills + BrollFloatingStatChartNBE Full Budget vs Net COA)
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 114f: 904..1018 (Bright Studio 3D CampusTuitionScaleDiorama 9:16)

// Beat 4 (157f): Loop Turn — EditorialBarChart Sticker vs Net + settled ink AIRLINE SEAT PRICING slab
const B4_S0_DUR = 72; // 1018..1090 (cream EditorialBarChart displayValue <= 7 chars)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 85f: 1090..1175 (ink settled AIRLINE SEAT PRICING slab)

/**
 * Strictly disjoint Short 2 B-roll pool (ONLY broll_13, broll_10, broll_12, broll_15, broll_16; 1 mount each, zero overlap with Short 1):
 * B1_S0(84, broll_13) + B2_S0(108, broll_10) + B2_S2(108, broll_12) + B3_S1(102, broll_15) + B3_S3(110, broll_16)
 * = 512f (43.6% of 1175f).
 */
export const brollDurationFrames = 512;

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

export const Ep39Short2Vertical: React.FC = () => {
  const b1S1Start = B1.startFrame + B1_S0_DUR;

  const b2S1Start = B2.startFrame + B2_S0_DUR;
  const b2S2Start = b2S1Start + B2_S1_DUR;

  const b3S1Start = B3.startFrame + B3_S0_DUR;
  const b3S2Start = b3S1Start + B3_S1_DUR;
  const b3S3Start = b3S2Start + B3_S2_DUR;
  const b3S4Start = b3S3Start + B3_S3_DUR;

  const b4S1Start = B4.startFrame + B4_S0_DUR;

  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.2, durationFrames: 16 },
    { frame: b1S1Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b2S1Start + 2, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S4Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 441, endFrame: 457, fadeFrames: 4 },
          { startFrame: 995, endFrame: 1010, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..140) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_13.mp4"
          kicker="COLLEGE BOARD · 2026-27 TRENDS"
          headline="-84.4% OFF"
          markerSub="Grants slash public bills — yet debt climbs."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B1_S0_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/desk_calculator_cutout.png"
            label="AVG PUBLIC GRANT CUT"
            sublabel="$12,290 → $1,920 net!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B1_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b1S1Start} durationInFrames={B1_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-14}
          surface="crimson"
          eyebrow="STICKER VS. NET · 2026-27"
          title="-84.4% PUBLIC BILL"
          sub="Grants slash public tuition — yet debt climbs!"
          sourceRight="COLLEGE BOARD 2026"
          rows={[
            { label: "Public 4-Yr In-State List", value: "$12,290 / YR" },
            { label: "Public 4-Yr Avg Net Paid", value: "$1,920 (-84.4%)", accent: true },
            { label: "Federal Student Loan Debt", value: ">$1.7T (42.8M)", accent: true },
          ]}
          footer="COLLEGE BOARD TRENDS 2026 · U.S. FSA DATA CENTER (SEP 2026)"
          bottomCallout={{
            label: "THE DISCOUNT PARADOX",
            note: "Headline public tuition drops 84.4% via grants, yet debt rises",
            metric: "-84.4%",
          }}
        >
          <SafeEvidenceStrip badge="-84.4% AVG IN-STATE GRANT CUT" sourceRight="COLLEGE BOARD · FSA 2026" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_sticker_illusion (140..464) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_10.mp4"
          kicker="BROCHURE STICKER SHOCK · 26-27"
          headline="LIST PRICES"
          markerSub="Brochures quote $12,290 to $46,350."
          startFrom={0}
          objectPosition="44% center"
          durationFrames={B2_S0_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="2026-27 LIST TUITION"
            unitLabel="COLLEGE BOARD"
            bars={[
              { label: "Private Nonprofit 4-Yr", value: 46350, displayValue: "$46,350", isRed: true },
              { label: "Public Out-of-State", value: 32730, displayValue: "$32,730" },
              { label: "Public In-State 4-Yr", value: 12290, displayValue: "$12,290" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 1: ThermalReceipt — Public $12,290 vs Private NP $46,350 Sticker */}
      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="BROCHURE LIST VS. REAL NET" sourceRight="COLLEGE BOARD 2026" />
            <ThermalReceipt
              header="2026-27 TUITION BROCHURE"
              subHeader="COLLEGE BOARD TRENDS IN COLLEGE PRICING (26-27$)"
              items={[
                {
                  label: "PUBLIC 4-YR IN-STATE",
                  price: "$12,290",
                  sublabel: "Sticker T&F (+94% real vs $6,320 in 1996-97)",
                },
                {
                  label: "PUBLIC 4-YR NET PAID",
                  price: "$1,920",
                  sublabel: "After federal, state & campus grants (-84.4%)",
                },
                {
                  label: "PRIVATE NONPROFIT",
                  price: "$46,350",
                  sublabel: "Sticker T&F (+68% real vs $27,530 in 1996-97)",
                },
                {
                  label: "PRIVATE NP NET PAID",
                  price: "$17,280",
                  sublabel: "After combined grant aid (-62.7% discount)",
                },
              ]}
              footer="MOST FRESHMEN NEVER PAY PUBLISHED BROCHURE LIST PRICES"
              highlightIndex={1}
              highlightStartFrame={-4}
              circleIndex={1}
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
              src="media/ep39/graduation_cap_cutout.png"
              tag="LIST ≠ PAID · 2026-27"
              caption="Published public sticker is $12,290, yet average net tuition falls to $1,920 after grants."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="COLLEGE BOARD"
              text="Public $12,290 → $1,920 (-84.4%) · Priv $46,350 → $17,280"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 2: broll_12 + diploma_scroll_cutout */}
      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_12.mp4"
          kicker="STICKER ILLUSION · 2026-27"
          headline="NEVER PAID"
          markerSub="Most freshmen never pay brochure list."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S2_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep39/diploma_scroll_cutout.png"
            label="STICKER VS. NET GAP"
            sublabel="-84.4% pub · -62.7% priv!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B2_S2_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Beat 3: b03_net_discount_engine (464..1018) */}
      {/* Sub 0: MarkerSplitBar ($12,290 → $1,920 Net / -84.4% Combined Grants) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="$12,290 → $1,920 NET (-84.4%)" sourceRight="COLLEGE BOARD 2026" />
            <MarkerSplitBar
              title="PUBLIC TUITION CUT *84.4%*"
              subtitle="2026-27 public 4-year in-state sticker vs. net paid"
              segments={[
                { label: "COMBINED GRANTS", value: 84.4, displayValue: "-84.4%", isRed: true },
                { label: "NET PAID", value: 15.6, displayValue: "$1,920" },
              ]}
              surface="ink"
              x={SAFE_9X16.left + 8}
              y={376}
              width={SAFE_9X16.width - 16}
              height={356}
              startFrame={-10}
              seed={395}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 762,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: "2.5px solid rgba(250,250,247,0.3)",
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
                COMBINED GRANT OFFSET · TRENDS 2026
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
                  Public 4-Yr Net (Down From $4,600)
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  $1,920 NET
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  Public 2-Yr Avg Net Tuition
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  $0 SINCE 2009-10
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep39/desk_calculator_cutout.png"
              tag="$184.4B TOTAL GRANTS"
              caption="Of $285.8B in 2025-26 student aid, $184.4B arrived as grants — led by $88.9B from campuses."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="COLLEGE BOARD"
              text="2026-27 Net T&F: $1,920 Pub · $17,280 Priv NP · $0 2-Yr"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 1: broll_15 ($88.9B campus institutional grants) */}
      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_15.mp4"
          kicker="CAMPUS GRANTS · $88.9B / YR"
          headline="$88.9B AID"
          markerSub="Colleges supply 48% of all grant dollars."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S1_DUR}
          brightness={1.0}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="$88.9B CAMPUS GRANTS"
            sublabel="48% of $184.4B grant aid!"
            position="bottom-left"
            stickerSize={114}
            vertical
            startFrame={-6}
            durationFrames={B3_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 2: HERO Native Unscaled CreditPassThroughBoard compact="vertical" width={760} — College Board Discounting Props */}
      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP39 TUITION DISCOUNT ENGINE" sourceRight="COLLEGE BOARD TRENDS 2026" />
            <MotionHold seed={396}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 28,
                  top: 364,
                  width: 760,
                }}
              >
                <CreditPassThroughBoard
                  width={760}
                  compact="vertical"
                  startFrame={-20}
                  stampFrame={8}
                  modelBadge="DISCOUNT AUDIT"
                  sourceTag="COLLEGE BOARD TRENDS 2026"
                  headline="How *$88.9B* Splits Sticker From Net"
                  leftHeader="PRICE-DISCRIMINATION FUNNEL"
                  leftBadge="2026-27 PRICING"
                  injectionLabel="PUBLIC 4-YR IN-STATE LIST"
                  injectionValue="$12,290 LIST"
                  bottleneckLabel="$88.9B CAMPUS GRANTS · 48% SHARE"
                  capturedPct={76}
                  capturedLabel="COMBINED GRANTS"
                  capturedValue="-84.4%"
                  remainderLabel="AVG NET PUBLIC TUITION"
                  remainderValue="$1,920"
                  nuanceNote="Full public budget w/ housing stays $32,030 ($21,660 net COA)."
                  rightHeader="STICKER VS. NET LEDGER"
                  rightBadge="AIRLINE PRICING"
                  auditRows={[
                    {
                      code: "PUB",
                      label: "PUBLIC 4-YR IN-STATE",
                      detail: "$12,290 sticker → $1,920 avg net paid",
                      barPct: 84,
                      valuePill: "-84.4% OFF",
                      tagPill: "$1,920 NET",
                      isHeroRed: true,
                    },
                    {
                      code: "PRIV",
                      label: "PRIVATE NONPROFIT 4-YR",
                      detail: "$46,350 sticker → $17,280 avg net paid",
                      barPct: 63,
                      valuePill: "-62.7% OFF",
                      tagPill: "$17.3K NET",
                    },
                    {
                      code: "INST",
                      label: "INSTITUTIONAL GRANTS",
                      detail: "48% of $184.4B total 2025-26 grant aid",
                      barPct: 48,
                      valuePill: "$88.9B / YR",
                      tagPill: "CAMPUS AID",
                    },
                  ]}
                  metrics={[
                    { label: "CAMPUS GRANTS", value: "$88.9B / YR", sub: "48% of grant aid", isRed: true },
                    { label: "PUB NET COA", value: "$21,660 / YR", sub: "Incl. room & board" },
                    { label: "BA DEBT (47%)", value: "$30,220 AVG", sub: "2024-25 grads" },
                  ]}
                  stampLabel="NET VS LIST"
                  stampSub="-84.4% PUBLIC"
                  footerLeft="Source: College Board Trends in College Pricing & Student Aid (Nov 2026)"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Sub 3: broll_16 + BrollFloatingStatChartNBE (Full Budgets vs Net COA) */}
      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep39/broll/broll_16.mp4"
          kicker="PRICE DISCRIMINATION · 2026-27"
          headline="TWO PRICES"
          markerSub="High list captures loans — grants fill desks."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S3_DUR}
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="FULL BUDGET VS. NET COA"
            unitLabel="2026-27$"
            bars={[
              { label: "Private NP Full Budget", value: 67610, displayValue: "$67,610", isRed: true },
              { label: "Public Full Budget", value: 32030, displayValue: "$32,030" },
              { label: "Public Net w/ Housing", value: 21660, displayValue: "$21,660" },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* Sub 4: Bright Studio 3D CampusTuitionScaleDiorama 9:16 */}
      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <AbsoluteFill style={{ backgroundColor: "#F6F3EC" }}>
          <CampusTuitionScaleDiorama
            width={1080}
            height={1920}
            mode="cost_disease"
            zoomScale={0.72}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={B3_S4_DUR}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 180, y: 740, w: 720, h: 350 }],
              notes: [
                {
                  badge: "FULL-PAY CAPTURE",
                  text: "$46,350 priv list\n$32,730 OOS list",
                  x: SAFE_9X16.left + 12,
                  y: 454,
                  arrowStartX: 222,
                  arrowStartY: 572,
                  targetX: 390,
                  targetY: 838,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 336,
                  seed: 397,
                },
                {
                  badge: "TAILORED GRANTS",
                  text: "$88.9B campus aid\nFills empty desks",
                  x: SAFE_9X16.left + 444,
                  y: 454,
                  arrowStartX: 684,
                  arrowStartY: 572,
                  targetX: 708,
                  targetY: 838,
                  curveOffset: -26,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 348,
                  seed: 398,
                },
              ],
              miniChart: {
                title: "2026-27 DISCOUNT",
                unitLabel: "T&F CUT",
                bars: [
                  { label: "Public 4-Yr", value: 84.4, displayValue: "-84.4%", isRed: true },
                  { label: "Private NP", value: 62.7, displayValue: "-62.7%" },
                  { label: "Campus Share", value: 48, displayValue: "48%" },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B3_S4_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "COLLEGE BOARD 2026",
                text: "$88.9B AID",
                subLabel: "INSTITUTIONAL GRANTS",
                x: 500,
                y: 1124,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="HIGH STICKER + TAILORED GRANTS" sourceRight="COLLEGE BOARD TRENDS 2026" />
          <SourceBadge
            tag="COLLEGE BOARD"
            text="Net T&F $1,920 · Net Full Budget $21,660 (Housing + Food)"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 4: b04_loop_turn (1018..1175) — EditorialBarChart + settled ink AIRLINE SEAT PRICING slab */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="AIRLINE SEAT PRICING ON CAMPUS" sourceRight="COLLEGE BOARD 2026" />
          <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 364 }}>
            <EditorialBarChart
              title="STICKER VS. *NET PAID*"
              subtitle="2026-27 average 4-year tuition & fees (College Board)"
              rows={[
                { label: "PRIV LIST", value: 46350, displayValue: "$46,350", isRed: true, note: "Brochure price" },
                { label: "PRIV NET", value: 17280, displayValue: "$17,280", note: "-62.7% cut" },
                { label: "PUB LIST", value: 12290, displayValue: "$12,290", note: "In-state list" },
                { label: "PUB NET", value: 1920, displayValue: "$1,920", isRed: true, note: "-84.4% cut" },
              ]}
              maxValue={50000}
              surface="cream"
              framed={false}
              width={SAFE_9X16.width - 12}
              height={530}
              startFrame={-12}
              rowStaggerFrames={4}
              barDurationFrames={12}
              seed={399}
            />
          </div>
          <CutoutSpecimenStrip
            src="media/ep39/diploma_scroll_cutout.png"
            tag="TWO STUDENTS · TWO PRICES"
            caption="Same lecture hall, completely different invoice — priced like seats on the same flight."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="COLLEGE BOARD"
            text="2026-27 Trends: $88.9B Campus Grants Power Net Discounts"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="PRICE DISCRIMINATION · AUDIT"
            title="AIRLINE SEAT PRICING"
            sub="Same lecture hall — totally different invoice!"
            sourceRight="COLLEGE BOARD 2026"
            rows={[
              { label: "Public 4-Yr Sticker → Net", value: "$12,290 → $1,920", accent: true },
              { label: "Private NP Sticker → Net", value: "$46,350 → $17,280" },
              { label: "Campus Institutional Aid", value: "$88.9B (48%)", accent: true },
            ]}
            footer="COLLEGE BOARD TRENDS IN COLLEGE PRICING & STUDENT AID (NOV 2026)"
            bottomCallout={{
              label: "CAMPUS PRICING ENGINE",
              note: "High list captures loans; $88.9B in grants fills empty desks",
              metric: "-84.4%",
            }}
          >
            <SafeEvidenceStrip badge="AIRLINE SEAT PRICING ON CAMPUS" sourceRight="COLLEGE BOARD 2026" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
