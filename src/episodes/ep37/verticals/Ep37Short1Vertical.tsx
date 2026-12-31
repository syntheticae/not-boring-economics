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
import { EditorialBarChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalForensicSlab,
  VerticalFullBleedBroll,
  VerticalProgressBar,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { ReboundElasticityBoard } from "../../../components/nbe/ReboundElasticityBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp37Vertical, getVBeat } from "./verticalHelpers";

const CLIP = getEp37Vertical("short1");
const B1 = getVBeat(CLIP, "b01_hook"); // 0..121 (121f)
const B2 = getVBeat(CLIP, "b02_watt_breakthrough"); // 121..388 (267f)
const B3 = getVBeat(CLIP, "b03_coal_explosion"); // 388..864 (476f)
const B4 = getVBeat(CLIP, "b04_loop_turn"); // 864..1067 (203f)

// Beat 1 (121f): 2 tight hook shots aligned on "75% / trap you burning far more?" (all <= 68f / 2.27s)
const B1_S0_DUR = 68; // 0..68 (broll_01 smokestacks + BrollStickerPopupNBE "-75% COAL / HP")
const B1_S1_DUR = B1.durationFrames - B1_S0_DUR; // 53f: 68..121 (-75% FUEL -> MORE BURNED slab)

// Beat 2 (267f): 3 crisp alternating shots (all <= 96f / 3.20s)
const B2_S0_DUR = 88; // 121..209 (cream CutoutStage callout-pin: 1776 Watt Condenser)
const B2_S1_DUR = 96; // 209..305 (broll_07 factory/textile mill)
const B2_S2_DUR = B2.durationFrames - B2_S0_DUR - B2_S1_DUR; // 83f: 305..388 (1776 WATT CONDENSER slab)

// Beat 3 (476f): 5 high-contrast shots showcasing HERO ReboundElasticityBoard (all <= 102f / 3.40s)
const B3_S0_DUR = 102; // 388..490 (broll_02 steam locomotive wheels + BrollFloatingStatChartNBE "12x COAL ENERGY")
const B3_S1_DUR = 96; // 490..586 (ink EditorialBarChart: England & Wales Coal 141K -> 1,689K TJ)
const B3_S2_DUR = 98; // 586..684 (cream VerticalForensicSlab: 1865 JEVONS PARADOX)
const B3_S3_DUR = 96; // 684..780 (ink HERO ReboundElasticityBoard compact="vertical")
const B3_S4_DUR = B3.durationFrames - B3_S0_DUR - B3_S1_DUR - B3_S2_DUR - B3_S3_DUR; // 84f: 780..864 (crimson HIDDEN PRICE CUT slab)

// Beat 4 (203f): 2 crisp loop-turn shots (all <= 102f / 3.40s; ZERO promo end-card)
const B4_S0_DUR = 102; // 864..966 (broll_16 sunlit chimneys)
const B4_S1_DUR = B4.durationFrames - B4_S0_DUR; // 101f: 966..1067 (clean settled summary slab)

/**
 * Strictly disjoint Short 1 B-roll pool (ONLY broll_01, broll_07, broll_02, broll_16; 1 mount each, zero overlap with Short 2):
 * B1_S0(68, broll_01) + B2_S1(96, broll_07) + B3_S0(102, broll_02) + B4_S0(102, broll_16)
 * = 368f (34.5% of 1067f).
 */
export const brollDurationFrames = 368;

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

export const Ep37Short1Vertical: React.FC = () => {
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
    { frame: B3.startFrame + 2, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.18, durationFrames: 18 },
    { frame: b3S1Start + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: b3S3Start + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
    { frame: b3S4Start + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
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
          { startFrame: 360, endFrame: 382, fadeFrames: 4 },
          { startFrame: 846, endFrame: 862, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: b01_hook (0..121) */}
      <Sequence from={B1.startFrame} durationInFrames={B1_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_01.mp4"
          kicker="BRITAIN · 1776–1865"
          headline="-75% COAL"
          markerSub="Yet Britain ended up burning far more."
          startFrom={0}
          objectPosition="44% center"
          durationFrames={B1_S0_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep37/brass_gauge_cutout.png"
            label="-75% COAL / HP"
            sublabel="Watt made steam 4× leaner!"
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
          surface="ink"
          eyebrow="THE EFFICIENCY PARADOX"
          title="-75% FUEL → MORE BURNED"
          sub="Slashing fuel per horsepower trapped Britain burning 12× more coal!"
          sourceRight="WRIGLEY 2013 · JEVONS"
          rows={[
            { label: "1776 Watt Fuel Per HP", value: "-75% COAL (~4×)" },
            { label: "England Coal (1750s–1850s)", value: "12× ENERGY SURGE", accent: true },
            { label: "British Output (1800–1865)", value: "10M → 93M TONS", accent: true },
          ]}
          footer="JEVONS (1865), THE COAL QUESTION · WRIGLEY (2013, ROYAL SOCIETY)"
          bottomCallout={{
            label: "THE COAL TRAP",
            note: "Smarter steam engines didn't empty mines — they grew demand",
            metric: "12×",
          }}
        >
          <SafeEvidenceStrip badge="-75% FUEL → MORE BURNED" sourceRight="WRIGLEY 2013 · JEVONS" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 2: b02_watt_breakthrough (121..388) */}
      <Sequence from={B2.startFrame} durationInFrames={B2_S0_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="1776 WATT SEPARATE CONDENSER" sourceRight="HILLS 1989 · JEVONS" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/ep37/brass_gauge_cutout.png"
              x={108}
              y={408}
              cutoutWidth={232}
              rotationDeg={-4}
              startFrame={-10}
              arrowColor={NBE_COLORS.red}
              noteColor={NBE_COLORS.ink}
              callouts={[
                {
                  label: "1776 WATT\nCONDENSER",
                  noteX: 472,
                  noteY: 422,
                  fromX: 456,
                  fromY: 470,
                  toX: 342,
                  toY: 496,
                  curveOffset: -18,
                  startFrame: -10,
                },
                {
                  label: "-75% COAL\nPER HP",
                  noteX: 472,
                  noteY: 604,
                  fromX: 456,
                  fromY: 650,
                  toX: 342,
                  toY: 626,
                  curveOffset: 20,
                  startFrame: -8,
                },
              ]}
            />
            <div
              style={{
                position: "absolute",
                left: SAFE_9X16.left + 8,
                top: 850,
                width: SAFE_9X16.width - 16,
                backgroundColor: "#14161C",
                border: `2.5px solid ${NBE_COLORS.ink}`,
                borderLeft: `8px solid ${NBE_COLORS.red}`,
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
                ENGINE EFFICIENCY LEAP · 1712 → 1776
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
                  1712 Newcomen Pithead Engine
                </span>
                <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FAFAF7" }}>
                  ~0.5%–1% YIELD
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
                <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FAFAF7" }}>
                  1776 Watt Separate Condenser
                </span>
                <span
                  style={{
                    fontFamily: NBE_FONTS.condensed,
                    fontSize: 34,
                    fontWeight: 700,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  -75% COAL (~4×)
                </span>
              </div>
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/brass_gauge_cutout.png"
              tag="BOULTON & WATT · 1776"
              caption="Before Watt, fuel-hungry Newcomen engines only made sense right beside a coal mine pithead."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="HILLS · WRIGLEY"
              text="1769 Patent / 1776 Rollout · ~500 Boulton & Watt Engines by 1800"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b2S1Start} durationInFrames={B2_S1_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_07.mp4"
          kicker="COMMON SENSE FORECAST · 1776"
          headline="3/4 LESS COAL"
          markerSub="Everyone assumed coal mines were finished."
          startFrom={0}
          objectPosition="45% center"
          durationFrames={B2_S1_DUR}
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/steel_clamp_cutout.png"
            label="NAIVE ASSUMPTION"
            sublabel="Fixed demand = shrinking mines?"
            position="bottom-left"
            stickerSize={106}
            vertical
            startFrame={-6}
            durationFrames={B2_S1_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b2S2Start} durationInFrames={B2_S2_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="ink"
          eyebrow="1776 WATT CONDENSER · NAIVE VIEW"
          title="3/4 LESS COAL"
          sub="Common sense said better engines meant far less coal burned!"
          sourceRight="JEVONS 1865 · CH. VII"
          rows={[
            { label: "Newcomen Heat Yield (1712)", value: "~0.5%–1.0%" },
            { label: "Watt Fuel Cut Per HP (1776)", value: "-75% COAL (~4×)", accent: true },
            { label: "Century Gain (1769–1859)", value: ">=10× EFFICIENCY", accent: true },
          ]}
          footer="BRITANNICA · HILLS (1989) · JEVONS (1865), CH. VII"
          bottomCallout={{
            label: "THE MISSING VARIABLE",
            note: "Forecasts held steam usage constant while power got 4× cheaper",
            metric: "-75%",
          }}
        >
          <SafeEvidenceStrip badge="1776 WATT CONDENSER · 3/4 LESS COAL" sourceRight="JEVONS 1865" />
        </VerticalForensicSlab>
      </Sequence>

      {/* Beat 3: b03_coal_explosion (388..864) */}
      <Sequence from={B3.startFrame} durationInFrames={B3_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_02.mp4"
          kicker="MILLS · IRONWORKS · RAILWAYS"
          headline="STEAM BROKE OUT"
          markerSub="Cheaper power unlocked brand-new industries."
          startFrom={0}
          objectPosition="48% center"
          durationFrames={B3_S0_DUR}
          brightness={1.1}
        >
          <BrollFloatingStatChartNBE
            title="12× COAL ENERGY"
            unitLabel="ENGLAND & WALES"
            bars={[
              { label: "1750s Baseline", value: 141, displayValue: "141K TJ" },
              { label: "1800s Factory Wave", value: 409, displayValue: "409K TJ" },
              { label: "1850s Industrial Surge", value: 1689, displayValue: "1,689K TJ", isRed: true },
            ]}
            position="bottom-left"
            tone="ink"
            vertical
            startFrame={-6}
            durationFrames={B3_S0_DUR + 24}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={b3S1Start} durationInFrames={B3_S1_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="ENGLAND & WALES COAL · 12× SURGE" sourceRight="WRIGLEY 2013 · TBL 1" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 370 }}>
              <EditorialBarChart
                title="COAL ENERGY SURGED *12×*"
                subtitle="England & Wales total coal energy (terajoules, Wrigley 2013)"
                rows={[
                  { label: "1750s BASE", value: 141, displayValue: "141K TJ", note: "Pithead pumps" },
                  { label: "1800s WAVE", value: 409, displayValue: "409K TJ", note: "2.9× baseline" },
                  { label: "1850s BOOM", value: 1689, displayValue: "1,689K TJ", isRed: true, note: "12× surge" },
                ]}
                maxValue={1860}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={504}
                startFrame={-10}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={371}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep37/brass_gauge_cutout.png"
              tag="SCOTTISH HOT-BLAST IRON · 10×"
              caption="Cutting coal per ton of iron below one-third triggered a ten-fold surge in total coal burned."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ROYAL SOCIETY"
              text="Wrigley (2013) Tbl 1: 140,810 → 1,689,100 TJ (12×)"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S2Start} durationInFrames={B3_S2_DUR}>
        <VerticalForensicSlab
          revealStartFrame={-12}
          surface="cream"
          eyebrow="1865 · THE COAL QUESTION"
          title="JEVONS PARADOX"
          sub="Economical fuel enlarged steam's entire field of operations!"
          sourceRight="JEVONS 1865 · CH. XII"
          rows={[
            { label: "British Coal Output (~1800)", value: "~10M TONS / YR" },
            { label: "British Output (1860 → 1865)", value: "80M → 93M+ TONS", accent: true },
            { label: "Coal Energy Per Person", value: "21K → 89K MJ", accent: true },
          ]}
          footer="WILLIAM STANLEY JEVONS (1865) · WRIGLEY (2013, TBL 3)"
          bottomCallout={{
            label: "HIDDEN PRICE CUT",
            note: "Cheaper horsepower broke steam out into mills, iron & rail",
            metric: "1865",
          }}
        >
          <SafeEvidenceStrip badge="1865: JEVONS PARADOX · HIDDEN PRICE CUT" sourceRight="JEVONS 1865" />
        </VerticalForensicSlab>
      </Sequence>

      {/* HERO 9:16 Showcase: ReboundElasticityBoard compact="vertical" (1865 Steam vs. Fridge) */}
      <Sequence from={b3S3Start} durationInFrames={B3_S3_DUR}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="EP37 HERO BOARD · ELASTICITY LAW" sourceRight="JEVONS 1865 · SORRELL" />
            <MotionHold seed={372}>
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
                  sourceTag="JEVONS (1865) · WRIGLEY (2013) · SORRELL (2009)"
                  modelBadge="1865 STEAM VS. FRIDGE"
                  headline="Why Cheaper Steam *Multiplied Coal*"
                  leftHeader="NAIVE COAL CUT VS. JEVONS BACKFIRE"
                  leftBadge="η(E) = |Ed| - 1"
                  formulaText="EFFECTIVE PRICE: Ps = Pe / ε"
                  naiveLabel="NAIVE (-75%)"
                  actualLabel="ACTUAL (12×)"
                  rightHeader="ELASTICITY SPLIT: FRIDGE VS. STEAM"
                  rightBadge="1865 AUDIT"
                  regimeRows={[
                    {
                      regimeCode: "|Ed| < 1",
                      label: "SATIATED (US FRIDGES)",
                      tag: "NET SAVINGS",
                      detail: "Cold storage full: -75% kWh cut fridge bills",
                      barPct: 26,
                      valuePill: "5%–30% REBOUND",
                    },
                    {
                      regimeCode: "|Ed| = 1",
                      label: "UNIT ELASTIC · BREAKEVEN",
                      tag: "ZERO NET",
                      detail: "Extra usage offsets 100% of unit fuel savings",
                      barPct: 56,
                      valuePill: "100% OFFSET",
                    },
                    {
                      regimeCode: "|Ed| > 1",
                      label: "UNSATURATED (1865 STEAM)",
                      tag: "BACKFIRE",
                      detail: "Mills, iron & rail drove 12× total coal energy",
                      barPct: 96,
                      valuePill: "12× COAL SURGE",
                      isHeroRed: true,
                    },
                  ]}
                  metrics={[
                    { label: "WATT FUEL CUT", value: "-75% / HP", sub: "1776 condenser" },
                    { label: "BACKFIRE RULE", value: "|Ed| > 1.0", sub: "Hidden price cut", isRed: true },
                    { label: "ENGLAND COAL", value: "12× SURGE", sub: "1750s → 1850s" },
                  ]}
                  footerLeft="Cheaper power per unit expands elastic markets"
                  footerRight="JEVONS 1865"
                />
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={b3S4Start} durationInFrames={B3_S4_DUR}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <VerticalForensicSlab
            revealStartFrame={-12}
            surface="crimson"
            eyebrow="EFFICIENCY = HIDDEN PRICE CUT"
            title="HIDDEN PRICE CUT"
            sub="Making an engine 4× leaner slashes effective power cost by 75%!"
            sourceRight="JEVONS 1865 · SORRELL"
            rows={[
              { label: "Effective Service Price", value: "Ps = Pe / ε" },
              { label: "4× Steam Efficiency Gain", value: "-75% UNIT COST", accent: true },
              { label: "Elastic Demand (|Ed| > 1)", value: "TOTAL COAL RISES", accent: true },
            ]}
            footer="SORRELL (2009) · JEVONS (1865): EFFICIENCY LOWERS EFFECTIVE PRICE"
            bottomCallout={{
              label: "PRICE ELASTICITY",
              note: "When demand isn't full yet, cheaper power attracts new buyers",
              metric: "|E| > 1",
            }}
          >
            <SafeEvidenceStrip badge="EFFICIENCY = HIDDEN PRICE CUT" sourceRight="JEVONS 1865" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      {/* Beat 4: b04_loop_turn (864..1067) — ZERO promo outro; settled editorial summary */}
      <Sequence from={B4.startFrame} durationInFrames={B4_S0_DUR}>
        <VerticalFullBleedBroll
          src="media/ep37/broll/broll_16.mp4"
          kicker="UNSATURATED DEMAND · JEVONS LAW"
          headline="LEANER = MORE"
          markerSub="When demand isn't full, efficiency grows total fuel."
          startFrom={0}
          objectPosition="50% center"
          durationFrames={B4_S0_DUR}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep37/led_bulb_cutout.png"
            label="SAME LAW IN LIGHTING"
            sublabel="Cost <1/3,000th → 25,000× light!"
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
            eyebrow="THE ELASTICITY IDENTITY · JEVONS 1865"
            title="|E| > 1 → DEMAND SURGE"
            sub="Efficiency cuts unit cost — price elasticity decides total fuel!"
            sourceRight="JEVONS 1865 · WRIGLEY"
            rows={[
              { label: "1776 Watt Fuel Per HP", value: "-75% COAL (~4×)" },
              { label: "England Coal (1750s–1850s)", value: "12× TOTAL SURGE", accent: true },
              { label: "Backfire Condition", value: "η(E) = |Ed| - 1 > 0", accent: true },
            ]}
            footer="JEVONS (1865) · WRIGLEY (2013) · SORRELL (2009) · GILLINGHAM (2016)"
            bottomCallout={{
              label: "JEVONS 1865",
              note: "Unsaturated general-purpose inputs expand when made leaner",
              metric: "|E| > 1",
            }}
          >
            <SafeEvidenceStrip badge="|E| > 1 → DEMAND SURGE · JEVONS 1865" sourceRight="WRIGLEY 2013" />
          </VerticalForensicSlab>
        </BeatTransitionWrap>
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
