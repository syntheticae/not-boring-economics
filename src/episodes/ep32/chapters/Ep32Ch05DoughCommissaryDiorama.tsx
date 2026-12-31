import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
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
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { DoughCommissaryDiorama } from "../components/DoughCommissaryDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp32Chapter,
} from "./chapterHelpers";

const CH05 = getEp32Chapter("ch05");
const B1 = getBeat(CH05, "b01_capex_steel_floor"); // 0..463 (463f)
const B2 = getBeat(CH05, "b02_commissary_diorama_3d"); // 463..916 (453f)
const B3 = getBeat(CH05, "b03_store_ebitda_anchor"); // 916..1360 (444f)
const B4 = getBeat(CH05, "b04_moat_punchline"); // 1360..1606 (246f)

/** Beat 1 (463f, NO 3D): broll_06_dough_conveyor (185f) + cream EditorialBarChart + LowerLedgerAnchor (278f). */
const S1_A = 185;
const S1_B = Math.max(60, B1.durationFrames - S1_A); // 278f

/** Beat 2 (453f): STRICTLY the ONLY 3D DoughCommissaryDiorama mount in Ch05 (100% of B2, <= 620f). */
const DIORAMA_B2_FRAMES = 453;

/** Beat 3 (444f, NO 3D): broll_08_pizza_prep_overhead (170f) + ink HeroMetricCard + CutoutSpecimenStrip (274f). */
const S3_A = 170;
const S3_B = Math.max(60, B3.durationFrames - S3_A); // 274f

/** Beat 4 (246f, NO 3D): broll_05_cheese_pizza_oven (130f) + cream MarkerFlowDiagram + LowerLedgerAnchor (116f). */
const S4_A = 130;
const S4_B = Math.max(60, B4.durationFrames - S4_A); // 116f

/**
 * 3 unique allocated Ch05 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch04/Ch06:
 * S1_A(185, broll_06_dough_conveyor) + S3_A(170, broll_08_pizza_prep_overhead)
 * + S4_A(130, broll_05_cheese_pizza_oven) = 485f (30.2% of 1606f).
 */
export const brollDurationFrames = 485;

/** Route DioramaEditorialLayer spidol arrows strictly clear of top-left plaque & central 3D building/royalty plaques. */
const COMMISSARY_AVOID_RECTS = [
  { x: 50, y: 36, w: 780, h: 112 },
  { x: 580, y: 210, w: 780, h: 260 },
];

const B2_COMMISSARY_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: COMMISSARY_AVOID_RECTS,
  notes: [
    {
      badge: "REGIONAL DOUGH LOOP",
      text: "30 centers roll fresh trays\nstraight to franchised ovens!",
      x: 84,
      y: 736,
      arrowStartX: 416,
      arrowStartY: 810,
      targetX: 660,
      targetY: 595,
      curveOffset: 40,
      startFrame: -12,
      endFrame: 226,
      fontSize: 35,
      rotationDeg: -1.3,
      maxWidth: 336,
      seed: 3253,
    },
    {
      badge: "50% REBATE → 5.5% ROYALTY",
      text: "Half of surplus rebounds →\nstores mail back 5.5% royalty!",
      x: 84,
      y: 736,
      arrowStartX: 416,
      arrowStartY: 812,
      targetX: 1120,
      targetY: 640,
      curveOffset: 48,
      startFrame: 220,
      endFrame: 452,
      fontSize: 35,
      rotationDeg: -1.3,
      maxWidth: 336,
      seed: 3254,
    },
  ],
  stickers: [
    {
      src: "media/ep32/dough_ball_cutout.png",
      label: "50% PROFIT REBATE",
      sublabel: "$193M back to stores!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 242,
      stickerSize: 158,
      accent: "red",
      seed: 3255,
    },
    {
      src: "media/ep32/pizza_box_cutout.png",
      label: "5.5% U.S. ROYALTY",
      sublabel: "$0 COGS cash stream!",
      position: "top-right",
      startFrame: 236,
      durationFrames: 222,
      stickerSize: 158,
      accent: "ink",
      seed: 3256,
    },
  ],
  miniChart: {
    title: "DOUGH LOOP ECONOMICS",
    unitLabel: "DPZ FY25 10-K",
    bars: [
      { label: "50% Pre-Tax Rebate", value: 50.0, displayValue: "50.0%", isRed: true },
      { label: "Supply Chain Margin", value: 10.7, displayValue: "10.7%" },
      { label: "U.S. Royalty Rate", value: 5.5, displayValue: "5.5%", isRed: true },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 468,
    width: 428,
  },
  stamp: {
    topLabel: "CLOSED-LOOP FLYWHEEL",
    text: "50% REBATE → 5.5% ROYALTY",
    subLabel: "10.7% SUPPLY MARGIN FUNDS STORE LOYALTY",
    x: 690,
    y: 856,
    width: 520,
    rotationDeg: -1.6,
    startFrame: -12,
    endFrame: 454,
  },
};

export const Ep32Ch05DoughCommissaryDiorama: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 6, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 226, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 236, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.2, durationFrames: 16 },
    { frame: B4.startFrame + S4_A + 8, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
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
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_capex_steel_floor (0..463, NO 3D) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_06_dough_conveyor.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · INSIDE THE 30-CENTER DOUGH COMMISSARY LOOP"
          badgeText="$57.4M CAPEX"
          badgeSub="Corporate absorbs 85.1% of segment investment across mixers, centers, and freight."
          playbackRate={0.84}
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/warehouse_cutout.png"
            label="85.1% OF SEGMENT CAPEX"
            sublabel="HQ funds the steel floor!"
            position="top-right"
            stickerSize={180}
            startFrame={-6}
            durationFrames={S1_A + 24}
            seed={3251}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3252}>
              <SafeKicker label="DPZ FY25 FORM 10-K · NOTE 11 SEGMENT CAPITAL EXPENDITURE" tone="red" />
              <div style={{ position: "absolute", left: 88, top: 184 }}>
                <EditorialBarChart
                  title="SEGMENT CAPEX SPLIT: *85.1%* TO SUPPLY CHAIN"
                  subtitle="Audited DPZ FY25 Note 11 segment CapEx ($67.5M total) — corporate carries heavy steel so stores stay lean"
                  rows={[
                    {
                      label: "Supply Chain",
                      value: 57.4,
                      displayValue: "$57.4M",
                      isRed: true,
                      note: "85.1% of segment CapEx · 30 dough hubs & mixers",
                    },
                    {
                      label: "U.S. Stores",
                      value: 9.9,
                      displayValue: "$9.9M",
                      note: "14.7% · 262 company-owned locations",
                    },
                    {
                      label: "Intl Franchise",
                      value: 0.1,
                      displayValue: "$0.1M",
                      note: "0.2% · 14,956 international franchised units",
                    },
                  ]}
                  maxValue={66}
                  surface="cream"
                  framed={false}
                  width={1744}
                  height={600}
                  startFrame={-10}
                  rowStaggerFrames={6}
                  barDurationFrames={14}
                  seed={3252}
                />
              </div>
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/warehouse_cutout.png"
                items={[
                  { label: "SUPPLY CHAIN CAPEX", value: "$57.4M (85.1%)", accent: true },
                  { label: "U.S. STORES CAPEX", value: "$9.9M (14.7%)" },
                  { label: "INTL FRANCHISE CAPEX", value: "$0.1M (0.2%)" },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 2: b02_commissary_diorama_3d (463..916, ONLY 3D MOUNT) ==================== */}
      <Sequence from={B2.startFrame} durationInFrames={DIORAMA_B2_FRAMES}>
        <DoughCommissaryDiorama
          width={1920}
          height={1080}
          mode="commissary_loop"
          title="30 CENTERS · 1,100+ TRUCKS · 50% REBATE LOOP"
          subtitle="SUPPLY CHAIN (10.7% MARGIN) → 50% REBATE → 5.5% U.S. ROYALTY"
          startFrame={0}
          sweepDurationFrames={DIORAMA_B2_FRAMES}
          zoomScale={1.03}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_COMMISSARY_EDITORIAL}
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
            30 CENTERS · 1,100+ TRUCKS · 50% REBATE LOOP
          </div>
          <div style={{ fontFamily: NBE_FONTS.body, fontSize: 15, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 2 }}>
            DPZ FY25 10-K — 10.7% SUPPLY MARGIN → 50% REBATE → 5.5% U.S. ROYALTY
          </div>
        </div>
      </Sequence>

      {/* ==================== BEAT 3: b03_store_ebitda_anchor (916..1360, NO 3D) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_08_pizza_prep_overhead.mp4"
          mode="fullbleed"
          kicker="FRANCHISEE ECONOMICS · WHY OWNERS KEEP OPENING MORE STORES"
          playbackRate={0.9}
          brightness={1.1}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={980}
            y={214}
            width={720}
            height={286}
            label="$166K EST. U.S. STORE EBITDA"
            startFrame={-6}
            durationFrames={S3_A + 24}
            seed={3257}
          />
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/red_storefront_cutout.png"
            label="~99% FRANCHISE RENEWAL"
            sublabel="Owners build instead of fighting!"
            position="top-right"
            stickerSize={164}
            startFrame={-6}
            durationFrames={S3_A + 24}
            seed={3258}
          />
          <ContrastPenTag
            text="~$25.5K/yr rebate checks help fund each owner's next storefront!"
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
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3259}>
              <SafeKicker label="UNIT-LEVEL LOCK-IN · DPZ IR UNAUDITED EST. & FY25 10-K" tone="red" />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  top: 214,
                  width: 1744,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 40,
                }}
              >
                <HeroMetricCard
                  tag="AVG U.S. STORE EBITDA"
                  sub="DPZ IR unaudited est. (FY25)"
                  accent="red"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="circle" padY={12} startFrame={4} color="#FFFFFF">
                    $166K
                  </RedPenWrap>
                </HeroMetricCard>
                <HeroMetricCard
                  tag="50% REBATE POOL"
                  sub="~$25.5K avg / franchised store"
                  accent="light"
                  width={510}
                  startFrame={-12}
                >
                  $193M
                </HeroMetricCard>
                <HeroMetricCard
                  tag="SYSTEM RENEWAL RATE"
                  sub="DPZ FY25 10-K · Item 1"
                  accent="ink"
                  width={510}
                  startFrame={-12}
                >
                  <RedPenWrap mode="underline" padY={10} startFrame={8} color={NBE_SURFACES.ink.accentText}>
                    ~99%
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/red_storefront_cutout.png"
                tag="DPZ IR UNAUDITED EST. · FY25 STORE PROFIT"
                caption="Estimated average U.S. franchised store EBITDA climbed from $162K (FY23–24) to $166K in FY25."
                left={88}
                bottom={72}
                width={846}
              />
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="50% PROFIT-SHARING TURNS HQ INTO A CO-OP"
                caption="Sharing $193M of supply-chain surplus keeps franchisees expanding and sustains ~99% system renewal."
                right={88}
                bottom={72}
                width={846}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* ==================== BEAT 4: b04_moat_punchline (1360..1606, NO 3D) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <SplitFootageDesk
          src="media/ep32/broll/broll_05_cheese_pizza_oven.mp4"
          mode="fullbleed"
          kicker="THE REAL MOAT · NOT DEAD WEIGHT ON THE INCOME STATEMENT"
          badgeText="THE FREIGHT MOAT"
          badgeSub="Trucks keep franchisees stocked, profitable, and eager to open another shop."
          playbackRate={0.92}
          brightness={1.1}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep32/pizza_box_cutout.png"
            label="STOCKED & EXPANDING"
            sublabel="+776 net stores in FY25!"
            position="top-right"
            stickerSize={178}
            startFrame={-6}
            durationFrames={S4_A + 24}
            seed={3260}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3261}>
              <SafeKicker label="THE CLOSED LOOP · WHY DOMINO'S NEVER SPINS OFF THE TRUCKS" tone="red" />
              <MarkerFlowDiagram
                title="THE *CAPTIVE FREIGHT* ROYALTY FLYWHEEL"
                subtitle="Audited DPZ FY25 10-K — low-margin regional dough hubs compound $0-COGS royalties"
                layout="horizontal"
                nodes={[
                  { id: "hubs", label: "30 DOUGH HUBS", sub: "$57.4M CapEx · 1,100+ trucks" },
                  { id: "stores", label: "THRIVING STORES", sub: "$166K est. EBITDA · 99% renew", isRed: true },
                  { id: "royalty", label: "5.5% ROYALTY", sub: "$1.02B fees · $0 COGS", isRed: true },
                ]}
                edges={[
                  { from: "hubs", to: "stores", label: "50% Rebate ($193M)", isRed: true },
                  { from: "stores", to: "royalty", label: "+776 Net Stores" },
                ]}
                surface="cream"
                x={88}
                y={178}
                width={1744}
                height={460}
                startFrame={-16}
                seed={3261}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep32/dough_ball_cutout.png"
                items={[
                  { label: "PHYSICAL MOAT", value: "30 DOUGH CENTERS" },
                  { label: "STORE HEALTH", value: "$166K EST. EBITDA" },
                  { label: "CORP PAYOFF", value: "5.5% U.S. ROYALTY", accent: true },
                ]}
                bottom={64}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>
    </AbsoluteFill>
  );
};
