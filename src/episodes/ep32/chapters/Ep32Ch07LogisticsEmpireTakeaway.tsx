import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  ContrastPenTag,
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
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp32Chapter,
} from "./chapterHelpers";

const CH07 = getEp32Chapter("ch07");
const B1 = getBeat(CH07, "b01_insider_franchisees"); // 0..490 (490f)
const B2 = getBeat(CH07, "b02_cash_flow_machine"); // 490..1037 (547f)
const B3 = getBeat(CH07, "b03_two_engine_lesson"); // 1037..1486 (449f)
const B4 = getBeat(CH07, "b04_final_box_callback"); // 1486..1873 (387f)

/** Beat 1 (490f): broll_16_bakery_conveyor (145f) + crimson CutoutStage callout-pin + LowerLedgerAnchor (345f). */
const S1_A = 145;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 345f

/** Beat 2 (547f): broll_13_counting_cash (145f) + cream PnLStatement (206f) + ink MarkerDonutChart (196f). */
const S2_A = 145;
const S2_B = 206;
const S2_C = Math.max(60, B2.durationFrames - S2_A - S2_B); // 196f

/** Beat 3 (449f): broll_15_wheat_commodity (145f) + cream MarkerFlowDiagram + 3-col strip + LowerLedgerAnchor (304f). */
const S3_A = 145;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 304f

/** Beat 4 (387f): broll_14_cash_margin (135f) + ink HeroMetricCard + 3x CutoutSpecimenStrip (252f). */
const S4_A = 135;
const S4_B = Math.max(60, B4.durationFrames - S4_A); // 252f

/**
 * 4 unique allocated Ch07 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch06:
 * S1_A(145, broll_16_bakery_conveyor) + S2_A(145, broll_13_counting_cash)
 * + S3_A(145, broll_15_wheat_commodity) + S4_A(135, broll_14_cash_margin)
 * = 570f (30.4% of 1873f).
 */
export const brollDurationFrames = 570;

export const Ep32Ch07LogisticsEmpireTakeaway: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + S2_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + S2_A + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B2.startFrame + S2_A + S2_B + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + 10, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.36}
        pauseBloomWindows={buildBeatBlooms(CH07.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_insider_franchisees (0..490) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_07_kneading_dough.mp4"
          mode="fullbleed"
          kicker="CHAPTER 07 · WHO ACTUALLY RUNS THE OVENS INSIDE THE MACHINE"
          badgeText="754 U.S. OWNERS"
          badgeSub="Averaging ~9 stores apiece — nearly all started inside a shop delivering pies."
          playbackRate={0.92}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="HOMEGROWN OPERATORS"
            sublabel=">15 yrs average tenure!"
            position="top-right"
            stickerSize={178}
            startFrame={-6}
            durationFrames={S1_A + 24}
            seed={3271}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3272}>
              <SafeKicker label="DPZ FY25 FORM 10-K · ITEM 1 HOMEGROWN FRANCHISEE BASE" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/red_storefront_cutout.png"
                cutoutWidth={480}
                rotationDeg={-4}
                x={320}
                y={244}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1200,
                    fromY: 280,
                    toX: 820,
                    toY: 335,
                    label: "754 U.S. OWNERS",
                    noteX: 1228,
                    noteY: 252,
                    curveOffset: -24,
                    startFrame: -6,
                  },
                  {
                    fromX: 1200,
                    fromY: 478,
                    toX: 825,
                    toY: 492,
                    label: "~9 STORES AVG",
                    noteX: 1228,
                    noteY: 450,
                    curveOffset: -10,
                    startFrame: 2,
                  },
                  {
                    fromX: 1200,
                    fromY: 676,
                    toX: 820,
                    toY: 632,
                    label: ">15 YRS TENURE",
                    noteX: 1228,
                    noteY: 648,
                    curveOffset: 24,
                    startFrame: 10,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep32/pizza_box_cutout.png"
                items={[
                  { label: "U.S. FRANCHISEES", value: "754 OPERATORS" },
                  { label: "AVG FOOTPRINT", value: "~9 STORES (MAX 160)" },
                  { label: "OPERATOR ORIGIN", value: "STARTED IN-STORE", accent: true },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_cash_flow_machine (490..1037) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={S2_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_13_counting_cash.mp4"
          mode="fullbleed"
          kicker="THE CASH FLOW ENGINE · SCALE VOLUME TURNED INTO FREE CASH"
          playbackRate={0.92}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="DPZ FY25 CASH CONVERSION"
            unitLabel="FORM 10-K"
            bars={[
              { label: "Operating Cash Flow", value: 792.1, displayValue: "$792.1M" },
              { label: "Free Cash Flow", value: 671.5, displayValue: "$671.5M", isRed: true },
              { label: "Total CapEx", value: 120.6, displayValue: "$120.6M" },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S2_A + 24}
          />
          <ContrastPenTag
            text="$20.13B global retail sales → $671.5M free cash flow!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={6}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A} durationInFrames={S2_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3273}>
              <SafeKicker label="DPZ FY25 FORM 10-K · SYSTEM SALES TO FREE CASH FLOW LEDGER" tone="red" />
              <PnLStatement
                filingTag="DOMINO'S PIZZA, INC. (DPZ) · FY2025 FORM 10-K"
                title="Global Sales to Free Cash Flow"
                period="FY ENDED DEC 28, 2025"
                unitNote="(USD in millions / billions)"
                valueColLabel="FY2025"
                pctColLabel="BENCHMARK"
                rows={[
                  { label: "Global Retail System Sales", value: "$20.13B", pct: "22,142 stores" },
                  { label: "Total Corporate Revenue", value: "$4,940.0M", pct: "60.5% Supply Chain", isSubtotal: true },
                  { label: "GAAP Operating Income", value: "$954.0M", pct: "19.3% op margin" },
                  { label: "Operating Cash Flow (Less $120.6M CapEx)", value: "$792.1M", pct: "16.0% of rev", indent: true },
                  { label: "Free Cash Flow Generated", value: "$671.5M", pct: "13.6% FCF margin", isTotal: true, highlightRed: true },
                ]}
                startFrame={-12}
                framesPerRow={5}
                circleRowIndex={4}
                circleStartFrame={12}
                x={88}
                y={180}
                width={1180}
                rotationDeg={0.3}
                footnote="Audited DPZ FY25 Form 10-K (Items 7–8): OCF $792.1M − CapEx $120.6M = $671.5M FCF."
              />
              <div style={{ position: "absolute", left: 1322, top: 204 }}>
                <HeroMetricCard
                  tag="FREE CASH FLOW (FY25)"
                  sub="After funding all 30 dough hubs!"
                  accent="red"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={10} startFrame={6} color="#FFFFFF">
                    $671.5M
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="HEAVY STEEL ON HQ'S BALANCE SHEET"
                caption="Corporate funds $120.6M total CapEx while franchisees reinvest and compound royalty volume."
                right={88}
                bottom={340}
                width={510}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "GLOBAL RETAIL SALES", value: "$20.13B (FY25)" },
                  { label: "CORPORATE REVENUE", value: "$4.94B (60.5% SC)" },
                  { label: "FREE CASH FLOW", value: "$671.5M (13.6%)", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2_A + S2_B} durationInFrames={S2_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3274}>
            <SafeKicker label="DIGITAL ORDERING SCALE · DPZ FY25 FORM 10-K (ITEM 1)" tone="red" />
            <MarkerDonutChart
              title="U.S. RETAIL ORDERS: *>85% DIGITAL* CHANNELS"
              subtitle="$9.95B U.S. retail sales — digital ordering keeps store counter labor lean across 7,186 U.S. locations"
              centerLabel=">85%"
              centerSub="U.S. DIGITAL"
              slices={[
                { label: "Digital Orders (App, Web & Tech)", value: 85, displayValue: ">85%", isRed: true },
                { label: "Phone & Walk-In Counter", value: 15, displayValue: "<15%" },
              ]}
              surface="ink"
              x={140}
              y={178}
              width={1640}
              height={610}
              startFrame={-14}
              seed={3274}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "U.S. RETAIL SALES", value: "$9.95B (FY25)" },
                { label: "U.S. DIGITAL SHARE", value: ">85% OF ORDERS", accent: true },
                { label: "GLOBAL RETAIL SALES", value: "$20.13B (22.1K)", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_two_engine_lesson (1037..1486) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_15_wheat_commodity.mp4"
          mode="fullbleed"
          kicker="THE STRATEGIC LESSON · TWO-ENGINE FRANCHISE ARCHITECTURE"
          playbackRate={0.92}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="TWO-ENGINE MARGIN SPLIT"
            unitLabel="DPZ FY25 10-K"
            bars={[
              { label: "Intl Franchise Margin", value: 85.2, displayValue: "85.2%", isRed: true },
              { label: "U.S. Ex-Ad Margin", value: 54.7, displayValue: "54.7%" },
              { label: "Supply Chain Margin", value: 10.7, displayValue: "10.7%" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-6}
            durationFrames={S3_A + 24}
          />
          <ContrastPenTag
            text="You don't need peak margins on every division to build an unstoppable moat!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={6}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3276}>
              <SafeKicker label="THE TWO-ENGINE FRANCHISE LESSON · DPZ FY25 FORM 10-K" tone="red" />
              <MarkerFlowDiagram
                title="DELIBERATE *TWO-ENGINE* FRANCHISE ARCHITECTURE"
                subtitle="Run wholesale freight at modest margins, split the surplus with partners, and let $0-COGS royalties compound"
                layout="horizontal"
                nodes={[
                  { id: "supply", label: "LOW-MARGIN SUPPLY", sub: "10.7% seg margin · 30 hubs" },
                  { id: "surplus", label: "50% SHARED SURPLUS", sub: "$193M rebate · >99.5% buy-in", isRed: true },
                  { id: "royalty", label: "COMPOUNDING ROYALTY", sub: "$1.02B fees · 71.8% ex-ad GM", isRed: true },
                ]}
                edges={[
                  { from: "supply", to: "surplus", label: "Split 50/50", isRed: true },
                  { from: "surplus", to: "royalty", label: "Compounds Untouched" },
                ]}
                surface="cream"
                x={88}
                y={176}
                width={1744}
                height={440}
                startFrame={-16}
                seed={3276}
              />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 660,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `2px solid ${NBE_COLORS.ink}`,
                    borderLeft: `7px solid ${NBE_COLORS.ink}`,
                    padding: "16px 22px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: "0.08em" }}>
                    1. BORING FREIGHT AT 10.7%
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.24 }}>
                    Absorb $57.4M CapEx and run regional hubs at modest margins to keep shops compact.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `2px solid ${NBE_COLORS.ink}`,
                    borderLeft: `7px solid ${NBE_COLORS.red}`,
                    padding: "16px 22px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: "0.08em" }}>
                    2. SPLIT SURPLUS 50 / 50
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.24 }}>
                    Mail back $193M in rebates so voluntary North American participation clears 99.5%.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `2px solid ${NBE_COLORS.ink}`,
                    borderLeft: `7px solid ${NBE_COLORS.red}`,
                    padding: "16px 22px",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: "0.08em" }}>
                    3. ROYALTY COMPOUNDS UNTOUCHED
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 6, lineHeight: 1.24 }}>
                    Collect 5.5% U.S. &amp; ~3.0% Intl fees with $0 COGS as owners add +776 net stores.
                  </div>
                </div>
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/warehouse_cutout.png"
                items={[
                  { label: "ENGINE 1: SUPPLY", value: "10.7% SEG MARGIN" },
                  { label: "ALIGNMENT HOOK", value: "50% PROFIT REBATE", accent: true },
                  { label: "ENGINE 2: ROYALTY", value: "71.8% EX-AD GROSS", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_final_box_callback (1486..1873) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_14_cash_margin.mp4"
          mode="fullbleed"
          kicker="THE FINAL CALLBACK · LOOK PAST THE PEPPERONI"
          badgeText="THE CARDBOARD BOX"
          badgeSub="The hot pizza is just the storefront for a $2.99B wholesale supply-chain empire."
          playbackRate={0.92}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/pizza_box_cutout.png"
            label="$2.99B SUPPLY EMPIRE"
            sublabel="60.5% of Domino's revenue!"
            position="top-right"
            stickerSize={182}
            startFrame={-6}
            durationFrames={S4_A + 24}
            seed={3277}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3278}>
              <SafeKicker label="NOT BORING ECONOMICS · EP32 AUDITED CLOSING LEDGER (DPZ FY25 10-K)" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 204,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard
                  tag="WHOLESALE ENGINE"
                  sub="Dough, cheese, sauce & boxes!"
                  accent="red"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={4} color="#FFFFFF">
                    $2.99B
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard
                  tag="SHARE OF REVENUE"
                  sub="$2.99B of $4.94B FY25 rev!"
                  accent="light"
                  width={510}
                  startFrame={-12}
                >
                  60.5%
                </HeroMetricCard>
                <HeroMetricCard
                  tag="ROYALTY GROSS SHARE"
                  sub="$1.02B fees · $0 COGS!"
                  accent="ink"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="underline" padY={10} startFrame={8} color={NBE_SURFACES.ink.accentText}>
                    71.8%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 584,
                  backgroundColor: "#181B22",
                  border: "2px solid rgba(250,250,247,0.22)",
                  borderLeft: `8px solid ${NBE_COLORS.red}`,
                  padding: "24px 32px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 28,
                }}
              >
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: "0.08em" }}>
                    THE INDUSTRIAL BLUEPRINT BEHIND THE PIZZA BOX
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 28, fontWeight: 700, color: "#FAFAF7", marginTop: 6, lineHeight: 1.24 }}>
                    Run a $2.99B dough-and-ingredients freight grid at 10.7% margin, split half the surplus with franchisees, and let $0-COGS royalties compound.
                  </div>
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 40, fontWeight: 900, color: NBE_SURFACES.ink.accentText, whiteSpace: "nowrap" }}>
                  $671.5M FCF
                </div>
              </div>
              <CutoutSpecimenStrip
                src="media/ep32/pizza_box_cutout.png"
                tag="THE STOREFRONT BOX"
                caption="22,142 global shops deliver $20.13B in retail sales."
                left={88}
                bottom={72}
                width={560}
              />
              <CutoutSpecimenStrip
                src="media/ep32/dough_ball_cutout.png"
                tag="FRESH DOUGH & GOODS"
                caption=">99.5% voluntary U.S./CA buy-in via 50% rebates."
                left={680}
                bottom={72}
                width={560}
              />
              <CutoutSpecimenStrip
                src="media/nbe/warehouse_cutout.png"
                tag="30 REGIONAL HUBS"
                caption="1,100+ trucks guard fast food's cleanest royalty moat."
                right={88}
                bottom={72}
                width={560}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
