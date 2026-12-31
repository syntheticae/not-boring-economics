import React from "react";
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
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
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp28Chapter, sliceSubShots } from "./chapterHelpers";

const CH01 = getEp28Chapter("ch01");
const B1 = getBeat(CH01, "b01_unpaid_clerk_hook"); // 0..556 (556f)
const B2 = getBeat(CH01, "b02_retreat_headline"); // 556..1060 (504f)
const B3 = getBeat(CH01, "b03_paper_promise"); // 1060..1510 (450f)
const B4 = getBeat(CH01, "b04_thesis_question"); // 1510..2055 (545f)

const S1 = sliceSubShots(B1, 140); // [139, 139, 139, 139]
const S2 = sliceSubShots(B2, 136); // [126, 126, 126, 126]
const S3 = sliceSubShots(B3, 136); // [113, 113, 112, 112]
const S4 = sliceSubShots(B4, 140); // [137, 136, 136, 136]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch02:
 * S1[0](139, broll_01_cart_aisle) + S1[3](139, broll_02_cart_row)
 * + S2[3](126, broll_03_mall_dome) + S3[2](112, broll_04_cashier_count)
 * + S4[1](136, broll_05_cashier_hand)
 * = 652f (31.7% of 2055f).
 */
export const brollDurationFrames = 652;

/** Opening Archetype: CounterintuitiveNumberReveal — $0 customer wage vs. +147% higher loss over daylight aisle footage. */
const CounterintuitiveNumberReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame, fps, config: { damping: 14, stiffness: 215, mass: 0.76 } });
  const rightP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 220, mass: 0.74 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 88,
        right: 88,
        top: 174,
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 32,
        zIndex: 32,
      }}
    >
      <div
        style={{
          flex: 1.12,
          backgroundColor: "rgba(253,253,251,0.97)",
          border: `4px solid ${NBE_COLORS.ink}`,
          borderTop: `14px solid ${NBE_COLORS.red}`,
          padding: "24px 30px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.42)",
          transform: `translateY(${((1 - leftP) * 28).toFixed(1)}px) rotate(-0.45deg)`,
          opacity: Math.min(1, leftP * 1.6),
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <Img
          src={staticFile("media/ep28/cutouts/barcode_scanner_cutout.png")}
          style={{
            width: 162,
            height: 196,
            objectFit: "contain",
            flexShrink: 0,
            filter: "drop-shadow(0 16px 24px rgba(17,17,17,0.34))",
          }}
        />
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: NBE_FONTS.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1.7,
              color: NBE_COLORS.red,
              marginBottom: 10,
            }}
          >
            EVERYDAY PARADOX · SELF-CHECKOUT ECONOMICS
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.condensed,
              fontSize: 74,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 0.94,
              marginBottom: 12,
            }}
          >
            $0 PAY → +147% LOSS
          </div>
          <div
            style={{
              fontFamily: NBE_FONTS.hand,
              fontSize: 36,
              fontWeight: 700,
              color: NBE_COLORS.ink,
              lineHeight: 1.05,
            }}
          >
            You scan and bag your own groceries for free — yet store losses still surged past double!
          </div>
        </div>
      </div>

      <div
        style={{
          width: 506,
          backgroundColor: "rgba(17,17,17,0.96)",
          border: `4px solid ${NBE_COLORS.red}`,
          padding: "24px 28px",
          boxShadow: "0 28px 56px rgba(17,17,17,0.46)",
          transform: `translateY(${((1 - rightP) * 26).toFixed(1)}px) rotate(0.45deg)`,
          opacity: Math.min(1, rightP * 1.6),
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            backgroundColor: NBE_COLORS.red,
            border: "2.5px solid #FFFFFF",
            padding: "8px 16px",
            textAlign: "center",
            fontFamily: NBE_FONTS.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: 2.0,
            color: "#FFFFFF",
          }}
        >
          ECR RETAIL LOSS AUDIT
        </div>
        <SplitFlapCounterNBE
          label="FREE SHOPPER LABOR RESULT"
          fromValue="$0 CASHIER PAY"
          toValue="+147% HIGHER LOSS"
          flipFrame={12}
          flipDuration={14}
          tone="ink"
          width={442}
          fontSize={52}
        />
        <div
          style={{
            fontFamily: NBE_FONTS.hand,
            fontSize: 32,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1.05,
          }}
        >
          Kiosks built over a decade are now roped off or ripped out.
        </div>
      </div>
    </div>
  );
};

export const Ep28Ch01ShrinkParadoxHook: React.FC = () => {
  const sfxCues = buildBeatSfx(CH01.beats, [
    { frame: 4, src: "audio/sfx/sfx_barcode_beep.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 22 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4[3].startFrame + 8, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH01.voSrc}
        bgmSrc={CH01.bgmSrc}
        bgmMode="master"
        totalFrames={CH01.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH01.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_unpaid_clerk_hook (0..556) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_01_cart_aisle.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="EVERYDAY PARADOX · WHY FREE CUSTOMER LABOR BACKFIRED"
          brightness={1.08}
        >
          <CounterintuitiveNumberReveal />
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            label="$0/HR LABOR"
            sublabel="Up to +147% loss!"
            position="bottom-right"
            stickerSize={192}
            startFrame={14}
            durationFrames={116}
            seed={2801}
          />
          <ContrastPenTag
            text="Free customer labor — yet store losses still surged past double!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2802}>
            <SafeKicker label="THE SELF-CHECKOUT PARADOX · ZERO WAGE vs. DOUBLE SHRINK" tone="red" />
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
              <HeroMetricCard
                tag="YOUR WAGE AT THE KIOSK"
                sub="Scan, weigh & bag every item free!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $0 / HR
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="FIXED SELF-CHECKOUT IMPACT"
                sub="Higher store loss vs. staffed lanes!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  +147%
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="GROCERY FLOOR REALITY"
                sub="Roped off, capped, or ripped out!"
                accent="light"
                width={510}
              >
                RETREAT
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/ep28/cutouts/barcode_scanner_cutout.png"
              tag="UNPAID CUSTOMER CHECKOUT"
              caption="Retailers spent a full decade installing gleaming kiosk banks to shift front-end scanning onto shoppers."
              left={88}
              bottom={84}
              width={844}
            />
            <CutoutSpecimenStrip
              src="media/nbe/red_storefront_cutout.png"
              tag="SUDDEN FLOOR REVERSAL"
              caption="Walk into major supermarkets today and those same kiosk banks are roped off, capped, or gone."
              right={88}
              bottom={84}
              width={844}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2803}>
            <SafeKicker label="THE FLOOR REVERSAL · A DECADE OF KIOSKS UNWOUND" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              x={740}
              y={192}
              cutoutWidth={440}
              noteColor="#FAFAF7"
              arrowColor={NBE_SURFACES.ink.accentText}
              callouts={[
                {
                  fromX: 430,
                  fromY: 718,
                  toX: 748,
                  toY: 488,
                  label: "ROPED OFF LANES",
                  noteX: 112,
                  noteY: 725,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1375,
                  fromY: 718,
                  toX: 1162,
                  toY: 488,
                  label: "10-ITEM CAPS",
                  noteX: 1360,
                  noteY: 725,
                  curveOffset: 42,
                  startFrame: 12,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "DECADE-LONG BUILD", value: "KIOSK BANKS EVERYWHERE" },
                { label: "TODAY'S FLOOR SHIFT", value: "CAPPED OR RIPPED OUT", accent: true },
                { label: "ECR AUDIT FINDING", value: "+33% TO +147% LOSS", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_02_cart_row.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="SUPERMARKET FLOOR AUDIT · THE UNEXPECTED RETREAT"
          badgeText="ROPED OFF OR RIPPED OUT"
          badgeSub="The gleaming kiosk banks chains spent a decade installing are suddenly capped or pulled off the floor."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={480}
            y={220}
            width={960}
            height={340}
            label="A DECADE OF SELF-CHECKOUT EXPANSION — REVERSING"
            startFrame={10}
            durationFrames={118}
            seed={2804}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_retreat_headline (556..1060) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2805}>
              <SafeKicker label="THE RETAIL RETREAT · NOT TINY STORE EXPERIMENTS" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 186 }}>
                <EditorialBarChart
                  title="BILLION-DOLLAR CHAINS *TURNING DOWN* FREE LABOR"
                  subtitle="Confirmed self-checkout removals, conversions & strict basket caps across U.S. and U.K. chains"
                  rows={[
                    {
                      label: "Dollar General (Pulled or Converted)",
                      value: 12000,
                      displayValue: "12,000",
                      isRed: true,
                      note: "Chainwide pullback",
                    },
                    {
                      label: "Target (Strict 10-Item Express Caps)",
                      value: 2000,
                      displayValue: "~2,000",
                      note: "Most U.S. stores",
                    },
                    {
                      label: "Booths U.K. (Removed Self-Checkout)",
                      value: 26,
                      displayValue: "26/28 UK",
                      note: "93% of supermarkets",
                    },
                  ]}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={530}
                  startFrame={2}
                  rowStaggerFrames={7}
                  barDurationFrames={14}
                  seed={2805}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/red_storefront_cutout.png"
                items={[
                  { label: "DOLLAR GENERAL", value: "12,000 STORES", accent: true },
                  { label: "TARGET (MAR 2024)", value: "~2,000 STORES (<=10 ITEMS)" },
                  { label: "BOOTHS U.K.", value: "26 OF 28 PULLED", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2806}>
            <SafeKicker label="ACROSS EVERY RETAIL TIER · DISCOUNT TO UPSCALE" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="DOLLAR GENERAL · DISCOUNT SCALE"
              leftValue={12000}
              leftSuffix=" STORES"
              leftSub="Pulled or converted self-checkout across 12,000 stores after thin-margin shrink spiked"
              unitCount={30}
              unitShape="box"
              rightEyebrow="BOOTHS U.K. · UPSCALE GROCER"
              rightStat="26 / 28"
              rightSub="Yanked kiosks from 93% of supermarkets — proving the retreat spanned every price tier!"
              rightCutoutSrc="media/nbe/red_storefront_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={184}
              width={1744}
              height={640}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "DISCOUNT TIER", value: "DOLLAR GENERAL: 12K" },
                { label: "BIG-BOX TIER", value: "TARGET: 10-ITEM CAP", accent: true },
                { label: "UPSCALE GROCER", value: "BOOTHS: 26 OF 28", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2807}>
            <SafeKicker label="HOLD ON · WHY REJECT FREE CUSTOMER LABOR?" tone="ink" />
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 232,
                width: 1744,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 40,
              }}
            >
              <SplitFlapCounterNBE
                label="CORPORATE REVERSAL ACROSS RETAIL"
                fromValue="FREE $0 CLERKS"
                toValue="MASS PULLBACK"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={850}
                fontSize={72}
              />
              <HeroMetricCard
                tag="NOT TINY EXPERIMENTS"
                sub="Every retail tier cut kiosk exposure!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="circle" padY={10} startFrame={14}>
                  3 TIERS
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/red_storefront_cutout.png"
              items={[
                { label: "DOLLAR GENERAL", value: "12,000 STORES" },
                { label: "TARGET EXPRESS CAP", value: "MOST OF ~2,000" },
                { label: "BOOTHS U.K.", value: "26 OF 28 REMOVED", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_03_mall_dome.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="NOT TINY EXPERIMENTS · CHAINWIDE ECONOMICS"
          badgeText="ACROSS EVERY FORMAT"
          badgeSub="Why would billion-dollar chains turn down free customer labor across thousands of storefronts?"
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="CONFIRMED PULLBACKS"
            unitLabel="STORES"
            bars={[
              { label: "Dollar General", value: 12000, displayValue: "12,000", isRed: true },
              { label: "Target (Capped)", value: 2000, displayValue: "~2,000" },
              { label: "Booths U.K.", value: 930, displayValue: "26/28 (93%)" },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={124}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_paper_promise (1060..1510) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2808}>
            <SafeKicker label="THE CORPORATE SPREADSHEET · UNBEATABLE ON PAPER" tone="ink" />
            <ThermalReceipt
              header="FRONT-END PAYROLL MODEL"
              subHeader="4 STAFFED LANES → 1 KIOSK POD"
              items={[
                { label: "Staffed Checkout", price: "4 CLERKS", sublabel: "Paid hourly on every shift" },
                { label: "Kiosk Pod Staffing", price: "1 CLERK", sublabel: "Watches 4–6 lanes at once" },
                { label: "Shopper Wage Rate", price: "$0.00/HR", sublabel: "Scan, weigh & bag groceries" },
                { label: "Base Wage Savings", price: "+$98,640", sublabel: "3 FTE cashier roles cut/yr" },
              ]}
              footer="ON PAPER, FRONT-END PAYROLL PLUNGES OVERNIGHT"
              circleIndex={2}
              circleStartFrame={14}
              x={104}
              y={186}
              width={660}
              printStartFrame={-18}
              framesPerLine={4}
            />
            <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
              <HeroMetricCard
                tag="THE BOARDROOM SWAP"
                sub="4 staffed lanes replaced by 1 attendant!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  4 → 1 POD
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/card_cutout.png"
              tag="FREE CUSTOMER LABOR"
              caption="Shoppers scan their own milk, weigh their own fruit, and bag every grocery item without earning a dime."
              right={88}
              bottom={156}
              width={996}
            />
            <SourceBadge
              tag="BLS MAY 2025"
              text="Median Cashier $15.81/hr ($32,880/yr) · 3 Cut = $98,640/yr Base"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2809}>
            <SafeKicker label="WHAT COULD POSSIBLY GO WRONG? · THE PAPER LOOP" tone="red" />
            <MarkerFlowDiagram
              title="THE *FREE LABOR* SPREADSHEET PITCH"
              subtitle="Executives modeled self-checkout as pure payroll compression with zero operational downside"
              layout="horizontal"
              surface="ink"
              nodes={[
                { id: "p1", label: "4 LANES", sub: "4 paid cashiers" },
                { id: "p2", label: "KIOSK POD", sub: "Compact bank" },
                { id: "p3", label: "1 ATTENDANT", sub: "Watches all lanes" },
                { id: "p4", label: "$0 SHOPPERS", sub: "Free scan & bag", isRed: true },
              ]}
              edges={[
                { from: "p1", to: "p2", label: "Swap" },
                { from: "p2", to: "p3", label: "Cut 3 FTE" },
                { from: "p3", to: "p4", label: "Wage Plunges", isRed: true },
              ]}
              x={88}
              y={174}
              width={1744}
              height={370}
              startFrame={-24}
              seed={2809}
            />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 572,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(24,27,34,0.96)",
                  border: "2px solid rgba(250,250,247,0.22)",
                  borderTop: "5px solid #FAFAF7",
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.6, color: "rgba(250,250,247,0.82)" }}>
                  BOARDROOM SPREADSHEET ASSUMPTION
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: "#FFFFFF", marginTop: 8 }}>
                  3 CASHIER ROLES CUT = +$98,640/YR
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, color: "rgba(250,250,247,0.84)", marginTop: 8, lineHeight: 1.35 }}>
                  One attendant oversees four to six kiosks while shoppers scan, weigh, and bag every grocery item for $0.
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "rgba(24,27,34,0.96)",
                  border: "2px solid rgba(255,122,115,0.45)",
                  borderTop: "5px solid #FF7A73",
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.6, color: "#FF7A73" }}>
                  THE MISSING LINE ITEM · WHAT COULD GO WRONG?
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 44, fontWeight: 700, color: "#FF7A73", marginTop: 8 }}>
                  UNTRAINED SHOPPERS = 2X SHRINK LEAK
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, color: "rgba(250,250,247,0.84)", marginTop: 8, lineHeight: 1.35 }}>
                  Zero allowance for missed barcodes, mis-keyed produce codes, or overloaded bagging scales on thin 2% margins.
                </div>
              </div>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "UNPAID WORK #1", value: "FREE SCANNING" },
                { label: "UNPAID WORK #2", value: "FREE BAGGING" },
                { label: "SUPERVISION RATIO", value: "1 CLERK / 6 LANES", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_04_cashier_count.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="UNPAID CHECKOUT WORK · WHAT COULD GO WRONG?"
          badgeText="ZERO-WAGE SCANNING"
          badgeSub="Shoppers scan their own milk, weigh their own fruit, and bag their own groceries without earning a dime."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/card_cutout.png"
            label="$0.00 EARNED"
            sublabel="What could go wrong?"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={96}
            seed={2810}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2811}>
            <SafeKicker label="THE HIDDEN FLAW · HANDING RUSHED SHOPPERS THE SCANNER" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              x={740}
              y={192}
              cutoutWidth={440}
              callouts={[
                {
                  fromX: 430,
                  fromY: 718,
                  toX: 748,
                  toY: 488,
                  label: "UNTRAINED HANDS",
                  noteX: 112,
                  noteY: 725,
                  curveOffset: -42,
                  startFrame: 4,
                },
                {
                  fromX: 1375,
                  fromY: 718,
                  toX: 1162,
                  toY: 488,
                  label: "ZERO LOSS FILTER",
                  noteX: 1360,
                  noteY: 725,
                  curveOffset: 42,
                  startFrame: 10,
                },
              ]}
              startFrame={0}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/banana_bunch_cutout.png"
              items={[
                { label: "TRAINED CASHIER", value: "AUDITS EVERY ITEM" },
                { label: "RUSHED SHOPPER", value: "MISSED SCANS & ERRORS", accent: true },
                { label: "GROCERY CUSHION", value: "ONLY ~2% NET MARGIN", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_thesis_question (1510..2055) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2812}>
              <SafeKicker label="THE AUDITOR VERDICT · RAZOR-THIN GROCERY MATH" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="STORE AUDITORS · GROCERY UNIT ECONOMICS REALITY"
                filingMeta="FMI FOOD RETAILING SPEAKS (~2% NET MARGIN) · ECR RETAIL LOSS AUDIT"
                excerptLines={[
                  {
                    text: "Hand untrained, rushed shoppers the barcode scanner inside a razor-thin grocery business, and you open a massive inventory leak.",
                    highlightPhrase: "a massive inventory leak",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "Because food retail runs on pennies per dollar, that leak can wipe out every cent of payroll savings.",
                    highlightPhrase: "wipe out every cent of payroll savings",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="2% margin leaves zero room for leaks!"
                x={140}
                y={196}
                width={1540}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                items={[
                  { label: "GROCERY NET MARGIN", value: "~2 PENNIES / $1" },
                  { label: "INVENTORY LEAK", value: "2X+ HIGHER LOSS", accent: true },
                  { label: "NET OUTCOME", value: "WAGE SAVINGS WIPED", accent: true },
                ]}
                bottom={72}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_05_cashier_hand.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="PENNIES PER DOLLAR · ZERO CUSHION FOR MISSING FOOD"
          badgeText="RAZOR-THIN MARGINS"
          badgeSub="Because food retail runs on ~2% net margins, missing groceries erase every cent of wage savings."
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="GROCERY MARGIN vs. LEAK"
            unitLabel="% OF SALES"
            bars={[
              { label: "Grocery Net Margin (FMI)", value: 2.0, displayValue: "~2.0%" },
              { label: "High-SCO Format Loss (ECR)", value: 4.0, displayValue: "~4.0%", isRed: true },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-8}
            durationFrames={130}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2813}>
            <SafeKicker label="THE $8M POD CROSSOVER · PAYROLL SAVED vs. EXTRA SHRINK" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 184 }}>
              <StagedMarkerLineChart
                title="HOW *FREE LABOR* BECOMES A NET LOSS"
                subtitle="Annual 4-kiosk pod run-rate by lane sales volume ($ Thousands): fixed 3-FTE base wage cut vs. +1.5% extra shrink"
                surface="cream"
                framed={false}
                width={1744}
                height={540}
                maxValue={198}
                series={[
                  {
                    name: "Extra 1.5% Shrink Leak",
                    isRed: true,
                    revealStartFrame: -14,
                    revealDurationFrames: 24,
                    points: [
                      { label: "$4M Pod", value: 60.0, displayValue: "$60K" },
                      { label: "$8M Pod", value: 120.0, displayValue: "$120K" },
                      { label: "$10M Pod", value: 150.0, displayValue: "$150K" },
                      { label: "$12M Pod", value: 180.0, displayValue: "$180K" },
                    ],
                  },
                  {
                    name: "Base Wage Saved (+$98.6K Fixed)",
                    isRed: false,
                    revealStartFrame: 4,
                    revealDurationFrames: 26,
                    points: [
                      { label: "$4M Pod", value: 98.6, displayValue: "" },
                      { label: "$8M Pod", value: 98.6, displayValue: "" },
                      { label: "$10M Pod", value: 98.6, displayValue: "$98.6K" },
                      { label: "$12M Pod", value: 98.6, displayValue: "$98.6K" },
                    ],
                  },
                ]}
                calloutText="AT $8M VOLUME, EXTRA SHRINK ($120K) EXCEEDS WAGE SAVINGS ($98.6K)"
                calloutFrame={16}
                seed={2813}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "BASE PAYROLL SAVED", value: "+$98,640 / YR" },
                { label: "EXTRA 1.5% SHRINK ($8M)", value: "-$120,000 / YR", accent: true },
                { label: "NET POD SWING", value: "-$21,360 / YR", accent: true },
              ]}
              bottom={68}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2814}>
            <SafeKicker label="THE CORE QUESTION · RETAIL'S COSTLIEST MISCALCULATION" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 248 }}>
              <SplitFlapCounterNBE
                label="HOW FREE CUSTOMER LABOR BACKFIRED"
                fromValue="$0 FREE LABOR"
                toValue="2X HIGHER LOSS"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={72}
              />
            </div>
            <ForensicStamp
              topLabel="EPISODE 28 · FORENSIC AUDIT"
              text="COSTLIEST BET"
              subLabel="INSIDE THE SELF-CHECKOUT TRAP"
              startFrame={10}
              x={1020}
              y={248}
              width={810}
              rotationDeg={-3}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "CHAPTER 02 NEXT", value: "THE $98K PAYROLL PITCH" },
                { label: "CHAPTER 03", value: "THE 2% MARGIN TRAP", accent: true },
                { label: "CHAPTER 04", value: "CODE 4011 & HONEST ERROR", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
