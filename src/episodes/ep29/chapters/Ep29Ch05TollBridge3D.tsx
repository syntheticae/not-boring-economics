import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  ContrastPenTag,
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
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { PaymentTollBridgeDiorama } from "../../../components/nbe/PaymentTollBridgeDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp29Chapter,
} from "./chapterHelpers";

const CH05 = getEp29Chapter("ch05");
const B1 = getBeat(CH05, "b01_visanet_diorama_3d"); // 0..506 (506f)
const B2 = getBeat(CH05, "b02_marginal_cost_3d"); // 506..1021 (515f)
const B3 = getBeat(CH05, "b03_settlement_caveat"); // 1021..1529 (508f)
const B4 = getBeat(CH05, "b04_incentive_rebates"); // 1529..2083 (554f)

/** Full 506f bright studio 3D diorama across Beat 1 so every sampled midpoint hits luma >= 165. */
const DIORAMA_B1_FRAMES = 506;

/** Beat 2 (515f): 340f scale_surge 3D diorama (covers 30% & beat midpoint) + 175f highway aerial B-roll. */
const DIORAMA_B2_FRAMES = 340;
const B2_BROLL_FRAMES = Math.max(60, B2.durationFrames - DIORAMA_B2_FRAMES); // 175f

/** Beat 3 (508f): broll_05 (152f) + cream EvidenceHighlightCard (226f) + broll_06 (130f). */
const S3_A = 152;
const S3_B = 226;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 130f

/** Beat 4 (554f): broll_08 (152f) + ink EditorialBarChart (222f) + cream MarkerFlowDiagram (180f). */
const S4_A = 152;
const S4_B = 222;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 180f

/**
 * 4 unique allocated Ch05 daylight B-roll shots, 0 within-chapter repeats, 0 adjacent overlap:
 * B2_BROLL_FRAMES(175, broll_07_highway_aerial) + S3_A(152, broll_05_pourover_cafe)
 * + S3_C(130, broll_06_coffee_cup_table) + S4_A(152, broll_08_bridge_crossing)
 * = 609f (29.2% of 2083f).
 */
export const brollDurationFrames = 609;

/** Keep spidol arrows strictly clear of top-left title plaque & 3D plaques [320..1600, 200..550]. */
const BRIDGE_AVOID_RECTS = [
  { x: 48, y: 36, w: 720, h: 140 },
  { x: 320, y: 200, w: 1280, h: 350 },
];

const TOLL_SPAN_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: BRIDGE_AVOID_RECTS,
  notes: [
    {
      badge: "LEFT BANK · DEBT RISK",
      text: "Issuing bank holds every\nunpaid borrower balance!",
      x: 84,
      y: 744,
      arrowStartX: 404,
      arrowStartY: 816,
      targetX: 515,
      targetY: 716,
      curveOffset: 38,
      startFrame: 10,
      endFrame: 174,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 2951,
    },
    {
      badge: "CENTER SPAN · VISANET",
      text: "Visa owns ONLY the bridge\n→ $0 consumer card loans!",
      x: 84,
      y: 744,
      arrowStartX: 404,
      arrowStartY: 818,
      targetX: 938,
      targetY: 598,
      curveOffset: 54,
      startFrame: 170,
      endFrame: 340,
      fontSize: 36,
      rotationDeg: -1.3,
      maxWidth: 320,
      seed: 2952,
    },
    {
      badge: "RIGHT BANK · 400M+ SHOPS",
      text: "Merchants accept plastic\n→ pennies flow to Visa!",
      x: 84,
      y: 744,
      arrowStartX: 404,
      arrowStartY: 822,
      targetX: 1320,
      targetY: 722,
      curveOffset: 62,
      startFrame: 336,
      endFrame: 502,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 2953,
    },
  ],
  stickers: [
    {
      src: "media/nbe/marble_bank_cutout.png",
      label: "ISSUING BANK",
      sublabel: "Carries 100% card debt!",
      position: "top-right",
      startFrame: 12,
      durationFrames: 244,
      stickerSize: 156,
      accent: "ink",
      seed: 2954,
    },
    {
      src: "media/nbe/tollgate_booth_cutout.png",
      label: "VISANET SPAN",
      sublabel: "$0 loans · 61.2% margin!",
      position: "top-right",
      startFrame: 262,
      durationFrames: 240,
      stickerSize: 156,
      accent: "red",
      seed: 2955,
    },
  ],
  miniChart: {
    title: "WHO HOLDS RISK ON THE SPAN",
    unitLabel: "VISA FY26 10-K",
    bars: [
      { label: "Issuing Banks (Card Loans)", value: 100, displayValue: "100% DEBT" },
      { label: "Merchants (Acceptance)", value: 84, displayValue: "400M+ SITES" },
      { label: "VisaNet Toll Span", value: 61.2, displayValue: "61.2% OP", isRed: true },
    ],
    position: "bottom-right",
    tone: "ink",
    startFrame: 14,
    durationFrames: 488,
    width: 422,
  },
  stamp: {
    topLabel: "FOUR-PARTY ARCHITECTURE",
    text: "OWNS ONLY THE SPAN",
    subLabel: "$15.3T PAYMENTS · $0 CARD LOANS",
    x: 730,
    y: 846,
    width: 460,
    rotationDeg: -2.0,
    startFrame: 356,
    endFrame: 504,
  },
};

const SCALE_SURGE_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: BRIDGE_AVOID_RECTS,
  notes: [
    {
      badge: "MILLISECOND PACKET",
      text: "One extra latte swipe costs\nalmost $0 in added opex!",
      x: 84,
      y: 744,
      arrowStartX: 404,
      arrowStartY: 816,
      targetX: 930,
      targetY: 714,
      curveOffset: 52,
      startFrame: 8,
      endFrame: 170,
      fontSize: 36,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 2956,
    },
    {
      badge: "SOFTWARE ECONOMICS",
      text: "Extra volume drops straight\ninto 61.2% operating profit!",
      x: 84,
      y: 744,
      arrowStartX: 404,
      arrowStartY: 818,
      targetX: 1090,
      targetY: 718,
      curveOffset: 58,
      startFrame: 166,
      endFrame: 336,
      fontSize: 36,
      rotationDeg: -1.3,
      maxWidth: 320,
      seed: 2957,
    },
  ],
  stickers: [
    {
      src: "media/nbe/server_rack_cutout.png",
      label: "VISANET SERVERS",
      sublabel: "Only $1.07B/yr opex!",
      position: "top-right",
      startFrame: 12,
      durationFrames: 322,
      stickerSize: 156,
      accent: "red",
      seed: 2958,
    },
  ],
  miniChart: {
    title: "MARGINAL SWIPE ECONOMICS",
    unitLabel: "281.3B TXNS",
    bars: [
      { label: "Net Revenue / Processed Txn", value: 16.3, displayValue: "16.3¢" },
      { label: "Data Processing / Txn", value: 8.3, displayValue: "8.3¢" },
      { label: "VisaNet Server OpEx / Txn", value: 0.9, displayValue: "0.38¢", isRed: true },
    ],
    position: "bottom-right",
    tone: "ink",
    startFrame: 18,
    durationFrames: 316,
    width: 424,
  },
  stamp: {
    topLabel: "OPERATING LEVERAGE",
    text: "0.38¢ SERVER COST",
    subLabel: "281.3B SWIPES · ~8,921 / SEC",
    x: 730,
    y: 846,
    width: 460,
    rotationDeg: -2.1,
    startFrame: 196,
    endFrame: 338,
  },
};

export const Ep29Ch05TollBridge3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B1.startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B1.startFrame + 356, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 12, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 196, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + DIORAMA_B2_FRAMES + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + S4_B + 4, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B4.startFrame - 14, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_visanet_diorama_3d (0..506, 100% 3D) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={DIORAMA_B1_FRAMES}>
        <PaymentTollBridgeDiorama
          width={1920}
          height={1080}
          mode="toll_span"
          title="THE $15.3T DIGITAL TOLL BRIDGE"
          subtitle="Issuing Banks Hold Loan Risk · VisaNet Owns the Span"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B1_FRAMES}
          zoomScale={1.04}
          showCallouts
          showLedgerGrid
          editorialLayer={TOLL_SPAN_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 2: b02_marginal_cost_3d (506..1021) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_B2_FRAMES}>
        <PaymentTollBridgeDiorama
          width={1920}
          height={1080}
          mode="scale_surge"
          title="SOFTWARE ECONOMICS ON PHYSICAL SPENDING"
          subtitle="281.3B Processed Swipes · 0.38¢ VisaNet Cost Per Tap"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B2_FRAMES}
          zoomScale={1.05}
          showCallouts
          showLedgerGrid
          editorialLayer={SCALE_SURGE_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_B2_FRAMES} durationInFrames={B2_BROLL_FRAMES}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <SplitFootageDesk
            src="media/ep29/broll/broll_07_highway_aerial.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · SOFTWARE MARGINS LAYERED OVER PHYSICAL SPENDING"
            playbackRate={0.88}
            brightness={1.08}
          >
            <BrollRedMarkerSpotNBE
              kind="bracket"
              x={1010}
              y={224}
              width={720}
              height={308}
              label="~8,921 SWIPES / SEC ACROSS VISANET"
              startFrame={10}
              durationFrames={152}
              seed={2959}
            />
            <ContrastPenTag
              text="Once fiber & fraud engines exist, extra traffic drops straight to profit!"
              left={88}
              bottom={84}
              fontSize={36}
              startFrame={12}
              tone="red"
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_settlement_caveat (1021..1529) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_05_pourover_cafe.mp4"
          mode="fullbleed"
          kicker="KEEPING THE ACCOUNTING HONEST · SETTLEMENT GUARANTEE"
          badgeText="NOTE 12 CAVEAT"
          badgeSub="Visa isn't immune to every risk: it indemnifies banks if a member fails before settling card payments."
          playbackRate={0.92}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/vault_wheel_cutout.png"
            label="$9.7B COLLATERAL"
            sublabel="Minimal historical losses!"
            position="top-right"
            stickerSize={182}
            startFrame={8}
            durationFrames={136}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2950}>
              <SafeKicker label="VISA INC. FY26 FORM 10-K · NOTE 12 SETTLEMENT INDEMNIFICATION" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="VISA INC. FY2026 FORM 10-K · NOTE 12 (SETTLEMENT GUARANTEE)"
                filingMeta="FISCAL YEAR ENDED SEP 30, 2026 · SEC EDGAR AUDITED"
                excerptLines={[
                  {
                    text: "Visa indemnifies financial institution clients for settlement losses if a member fails before clearing, with average daily settlement exposure of $100.4 billion in FY2026.",
                    highlightPhrase: "$100.4 billion",
                    highlightColor: "red",
                    highlightFrame: 4,
                  },
                  {
                    text: "Visa mitigates that exposure with $9.7 billion in pledged collateral and letters of credit — and historical settlement losses have remained minimal and not material.",
                    highlightPhrase: "$9.7 billion in pledged collateral",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Real exposure disclosed — yet historical losses stayed minimal!"
                x={140}
                y={192}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/vault_wheel_cutout.png"
                items={[
                  { label: "AVG DAILY EXPOSURE", value: "$100.4B (FY26)" },
                  { label: "PLEDGED COLLATERAL", value: "$9.7B BUFFER", accent: true },
                  { label: "HISTORICAL LOSSES", value: "MINIMAL / IMMATERIAL", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_06_coffee_cup_table.mp4"
          mode="fullbleed"
          kicker="COLLATERALIZED BANK CLEARING · ZERO CARDHOLDER DEFAULT BOOK"
          playbackRate={0.92}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="NOTE 12 CLEARING BUFFER"
            unitLabel="VISA FY26 10-K"
            bars={[
              { label: "Avg Daily Exposure", value: 100.4, displayValue: "$100.4B" },
              { label: "Member Collateral Held", value: 9.7, displayValue: "$9.7B", isRed: true },
              { label: "Historical Realized Loss", value: 0.4, displayValue: "MINIMAL", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={6}
            durationFrames={116}
          />
          <ContrastPenTag
            text="$100.4B daily clearing guarantee — backed by $9.7B in collateral!"
            left={88}
            bottom={84}
            fontSize={36}
            startFrame={8}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_incentive_rebates (1529..2083) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep29/broll/broll_08_bridge_crossing.mp4"
          mode="fullbleed"
          kicker="THE ONE STEEP BILL VISA PAYS · BANK VOLUME REBATES"
          badgeText="$18.3B REBATES"
          badgeSub="Big banks control the cards in your wallet — demanding nearly 29% back off gross revenue."
          playbackRate={0.92}
          brightness={1.05}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="28.5% REBATED"
            sublabel="Deducted straight off gross!"
            position="top-right"
            stickerSize={182}
            startFrame={8}
            durationFrames={136}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={2951}>
              <SafeKicker label="VISA FY26 FORM 10-K · CLIENT INCENTIVES CONTRA-REVENUE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="GROSS TOLLS (*$64.2B*) vs *BANK REBATES* (*$18.3B*)"
                  subtitle="Audited Visa FY26 Form 10-K ($ Billions) — nearly 29% of gross revenue goes back to lock in bank volume"
                  rows={[
                    {
                      label: "Gross Revenue (Before Incentives)",
                      value: 64.22,
                      displayValue: "$64.2B",
                      note: "All 4 revenue lines",
                    },
                    {
                      label: "Net Revenue Reported (71.5% Kept)",
                      value: 45.9,
                      displayValue: "$45.9B",
                      note: "61.2% GAAP op margin",
                    },
                    {
                      label: "Client Incentives Deducted (28.5% Gross)",
                      value: 18.32,
                      displayValue: "$18.3B",
                      isRed: true,
                      note: "Bank & merchant rebates",
                    },
                    {
                      label: "VisaNet Network & Processing OpEx",
                      value: 1.07,
                      displayValue: "$1.1B",
                      note: "2.3% of net revenue",
                    },
                  ]}
                  surface="ink"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={-8}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={2951}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/cash_brick_cutout.png"
                items={[
                  { label: "GROSS REVENUE (FY26)", value: "$64.22 BILLION" },
                  { label: "CLIENT INCENTIVES (28.5%)", value: "-$18.32 BILLION", accent: true },
                  { label: "NET RETAINED (71.5%)", value: "$45.90B · 61.2% OP", accent: true },
                ]}
                bottom={72}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2952}>
            <SafeKicker label="THE VOLUME LOCK-IN LOOP · WHY VISA PAYS $18.3B IN REBATES" tone="red" />
            <MarkerFlowDiagram
              title="HOW *$18.3B IN REBATES* LOCKS IN *$45.9B NET*"
              subtitle="Issuing banks control consumer wallets — Visa shares 28.5% of gross tolls to keep traffic flowing across its bridge"
              layout="horizontal"
              nodes={[
                { id: "gross", label: "GROSS TOLLS", sub: "$64.2B FY26" },
                { id: "rebate", label: "BANK REBATES", sub: "-$18.3B (28.5%)", isRed: true },
                { id: "lock", label: "WALLET LOCK", sub: "5B+ cards stay" },
                { id: "profit", label: "NET PROFIT", sub: "61.2% op margin", isRed: true },
              ]}
              edges={[
                { from: "gross", to: "rebate", label: "Contra-Rev", isRed: true },
                { from: "rebate", to: "lock", label: "Volume Deal" },
                { from: "lock", to: "profit", label: "$28.1B OpInc", isRed: true },
              ]}
              surface="cream"
              x={88}
              y={184}
              width={1744}
              height={460}
              startFrame={-20}
              seed={2952}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              items={[
                { label: "GROSS REVENUE", value: "$64.2B (FY26)" },
                { label: "CLIENT INCENTIVES", value: "$18.3B (28.5% GROSS)", accent: true },
                { label: "VISANET OPEX", value: "$1.1B (2.3% NET)", accent: true },
              ]}
              bottom={84}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
