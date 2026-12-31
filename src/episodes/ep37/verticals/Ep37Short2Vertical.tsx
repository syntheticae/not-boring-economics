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
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS } from "../../../design/tokens";
import { JevonsEngineDiorama } from "../components/JevonsEngineDiorama";
import { ReboundElasticityBoard } from "../../../components/nbe/ReboundElasticityBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp37Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp37Vertical("short2");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..118 (118f)
const B2 = getVBeat(CLIP, "b02_fridge_contrast"); // 118..379 (261f)
const B3 = getVBeat(CLIP, "b03_ai_rebound"); // 379..848 (469f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 848..1028 (180f)

// Beat 1 (118f): 2 tight hook shots aligned on "280x less for AI / while grids double?" (all <= 66f / 2.20s)
const B1_S0_DUR = 66; // 0..66 (broll_11 CPU hardware + BrollStickerPopupNBE "280x CHEAPER AI")
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 52f: 66..118 (crimson 280x CHEAPER -> GRIDS DOUBLE slab)

// Beat 2 (261f): 3 crisp alternating shots (all <= 90f / 3.00s)
const B2_S0_DUR = 88; // 118..206 (ink EditorialBarChart: US New Fridge Load 1,800 -> 450 -> 411 kWh)
const B2_S1_DUR = 90; // 206..296 (broll_12 CPU drop-in + BrollFloatingStatChartNBE direct rebound)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 83f: 296..379 (cream SATIATED DEMAND slab)

// Beat 3 (469f): 5 tightly paced shots featuring BOTH 9:16 JevonsEngineDiorama AND ReboundElasticityBoard (all <= 98f / 3.27s)
const B3_S0_DUR = 95; // 379..474 (broll_13 silicon chip traces)
const B3_S1_DUR = 94; // 474..568 (crimson REASONING & VIDEO · 100x MORE ENERGY slab)
const B3_S2_DUR = 94; // 568..662 (HERO 9:16 Bright Studio 3D JevonsEngineDiorama mode="ai_grid_surge")
const B3_S3_DUR = 98; // 662..760 (broll_05 power grid transmission + BrollFloatingStatChartNBE "415 -> 945 TWh")
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 88f: 760..848 (cream HERO ReboundElasticityBoard)

// Beat 4 (180f): 2 crisp loop-turn shots (all <= 90f / 3.00s; ZERO promo end-card)
const B4_S0_DUR = 90; // 848..938 (broll_04 power grid transmission)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 90f: 938..1028 (clean settled summary slab)

/**
 * Strictly disjoint Short 2 B-roll pool (ONLY broll_11, broll_12, broll_13, broll_05, broll_04; 1 mount each, zero overlap with Short 1):
 * B1_S0(66, broll_11) + B2_S1(90, broll_12) + B3_S0(95, broll_13) + B3_S3(98, broll_05) + B4_S0(90, broll_04)
 * = 439f (42.7% of 1028f).
 */
export const brollDurationFrames = 439;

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

export const Ep37Short2Vertical: React.FC = () => {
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
    { frame: b2S2Start + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S1Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: b3S2Start + 4, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S3Start + 2, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: b3S4Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b4S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3"
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.32}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 356, endFrame: 376, fadeFrames: 4 },
          { startFrame: 819, endFrame: 842, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..118) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_11.mp4"
          kicker="STANFORD HAI · 2022–2024"
          headline="280× CHEAPER"
          markerSub="GPT-3.5 level tokens fell $20 to $0.07."
          startFrom={0}
          objectPosition="48% center"
          durationFrames={B1_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/gpu_chip_cutout.png"
            label="280× CHEAPER AI"
            sublabel="$20.00 → $0.07 / 1M tokens!"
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
          revealStartFrame={-12}
          surface="crimson"
          eyebrow="THE AI EFFICIENCY PARADOX"
          title="280× → GRIDS DOUBLE"
          sub="Inference cost collapsed — yet global data center power surges!"
          sourceRight="STANFORD HAI · IEA 2025"
          rows={[
            { label: "GPT-3.5 Level Token Cost", value: "$20 → $0.07 (-280×)" },
            { label: "Global Data Centers (2024)", value: "~415 TWh (~1.5%)", accent: true },
            { label: "IEA 2030 Base Projection", value: "~945 TWh (2.3×)", accent: true },
          ]}
          footer="STANFORD HAI 2025 AI INDEX · IEA ENERGY & AI (APR 2025, EXCL. CRYPTO)"
          bottomCallout={{
            label: "THE SATIATION TEST",
            note: "Fridges shrank bills — AI compute is doubling grid demand",
            metric: "945 TWh",
          }}
        >
          <SafeEvidenceStrip badge="280× CHEAPER → GRIDS DOUBLE" sourceRight="STANFORD HAI · IEA" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_fridge_contrast (118..379) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="FRIDGE COUNTER-EXAMPLE · -75%" sourceRight="US EIA · ROSENFELD" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 370 }}>
              <EditorialBarChart
                title="US FRIDGE LOAD *FELL -75%*"
                subtitle="Average new US refrigerator energy use (kWh/yr, 1974–2022)"
                rows={[
                  { label: "1974 UNIT", value: 1800, displayValue: "1,800 kWh", isRed: true, note: "Pre-standard" },
                  { label: "2001 STD", value: 450, displayValue: "450 kWh", note: "-75% & bigger" },
                  { label: "2022 STD", value: 411, displayValue: "411 kWh", note: "~20 cu ft avg" },
                ]}
                maxValue={2000}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={504}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={372}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/led_bulb_cutout.png"
              tag="INELASTIC |Ed| << 1"
              caption="Fridges grew to ~20 cu ft and dropped ~2/3 in real price — yet electricity use still plunged."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="US EIA"
              text="Rosenfeld (1999) · EIA: 1,800 → 450 → 411 kWh/yr (-75%)"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_14.mp4"
          kicker="MATURE APPLIANCES · LOW REBOUND"
          headline="NO SPARE FRIDGE"
          markerSub="Nobody buys spare fridges just because power is cheap."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B2_S1_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="HOUSEHOLD REBOUND"
            unitLabel="GILLINGHAM / SORRELL"
            bars={[
              { label: "Appliances", value: 5, displayValue: "<5%" },
              { label: "Home Heat / Auto", value: 30, displayValue: "10–30%" },
              { label: "Backfire Line", value: 100, displayValue: ">100%", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B2_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="cream"
          eyebrow="WHY NO BACKFIRE IN FRIDGES"
          title="SATIATED DEMAND"
          sub="Cold food storage was already full — efficiency banked real savings!"
          sourceRight="EIA · GILLINGHAM 2016"
          rows={[
            { label: "New US Fridge (1974–2022)", value: "1,800 → 411 kWh" },
            { label: "Household Direct Rebound", value: "5%–30% (APPL <5%)", accent: true },
            { label: "Price Elasticity Regime", value: "|Ed| << 1 (FULL)", accent: true },
          ]}
          footer="US EIA TODAY IN ENERGY · GILLINGHAM ET AL. (2013 NATURE / 2016 REEP)"
          bottomCallout={{
            label: "COLD STORAGE FULL",
            note: "Satiated markets keep 70%–95% of engineering savings",
            metric: "|Ed| < 1",
          }}
        >
          <SafeEvidenceStrip badge="SATIATED DEMAND · COLD STORAGE FULL" sourceRight="EIA · GILLINGHAM" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 3: b03_ai_rebound (379..848) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_13.mp4"
          kicker="EPOCH AI · STANFORD HAI 2025"
          headline="COMPUTE IS HUNGRY"
          markerSub="Inference prices fell 200×–280× in two years."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S0_DUR}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/ai_keycap_cutout.png"
            label="MEDIAN 50×/YR DROP"
            sublabel="Enterprise AI: 55% → 78%!"
            position="bottom-left"
            stickerSize={106}
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-28}
          staggerFrames={3}
          surface="crimson"
          eyebrow="AI WORKLOAD MULTIPLIER"
          title="100× MORE ENERGY"
          sub="Cheap tokens unlocked workflows burning 100×–1,000× more than text!"
          sourceRight="IEA ENERGY & AI · EPOCH"
          rows={[
            { label: "GPT-3.5 / GPT-4 Token Drop", value: ">280× / >200× LESS" },
            { label: "Per-Task AI Energy Gain", value: ">=10× / YR LEANER", accent: true },
            { label: "Video, Agents & Reasoning", value: "100×–1,000× PER TASK", accent: true },
          ]}
          footer="IEA ENERGY & AI (2025) · STANFORD HAI (2025) · EPOCH AI (2025)"
          bottomCallout={{
            label: "NEW DEMAND WAVE",
            note: "Falling token prices created heavy workloads that never existed",
            metric: "100×+",
          }}
        >
          <SafeEvidenceStrip badge="REASONING & VIDEO · 100× MORE ENERGY" sourceRight="IEA 2025 · EPOCH AI" />
        </VerticalForensicSlab>
      </Sequence>

      {/* HERO 9:16 Bright Studio 3D Showcase: JevonsEngineDiorama mode="ai_grid_surge" */}
      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <AbsoluteFill style={{ backgroundColor: "#F6F3EC" }}>
          <JevonsEngineDiorama
            width={1080}
            height={1920}
            mode="ai_grid_surge"
            zoomScale={0.72}
            showCallouts={false}
            showLedgerGrid={false}
            sweepDurationFrames={94}
            editorialLayer={{
              showLedgerGrid: true,
              avoidRects: [{ x: 140, y: 700, w: 800, h: 360 }],
              notes: [
                {
                  badge: "UNIT COST DROP",
                  text: "GPT-3.5 tokens\nfell >280×",
                  x: SAFE_9X16.left + 12,
                  y: 472,
                  arrowStartX: 222,
                  arrowStartY: 590,
                  targetX: 470,
                  targetY: 848,
                  curveOffset: 24,
                  startFrame: -12,
                  fontSize: 32,
                  maxWidth: 330,
                  seed: 373,
                },
                {
                  badge: "IEA 2030 BASE",
                  text: "Global data centers\n415 → 945 TWh",
                  x: SAFE_9X16.left + 448,
                  y: 472,
                  arrowStartX: 686,
                  arrowStartY: 590,
                  targetX: 742,
                  targetY: 848,
                  curveOffset: -26,
                  startFrame: -6,
                  fontSize: 32,
                  maxWidth: 344,
                  seed: 374,
                },
              ],
              miniChart: {
                title: "IEA DATA CENTERS",
                unitLabel: "EXCL. CRYPTO",
                bars: [
                  { label: "2024 Actual", value: 415, displayValue: "415 TWh" },
                  { label: "2025 (+17%)", value: 485, displayValue: "485 TWh" },
                  { label: "2030 Base", value: 945, displayValue: "945 TWh", isRed: true },
                ],
                position: "bottom-left",
                tone: "ink",
                startFrame: -12,
                durationFrames: B3_S2_DUR + 30,
                width: 396,
              },
              stamp: {
                topLabel: "AI SERVERS +30%/YR",
                text: "945 TWh",
                subLabel: "~3% GLOBAL POWER",
                x: 500,
                y: 1124,
                width: 376,
                rotationDeg: -2.0,
                startFrame: -12,
              },
            }}
          />
          <SafeEvidenceStrip badge="3D JEVONS ENGINE · AI GRID SURGE" sourceRight="IEA 2025 · STANFORD" />
          <SourceBadge
            tag="IEA 2025"
            text="Total Data Centers (Excl. Crypto): 415 → 485 → 945 TWh"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_05.mp4"
          kicker="IEA ENERGY & AI · 2024–2030"
          headline="415 → 945 TWh"
          markerSub="Global data centers more than double by 2030."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B3_S3_DUR}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="415 → 945 TWh (IEA)"
            unitLabel="GLOBAL DATA CENTERS"
            bars={[
              { label: "2024 Actual (~1.5%)", value: 415, displayValue: "415 TWh" },
              { label: "2025 (+17% YoY)", value: 485, displayValue: "485 TWh" },
              { label: "2030 Base (~3.0%)", value: 945, displayValue: "945 TWh", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S3_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      {/* HERO 9:16 Showcase: ReboundElasticityBoard compact="vertical" (Fridge |E|<1 vs. AI |E|>1) */}
      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP37 HERO BOARD · FRIDGE VS. AI" sourceRight="EIA · IEA · SORRELL" />
            <MotionHold seed={375}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 14,
                  top: 348,
                  width: 760,
                }}
              >
                <ReboundElasticityBoard
                  width={760}
                  compact="vertical"
                  startFrame={-24}
                  sourceTag="US EIA · STANFORD HAI · IEA (2025) · SORRELL (2009)"
                  modelBadge="FRIDGE VS. AI COMPUTE"
                  headline="Satiated Markets *Shrink* — Hungry Ones *Expand*"
                  leftHeader="NAIVE SAVINGS VS. AI REBOUND CURVE"
                  leftBadge="η(E) = |Ed| - 1"
                  formulaText="EFFECTIVE PRICE: Ps = Pe / ε"
                  naiveLabel="NAIVE (-90%)"
                  actualLabel="AI GRID (2.3×)"
                  rightHeader="3-REGIME ELASTICITY SPLIT"
                  rightBadge="2025 AUDIT"
                  regimeRows={[
                    {
                      regimeCode: "|Ed| < 1",
                      label: "SATIATED (US FRIDGES)",
                      tag: "NET SAVINGS",
                      detail: "1,800 → 411 kWh (-75%); direct rebound <5%",
                      barPct: 24,
                      valuePill: "SAVES POWER",
                    },
                    {
                      regimeCode: "|Ed| = 1",
                      label: "UNIT ELASTIC · BREAKEVEN",
                      tag: "ZERO NET",
                      detail: "Extra usage offsets 100% of unit gain",
                      barPct: 56,
                      valuePill: "ZERO NET",
                    },
                    {
                      regimeCode: "|Ed| > 1",
                      label: "UNSATURATED (AI COMPUTE)",
                      tag: "BACKFIRE",
                      detail: "280× cheaper tokens → 415 to 945 TWh DC load",
                      barPct: 96,
                      valuePill: "DOUBLES GRID",
                      isHeroRed: true,
                    },
                  ]}
                  metrics={[
                    { label: "FRIDGE LOAD", value: "-75% kWh", sub: "1974 → 2022 EIA" },
                    { label: "LLM TOKEN COST", value: "-280×", sub: "$20 → $0.07 HAI", isRed: true },
                    { label: "IEA 2030 DC", value: "945 TWh", sub: "Up from 415 TWh" },
                  ]}
                  footerLeft="Fridges hit satiation; AI unlocked 100× heavier tasks"
                  footerRight="EIA · IEA 2025"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (848..1028) — ZERO promo outro; settled editorial summary */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_04.mp4"
          kicker="THE SATIATION DIVIDE · 2025–2030"
          headline="FULL VS. HUNGRY"
          markerSub="Satiated appliances shrink; hungry compute expands."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B4_S0_DUR}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/server_rack_cutout.png"
            label="AI SERVERS +30%/YR"
            sublabel="Total DC load: 415 → 945 TWh!"
            position="bottom-left"
            stickerSize={106}
            vertical
            startFrame={-6}
            durationFrames={B4_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b4S1Start} durationInFrames={B4_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <VerticalForensicSlab
            revealStartFrame={-20}
            surface="ink"
            eyebrow="THE ELASTICITY RULE · TRACK 3"
            title="SATIATED VS. HUNGRY"
            sub="Efficiency shrinks satiated bills — and expands hungry markets!"
            sourceRight="EIA · STANFORD · IEA"
            rows={[
              { label: "Satiated (|E| < 1 · Fridges)", value: "-75% kWh SAVED" },
              { label: "Hungry (|E| > 1 · AI Tokens)", value: "280× CHEAPER", accent: true },
              { label: "Global Data Centers (2030)", value: "415 → 945 TWh", accent: true },
            ]}
            footer="US EIA · STANFORD HAI (2025) · IEA ENERGY & AI (2025) · SORRELL (2009)"
            bottomCallout={{
              label: "SATIATED SHRINKS · HUNGRY EXPANDS",
              note: "Efficiency cuts unit cost; elasticity decides total power",
              metric: "η = |E|-1",
            }}
          >
            <SafeEvidenceStrip badge="SATIATED SHRINKS · HUNGRY EXPANDS" sourceRight="EIA · IEA 2025" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
