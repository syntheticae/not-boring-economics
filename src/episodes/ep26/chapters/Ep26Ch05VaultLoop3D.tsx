import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import type { DioramaEditorialLayerProps } from "../../../components/nbe/DioramaEditorialLayer";
import {
  ContrastPenTag,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { NBE_COLORS } from "../../../design/tokens";
import { StoredValueVaultDiorama } from "../components/StoredValueVaultDiorama";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp26Chapter, sliceSubShots } from "./chapterHelpers";

const CH05 = getEp26Chapter("ch05");
const B1 = getBeat(CH05, "vault_diorama_3d"); // 0..659 (659f)
const B2 = getBeat(CH05, "revolving_permanence"); // 659..1207 (548f)
const B3 = getBeat(CH05, "breakage_siphon_valve"); // 1207..1869 (662f)

/** Continuous 100% Bright Studio 3D stage across entire B1 so _diorama_3d auto-stills always hit luma >= 200. */
const DIORAMA_3D_FRAMES = 659;

const S2 = sliceSubShots(B2, 136); // [110, 110, 110, 109, 109]

const B3_DIORAMA_FRAMES = 402; // 13.4s second Bright Studio 3D breakage siphon stage
const B3_TAIL_A = 130; // 4.33s broll_05_espresso_triple
const B3_TAIL_B = Math.max(60, B3.durationFrames - B3_DIORAMA_FRAMES - B3_TAIL_A); // 130f broll_08_cafe_phone_red

/**
 * 4 unique allocated Ch05 daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch04 or Ch06:
 * S2[0](110, broll_06_phone_hands) + S2[2](110, broll_07_woman_phone_daylight)
 * + B3_TAIL_A(130, broll_05_espresso_triple) + B3_TAIL_B(130, broll_08_cafe_phone_red)
 * = 480f (25.7% of 1869f).
 */
export const brollDurationFrames = 480;

const VAULT_AVOID_RECTS = [
  { x: 60, y: 76, w: 620, h: 150 },
  { x: 420, y: 500, w: 280, h: 170 },
  { x: 790, y: 470, w: 340, h: 210 },
  { x: 1180, y: 500, w: 280, h: 190 },
];

const FLOAT_CONVEYOR_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: VAULT_AVOID_RECTS,
  notes: [
    {
      badge: "41,607 GLOBAL CAFES",
      text: "Subterranean $1.68B cash\ntank beneath every cafe!",
      x: 88,
      y: 268,
      arrowStartX: 410,
      arrowStartY: 342,
      targetX: 760,
      targetY: 430,
      curveOffset: -44,
      startFrame: 12,
      endFrame: 185,
      fontSize: 38,
      rotationDeg: -1.6,
      maxWidth: 320,
      seed: 551,
    },
    {
      badge: "$15.13B ANNUAL INFLOWS",
      text: "Card loads & Stars pour in\nnonstop every single week!",
      x: 88,
      y: 268,
      arrowStartX: 410,
      arrowStartY: 342,
      targetX: 545,
      targetY: 435,
      curveOffset: -36,
      startFrame: 182,
      endFrame: 355,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 552,
    },
    {
      badge: "8.74× ANNUAL TURNOVER",
      text: "Entire $1.68B cash pool\ncycles ~9 times a year!",
      x: 88,
      y: 505,
      arrowStartX: 410,
      arrowStartY: 560,
      targetX: 760,
      targetY: 585,
      curveOffset: 42,
      startFrame: 352,
      endFrame: 515,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 320,
      seed: 553,
    },
    {
      badge: "~42-DAY RESIDENCY",
      text: "Your average dollar rests\n42 days at 0.00% interest!",
      x: 88,
      y: 268,
      arrowStartX: 410,
      arrowStartY: 342,
      targetX: 830,
      targetY: 375,
      curveOffset: -58,
      startFrame: 512,
      endFrame: 655,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 554,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 805,
      y: 310,
      width: 250,
      height: 170,
      label: "8.74× / YR TURNOVER",
      startFrame: 340,
      endFrame: 520,
      strokeWidth: 5,
      seed: 555,
    },
  ],
  stickers: [
    {
      src: "media/ep26/green_coffee_cup_cutout.png",
      label: "41,607 STORES",
      sublabel: "42-day coffee float!",
      position: "top-right",
      startFrame: 85,
      durationFrames: 260,
      stickerSize: 162,
      accent: "red",
      seed: 556,
    },
    {
      src: "media/ep26/vault_wheel_cutout.png",
      label: "0.00% VAULT",
      sublabel: "Zero interest paid!",
      position: "top-right",
      startFrame: 355,
      durationFrames: 295,
      stickerSize: 162,
      accent: "ink",
      seed: 557,
    },
  ],
  miniChart: {
    title: "FLOAT VELOCITY LEDGER",
    unitLabel: "FY26 ANNUAL RATIO",
    bars: [
      { label: "Annual Inflows", value: 100, displayValue: "$15.1B INFLOWS" },
      { label: "Ending Vault Float", value: 11.1, displayValue: "$1.68B FLOAT", isRed: true },
      { label: "Avg Cash Stay", value: 11.5, displayValue: "42d RESIDENCY", isRed: true },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 115,
    durationFrames: 535,
    width: 416,
  },
  stamp: {
    topLabel: "REVOLVING PREPAID POOL",
    text: "42 DAYS @ 0%",
    subLabel: "8.74× TURNOVER · $15.13B / YR",
    x: 92,
    y: 780,
    width: 418,
    rotationDeg: -2.6,
    startFrame: 515,
  },
};

const BREAKAGE_SIPHON_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: VAULT_AVOID_RECTS,
  notes: [
    {
      badge: "THE RED SIDE VALVE",
      text: "Billions flow to espresso;\na sliver stays stranded!",
      x: 88,
      y: 268,
      arrowStartX: 410,
      arrowStartY: 342,
      targetX: 1095,
      targetY: 465,
      curveOffset: -72,
      startFrame: 10,
      endFrame: 145,
      fontSize: 38,
      rotationDeg: -1.5,
      maxWidth: 320,
      seed: 561,
    },
    {
      badge: "DORMANT CARDS & APPS",
      text: "Misplaced gift cards &\nforgotten phone logins!",
      x: 88,
      y: 268,
      arrowStartX: 410,
      arrowStartY: 342,
      targetX: 1240,
      targetY: 415,
      curveOffset: -84,
      startFrame: 140,
      endFrame: 275,
      fontSize: 38,
      rotationDeg: -1.4,
      maxWidth: 320,
      seed: 562,
    },
    {
      badge: "ASC 606 QUARTERLY DRAIN",
      text: "Accountants crack open\nthe $222.2M profit valve!",
      x: 88,
      y: 268,
      arrowStartX: 410,
      arrowStartY: 342,
      targetX: 1265,
      targetY: 430,
      curveOffset: -76,
      startFrame: 270,
      endFrame: 398,
      fontSize: 38,
      rotationDeg: -1.6,
      maxWidth: 320,
      seed: 563,
    },
  ],
  markers: [
    {
      kind: "circle",
      x: 1045,
      y: 415,
      width: 195,
      height: 165,
      label: "BREAKAGE VALVE",
      startFrame: 125,
      endFrame: 330,
      strokeWidth: 5.5,
      seed: 564,
    },
  ],
  stickers: [
    {
      src: "media/ep26/vault_wheel_cutout.png",
      label: "ASC 606 VALVE",
      sublabel: "Cracked quarterly!",
      position: "top-right",
      startFrame: 20,
      durationFrames: 200,
      stickerSize: 162,
      accent: "red",
      seed: 565,
    },
    {
      src: "media/ep26/green_coffee_cup_cutout.png",
      label: "ZERO COGS",
      sublabel: "No latte ever poured!",
      position: "top-right",
      startFrame: 225,
      durationFrames: 170,
      stickerSize: 162,
      accent: "ink",
      seed: 566,
    },
  ],
  miniChart: {
    title: "3-YEAR BREAKAGE SIPHON",
    unitLabel: "SBUX NOTE 1 ($M)",
    bars: [
      { label: "FY2024 Breakage", value: 207.6, displayValue: "$207.6M" },
      { label: "FY2025 Breakage", value: 222.4, displayValue: "$222.4M", isRed: true },
      { label: "FY2026 Breakage", value: 222.2, displayValue: "$222.2M", isRed: true },
    ],
    position: "mid-right",
    tone: "ink",
    startFrame: 90,
    durationFrames: 308,
    width: 416,
  },
  stamp: {
    topLabel: "PURE ZERO-COGS PROFIT",
    text: "$222.2M / YR",
    subLabel: "$652.2M OVER 3 FISCAL YEARS",
    x: 92,
    y: 780,
    width: 420,
    rotationDeg: -2.8,
    startFrame: 285,
  },
};

export const Ep26Ch05VaultLoop3D: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: 85, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: 515, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B3.startFrame + 20, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B3.startFrame + 285, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 18 },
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
        silenceDips={[{ startFrame: B3.startFrame - 14, endFrame: B3.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_vault_diorama_3d (0..659) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={DIORAMA_3D_FRAMES}>
        <StoredValueVaultDiorama
          width={1920}
          height={1080}
          mode="float_conveyor"
          title="CHAPTER 05 · THE 42-DAY FLOAT CONVEYOR"
          subtitle="$15.1B Reloads → $1.68B 0% Vault"
          startFrame={0}
          sweepDurationFrames={DIORAMA_3D_FRAMES}
          zoomScale={1.06}
          showCallouts
          showLedgerGrid
          editorialLayer={FLOAT_CONVEYOR_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 2: b02_revolving_permanence (659..1207) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_06_phone_hands.mp4"
          mode="fullbleed"
          kicker="REVOLVING FLOAT · SHORT STAY, PERMANENT CAPITAL"
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="REVOLVING FLOAT MATH"
            unitLabel="SBUX FY26 10-K"
            bars={[
              { label: "Annual Reload Inflows", value: 15.13, displayValue: "$15.13B" },
              { label: "Annual Redemptions", value: 15.0, displayValue: "$15.00B" },
              { label: "Ending Vault Pool", value: 1.68, displayValue: "$1.68B @ 0%", isRed: true },
            ]}
            position="bottom-right"
            tone="paper"
            startFrame={6}
            durationFrames={96}
          />
          <ContrastPenTag
            text="6 weeks per dollar — yet permanent corporate capital!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="ink"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={521}>
              <SafeKicker label="THE REVOLVING POOL · WHY IT NEVER DRAINS DRY" tone="red" />
              <MarkerFlowDiagram
                title="HOW A *42-DAY* BALANCE BECOMES *PERMANENT* CAPITAL"
                subtitle="Tuesday coffee redemptions are instantly refilled by Wednesday commuter reloads"
                layout="horizontal"
                nodes={[
                  { id: "n1", label: "TUE SPEND", sub: "You buy a latte" },
                  { id: "n2", label: "WED RELOAD", sub: "36M tap +$25", isRed: true },
                  { id: "n3", label: "STABLE TANK", sub: "$1.68B water level", isRed: true },
                  { id: "n4", label: "0% CAPITAL", sub: "Never drains dry" },
                ]}
                edges={[
                  { from: "n1", to: "n2", label: "$15.0B Out" },
                  { from: "n2", to: "n3", label: "$15.1B In", isRed: true },
                  { from: "n3", to: "n4", label: "Permanent", isRed: true },
                ]}
                x={88}
                y={184}
                width={1744}
                height={460}
                startFrame={-24}
                seed={521}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep26/green_coffee_cup_cutout.png"
                items={[
                  { label: "FY26 RELOADS & STARS", value: "+$15,130.7M" },
                  { label: "FY26 REDEMPTIONS", value: "($14,995.1M)" },
                  { label: "ENDING VAULT LEVEL", value: "$1,678.7M @ 0%", accent: true },
                ]}
                bottom={84}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_07_woman_phone_daylight.mp4"
          mode="fullbleed"
          kicker="36 MILLION ACTIVE REWARDS · CONTINUOUS REFILL ENGINE"
          badgeText="NONSTOP COMMUTER RELOADS"
          badgeSub="The second you spend $6 on Tuesday, millions of commuters tap reload on Wednesday afternoon."
          brightness={1.04}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/green_coffee_cup_cutout.png"
            label="36M REGULARS"
            sublabel="Refilling the tank daily!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={94}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={523}>
            <SafeKicker label="AUDITED NOTE 11 · THREE-YEAR RESERVOIR STABILITY" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 204 }}>
              <EditorialBarChart
                title="THE WATER LEVEL *NEVER* DRAINS DRY"
                subtitle="Audited SBUX Note 11 stored value cards & loyalty balance (FY24–FY26, USD billions)"
                rows={[
                  { label: "FY2024 Ending Stored-Value Float", value: 1.72, displayValue: "$1.72B" },
                  { label: "FY2025 Ending Stored-Value Float", value: 1.75, displayValue: "$1.75B" },
                  {
                    label: "FY2026 Ending Float (Post-China JV)",
                    value: 1.68,
                    displayValue: "$1.68B",
                    isRed: true,
                    note: "+7.2% ex-China",
                  },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={610}
                startFrame={-12}
                rowStaggerFrames={8}
                barDurationFrames={14}
                seed={523}
              />
            </div>
            <SourceBadge
              tag="SBUX FY26 10-K"
              text="Note 11 · Stored Value Cards & Loyalty Program ($1.72B → $1.75B → $1.68B)"
              right={88}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={524}>
            <SafeKicker label="PERMANENT LIQUIDITY · ZERO MATURITY DATE" tone="ink" />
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
                label="AVERAGE DOLLAR STAY → CORPORATE REALITY"
                fromValue="42-DAY STAY"
                toValue="PERMANENT"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={86}
              />
              <HeroMetricCard tag="CORPORATE FLOAT POOL" sub="Refilled every morning at 0%!" accent="light" width={510}>
                <RedPenWrap mode="circle" padY={12} startFrame={16}>
                  $1.68B
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep26/vault_wheel_cutout.png"
              items={[
                { label: "AVG TURNOVER", value: "8.74× / YEAR" },
                { label: "INFLOWS vs OUTFLOWS", value: "$15.13B vs $15.00B", accent: true },
                { label: "NET RESULT", value: "NEVER DRAINS DRY", accent: true },
              ]}
              bottom={84}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_breakage_siphon_valve (1207..1869) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={B3_DIORAMA_FRAMES}>
        <StoredValueVaultDiorama
          width={1920}
          height={1080}
          mode="breakage_siphon"
          title="THE BREAKAGE SIPHON · ZERO-COGS VALVE"
          subtitle="Dormant Cards → $222.2M Profit"
          startFrame={0}
          sweepDurationFrames={B3_DIORAMA_FRAMES}
          zoomScale={1.08}
          showCallouts
          showLedgerGrid
          editorialLayer={BREAKAGE_SIPHON_EDITORIAL}
        />
      </Sequence>

      <Sequence from={B3.startFrame + B3_DIORAMA_FRAMES} durationInFrames={B3_TAIL_A}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_05_espresso_triple.mp4"
          mode="fullbleed"
          kicker="MAIN PIPE vs SIDE VALVE · ZERO-COGS ACCOUNTING PROFIT"
          brightness={1.04}
        >
          <BrollFloatingStatChartNBE
            title="ANNUAL FLOAT VALUE ($M)"
            unitLabel="FY26 AUDITED 10-K"
            bars={[
              { label: "FY26 Breakage Profit", value: 222.2, displayValue: "$222.2M", isRed: true },
              { label: "Avoided Debt Interest", value: 64.2, displayValue: "$64.2M" },
              { label: "Combined Annual Gain", value: 286.4, displayValue: "$286.4M+", isRed: true },
            ]}
            position="bottom-right"
            tone="ink"
            startFrame={6}
            durationFrames={116}
          />
          <ContrastPenTag
            text="Pure profit — no espresso ever leaves the counter!"
            left={88}
            bottom={84}
            fontSize={38}
            startFrame={10}
            tone="red"
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + B3_DIORAMA_FRAMES + B3_TAIL_A} durationInFrames={B3_TAIL_B}>
        <SplitFootageDesk
          src="media/ep26/broll/broll_08_cafe_phone_red.mp4"
          mode="fullbleed"
          kicker="NEXT CHAPTER · WHY RIVALS CAN'T COPY THIS VAULT"
          badgeText="ZERO-INTEREST ENGINE"
          badgeSub="Pure breakage profit drains into earnings while millions of phones keep the $1.68B reservoir refilling."
          brightness={1.08}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep26/vault_wheel_cutout.png"
            label="$286M+ / YR"
            sublabel="Breakage + saved interest!"
            position="top-right"
            stickerSize={190}
            startFrame={8}
            durationFrames={114}
          />
        </SplitFootageDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
