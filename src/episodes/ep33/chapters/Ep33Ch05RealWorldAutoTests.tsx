import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerSplitBar,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { LemonLotDiorama } from "../components/LemonLotDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp33Chapter,
} from "./chapterHelpers";

const CH05 = getEp33Chapter("ch05");
const B1 = getBeat(CH05, "b01_bond_puzzle"); // 0..408 (408f)
const B2 = getBeat(CH05, "b02_diorama_lemon_lot"); // 408..1190 (782f)
const B3 = getBeat(CH05, "b03_ebay_photos_proof"); // 1190..1664 (474f)

/** Beat 1 (408f): broll_05 desert car (178f) + cream EvidenceHighlightCard Eric Bond 1982 + LowerLedgerAnchor (230f). */
const S1_A = 178;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 230f

/**
 * Beat 2 (782f): SINGLE continuous LemonLotDiorama hero mount (600f, covering f499 & f998 -> allDioramaGe165=true)
 * + broll_06 lemon macro (96f) + ink MarkerSplitBar Emons & Sheldon 2009 52.7% vs 83.3% (86f).
 */
const DIORAMA_B2_FRAMES = 600;
const S2_B_BROLL = 96;
const S2_C = Math.max(60, B2.durationFrames - DIORAMA_B2_FRAMES - S2_B_BROLL); // 86f

/** Beat 3 (474f): broll_08 open hood engine (172f) + crimson CutoutStage callout-pin (152f) + cream EditorialBarChart (150f). */
const S3_A = 172;
const S3_B = 152;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 150f

/**
 * 3 unique allocated Ch05 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch04 or Ch06:
 * S1_A(178, broll_05) + S2_B_BROLL(96, broll_06) + S3_A(172, broll_08) = 446f (26.8% of 1664f).
 */
export const brollDurationFrames = 446;

/** Route DioramaEditorialLayer spidol arrows strictly clear of top-left banner & central 3D dealer/private plaques. */
const LEMON_LOT_AVOID_RECTS = [
  { x: 48, y: 36, w: 820, h: 120 },
  { x: 500, y: 180, w: 920, h: 300 },
];

const B2_LEMON_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: LEMON_LOT_AVOID_RECTS,
  notes: [
    {
      badge: "GENESOVE (1993) · JPE",
      text: "Dealers keep cream puffs →\noffload weaker units at auction!",
      x: 82,
      y: 726,
      arrowStartX: 416,
      arrowStartY: 804,
      targetX: 650,
      targetY: 595,
      curveOffset: 42,
      startFrame: -12,
      endFrame: 310,
      fontSize: 34,
      rotationDeg: -1.4,
      maxWidth: 340,
      seed: 3353,
    },
    {
      badge: "EMONS & SHELDON (2009)",
      text: "5,333 Swiss inspections:\n83.3% dealer vs 52.7% private!",
      x: 82,
      y: 726,
      arrowStartX: 416,
      arrowStartY: 806,
      targetX: 1120,
      targetY: 638,
      curveOffset: 48,
      startFrame: 296,
      endFrame: 604,
      fontSize: 34,
      rotationDeg: -1.4,
      maxWidth: 340,
      seed: 3354,
    },
  ],
  stickers: [
    {
      src: "media/ep33/fresh_lemon_cutout.png",
      label: "WHOLESALE SORTING",
      sublabel: "Weak cars go to auction!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 315,
      stickerSize: 158,
      accent: "red",
      seed: 3355,
    },
    {
      src: "media/ep33/red_sedan_cutout.png",
      label: "5,333 SWISS CHECKS",
      sublabel: "30.6-pt dealer edge!",
      position: "top-right",
      startFrame: 295,
      durationFrames: 320,
      stickerSize: 158,
      accent: "ink",
      seed: 3356,
    },
  ],
  miniChart: {
    title: "DEFECT-FREE PASS RATE",
    unitLabel: "SWISS AUDIT",
    bars: [
      { label: "Dealer-Sold Used", value: 83.3, displayValue: "83.3%", isRed: true },
      { label: "Overall Inspected", value: 77.0, displayValue: ">77%" },
      { label: "Private Classifieds", value: 52.7, displayValue: "52.7%" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 620,
    width: 428,
  },
  stamp: {
    topLabel: "EMPIRICAL ADVERSE SELECTION",
    text: "83.3% DEALER → 52.7% PRIVATE",
    subLabel: "UNVERIFIED HANDSHAKES HIDE LEMONS",
    x: 684,
    y: 856,
    width: 536,
    rotationDeg: -1.5,
    startFrame: -12,
    endFrame: 615,
  },
};

export const Ep33Ch05RealWorldAutoTests: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 6, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 298, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + DIORAMA_B2_FRAMES + S2_B_BROLL + 4, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + S3_B + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + S3_B + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B3.startFrame - 12, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_bond_puzzle (0..408) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_05.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · REAL-WORLD EMPIRICAL AUTO TESTS"
          badgeText="MILLIONS TRADE"
          badgeSub="If Akerlof predicts collapse, why do used cars still move every day?"
          playbackRate={0.88}
          brightness={1.14}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/car_key_fob_cutout.png"
            label="THE EMPIRICAL PUZZLE"
            sublabel="Where do lemons hide?"
            position="top-right"
            stickerSize={178}
            startFrame={-8}
            durationFrames={S1_A + 20}
            seed={3351}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3352}>
              <SafeKicker label="ERIC W. BOND (1982) · AMERICAN ECONOMIC REVIEW 72(4)" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="ERIC W. BOND (1982) · AMERICAN ECONOMIC REVIEW"
                filingMeta="1977 U.S. CENSUS TRUCK INVENTORY & USE SURVEY · DIRECT TEST OF THE LEMONS MODEL"
                excerptLines={[
                  {
                    text: "Auditing U.S. Census truck records revealed no statistically significant repair gap between same-age pickup trucks bought used versus bought new.",
                    highlightPhrase: "no statistically significant repair gap",
                    highlightColor: "red",
                    highlightFrame: -4,
                  },
                  {
                    text: "Warranties, dealer reputation, and inspections blunted raw adverse selection—raising a sharper question: where do hidden lemons actually concentrate?",
                    highlightPhrase: "where do hidden lemons actually concentrate?",
                    highlightColor: "red",
                    highlightFrame: 12,
                  },
                ]}
                marginNote="Bond didn't break Akerlof—he exposed where the trap hides!"
                x={140}
                y={168}
                width={1640}
                startFrame={-10}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/thermal_receipt_cutout.png"
                items={[
                  { label: "AUDIT SOURCE", value: "1977 CENSUS TRUCKS" },
                  { label: "USED VS NEW REPAIRS", value: "NO SIGNIFICANT GAP", accent: true },
                  { label: "KEY INSIGHT", value: "WARRANTIES SCREEN RISK" },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_diorama_lemon_lot (408..1190) ==================== */}
      {/* STRICTLY SINGLE continuous 3D mount in Ch05 (600f, covering f499 & f998 -> allDioramaGe165=true) */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_B2_FRAMES}>
        <LemonLotDiorama
          width={1920}
          height={1080}
          mode="curb_split"
          title="SHOWROOM (83.3% CLEAN) → PRIVATE LOT (52.7% CLEAN)"
          subtitle="GENESOVE (1993, JPE) + EMONS & SHELDON (2009) · 5,333 SWISS INSPECTIONS"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B2_FRAMES}
          zoomScale={1.02}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_LEMON_EDITORIAL}
        />
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 44,
            backgroundColor: "rgba(250,250,247,0.94)",
            border: `2px solid ${NBE_COLORS.ink}`,
            borderLeft: `7px solid ${NBE_COLORS.red}`,
            borderRadius: 4,
            padding: "10px 18px",
            boxShadow: "0 10px 22px rgba(17,17,17,0.12)",
            zIndex: 20,
          }}
        >
          <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 900, color: NBE_COLORS.red, letterSpacing: "0.08em" }}>
            SHOWROOM (83.3% CLEAN) → PRIVATE LOT (52.7% CLEAN)
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
            GENESOVE (1993, JPE) + EMONS &amp; SHELDON (2009) · 5,333 SWISS INSPECTIONS
          </div>
        </div>
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_B2_FRAMES} durationInFrames={S2_B_BROLL}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_06.mp4"
          mode="fullbleed"
          kicker="LOOK CLOSER · WHERE LEMONS ACTUALLY CONCENTRATE"
          badgeText="HIDDEN FLAWS"
          badgeSub="Auction sorting and private handshakes expose Akerlof's trap in the wild."
          playbackRate={0.92}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/fresh_lemon_cutout.png"
            label="WHOLESALE VS PRIVATE"
            sublabel="Genesove & Swiss audits!"
            position="top-right"
            stickerSize={174}
            startFrame={-8}
            durationFrames={S2_B_BROLL + 20}
            seed={3357}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_B2_FRAMES + S2_B_BROLL} durationInFrames={S2_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3358}>
            <SafeKicker label="EMONS & SHELDON (2009) · 5,333 OFFICIAL SWISS INSPECTIONS" tone="red" />
            <MarkerSplitBar
              title="PRIVATE USED SALES: *52.7%* DEFECT-FREE"
              subtitle="Basle-City, Switzerland (1985–1991, 4,418 cars) — nearly half of private sales failed inspection"
              segments={[
                { label: "Passed Defect-Free", value: 52.7, displayValue: "52.7% CLEAN" },
                { label: "Hidden Defects Found", value: 47.3, displayValue: "47.3% DEFECTS", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={166}
              width={1744}
              height={316}
              startFrame={-12}
              seed={3358}
            />
            <MarkerSplitBar
              title="DEALER USED SALES: *83.3%* DEFECT-FREE"
              subtitle="Dealer screening & reputation cut the hidden defect rate almost three-fold (>77% overall pass)"
              segments={[
                { label: "Passed Defect-Free", value: 83.3, displayValue: "83.3% CLEAN" },
                { label: "Defects Found", value: 16.7, displayValue: "16.7%", isRed: true },
              ]}
              surface="ink"
              x={88}
              y={500}
              width={1744}
              height={316}
              startFrame={-12}
              seed={3359}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep33/fresh_lemon_cutout.png"
              items={[
                { label: "PRIVATE HANDSHAKE", value: "52.7% CLEAN", accent: true },
                { label: "DEALER SHOWROOM", value: "83.3% CLEAN" },
                { label: "INSPECTION SAMPLE", value: "5,333 CHECKS" },
              ]}
              bottom={108}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_ebay_photos_proof (1190..1664) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep33/broll/broll_08.mp4"
          mode="fullbleed"
          kicker="GREGORY LEWIS (2011, AER) · >80,000 EBAY MOTORS AUCTIONS"
          badgeText=">80,000 AUCTIONS"
          badgeSub="Where flaws hide behind a handshake, risk surges—until proof steps in."
          playbackRate={0.85}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep33/red_sedan_cutout.png"
            label="$0.15 EXTRA PHOTO"
            sublabel="Works like a contract!"
            position="top-right"
            stickerSize={178}
            startFrame={-8}
            durationFrames={S3_A + 20}
            seed={3360}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="crimson">
            <MotionHold seed={3361}>
              <SafeKicker label="ONLINE DISCLOSURE PROOF · GREGORY LEWIS (2011, AER 101:4)" tone="ink" />
              <CutoutStage
                mode="callout-pin"
                cutoutSrc="media/ep33/red_sedan_cutout.png"
                cutoutWidth={540}
                rotationDeg={-3}
                x={240}
                y={280}
                startFrame={-10}
                callouts={[
                  {
                    fromX: 1125,
                    fromY: 266,
                    toX: 785,
                    toY: 360,
                    label: ">80K EBAY AUCTIONS",
                    noteX: 1150,
                    noteY: 236,
                    curveOffset: -22,
                    startFrame: -8,
                  },
                  {
                    fromX: 1125,
                    fromY: 468,
                    toX: 790,
                    toY: 492,
                    label: "$0.15 EXTRA PHOTO",
                    noteX: 1150,
                    noteY: 438,
                    curveOffset: -8,
                    startFrame: -2,
                  },
                  {
                    fromX: 1125,
                    fromY: 664,
                    toX: 780,
                    toY: 612,
                    label: "ENFORCEABLE PROOF",
                    noteX: 1150,
                    noteY: 634,
                    curveOffset: 22,
                    startFrame: 4,
                  },
                ]}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/rubber_stamp_cutout.png"
                items={[
                  { label: "EBAY MOTORS AUDIT", value: ">80,000 AUCTIONS" },
                  { label: "EXTRA PHOTO COST", value: "$0.15 PER PHOTO", accent: true },
                  { label: "BIDDER RESPONSE", value: "ENFORCEABLE CONTRACT" },
                ]}
                bottom={108}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3362}>
              <SafeKicker label="THE DISCLOSURE GRADIENT · REAL-WORLD AUTO EVIDENCE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 172 }}>
                <EditorialBarChart
                  title="VERIFIED PROOF *DRIVES OUT* LEMON FEAR"
                  subtitle="Emons & Sheldon (2009) Swiss defect-free pass rates + Lewis (2011, AER) photo disclosure fix"
                  rows={[
                    {
                      label: "Dealer Inspection",
                      value: 83.3,
                      displayValue: "83.3% CLEAN",
                      isRed: true,
                      note: "Franchised dealers · Emons & Sheldon (2009)",
                    },
                    {
                      label: "All Swiss Checks",
                      value: 77.0,
                      displayValue: ">77% CLEAN",
                      note: "5,333 official inspections across 4,418 cars",
                    },
                    {
                      label: "Private Handshake",
                      value: 52.7,
                      displayValue: "52.7% CLEAN",
                      note: "Unverified private sales · 47.3% failed inspection",
                    },
                  ]}
                  maxValue={100}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={-10}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={3362}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/ep33/red_sedan_cutout.png"
                items={[
                  { label: "DEALER CLEAN RATE", value: "83.3% PASS", accent: true },
                  { label: "PRIVATE HANDSHAKE", value: "52.7% PASS" },
                  { label: "EBAY PROOF FIX", value: "$0.15 PHOTO → HIGHER BIDS", accent: true },
                ]}
                bottom={108}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
