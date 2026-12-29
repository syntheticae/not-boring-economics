import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BrollFloatingStatChartNBE, BrollStickerPopupNBE } from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicMapCanvas } from "../../../components/nbe/ForensicMapCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { EditorialBarChart, MarkerFlowDiagram, MarkerSplitBar } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { OnionVaultDiorama } from "../../../components/nbe/OnionVaultDiorama";
import {
  CutoutSpecimenStrip,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep24Ui";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp24Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp24Chapter("ch05");
const B1 = getBeat(CH05, "perishable_clock"); // 0..653 (653f)
const B2 = getBeat(CH05, "onion_vault_diorama_3d"); // 653..1489 (836f)
const B3 = getBeat(CH05, "hedgers_vs_speculators"); // 1489..2117 (628f)
const B4 = getBeat(CH05, "ban_vs_fix"); // 2117..2591 (474f)

const S1 = sliceSubShots(B1, 132); // [131, 131, 131, 130, 130]
const DIORAMA_3D_FRAMES = 686; // Single unbroken kinetic Bright Studio 3D hold (22.87s) with 4-stage DioramaEditorialLayer
const DIORAMA_TAIL_BROLL_FRAMES = Math.max(60, B2.durationFrames - DIORAMA_3D_FRAMES); // 150f (5.00s)
const S3 = sliceSubShots(B3, 132); // [126, 126, 126, 125, 125]
const S4 = sliceSubShots(B4, 132); // [119, 119, 118, 118]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch04 (+ 686f Kinetic 3D Diorama):
 * S1[0](131, broll_01_onion_slice) + S1[3](130, broll_02_farm_crate)
 * + B2 tail(150, broll_07_freight_curve)
 * + S3[0](126, broll_08_trading_desk) + S4[0](119, broll_09_dollar_count)
 * = 656f (25.3% of 2591f).
 */
export const brollDurationFrames = 656;

const ONION_VAULT_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  notes: [
    {
      badge: "SINGLE-CITY CHOKEPOINT",
      text: "Every March contract\nsettled in Chicago!",
      x: 72,
      y: 268,
      arrowStartX: 356,
      arrowStartY: 332,
      targetX: 660,
      targetY: 495,
      curveOffset: -28,
      startFrame: 22,
      endFrame: 194,
      fontSize: 38,
      rotationDeg: -2.0,
      maxWidth: 295,
      seed: 551,
    },
    {
      badge: "98% DELIVERABLE LOCK",
      text: "1,000 carloads choked\nrival short sellers!",
      x: 72,
      y: 470,
      arrowStartX: 374,
      arrowStartY: 526,
      targetX: 890,
      targetY: 525,
      curveOffset: 34,
      startFrame: 184,
      endFrame: 368,
      fontSize: 38,
      rotationDeg: -1.6,
      maxWidth: 300,
      seed: 552,
    },
    {
      badge: "IOWA REPACK LOOP",
      text: "Repacked boxcars tricked\nthe pit into glut panic!",
      x: 72,
      y: 256,
      arrowStartX: 388,
      arrowStartY: 304,
      targetX: 1145,
      targetY: 430,
      curveOffset: -120,
      startFrame: 358,
      endFrame: 530,
      fontSize: 38,
      rotationDeg: -1.8,
      maxWidth: 315,
      seed: 553,
    },
    {
      badge: "ONE CROWDED DOORWAY",
      text: "Guard the hinges ->\ncontrol clearing price!",
      x: 72,
      y: 480,
      arrowStartX: 378,
      arrowStartY: 535,
      targetX: 1020,
      targetY: 550,
      curveOffset: 42,
      startFrame: 520,
      endFrame: 678,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 305,
      seed: 554,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 825,
      y: 375,
      width: 245,
      height: 195,
      startFrame: 138,
      endFrame: 360,
      strokeWidth: 5.5,
      seed: 555,
    },
  ],
  stickers: [
    {
      src: "media/nbe/onion_sack_cutout.png",
      label: "98% HUB LOCK",
      sublabel: "1,000 Chicago cars!",
      position: "top-right",
      startFrame: 105,
      durationFrames: 215,
      stickerSize: 164,
      accent: "red",
      seed: 556,
    },
  ],
  miniChart: {
    title: "BOTTLENECK ANATOMY",
    unitLabel: "MAR 1956 CME RULES",
    bars: [
      { label: "Chicago Hub Lock", value: 98, displayValue: "98%", isRed: true },
      { label: "Pair March Shorts", value: 44, displayValue: ">44% OI" },
      { label: "Free Chicago Float", value: 2, displayValue: "2%" },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 118,
    durationFrames: 556,
    width: 404,
  },
  stamp: {
    topLabel: "DELIVERY BOTTLENECK RULE",
    text: "1 CITY = 1 LOCK",
    subLabel: "WHOEVER GUARDS THE HINGES WINS",
    x: 1448,
    y: 64,
    width: 396,
    rotationDeg: -3.2,
    startFrame: 472,
  },
};

export const Ep24Ch05VaultDiorama3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B2.startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + 22, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 105, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 118, src: "audio/sfx/sfx_paper_slide.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 472, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B2.startFrame - 16, endFrame: B2.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: perishable_clock (0..653) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_01_onion_slice.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · WHY ONIONS BROKE WHILE WHEAT SURVIVED"
          badgeText="BIOLOGICAL COUNTDOWN"
          badgeSub="Unlike gold bars or dry wheat, stored winter onions cannot carry over into next year's harvest."
          brightness={1.08}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={512}>
            <SafeKicker label="STORABILITY AUDIT · DRY GRAIN vs WINTER ONIONS" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="WHEAT, CORN & GOLD BARS"
              leftValue={365}
              leftSuffix="+ DAYS"
              leftSub="Dry grain rolls smoothly across multiple crop years — smoothing out late-winter squeezes"
              unitCount={12}
              unitShape="coin"
              rightEyebrow="NORTHERN STORAGE ONIONS"
              rightStat="MARCH CLIFF"
              rightSub="Once fresh spring onions ship out of South Texas in March, old northern storage stocks turn worthless overnight!"
              rightCutoutSrc="media/nbe/onion_sack_cutout.png"
              startFrame={0}
              slamFrame={14}
              x={88}
              y={192}
              width={1744}
              height={730}
            />
            <SourceBadge tag="PERISHABLE CLIFF" text="Zero Multi-Year Carryover Into Spring Harvest" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <ForensicMapCanvas
          eyebrow="SEASONAL COLLISION · MARCH DEADLINE"
          title="SOUTH TEXAS SPRING CROP KILLS OLD NORTHERN STORAGE"
          surface="cream"
          center={[-90.0, 35.5]}
          scale={1280}
          pins={[
            { name: "NORTHERN STORAGE (MI / NY)", lon: -85.4, lat: 43.0, tag: "LAST FALL'S SACKS ROTTING", labelSide: "right", revealFrame: 4 },
            { name: "CHICAGO DELIVERY PIT", lon: -87.6, lat: 41.9, tag: "RAZOR-THIN MARCH WINDOW", isRed: true, labelSide: "left", revealFrame: 12 },
            { name: "SOUTH TEXAS SPRING CROP", lon: -98.2, lat: 26.2, tag: "FRESH MARCH SHIPMENTS", labelSide: "right", revealFrame: 20 },
          ]}
          arcs={[
            { from: [-98.2, 26.2], to: [-87.6, 41.9], label: "Fresh March Wave", startFrame: 14, durationFrames: 26 },
          ]}
        >
          <SourceBadge tag="CROP CALENDAR" text="Late-Winter Delivery Window Is Razor Thin" right={88} bottom={84} />
        </ForensicMapCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_02_farm_crate.mp4"
          mode="fullbleed"
          kicker="MARCH DELIVERY WINDOW · NO SECOND CHANCE"
          badgeText="HARD SPRING DEADLINE"
          badgeSub="Old winter sacks turn worthless almost overnight when fresh South Texas onions hit rail lines."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={515}>
            <SafeKicker label="STEP ONTO THE MINIATURE FLOOR · 3D STAGE NEXT" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 236, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Watch That Biological Clock Supercharge Chicago&apos;s Bottleneck.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 22 }}>
                Step onto the miniature Chicago cold-storage &amp; CME pit stage...
              </div>
            </div>
            <ForensicStamp
              topLabel="KINETIC 3D STAGE"
              text="THE VAULT LOCK"
              subLabel="CHICAGO SHEDS <-> CME MARCH PIT"
              x={1245}
              y={356}
              width={560}
              rotationDeg={-3.5}
              startFrame={8}
            />
            <SourceBadge tag="DIORAMA 3D" text="Bright Studio 3D · Continuous Rail & Ticket Flow" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: onion_vault_diorama_3d (653..1489) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <OnionVaultDiorama
            width={1920}
            height={1080}
            mode="chicago_squeeze"
            title="CHICAGO'S SINGLE-CITY DELIVERY CHOKEPOINT"
            subtitle="USDA CEA DOCKET 72 · 98% COLD STORAGE LOCK → IOWA REPACK FLOOD"
            startFrame={0}
            sweepDurationFrames={DIORAMA_3D_FRAMES}
            zoomScale={1.08}
            showCallouts={false}
            showLedgerGrid
            editorialLayer={ONION_VAULT_EDITORIAL}
          />
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + DIORAMA_3D_FRAMES} durationInFrames={DIORAMA_TAIL_BROLL_FRAMES}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_07_freight_curve.mp4"
          mode="fullbleed"
          kicker="ONE CROWDED DOORWAY · CLEARING PRICE CONTROL"
          badgeText="GUARD THE HINGES"
          badgeSub="When physical delivery shrinks to one crowded doorway, whoever guards the hinges controls the clearing price."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/onion_sack_cutout.png"
            label="1 DOORWAY"
            sublabel="Controls the entire pit!"
            position="top-right"
            startFrame={10}
            durationFrames={124}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: hedgers_vs_speculators (1489..2117) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_08_trading_desk.mp4"
          mode="fullbleed"
          kicker="OCT 31, 1956 · OFFICIAL USDA OPEN-CONTRACT SURVEY"
          badgeText="WHO ACTUALLY USED THE PIT?"
          badgeSub="Lawmakers blamed gamblers — yet USDA contract logs tell a completely different story."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="USDA OCT 31, 1956 SURVEY"
            unitLabel="SHARE OF OPEN CONTRACTS"
            bars={[
              { label: "Commercial Short Hedgers", value: 64.8, displayValue: "64.8%", isRed: true },
              { label: "Speculative Long Counterparties", value: 79.9, displayValue: "79.9%" },
            ]}
            position="top-right"
            tone="paper"
            startFrame={8}
            durationFrames={106}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={532}>
              <SafeKicker label="OFFICIAL USDA CEA SURVEY · OCTOBER 31, 1956" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 196 }}>
                <EditorialBarChart
                  title="WHO REALLY SAT ON *BOTH SIDES* OF THE ONION PIT?"
                  subtitle="USDA Commodity Exchange Authority open-contract audit (Oct 31, 1956 — right after the scandal)"
                  rows={[
                    { label: "Short Side: Large Commercial Hedgers (Farmers & Dealers)", value: 64.8, displayValue: "64.8%", isRed: true, note: "Real crops hedged!" },
                    { label: "Long Side: Speculators Absorbing Seasonal Price Risk", value: 79.9, displayValue: "79.9%", note: "Provided liquidity" },
                  ]}
                  maxValue={100}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={620}
                  startFrame={2}
                  rowStaggerFrames={14}
                  barDurationFrames={22}
                  seed={251}
                />
              </div>
              <SourceBadge tag="USDA CEA" text="Oct 31, 1956 Open-Contract Composition Survey" right={88} bottom={84} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={533}>
            <SafeKicker label="WHY HEDGERS NEED SPECULATORS ON THE OTHER SIDE" tone="red" />
            <MarkerSplitBar
              title="NEARLY *65%* OF SHORT HEDGERS NEEDED WILLING BUYERS"
              subtitle="Farmers selling forward to protect winter crops needed speculative longs (79.9%) to take the risk"
              segments={[
                { label: "Commercial Short Hedgers Protecting Crops (64.8%)", value: 64.8, displayValue: "64.8%", isRed: true },
                { label: "Other Short Traders (35.2%)", value: 35.2, displayValue: "35.2%" },
              ]}
              x={88}
              y={196}
              width={1744}
              height={340}
              startFrame={2}
            />
            <SourceBadge tag="RISK TRANSFER" text="Commercial Hedgers (64.8% Short) <-> Speculators (79.9% Long)" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={534}>
            <SafeKicker label="PRIMARY SURVEY RECORD · OCT 31, 1956" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="USDA COMMODITY EXCHANGE AUTHORITY · OPEN INTEREST SURVEY"
              filingMeta="OCTOBER 31, 1956 · POST-SCANDAL MARKET PARTICIPATION AUDIT"
              excerptLines={[
                {
                  text: "Large commercial hedgers protecting real agricultural inventory held 64.8% of total short open contracts.",
                  highlightPhrase: "64.8% of total short open contracts",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "Speculators taking the opposite side of winter seasonal price risk accounted for 79.9% of total long open contracts.",
                  highlightPhrase: "79.9% of total long open contracts",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="Banning 'gamblers' stripped farmers of their risk buffer!"
              x={150}
              y={220}
              width={1420}
              startFrame={-8}
            />
            <SourceBadge tag="WORKING (1960)" text="USDA CEA Oct 31, 1956 Open-Contract Audit" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={535}>
            <SafeKicker label="THE ENGINEERING QUESTION · FIX vs DESTROY" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 220, width: 1100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                Exchanges Didn&apos;t Need to Kill Hedging to Stop a Corner.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 42, fontWeight: 700, color: "rgba(255,255,255,0.95)", marginTop: 18 }}>
                Three simple rule fixes break a delivery choke point without burning down the barn!
              </div>
            </div>
            <ForensicStamp
              topLabel="3 STANDARD FIXES"
              text="FIX THE RULES"
              subLabel="CAPS · MULTI-HUB · CASH INDEX"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3.5}
              startFrame={8}
            />
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="DESIGN FLAW ≠ BAD ASSET"
              caption="Single-city physical settlement created the choke point — not the existence of onion hedging."
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="MARKET DESIGN" text="How Modern Futures Prevent Physical Squeezes" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: ban_vs_fix (2117..2591) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep24/broll/broll_09_dollar_count.mp4"
          mode="fullbleed"
          kicker="PREVENTING DELIVERY SQUEEZES · MARKET DESIGN"
          badgeText="FIX THE CHOKEPOINT"
          badgeSub="Widen warehouses across states, cap individual traders, and add cash-index settlement."
          brightness={1.06}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={542}>
              <SafeKicker label="THREE PROVEN ANTI-CORNER FIXES vs CONGRESSIONAL AXE" tone="red" />
              {/* Left zone: 3-step exchange reform toolkit (strictly separated from the ban!) */}
              <MarkerFlowDiagram
                title="HOW REGULATORS BREAK A *PHYSICAL* BOTTLENECK"
                subtitle="Three proven anti-squeeze tools (1950s–modern) vs erasing the entire pit by federal statute"
                nodes={[
                  { id: "hubs", label: "MULTI-STATE HUBS", sub: "Break 1-city lock" },
                  { id: "caps", label: "TRADER CAPS", sub: "Strict position caps" },
                  { id: "cash", label: "CASH INDEX", sub: "Modern settlement" },
                ]}
                edges={[
                  { from: "hubs", to: "caps", label: "1950s Fix" },
                  { from: "caps", to: "cash", label: "Modern Fix" },
                ]}
                layout="horizontal"
                x={88}
                y={192}
                width={1140}
                height={470}
                startFrame={2}
              />
              {/* Explicit Signal Red VS divider separating reforms from Congress's ban */}
              <div
                style={{
                  position: "absolute",
                  left: 1244,
                  top: 392,
                  width: 86,
                  height: 86,
                  backgroundColor: NBE_COLORS.red,
                  border: `4px solid ${NBE_COLORS.ink}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 42,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  boxShadow: "0 14px 28px rgba(17,17,17,0.22)",
                  zIndex: 25,
                }}
              >
                VS
              </div>
              {/* Right zone: Obsidian verdict card for Congress's 1958 total ban */}
              <div
                style={{
                  position: "absolute",
                  right: 88,
                  top: 294,
                  width: 484,
                  backgroundColor: NBE_COLORS.ink,
                  border: `4px solid ${NBE_COLORS.red}`,
                  borderTop: `12px solid ${NBE_COLORS.red}`,
                  padding: "24px 28px",
                  boxShadow: "0 22px 44px rgba(17,17,17,0.28)",
                }}
              >
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 13, fontWeight: 800, letterSpacing: 1.7, color: NBE_COLORS.red }}>
                  WHAT CONGRESS CHOSE INSTEAD
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 56, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
                  CONGRESS AXE
                </div>
                <div style={{ fontFamily: NBE_FONTS.body, fontSize: 20, fontWeight: 700, color: "rgba(255,255,255,0.90)", lineHeight: 1.28, marginTop: 12 }}>
                  7 U.S.C. § 13-1 (1958): Outlawed onion futures nationwide — stripping growers of forward hedging.
                </div>
              </div>
              {/* Lower cream takeaway anchor + onion sack specimen strip */}
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  bottom: 124,
                  width: 1744,
                  display: "flex",
                  alignItems: "stretch",
                  justifyContent: "space-between",
                  gap: 28,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderLeft: `10px solid ${NBE_COLORS.red}`,
                    padding: "20px 26px",
                    boxShadow: "0 16px 32px rgba(17,17,17,0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 24,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 800, letterSpacing: 1.6, color: NBE_COLORS.red }}>
                      THE MARKET DESIGN LESSON · 1958
                    </div>
                    <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 34, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.12, marginTop: 6 }}>
                      Fix the delivery choke point — don&apos;t swing an axe at the whole futures pit.
                    </div>
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#FFFFFF", backgroundColor: NBE_COLORS.ink, padding: "12px 18px", whiteSpace: "nowrap" }}>
                    3 REFORMS ≠ 1 BAN
                  </div>
                </div>
              </div>
              <SourceBadge tag="POLICY DESIGN" text="Multi-State Hubs + Position Caps + Later Cash Index vs 1958 Ban" right={88} bottom={60} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={543}>
            <SafeKicker label="THE LIVE NATURAL EXPERIMENT · 1958–2008" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 224, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.03 }}>
                Congress Swung an{" "}
                <RedPenWrap mode="underline" startFrame={6} padX={6} padY={10} color={NBE_COLORS.red}>
                  <span>Axe</span>
                </RedPenWrap>{" "}
                at the Whole Pit.
              </div>
              <div style={{ marginTop: 32 }}>
                <SplitFlapCounterNBE
                  label="THE NEXT QUESTION: DID THE BAN CALM PRICES?"
                  fromValue="PROMISE: CALM"
                  toValue="CHECK THE DATA"
                  flipFrame={12}
                  flipDuration={14}
                  tone="red"
                  width={760}
                  fontSize={60}
                />
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/onion_sack_cutout.png"
              tag="CHAPTER 06 NEXT"
              caption="Stanford's Working & Gray vs USDA's 1973 Aaron Johnson counter-study vs 2006–2008 spot chaos!"
              left={88}
              bottom={124}
              width={820}
            />
            <SourceBadge tag="EP24 · CH06" text="Did the Ban Actually Calm Onion Prices?" right={88} bottom={84} dark />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[3].startFrame} durationInFrames={S4[3].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={544}>
            <SafeKicker label="ENTERING THE EMPIRICAL AUDIT · CHAPTER 06" tone="ink" />
            <div style={{ position: "absolute", left: 88, top: 244, width: 1120 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 78, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 1.02 }}>
                Lawmakers Promised Calm Prices. Now Let&apos;s Audit 50 Years of Real Data.
              </div>
            </div>
            <ForensicStamp
              topLabel="NEXT CHAPTER"
              text="THE LIVE LAB"
              subLabel="WORKING · GRAY · JOHNSON · 2008"
              x={1245}
              y={354}
              width={560}
              rotationDeg={-3}
              startFrame={8}
            />
            <SourceBadge tag="CHAPTER 06" text="The Volatility Paradox" right={88} bottom={84} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
