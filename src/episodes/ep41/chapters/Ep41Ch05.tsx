import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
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
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { MarketplaceFloatSiphonCard } from "../../../components/nbe/MarketplaceFloatSiphonCard";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { BookingEscrowVaultDiorama } from "../../../components/nbe/BookingEscrowVaultDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp41Chapter,
  sliceSubShots,
} from "./chapterHelpers";

const CH05 = getEp41Chapter("ch05");
const B1 = getBeat(CH05, "b01_diorama_intro"); // 0..499 (499f)
const B2 = getBeat(CH05, "b02_ppe_disappearing_act"); // 499..989 (490f) — SINGLE CONTINUOUS 3D HERO MOUNT (<= 420f)
const B3 = getBeat(CH05, "b03_capex_vs_marriott"); // 989..1462 (473f)
const B4 = getBeat(CH05, "b04_fcf_crown"); // 1462..2121 (659f)

/** Beat 1 (499f): Strictly 1 continuous ThreeCanvas mount (395f <= 420f) + 104f broll_05 tail. */
const DIORAMA_3D_FRAMES = 395;
const B1_BROLL_DUR = B1.durationFrames - DIORAMA_3D_FRAMES; // 104f

/** Beat 2 (490f): B2_BROLL_DUR broll_07 (148f) + sliceSubShots(342f, 135) -> [114, 114, 114]. */
const B2_BROLL_DUR = 148;
const S2 = sliceSubShots({ ...B2, durationFrames: B2.durationFrames - B2_BROLL_DUR }, 135); // [114, 114, 114]

/** Beat 3 (473f): B3_S0 broll_06 (152f, mid-shot overlay swap) + sliceSubShots(321f, 135) -> [107, 107, 107]. */
const B3_BROLL_DUR = 152;
const S3 = sliceSubShots({ ...B3, durationFrames: B3.durationFrames - B3_BROLL_DUR }, 135); // [107, 107, 107]

/** Beat 4 (659f): B4_S0 broll_08 (148f, mid-shot overlay swap) + sliceSubShots(511f, 135) -> [128, 128, 128, 127]. */
const B4_BROLL_DUR = 148;
const S4 = sliceSubShots({ ...B4, durationFrames: B4.durationFrames - B4_BROLL_DUR }, 135); // [128, 128, 128, 127]

/**
 * 4 unique disjoint Ch05 daylight B-roll shots, strictly 1 mount each, 0 overlap with Ch04 or Ch06:
 * B1_TAIL(104, 05_aerial_beach_peninsula) + B2_S0(148, 07_patio_laptop_booking)
 * + B3_S0(152, 06_beachfront_hotel_strip) + B4_S0(148, 08_bright_home_office)
 * = 552f (26.0% of 2121f).
 */
export const brollDurationFrames = 552;

/** Keep DioramaEditorialLayer spidol arrows clear of top-left title plate and center 3D plinth. */
const VAULT_AVOID_RECTS = [
  { x: 44, y: 32, w: 1230, h: 146 },
  { x: 410, y: 205, w: 1100, h: 550 },
];

/** Continuous Beat 1 3D Diorama editorial overlay (localFrame 0..395 — evolving every ~130f). */
const B1_DIORAMA_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: VAULT_AVOID_RECTS,
  notes: [
    {
      badge: "NO STANDALONE PP&E LINE",
      text: "Hosts own all 9M+ homes —\nAirbnb holds 0 hotel towers!",
      x: 74,
      y: 652,
      arrowStartX: 418,
      arrowStartY: 718,
      targetX: 622,
      targetY: 518,
      curveOffset: 34,
      startFrame: -12,
      endFrame: 134,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 368,
      seed: 4151,
    },
    {
      badge: "$107M NET PP&E (0.48%)",
      text: "Buried inside Other Assets —\n$147M of $310M is software!",
      x: 1412,
      y: 336,
      arrowStartX: 1404,
      arrowStartY: 414,
      targetX: 1168,
      targetY: 486,
      curveOffset: -28,
      startFrame: 126,
      endFrame: 266,
      fontSize: 34,
      rotationDeg: 1.2,
      maxWidth: 382,
      seed: 4152,
    },
    {
      badge: "$4.61B FREE CASH FLOW",
      text: "37.7% FCF margin crushes\nMarriott's $2.61B by +77%!",
      x: 74,
      y: 652,
      arrowStartX: 418,
      arrowStartY: 718,
      targetX: 1268,
      targetY: 522,
      curveOffset: 30,
      startFrame: 258,
      endFrame: 400,
      fontSize: 34,
      rotationDeg: -1.2,
      maxWidth: 368,
      seed: 4153,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 615,
      y: 392,
      width: 245,
      height: 145,
      label: "HOSTS OWN HOMES",
      startFrame: 12,
      endFrame: 195,
      seed: 4154,
    },
    {
      kind: "underline",
      x: 1140,
      y: 602,
      width: 270,
      height: 108,
      label: "+77% FCF LEAD",
      startFrame: 185,
      endFrame: 400,
      seed: 4155,
    },
  ],
  stickers: [
    {
      src: "media/ep41/key_lockbox_cutout.png",
      label: "HOST-OWNED HOMES",
      sublabel: "9M+ listings · 0 hotel towers!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 195,
      stickerSize: 156,
      accent: "red",
      seed: 4156,
    },
    {
      src: "media/nbe/server_rack_cutout.png",
      label: "47% INTERNAL SOFTWARE",
      sublabel: "$147M of $310M gross PP&E!",
      position: "top-right",
      startFrame: 176,
      durationFrames: 224,
      stickerSize: 156,
      accent: "ink",
      seed: 4157,
    },
  ],
  miniChart: {
    title: "FY25 NET PP&E ON BOOKS",
    unitLabel: "SEC 10-K ($M)",
    bars: [
      { label: "Expedia (EXPE)", value: 2447, displayValue: "$2.45B" },
      { label: "Marriott (MAR)", value: 1954, displayValue: "$1.95B" },
      { label: "Booking (BKNG)", value: 807, displayValue: "$807M" },
      { label: "Airbnb (0.48% Assets)", value: 107, displayValue: "$107M", isRed: true },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 412,
    width: 462,
  },
  stamp: {
    topLabel: "BALANCE SHEET FORENSICS · FY2025 10-K",
    text: "0 HOTEL TOWERS",
    subLabel: "$107M NET PP&E · 0.48% OF TOTAL ASSETS",
    x: 688,
    y: 862,
    width: 540,
    rotationDeg: -1.3,
    startFrame: 14,
    endFrame: 400,
  },
};

export const Ep41Ch05: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + 16, src: "audio/sfx/sfx_card_slap.wav", volume: 0.19, durationFrames: 16 },
    { frame: B1.startFrame + 138, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.17, durationFrames: 18 },
    { frame: B1.startFrame + DIORAMA_3D_FRAMES + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B2.startFrame + B2_BROLL_DUR + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + S2[1].startFrame + 10, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + B2_BROLL_DUR + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + S3[0].durationFrames + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + B3_BROLL_DUR + S3[0].durationFrames + S3[1].durationFrames + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + B4_BROLL_DUR + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[0].durationFrames + 12, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[0].durationFrames + S4[1].durationFrames + S4[2].durationFrames + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + B4_BROLL_DUR + S4[0].durationFrames + S4[1].durationFrames + S4[2].durationFrames + 18, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3"
        bgmMode="master"
        bgmUnderVoVol={0.28}
        totalFrames={CH05.durationFrames}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_diorama_intro (0..499, 499f) ==================== */}
      {/* STRICTLY 1 CONTINUOUS 3D HERO MOUNT: 395f <= 420f */}
      <Sequence from={B1.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <BookingEscrowVaultDiorama
          width={1920}
          height={1080}
          mode="full_machine"
          title="Zero-Hotel Cash Architecture: Host Homes → $12.22B Peak Float → $4.61B FCF"
          subtitle="ABNB FY25 10-K: $107M Net PP&E (0.48% Assets) & $33M CapEx vs. Marriott $604M CapEx & $2.61B FCF"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B1_DIORAMA_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B1.startFrame + DIORAMA_3D_FRAMES} durationInFrames={B1_BROLL_DUR}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep41/broll/05_aerial_beach_peninsula.mp4"
            mode="fullbleed"
            kicker="CHAPTER 05 · INSIDE THE ZERO-HOTEL CASH MACHINE"
            badgeText="ZERO TOWERS"
            badgeSub="Float interest only explains half of why Airbnb behaves unlike a hotel chain."
            playbackRate={0.86}
            brightness={1.04}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/ep41/key_lockbox_cutout.png"
              label="NO REAL ESTATE ON BOOKS"
              sublabel="9M+ homes · $0 owned hotels!"
              position="top-right"
              stickerSize={156}
              startFrame={-6}
              durationFrames={96}
              seed={4150}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_ppe_disappearing_act (499..989, 490f) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={B2_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/07_patio_laptop_booking.mp4"
          mode="fullbleed"
          kicker="FY2025 FORM 10-K · SOFTWARE TRAFFIC INTO REVENUE"
          badgeText="$91.27B GBV"
          badgeSub="Guests spent $91.27B across 533M nights & seats at a 13.41% take rate."
          playbackRate={0.86}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="FY2025 BOOKING FUNNEL"
            unitLabel="ABNB 10-K"
            bars={[
              { label: "Gross Booking Value (GBV)", value: 91.27, displayValue: "$91.27B" },
              { label: "Airbnb Revenue (13.41% Take)", value: 12.24, displayValue: "$12.24B", isRed: true },
              { label: "Free Cash Flow (37.7% Mgn)", value: 4.61, displayValue: "$4.61B" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={-6}
            durationFrames={86}
          />
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={1130}
            y={236}
            width={650}
            height={298}
            label="ASSET-LIGHT SOFTWARE MODEL"
            color={NBE_COLORS.red}
            startFrame={72}
            durationFrames={84}
            seed={4158}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4151}>
              <SafeKicker label="AIRBNB FY2025 10-K · FROM $91.27B BOOKINGS TO $4.61B FREE CASH FLOW" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 174,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <MarketplaceFloatSiphonCard
                  filingTag="SEC FORM 10-K (FY2025) & Q2 2026 FORM 10-Q · AIRBNB, INC. (ABNB)"
                  pageBadge="ITEM 8 · CASH ENGINE"
                  headline="HOW $91.27B IN GUEST BOOKINGS CONVERT INTO $4.61B FREE CASH FLOW"
                  leftTitle="FY25 BOOKING FLOW"
                  leftSubtitle="533M NIGHTS & SEATS · $171.24 AVG"
                  fareHeaderAmount="$91.27B"
                  bands={[
                    {
                      label: "Host Payouts & Pass-Through Lodging Value",
                      shareText: "86.6%",
                      dollarText: "$79.03B",
                      annualTotalText: "Hosts own the homes, pay roofs, taxes & mortgages",
                      sharePct: 86.6,
                      tone: "neutral",
                    },
                    {
                      label: "Airbnb Marketplace Revenue (13.41% Take Rate)",
                      shareText: "13.41%",
                      dollarText: "$12.24B",
                      annualTotalText: "$33M CapEx (0.27% rev) · $107M Net PP&E (0.48% assets)",
                      sharePct: 13.4,
                      tone: "siphon",
                    },
                    {
                      label: "Audited Free Cash Flow (37.7% of Revenue)",
                      shareText: "37.7% FCF",
                      dollarText: "$4.61B",
                      annualTotalText: "Beats Marriott's $2.61B FCF by +77% with 0 owned hotels",
                      sharePct: 37.7,
                      tone: "profit",
                      underlineDollar: true,
                    },
                  ]}
                  bridgeTopLabel="0.27% CAPEX"
                  bridgeBottomLabel="$33M / YR"
                  rightTitle="ZERO-HOTEL CASH VAULT"
                  rightSubtitle="ASSET-LIGHT BALANCE SHEET"
                  rollforwardRows={[
                    { label: "FY25 Gross Booking Value (GBV)", value: "$91.27B", tone: "muted" },
                    { label: "FY25 Net PP&E ($147M/$310M = Software)", value: "$107M", tone: "red" },
                    { label: "FY25 Capital Expenditures (0.27% Rev)", value: "$33M", tone: "ink" },
                  ]}
                  vaultHeroLabel="FY25 AUDITED FREE CASH FLOW"
                  vaultHeroValue="$4.61B"
                  vaultNextTag="37.7% FCF MARGIN"
                  vaultLiabilityNote="Q2 '26 Peak Customer Float $12.22B · FY25 Share Buybacks $3.79B"
                  stampLabel="0.27% CAPEX"
                  summaryStats={[
                    { label: "NET PP&E SHARE", value: "0.48%", sub: "$107M buried in Other Assets", accent: "red" },
                    { label: "INTERNAL SOFTWARE", value: "$147M", sub: "Nearly half of $310M gross PP&E", accent: "ink" },
                    { label: "FCF VS. MARRIOTT", value: "+77%", sub: "$4.61B vs. MAR $2.61B", accent: "red" },
                  ]}
                  footerCaption="Source: ABNB FY25 Form 10-K (filed Feb 12, 2026) — $12.24B rev, $33M CapEx, $107M Net PP&E, $4.61B FCF."
                  startFrame={-22}
                  stampFrame={8}
                  width={1620}
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4152}>
            <SafeKicker label="THE SOFTWARE ROUTING LOOP · TRAFFIC WITHOUT BRICK & MORTAR" tone="red" />
            <MarkerFlowDiagram
              title="HOW *13.41%* SOFTWARE TAKE TURNS TRAFFIC INTO CASH"
              subtitle="Airbnb routes 533M annual bookings through software while 5.5M+ individual hosts carry the physical real estate"
              layout="horizontal"
              nodes={[
                { id: "gbv", label: "1. $91.27B GBV", sub: "533M nights & seats" },
                { id: "take", label: "2. 13.41% TAKE", sub: "$12.24B FY25 rev", isRed: true },
                { id: "capex", label: "3. $33M CAPEX", sub: "0.27% of revenue" },
                { id: "fcf", label: "4. $4.61B FCF", sub: "37.7% FCF margin", isRed: true },
              ]}
              edges={[
                { from: "gbv", to: "take", label: "SOFTWARE FEE", isRed: true },
                { from: "take", to: "capex", label: "ZERO HOTELS" },
                { from: "capex", to: "fcf", label: "PURE CONVERSION", isRed: true },
                { from: "fcf", to: "gbv", label: "GLOBAL SCALE" },
              ]}
              surface="ink"
              x={88}
              y={168}
              width={1744}
              height={545}
              startFrame={-12}
              seed={4152}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "FY25 GROSS BOOKINGS", value: "$91.27B (+12% YOY)" },
                { label: "IMPLIED TAKE RATE", value: "13.41% ($12.24B REV)", accent: true },
                { label: "UP NEXT: BALANCE SHEET", value: "WHERE IS AIRBNB'S PP&E?", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + B2_BROLL_DUR + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4153}>
              <SafeKicker label="THE DISAPPEARING PP&E LINE · INTERNAL SOFTWARE, NOT CONCRETE" tone="red" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/nbe/server_rack_cutout.png"
                cutoutWidth={370}
                rotationDeg={-3}
                x={200}
                y={204}
                arrowColor={NBE_SURFACES.ink.accentText}
                noteColor="#FAFAF7"
                startFrame={-12}
                callouts={[
                  {
                    fromX: 1090,
                    fromY: 274,
                    toX: 610,
                    toY: 328,
                    label: "NO STANDALONE PP&E LINE",
                    noteX: 1120,
                    noteY: 232,
                    curveOffset: -18,
                    startFrame: -10,
                  },
                  {
                    fromX: 1090,
                    fromY: 462,
                    toX: 620,
                    toY: 466,
                    label: "$147M OF $310M = SOFTWARE",
                    noteX: 1120,
                    noteY: 420,
                    curveOffset: -4,
                    startFrame: -6,
                  },
                  {
                    fromX: 1090,
                    fromY: 644,
                    toX: 605,
                    toY: 590,
                    label: "$107M NET (0.48% ASSETS)",
                    noteX: 1120,
                    noteY: 602,
                    curveOffset: 16,
                    startFrame: -2,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep41/key_lockbox_cutout.png"
                items={[
                  { label: "GROSS PP&E (FY25)", value: "$310M ($147M SOFTWARE)" },
                  { label: "NET PP&E (FY25)", value: "$107M (0.48% OF $22.2B)", accent: true },
                  { label: "BALANCE SHEET LINE", value: "BURIED IN OTHER ASSETS", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 3: b03_capex_vs_marriott (989..1462, 473f) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_BROLL_DUR}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <SplitFootageDesk
            src="media/ep41/broll/06_beachfront_hotel_strip.mp4"
            mode="fullbleed"
            kicker="PEER AUDIT · MARRIOTT FRANCHISE MODEL VS. AIRBNB"
            badgeText="51 OF 9,805"
            badgeSub="Marriott franchises 9,805 hotels (owns/leases 51) — yet still spent $604M CapEx."
            playbackRate={0.86}
            brightness={1.04}
          >
            <BrollStickerPopupNBE
              stickerSrc="media/nbe/property_deed_cutout.png"
              label="MARRIOTT: 9,805 HOTELS"
              sublabel="Owns/leases 51 · $604M CapEx!"
              position="top-right"
              stickerSize={154}
              startFrame={-6}
              durationFrames={88}
              seed={4159}
            />
            <BrollFloatingStatChartNBE
              title="FY25 CAPITAL EXPENDITURES"
              unitLabel="SEC 10-K ($M)"
              bars={[
                { label: "Marriott (MAR)", value: 604, displayValue: "$604M" },
                { label: "Airbnb (ABNB · 0.27% Rev)", value: 33, displayValue: "$33M", isRed: true },
              ]}
              position="top-right"
              tone="paper"
              startFrame={76}
              durationFrames={84}
            />
          </SplitFootageDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={4154}>
              <SafeKicker label="FY2025 FORM 10-K CAPEX COMPARISON · ABNB VS. EXPE, MAR & BKNG" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 170 }}>
                <EditorialBarChart
                  title="FY25 CAPEX: AIRBNB SPENT *18.3× LESS* THAN MARRIOTT"
                  subtitle="Audited FY2025 capital expenditures across major travel & lodging platforms (SEC Form 10-K filings)"
                  rows={[
                    { label: "Expedia Group (EXPE · $14.73B rev)", value: 770, displayValue: "$770M", note: "23.3× Airbnb" },
                    { label: "Marriott Int'l (MAR · 51 owned/leased of 9,805)", value: 604, displayValue: "$604M", note: "18.3× Airbnb" },
                    { label: "Booking Holdings (BKNG · $26.92B rev)", value: 322, displayValue: "$322M", note: "9.8× Airbnb" },
                    { label: "Airbnb (ABNB · $12.24B rev)", value: 33, displayValue: "$33M (0.27%)", isRed: true, note: "Barely visible" },
                  ]}
                  maxValue={860}
                  surface="cream"
                  width={1744}
                  height={585}
                  startFrame={-24}
                  seed={4154}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/property_deed_cutout.png"
                items={[
                  { label: "EXPEDIA CAPEX", value: "$770M (23.3× ABNB)" },
                  { label: "MARRIOTT CAPEX", value: "$604M (18.3× ABNB)" },
                  { label: "AIRBNB CAPEX", value: "$33M (0.27% OF REV)", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={4155}>
            <SafeKicker label="SEC FORM 10-K AUDIT · CASH FLOW & BALANCE SHEET FOOTNOTES" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="AIRBNB, INC. FORM 10-K · FY2025 (FILED FEB 12, 2026)"
              filingMeta="Consolidated Statements of Cash Flows & Balance Sheet Footnotes vs. Marriott FY25 10-K"
              excerptLines={[
                {
                  text: "Purchases of property and equipment totaled just $33 million across FY2025 (0.27% of $12.24B rev), with Net PP&E of $107 million (0.48% of assets).",
                  highlightPhrase: "$33 million",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "By contrast, franchisor Marriott owns or leases only 51 of 9,805 hotels yet spent $604 million on FY25 capital expenditures (18.3× higher).",
                  highlightPhrase: "$604 million",
                  highlightColor: "red",
                  highlightFrame: 26,
                },
              ]}
              marginNote="18.3× lighter CapEx footprint!"
              startFrame={-10}
              x={88}
              y={168}
              width={1184}
              rotationDeg={-0.8}
              seed={4155}
            />

            <div
              style={{
                position: "absolute",
                right: 88,
                top: 186,
                width: 520,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div
                style={{
                  backgroundColor: "#181B22",
                  color: "#FAFAF7",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "24px 26px",
                  boxShadow: "0 18px 36px rgba(0,0,0,0.34)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                  CASH FLOW STATEMENT REALITY
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 8 }}>
                  0.27% OF REVENUE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 600, color: "rgba(250,250,247,0.88)", marginTop: 10, lineHeight: 1.3 }}>
                  Even a franchisor with 51 owned/leased hotels out of 9,805 spends 18.3× more on CapEx than Airbnb.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: "2.5px solid rgba(250,250,247,0.28)",
                  padding: "18px 22px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <Img
                  src={staticFile("media/nbe/server_rack_cutout.png")}
                  style={{ width: 92, height: 76, objectFit: "contain", flexShrink: 0 }}
                />
                <div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, color: NBE_SURFACES.ink.accentText }}>
                    CODE, NOT CONCRETE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 700, color: "#FAFAF7", marginTop: 3 }}>
                    $147M of $310M gross PP&amp;E is internal-use software.
                  </div>
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "AIRBNB CAPEX", value: "$33M (0.27% REV)", accent: true },
                { label: "MARRIOTT CAPEX", value: "$604M (51 OF 9,805)" },
                { label: "CAPEX RATIO", value: "MARRIOTT 18.3× HIGHER", accent: true },
              ]}
              bottom={92}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_BROLL_DUR + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4156}>
            <SafeKicker label="THE CAPITAL INTENSITY GAP · MARRIOTT FRANCHISE VS. AIRBNB SOFTWARE" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="MARRIOTT FY25 CAPEX"
              leftValue={604}
              leftPrefix="$"
              leftSuffix="M"
              leftSub="FRANCHISOR WITH 51 OWNED/LEASED OF 9,805 HOTELS"
              unitCount={60}
              unitShape="box"
              rightEyebrow="AIRBNB FY25 CAPEX"
              rightStat="$33M"
              rightSub="18.3× lighter — barely visible!"
              rightCutoutSrc="media/ep41/key_lockbox_cutout.png"
              startFrame={-12}
              slamFrame={12}
              x={88}
              y={178}
              width={1744}
              height={640}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/property_deed_cutout.png"
              items={[
                { label: "MARRIOTT PP&E", value: "$1.95B NET ($16.2B DEBT)" },
                { label: "AIRBNB PP&E", value: "$107M NET (0.48% ASSETS)", accent: true },
                { label: "NEXT QUESTION", value: "WHO CARRIES THE MORTGAGE?", accent: true },
              ]}
              bottom={88}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_fcf_crown (1462..2121, 659f) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={B4_BROLL_DUR}>
        <SplitFootageDesk
          src="media/ep41/broll/08_bright_home_office.mp4"
          mode="fullbleed"
          kicker="WHO OWNS THE REAL ESTATE? · 5.5M+ INDIVIDUAL HOSTS"
          badgeText="HOSTS PAY ROOFS"
          badgeSub="Hosts carry the house, roof, property taxes, and mortgage — Airbnb routes keys."
          playbackRate={0.86}
          brightness={1.02}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/house_key_cutout.png"
            label="5.5M+ HOSTS · 9M+ LISTINGS"
            sublabel="Hosts fund every brick & roof!"
            position="top-right"
            stickerSize={154}
            startFrame={-6}
            durationFrames={86}
            seed={4160}
          />
          <BrollRedMarkerSpotNBE
            kind="underline"
            x={1080}
            y={286}
            width={710}
            height={110}
            label="AIRBNB ROUTES KEYS, CODE & PAYMENTS"
            color={NBE_COLORS.red}
            startFrame={72}
            durationFrames={84}
            seed={4161}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={4157}>
              <SafeKicker label="THE BALANCE-SHEET SPLIT · PHYSICAL RISK VS. DIGITAL SCALE" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 36,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: "2.5px solid rgba(250,250,247,0.28)",
                    borderTop: "8px solid rgba(250,250,247,0.72)",
                    padding: "28px 34px",
                    minHeight: 386,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: "rgba(250,250,247,0.72)", letterSpacing: 1.5 }}>
                      INDIVIDUAL HOST BALANCE SHEET (5.5M+ HOSTS)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: "#FAFAF7", lineHeight: 0.98, marginTop: 10 }}>
                      BRICKS, ROOFS &amp; DEBT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.86)", lineHeight: 1.34, marginTop: 14 }}>
                      Every homeowner buys the property, replaces the roof, pays local property taxes, and carries the monthly mortgage.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FAFAF7", borderTop: "1.5px dashed rgba(250,250,247,0.24)", paddingTop: 12 }}>
                    9M+ LISTINGS ACROSS 220+ COUNTRIES
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#181B22",
                    border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                    borderTop: `8px solid ${NBE_SURFACES.ink.accentText}`,
                    padding: "28px 34px",
                    minHeight: 386,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_SURFACES.ink.accentText, letterSpacing: 1.5 }}>
                      AIRBNB SOFTWARE &amp; ESCROW LAYER (~8,200 STAFF)
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 60, fontWeight: 800, color: NBE_SURFACES.ink.accentText, lineHeight: 0.98, marginTop: 10 }}>
                      KEYS, CODE &amp; FLOAT
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 600, color: "rgba(250,250,247,0.90)", lineHeight: 1.34, marginTop: 14 }}>
                      Airbnb routes demand, payments, and calendar timing at global scale — keeping 13.41% of bookings with $33M CapEx.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: NBE_SURFACES.ink.accentText, borderTop: "1.5px dashed rgba(255,122,115,0.36)", paddingTop: 12 }}>
                    37.7% FREE CASH FLOW MARGIN ($4.61B)
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/ep41/key_lockbox_cutout.png"
                tag="GLOBAL SCALE WITHOUT HOTEL REAL ESTATE"
                caption="Offloading physical real estate onto 5.5M+ hosts lets Airbnb convert 37.7 cents of every revenue dollar into FCF."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/nbe/house_key_cutout.png"
                items={[
                  { label: "HOSTS CARRY", value: "MORTGAGE, ROOF & TAXES" },
                  { label: "AIRBNB ROUTES", value: "SOFTWARE, KEYS & FLOAT", accent: true },
                  { label: "HEADCOUNT", value: "~8,200 CORE STAFF", accent: true },
                ]}
                bottom={92}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4158}>
            <SafeKicker label="FY2025 FREE CASH FLOW SCOREBOARD · ABNB VS. EXPE & MAR" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 170 }}>
              <EditorialBarChart
                title="ANNUAL FREE CASH FLOW: AIRBNB BEATS MARRIOTT BY *+77%*"
                subtitle="FY2025 audited Free Cash Flow (SEC Form 10-K): Airbnb generated $4.61B without owning a single hotel room"
                rows={[
                  { label: "Airbnb (ABNB · 0 hotels · 37.7% FCF margin)", value: 4.61, displayValue: "$4.61B", isRed: true, note: "+77% vs. Marriott" },
                  { label: "Expedia Group (EXPE · $770M CapEx)", value: 3.11, displayValue: "$3.11B", note: "21.1% FCF margin" },
                  { label: "Marriott Int'l (MAR · 9,805 hotels, 51 owned/leased)", value: 2.61, displayValue: "$2.61B", note: "$604M CapEx · $16.2B debt" },
                ]}
                maxValue={5.2}
                surface="cream"
                width={1744}
                height={585}
                startFrame={-24}
                seed={4158}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/cash_brick_cutout.png"
              items={[
                { label: "AIRBNB FY25 FCF", value: "$4.61B (37.7% MARGIN)", accent: true },
                { label: "MARRIOTT FY25 FCF", value: "$2.61B (9,805 HOTELS)" },
                { label: "CASH ADVANTAGE", value: "+77% WITH ZERO ROOMS", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={4159}>
            <SafeKicker label="FY2025 CASH CONVERSION · $12.24B REVENUE → $4.61B FREE CASH FLOW" tone="red" />
            <MarkerSplitBar
              title="*37.7%* OF AIRBNB'S $12.24B REVENUE BECAME FREE CASH FLOW"
              subtitle="Airbnb FY2025 Form 10-K: Minimal $33M CapEx plus upfront booking timing produced $4.61B FCF"
              segments={[
                { label: "FY25 Free Cash Flow ($4.61B · 37.7%)", value: 37.7, displayValue: "37.7% FCF", isRed: true },
                { label: "Ops, Tech, Support & Taxes ($7.63B · 62.3%)", value: 62.3, displayValue: "62.3% OPS" },
              ]}
              surface="cream"
              x={88}
              y={174}
              width={1744}
              height={310}
              startFrame={-12}
              seed={4159}
            />

            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 506,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
              }}
            >
              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.ink}`,
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.muted, letterSpacing: 1.5 }}>
                  CAPITAL REINVESTMENT (FY25)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.0, marginTop: 6 }}>
                  $33M CAPEX (0.27%)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                  Software infrastructure requires pennies of CapEx compared to brick-and-mortar lodging peers.
                </div>
              </div>

              <div
                style={{
                  backgroundColor: NBE_COLORS.receipt,
                  border: `3px solid ${NBE_COLORS.ink}`,
                  borderTop: `8px solid ${NBE_COLORS.red}`,
                  padding: "22px 28px",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 800, color: NBE_COLORS.red, letterSpacing: 1.5 }}>
                  FREE CASH FLOW CROWN (FY25)
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 48, fontWeight: 800, color: NBE_COLORS.red, lineHeight: 1.0, marginTop: 6 }}>
                  $4.61B (+77% VS. MAR)
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 19, fontWeight: 600, color: NBE_COLORS.inkSoft, marginTop: 8, lineHeight: 1.28 }}>
                  Surpassed Marriott&apos;s $2.61B free cash flow by 77% — funding $3.79B in FY25 buybacks.
                </div>
              </div>
            </div>

            <LowerLedgerAnchor
              cutoutSrc="media/ep41/key_lockbox_cutout.png"
              items={[
                { label: "FY25 REVENUE", value: "$12.24B (13.41% TAKE)" },
                { label: "FY25 FREE CASH FLOW", value: "$4.61B (37.7% MARGIN)", accent: true },
                { label: "FY25 BUYBACKS", value: "$3.79B FUNDED BY FCF", accent: true },
              ]}
              bottom={92}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + B4_BROLL_DUR + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={4160}>
              <SafeKicker label="CHAPTER 05 TURN · WHEN AIRBNB SQUEEZED ITS OWN FLOAT VAULT" tone="ink" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 196,
                  display: "grid",
                  gridTemplateColumns: "510px 1fr",
                  gap: 36,
                  alignItems: "stretch",
                }}
              >
                <HeroMetricCard
                  tag="FY25 FREE CASH FLOW"
                  sub="+77% vs. Marriott ($2.61B)!"
                  accent="ink"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                    $4.61B
                  </RedPenWrap>
                </HeroMetricCard>

                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3px solid ${NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${NBE_COLORS.ink}`,
                    padding: "30px 36px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 14,
                    boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                    THE SURPRISE 2025–2026 SNAG
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 44, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.12 }}>
                    Even a $4.61B zero-hotel cash machine hits real limits when rates fall and checkout rules change.
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 22, fontWeight: 600, color: NBE_COLORS.inkSoft, lineHeight: 1.32 }}>
                    Up next: strict safeguarding rules, central bank rate gravity, $0-upfront bookings, and $2.5B in new senior notes.
                  </div>
                </div>
              </div>

              <CutoutSpecimenStrip
                src="media/nbe/vault_clamp_cutout.png"
                tag="NEXT IN CHAPTER 06 · WHERE THE FLOAT ENGINE HITS ITS LIMITS"
                caption="Airbnb's own Reserve Now, Pay Later rollout accelerated bookings — while directly compressing unearned-fee float."
                left={88}
                bottom={246}
                width={1744}
              />

              <LowerLedgerAnchor
                cutoutSrc="media/ep41/booking_calendar_cutout.png"
                items={[
                  { label: "ASSET-LIGHT CROWN", value: "$4.61B FCF · $33M CAPEX" },
                  { label: "SURPRISE SNAG", value: "$0-UPFRONT RNPL CHECKOUT", accent: true },
                  { label: "CHAPTER 06", value: "LIMITS OF THE FLOAT →", accent: true },
                ]}
                bottom={92}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
