import React from "react";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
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
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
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
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp32Chapter,
} from "./chapterHelpers";

const CH01 = getEp32Chapter("ch01");
const B1 = getBeat(CH01, "b01_pizza_box_paradox"); // 0..653 (653f)
const B2 = getBeat(CH01, "b02_franchise_scale_gap"); // 653..1262 (609f)
const B3 = getBeat(CH01, "b03_voluntary_twist_tease"); // 1262..1622 (360f)
const B4 = getBeat(CH01, "b04_audit_opening_promise"); // 1622..1999 (377f)

const S1 = [
  { id: "b01_broll_lead", startFrame: 0, durationFrames: 156 },
  { id: "b01_split_bar", startFrame: 156, durationFrames: 119 },
  { id: "b01_evidence", startFrame: 275, durationFrames: 119 },
  { id: "b01_metrics", startFrame: 394, durationFrames: 119 },
  { id: "b01_broll_tail", startFrame: 513, durationFrames: B1.durationFrames - 513 }, // 140f
];

const S2 = [
  { id: "b02_broll_tray", startFrame: 0, durationFrames: 150 },
  { id: "b02_donut", startFrame: 150, durationFrames: 115 },
  { id: "b02_cutout_pin", startFrame: 265, durationFrames: 115 },
  { id: "b02_flow", startFrame: 380, durationFrames: 115 },
  { id: "b02_scale_cards", startFrame: 495, durationFrames: B2.durationFrames - 495 }, // 114f
];

const S3 = [
  { id: "b03_voluntary_flap", startFrame: 0, durationFrames: 120 },
  { id: "b03_two_surprises", startFrame: 120, durationFrames: 120 },
  { id: "b03_margin_flow", startFrame: 240, durationFrames: B3.durationFrames - 240 }, // 120f
];

const S4 = [
  { id: "b04_broll_oven", startFrame: 0, durationFrames: 156 },
  { id: "b04_capex_cards", startFrame: 156, durationFrames: 111 },
  { id: "b04_open_books", startFrame: 267, durationFrames: B4.durationFrames - 267 }, // 110f
];

/**
 * 4 unique daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch02:
 * S1[0](156, broll_01_pepperoni_pizza) + S1[4](140, broll_02_dough_pressing)
 * + S2[0](150, broll_03_dough_balls_tray @startFrom=90) + S4[0](156, broll_04_pizza_baking)
 * = 602f (30.1% of 1999f).
 */
export const brollDurationFrames = 602;

/** Opening Archetype: PriceTagParadoxSplit — retail pizza box price vs. corporate wholesale supply ledger. */
const PriceTagParadoxSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardP = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 15, stiffness: 210, mass: 0.78 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        top: 196,
        width: 744,
        backgroundColor: "rgba(253,253,251,0.97)",
        border: `3px solid ${NBE_COLORS.ink}`,
        borderTop: `9px solid ${NBE_COLORS.red}`,
        padding: "22px 28px",
        boxShadow: "0 26px 52px rgba(17,17,17,0.42)",
        transform: `translateY(${((1 - cardP) * 24).toFixed(1)}px) rotate(-0.8deg)`,
        opacity: Math.min(1, cardP * 1.5),
        zIndex: 26,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: NBE_FONTS.mono,
          fontSize: 13.5,
          fontWeight: 800,
          letterSpacing: 1.8,
          color: NBE_COLORS.red,
          marginBottom: 10,
        }}
      >
        DPZ FY2025 FORM 10-K · PRICE-TAG PARADOX SPLIT
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 48px 1.25fr", alignItems: "center", gap: 12 }}>
        <div
          style={{
            backgroundColor: "#F2EFE7",
            border: `2px solid ${NBE_COLORS.ink}`,
            padding: "14px 16px",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_COLORS.muted }}>
            WHAT YOU BUY
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: NBE_COLORS.ink, lineHeight: 0.98, marginTop: 4 }}>
            $15
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_COLORS.inkSoft, marginTop: 6 }}>
            PIZZA BOX
          </div>
        </div>
        <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, fontWeight: 700, color: NBE_COLORS.muted, textAlign: "center" }}>
          VS
        </div>
        <div
          style={{
            backgroundColor: NBE_COLORS.ink,
            border: `2.5px solid ${NBE_COLORS.red}`,
            padding: "14px 18px",
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 12, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
            WHAT CORPORATE BILLS
          </div>
          <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.98, marginTop: 4 }}>
            $2.99B
          </div>
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, marginTop: 6 }}>
            RAW DOUGH &amp; GOODS (60.5%)
          </div>
        </div>
      </div>
    </div>
  );
};

export const Ep32Ch01DoughParadoxHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + S1[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + S1[2].startFrame + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 6, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 6, src: "audio/sfx/sub_drop.wav", volume: 0.19, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_pizza_box_paradox (0..653) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_01_pepperoni_pizza.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="DOMINO'S SUPPLY PARADOX · A LOGISTICS GIANT IN A PIZZA BOX"
          badgeText="60.5% SUPPLY CHAIN"
          badgeSub="You buy a hot pie — yet corporate takes over 60% of revenue shipping raw dough, cheese & boxes."
          brightness={1.14}
        >
          <PriceTagParadoxSplit />
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/pizza_box_cutout.png"
            label="$2.99B OF $4.94B FY25"
            sublabel="60.5% wholesale food & boxes!"
            position="top-right"
            stickerSize={188}
            startFrame={-6}
            durationFrames={S1[0].durationFrames + 24}
            seed={3201}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3202}>
            <SafeKicker label="DPZ FY2025 REVENUE SPLIT · WHOLESALE DOUGH DOMINATES THE TOP LINE" tone="red" />
            <MarkerSplitBar
              title="DOMINO'S REVENUE: *60.5% SUPPLY CHAIN* vs. 39.5% OTHER"
              subtitle="Audited DPZ FY2025 Form 10-K: $2,989.5M Supply Chain (net of rebates) vs. $1,950.5M Royalties, Stores & Ads"
              segments={[
                { label: "Supply Chain: Dough, Cheese & Boxes (60.5%)", value: 60.5, displayValue: "60.5% ($2.99B)", isRed: true },
                { label: "Royalties, Stores & Ad Fund (39.5%)", value: 39.5, displayValue: "39.5% ($1.95B)" },
              ]}
              surface="cream"
              x={88}
              y={220}
              width={1744}
              height={380}
              startFrame={-12}
              seed={3202}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/dough_ball_cutout.png"
              items={[
                { label: "FY25 TOTAL REVENUE", value: "$4,940.0M" },
                { label: "SUPPLY CHAIN REV", value: "$2,989.5M", accent: true },
                { label: "AUDITED SHARE", value: "60.52% (3-YR ~60.5%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3203}>
            <SafeKicker label="PRIMARY SEC FILING · DPZ FY2025 FORM 10-K (ITEM 7 & ITEM 8)" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="DOMINO'S PIZZA, INC. (DPZ) · FY2025 FORM 10-K (DEC 28, 2025)"
              filingMeta="SEC EDGAR · ITEM 7 MD&A & CONSOLIDATED STATEMENTS OF INCOME"
              excerptLines={[
                {
                  text: "Consolidated FY2025 revenues reached $4,940.0 million, led by $2,989.5 million in Supply Chain revenue (60.5% of total).",
                  highlightPhrase: "$2,989.5 million in Supply Chain revenue (60.5% of total)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Supply chain spans fresh dough production alongside mozzarella cheese, meats, sauce, cardboard boxes, and store equipment.",
                  highlightPhrase: "fresh dough production alongside mozzarella cheese, meats, sauce, cardboard boxes",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="60.6% FY23 → 60.5% FY24 → 60.5% FY25!"
              x={140}
              y={192}
              width={1540}
              startFrame={-8}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/thermal_receipt_cutout.png"
              items={[
                { label: "FY2023 SUPPLY CHAIN", value: "$2,715.0M (60.6%)" },
                { label: "FY2024 SUPPLY CHAIN", value: "$2,845.8M (60.5%)" },
                { label: "FY2025 SUPPLY CHAIN", value: "$2,989.5M (60.5%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3204}>
            <SafeKicker label="THE LOGISTICS DISGUISE · WHOLESALE GOODS OUTWEIGH RESTAURANTS" tone="red" />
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
              <HeroMetricCard tag="TOTAL FY25 REVENUE" sub="Domino's Pizza, Inc. 10-K!" accent="light" width={510}>
                $4.94B
              </HeroMetricCard>
              <HeroMetricCard tag="WHOLESALE SUPPLY" sub="Fresh dough, cheese & boxes!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  $2.99B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="TOP-LINE SHARE" sub="Three straight years >60%!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  60.5%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep32/pizza_box_cutout.png"
              tag="NOT JUST DOUGH ALONE"
              caption="Supply chain revenue includes fresh dough balls, mozzarella (#1 food cost), meats, sauce, and boxes."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="A DISTRIBUTOR FIRST"
              caption="Over three out of every five corporate dollars flow from regional food commissaries and leased trucks."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_02_dough_pressing.mp4"
          playbackRate={0.9}
          mode="fullbleed"
          kicker="LOOK PAST THE PEPPERONI · WHOLESALE SUPPLY DRIVES CORPORATE SALES"
          badgeText="$2.99B SUPPLY CHAIN"
          badgeSub="Out of $4.94 billion in audited FY25 sales, $2.99 billion came from shipping food & boxes."
          brightness={1.1}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={440}
            y={220}
            width={1040}
            height={320}
            label="$2,989.5M OF $4,940.0M = 60.5% FY25"
            startFrame={-6}
            durationFrames={S1[4].durationFrames + 24}
            seed={3205}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_franchise_scale_gap (653..1262) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_03_dough_balls_tray.mp4"
            startFrom={90}
            playbackRate={0.48}
            mode="fullbleed"
            kicker="GLOBAL STORE FOOTPRINT · CORPORATE BARELY BAKES A PIE"
            badgeText="262 CO-STORES ONLY"
            badgeSub="Across 22,142 global locations, independent owners run 98.8% of the entire brand."
            brightness={1.06}
          >
            <BrollFloatingStatChartNBE
              title="22,142 GLOBAL STORES (FY25)"
              unitLabel="DPZ 10-K"
              bars={[
                { label: "Intl Franchised", value: 14956, displayValue: "14,956" },
                { label: "U.S. Franchised", value: 6924, displayValue: "6,924", isRed: true },
                { label: "U.S. Co-Owned", value: 262, displayValue: "262 (1.2%)" },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S2[0].durationFrames + 24}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3206}>
            <SafeKicker label="THE OWNERSHIP GAP · 98.8% RUN BY INDEPENDENT FRANCHISEES" tone="red" />
            <MarkerDonutChart
              title="DOMINO'S GLOBAL FOOTPRINT: *98.8% FRANCHISED*"
              subtitle="DPZ FY2025 Form 10-K: 21,880 franchised shops (6,924 U.S. + 14,956 Intl) vs. 262 U.S. Company-owned"
              slices={[
                { label: "Franchised Locations (21,880)", value: 21880, displayValue: "98.8%", isRed: true },
                { label: "U.S. Company-Owned (262)", value: 262, displayValue: "1.2%" },
              ]}
              centerLabel="98.8%"
              centerSub="22,142 STORES"
              surface="cream"
              x={120}
              y={178}
              width={1680}
              height={620}
              startFrame={-12}
              seed={3206}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "GLOBAL LOCATIONS", value: "22,142 STORES" },
                { label: "CORPORATE-OWNED", value: "262 U.S. SHOPS" },
                { label: "FRANCHISED SHARE", value: "98.8% (21,880)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3207}>
            <SafeKicker label="INSIDE THE BOX · YOUR COUNTER CASH GOES TO A LOCAL OWNER" tone="ink" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep32/pizza_box_cutout.png"
              x={680}
              y={226}
              cutoutWidth={520}
              rotationDeg={-3}
              startFrame={-10}
              callouts={[
                {
                  fromX: 520,
                  fromY: 350,
                  toX: 720,
                  toY: 390,
                  label: "98.8% FRANCHISED",
                  noteX: 112,
                  noteY: 260,
                  curveOffset: -28,
                  startFrame: -6,
                },
                {
                  fromX: 1310,
                  fromY: 310,
                  toX: 1140,
                  toY: 370,
                  label: "$2.99B DOUGH HUB",
                  noteX: 1330,
                  noteY: 236,
                  curveOffset: 28,
                  startFrame: -2,
                },
                {
                  fromX: 1310,
                  fromY: 560,
                  toX: 1130,
                  toY: 520,
                  label: "5.5% U.S. ROYALTY",
                  noteX: 1330,
                  noteY: 518,
                  curveOffset: -24,
                  startFrame: 2,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/dough_ball_cutout.png"
              items={[
                { label: "COUNTER PAYMENT", value: "TO LOCAL OWNER" },
                { label: "NA SUPPLY PALLETS", value: "BOUGHT FROM HQ", accent: true },
                { label: "GLOBAL SYSTEM SALES", value: "$20.13B (FY25)" },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3208}>
            <SafeKicker label="FOLLOW THE DOLLAR · FROM LOCAL COUNTER TO CORPORATE COMMISSARY" tone="red" />
            <MarkerFlowDiagram
              title="HOW A *$15 PIZZA* BECOMES WHOLESALE REVENUE"
              subtitle="North American franchisees ring up retail orders, then buy dough & mozzarella pallets from headquarters"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "n1", label: "CUSTOMER", sub: "Buys hot pizza" },
                { id: "n2", label: "LOCAL OWNER", sub: "6,924 U.S. shops" },
                { id: "n3", label: "30 DOUGH HUBS", sub: "Fresh trays + cheese", isRed: true },
                { id: "n4", label: "DOMINO'S HQ", sub: "$2.99B + 5.5% fee", isRed: true },
              ]}
              edges={[
                { from: "n1", to: "n2", label: "$20.1B Retail" },
                { from: "n2", to: "n3", label: "Food Order", isRed: true },
                { from: "n3", to: "n4", label: "$2.99B Rev", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={470}
              startFrame={-20}
              seed={3208}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "U.S. RETAIL SALES", value: "$9.95B (>85% DIGITAL)" },
                { label: "INTL RETAIL SALES", value: "$10.17B (14,956 UNITS)" },
                { label: "HQ WHOLESALE TAKE", value: "$2,989.5M (60.5%)", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3209}>
            <SafeKicker label="THE STORE MIX · CORPORATE IS A SUPPLIER & FRANCHISOR, NOT AN OPERATOR" tone="red" />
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
              <HeroMetricCard tag="GLOBAL STORES" sub="98.8% independent owners!" accent="light" width={510}>
                22,142
              </HeroMetricCard>
              <HeroMetricCard tag="U.S. COMPANY STORES" sub="Just 1.2% corporate-run!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  262
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="NORTH AMERICA BUY-IN" sub="Pallets straight from HQ!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  &gt;7,800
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
                  WHO ACTUALLY RUNS THE OVENS? (DPZ FY25 FORM 10-K)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 28, fontWeight: 700, color: "#FAFAF7", marginTop: 6, lineHeight: 1.24 }}>
                  You pay a local franchise owner at the counter — and that owner wires $2.99B back to headquarters for raw dough, cheese, and boxes.
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 44, fontWeight: 900, color: NBE_SURFACES.ink.accentText, lineHeight: 1.0 }}>
                  98.8%
                </div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "#FAFAF7", letterSpacing: "0.08em", marginTop: 4 }}>
                  FRANCHISED
                </div>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="96.4% FRANCHISED IN THE U.S."
              caption="Of 7,186 U.S. stores, independent franchisees operate 6,924 shops while corporate runs only 262."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/ep32/dough_ball_cutout.png"
              tag="PALLETS OF DOUGH & MOZZARELLA"
              caption="Those independent owners drive wholesale truckloads from Domino's 30 North American supply centers."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_voluntary_twist_tease (1262..1622) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3210}>
              <SafeKicker label="SURPRISE #1 · ZERO LEGAL MANDATE, YET NEAR-TOTAL BUY-IN" tone="red" />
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
                <SplitFlapCounterNBE
                  label="U.S. & CANADA SUPPLY PARTICIPATION (DPZ ITEM 1)"
                  fromValue="0% MANDATE"
                  toValue=">99.5% VOLUNTARY"
                  flipFrame={8}
                  flipDuration={10}
                  tone="ink"
                  width={1060}
                  fontSize={76}
                />
                <HeroMetricCard
                  tag="NORTH AMERICA STORES"
                  sub="Out of 7,836 U.S. + CA!"
                  accent="red"
                  width={510}
                >
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                    &gt;7,800
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/warehouse_cutout.png"
                tag="VOLUNTARY CONTRACT CLAUSE"
                caption="Domino's U.S. franchisees remain free to buy approved ingredients elsewhere — yet >99.5% choose corporate."
                left={88}
                bottom={224}
                width={844}
              />
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="THE 50% REBATE HOOK"
                caption="A voluntary 50/50 profit-sharing rebate turns corporate's dough hubs into an aligned bulk-buying co-op."
                right={88}
                bottom={224}
                width={844}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep32/dough_ball_cutout.png"
                items={[
                  { label: "LEGAL MANDATE", value: "NONE (VOLUNTARY)" },
                  { label: "STORES BUYING HQ", value: ">7,800 OF 7,836" },
                  { label: "PARTICIPATION", value: ">99.5% BUY-IN", accent: true },
                ]}
                bottom={64}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3211}>
            <SafeKicker label="SURPRISE #2 · THE GIANT FREIGHT DIVISION ISN'T THE PROFIT ENGINE" tone="red" />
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
              <HeroMetricCard tag="SUPPLY CHAIN REV" sub="60.5% of total top line!" accent="light" width={510}>
                $2.99B
              </HeroMetricCard>
              <HeroMetricCard tag="SUPPLY SEG INCOME" sub="Only 27.0% of segment profit!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $320.1M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="ROYALTY GROSS SHARE" sub="$1.02B rev · $0 cost of sales!" accent="red" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  71.8%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="THE PROFIT INVERSION"
              caption="Supply chain brings 60.5% of revenue at an 11.5% gross margin — delivering just 27.0% of segment income."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="PURE ROYALTY CASH ENGINE"
              caption="Combined U.S. & International royalties ($1,015.8M) carry zero cost of sales and drive 71.8% of ex-ad gross profit."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3212}>
            <SafeKicker label="THE TWO-ENGINE LEDGER · HEAVY VOLUME GUARDS PURE ROYALTIES" tone="ink" />
            <MarkerFlowDiagram
              title="TWO SURPRISES INSIDE *DOMINO'S FY25 LEDGER*"
              subtitle="Audited DPZ Note 11 segment reporting: low-margin wholesale logistics powers high-margin royalties"
              layout="horizontal"
              surface="cream"
              nodes={[
                { id: "t1", label: "60.5% REV", sub: "$2.99B Supply Chain" },
                { id: "t2", label: "11.5% GROSS", sub: "Heavy dough freight" },
                { id: "t3", label: "27.0% SEG INC", sub: "$320.1M profit share" },
                { id: "t4", label: "71.8% GROSS", sub: "Royalty engine", isRed: true },
              ]}
              edges={[
                { from: "t1", to: "t2", label: "Thin Margin" },
                { from: "t2", to: "t3", label: "27% Share" },
                { from: "t3", to: "t4", label: "Guards Royalties", isRed: true },
              ]}
              x={88}
              y={176}
              width={1744}
              height={460}
              startFrame={-20}
              seed={3212}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep32/pizza_box_cutout.png"
              items={[
                { label: "SUPPLY CHAIN REV", value: "$2,989.5M (60.5%)" },
                { label: "SUPPLY SEG INCOME", value: "$320.1M (27.0%)" },
                { label: "ROYALTY EX-AD GM", value: "$1,015.8M (71.8%)", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_audit_opening_promise (1622..1999) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <SplitFootageDesk
            src="media/ep32/broll/broll_04_pizza_baking.mp4"
            playbackRate={0.9}
            mode="fullbleed"
            kicker="THE CORE QUESTION · WHY SPEND $57.4M CAPEX FOR THIN MARGINS?"
            badgeText="85.1% OF SEG CAPEX"
            badgeSub="Domino's pours tens of millions into dough hubs because freight locks in fast food's cleanest royalties."
            brightness={1.12}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep32/dough_ball_cutout.png"
              label="$57.4M SUPPLY CAPEX"
              sublabel="The lock on pure royalties!"
              position="top-right"
              stickerSize={188}
              startFrame={-6}
              durationFrames={S4[0].durationFrames + 24}
              seed={3213}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3214}>
            <SafeKicker label="THE CAPITAL ALLOCATION BET · HEAVY STEEL FOR PURE ROYALTY CASH" tone="ink" />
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
              <HeroMetricCard tag="SUPPLY CHAIN CAPEX" sub="85.1% of segment spend!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $57.4M
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="SUPPLY SEG MARGIN" sub="Deliberately modest!" accent="light" width={510}>
                10.7%
              </HeroMetricCard>
              <HeroMetricCard tag="INTL ROYALTY MARGIN" sub="Protected by the grid!" accent="ink" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  85.2%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/warehouse_cutout.png"
              tag="THE PHYSICAL LOCK"
              caption="30 North American centers and 1,100+ leased trucks carry the heavy capital burden so franchisees stay lean."
              left={88}
              bottom={80}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="THE ROYALTY VAULT"
              caption="That wholesale lock fuels $954.0M in GAAP operating income and $671.5M in annual free cash flow."
              right={88}
              bottom={80}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={3215}>
            <SafeKicker label="LET'S OPEN THE BOOKS · DPZ FY2025 FORM 10-K FORENSIC AUDIT" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 200,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "stretch",
                gap: 40,
              }}
            >
              <HeroMetricCard tag="WHOLESALE SUPPLY" sub="60.5% of total revenue!" accent="ink" width={510}>
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={8}>
                  $2.99B
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard tag="GAAP OPERATING INC" sub="19.3% consolidated margin!" accent="light" width={510}>
                $954M
              </HeroMetricCard>
              <HeroMetricCard tag="VOLUNTARY LOCK-IN" sub="Without a legal mandate!" accent="ink" width={510}>
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={12}>
                  &gt;99.5%
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep32/pizza_box_cutout.png"
              tag="FROM 1968 FIRE TO 30 HUBS"
              caption="Next: how a Michigan bakery crisis turned Domino's into North America's tightest franchise freight network."
              left={88}
              bottom={228}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/thermal_receipt_cutout.png"
              tag="AUDITED TRACK 1 FILINGS"
              caption="Every number ahead comes straight from DPZ, PZZA & YUM FY2025 SEC Form 10-K disclosures."
              right={88}
              bottom={228}
              width={844}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "SUPPLY REVENUE", value: "$2,989.5M (60.5%)" },
                { label: "COMBINED ROYALTIES", value: "$1,015.8M ($0 COS)" },
                { label: "AUDIT STATUS", value: "OPEN THE 10-K", accent: true },
              ]}
              bottom={64}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
