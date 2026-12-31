import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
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
import { MarkerFlowDiagram } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { StagedMarkerLineChart } from "../../../components/nbe/StagedMarkerLineChart";
import { NBE_COLORS, NBE_FONTS, NBE_SURFACES } from "../../../design/tokens";
import { BubbleReEntryTrapBoard } from "../../../components/nbe/BubbleReEntryTrapBoard";
import { SouthSeaExchangeDiorama } from "../components/SouthSeaExchangeDiorama";
import {
  buildBeatBlooms,
  buildBeatSfx,
  getBeat,
  getEp36Chapter,
} from "./chapterHelpers";

const CH05 = getEp36Chapter("ch05");
const B1 = getBeat(CH05, "b01_sword_blade_collapse"); // 0..511 (511f)
const B2 = getBeat(CH05, "b02_exchange_alley_3d"); // 511..1098 (587f)
const B3 = getBeat(CH05, "b03_odlyzko_ledger_audit"); // 1098..1705 (607f)
const B4 = getBeat(CH05, "b04_sitting_still_paradox"); // 1705..2121 (416f)

/** Beat 1 (511f): broll_09 cobblestone street (290f, 2 evolving overlay phases) + ink MarkerFlowDiagram (148f) + ink Sword Blade callout-pin (73f). */
const S1_A = 290;
const S1_A_P1 = 145;
const S1_A_P2 = S1_A - S1_A_P1; // 145f
const S1_B = 148;
const S1_C = Math.max(60, B1.durationFrames - S1_A - S1_B); // 73f

/** Beat 3 (607f): broll_10 gilded ledger books (290f, 2 evolving overlay phases) + cream PnLStatement (162f) + cream EvidenceHighlightCard (155f). */
const S3_A = 290;
const S3_A_P1 = 145;
const S3_A_P2 = S3_A - S3_A_P1; // 145f
const S3_B = 162;
const S3_C = Math.max(60, B3.durationFrames - S3_A - S3_B); // 155f

/** Beat 4 (416f): ink StagedMarkerLineChart (158f) + ink BubbleReEntryTrapBoard (152f) + ink Sit-Still verdict card (106f). */
const S4_A = 158;
const S4_B = 152;
const S4_C = Math.max(60, B4.durationFrames - S4_A - S4_B); // 106f

/**
 * 2 unique allocated Ch05 daylight B-roll shots, 0 within-chapter duplicates, 0 overlap with Ch04 or Ch06:
 * S1_A(290, broll_09) + S3_A(290, broll_10) = 580f (27.3% of 2121f).
 */
export const brollDurationFrames = 580;

/** Route DioramaEditorialLayer spidol arrows clear of top-left header plate, 3D coin arcs, & front architectural plaques. */
const EXCHANGE_AVOID_RECTS = [
  { x: 44, y: 32, w: 1000, h: 132 },
  { x: 450, y: 185, w: 1020, h: 560 },
];

const B2_EXCHANGE_EDITORIAL: Omit<DioramaEditorialLayerProps, "width" | "height" | "localFrame"> = {
  showLedgerGrid: true,
  avoidRects: EXCHANGE_AVOID_RECTS,
  notes: [
    {
      badge: "REVERSE LEVERAGE",
      text: "£11M self-loans flipped\nfrom rocket to margin cliff!",
      x: 78,
      y: 702,
      arrowStartX: 416,
      arrowStartY: 784,
      targetX: 660,
      targetY: 540,
      curveOffset: 42,
      startFrame: -12,
      endFrame: 205,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 344,
      seed: 3651,
    },
    {
      badge: "FORCED LIQUIDATION",
      text: "Installment buyers defaulted;\nlenders dumped collateral!",
      x: 78,
      y: 702,
      arrowStartX: 416,
      arrowStartY: 784,
      targetX: 890,
      targetY: 520,
      curveOffset: 48,
      startFrame: 192,
      endFrame: 398,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 344,
      seed: 3652,
    },
    {
      badge: "ZERO NEWTON SALES",
      text: "£1,050 → £124 (-88%):\nzero sales after Jun 14!",
      x: 78,
      y: 702,
      arrowStartX: 416,
      arrowStartY: 784,
      targetX: 1255,
      targetY: 515,
      curveOffset: 52,
      startFrame: 386,
      endFrame: 595,
      fontSize: 34,
      rotationDeg: -1.3,
      maxWidth: 344,
      seed: 3653,
    },
  ],
  stickers: [
    {
      src: "media/ep36/share_cert_cutout.png",
      label: "£1,050 PEAK",
      sublabel: "Jun 25 summer top!",
      position: "top-right",
      startFrame: -12,
      durationFrames: 214,
      stickerSize: 158,
      accent: "red",
      seed: 3654,
    },
    {
      src: "media/nbe/marble_bank_cutout.png",
      label: "EMPTY BID BOOK",
      sublabel: "Margin calls cascading!",
      position: "top-right",
      startFrame: 192,
      durationFrames: 208,
      stickerSize: 158,
      accent: "ink",
      seed: 3655,
    },
    {
      src: "media/ep36/newton_bust_cutout.png",
      label: "ZERO SALES",
      sublabel: "Held through -88%!",
      position: "top-right",
      startFrame: 386,
      durationFrames: 208,
      stickerSize: 158,
      accent: "red",
      seed: 3656,
    },
  ],
  miniChart: {
    title: "1720 SHARE COLLAPSE (-88%)",
    unitLabel: "COURSE OF EXCHANGE",
    bars: [
      { label: "Jun 25 Peak Price", value: 1050, displayValue: "£1,050", isRed: true },
      { label: "Dec 1720 Floor", value: 124, displayValue: "£124 (-88%)" },
    ],
    position: "bottom-right",
    tone: "paper",
    startFrame: -12,
    durationFrames: 600,
    width: 444,
  },
  stamp: {
    topLabel: "BANK OF ENGLAND TRANSFER LEDGERS · 1720",
    text: "£1,050 → £124 (-88%)",
    subLabel: "ZERO NEWTON SALES AFTER JUNE 14",
    x: 682,
    y: 856,
    width: 536,
    rotationDeg: -1.4,
    startFrame: -12,
    endFrame: 595,
  },
};

export const Ep36Ch05: React.FC = () => {
  const sfxCues = buildBeatSfx(CH05.beats, [
    { frame: B1.startFrame + S1_A + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.19, durationFrames: 18 },
    { frame: B1.startFrame + S1_A + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
    { frame: B2.startFrame + 196, src: "audio/sfx/paper_snap.wav", volume: 0.19, durationFrames: 18 },
    { frame: B2.startFrame + 390, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B3.startFrame + S3_A + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3_A + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 20 },
    { frame: B4.startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B4.startFrame + S4_A + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.18, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH05.voSrc}
        bgmSrc="audio/nbe_studio/bgm_nbe_market_b.mp3"
        bgmMode="master"
        totalFrames={CH05.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH05.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_sword_blade_collapse (0..511) ==================== */}
      <Sequence from={B1.startFrame} durationInFrames={S1_A}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_09.mp4"
          mode="fullbleed"
          kicker="CHAPTER 05 · THE CREDIT CRUNCH & LEDGER AUTOPSY"
          badgeText="SEPT 24 FAIL"
          badgeSub="London and Amsterdam cash froze as Sword Blade Bank failed."
          playbackRate={0.54}
          brightness={1.12}
        >
          <Sequence from={0} durationInFrames={S1_A_P1}>
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/mint_scale_cutout.png"
              label="CREDIT FREEZE"
              sublabel="London · Amsterdam · Paris!"
              position="top-right"
              stickerSize={172}
              startFrame={-6}
              durationFrames={S1_A_P1 + 20}
              seed={3657}
            />
          </Sequence>
          <Sequence from={S1_A_P1} durationInFrames={S1_A_P2}>
            <BrollFloatingStatChartNBE
              title="SEPT 1720 LIQUIDITY CRUNCH"
              unitLabel="EXCHANGE ALLEY"
              bars={[
                { label: "Rival Stocks (1 Week)", value: 30, displayValue: "-30% DROP" },
                { label: "South Sea Crash Peak→Dec", value: 88, displayValue: "-88% CRASH", isRed: true },
              ]}
              position="top-right"
              tone="ink"
              startFrame={-6}
              durationFrames={S1_A_P2 + 20}
            />
          </Sequence>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A} durationInFrames={S1_B}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk surface="ink">
            <MotionHold seed={3658}>
              <SafeKicker label="THE REVERSE CREDIT CHAIN · AUG–SEPT 1720 MARGIN CASCADE" tone="red" />
              <MarkerFlowDiagram
                title="HOW ONE WRIT TRIGGERED A *CREDIT COLLAPSE*"
                subtitle="18 Aug scire facias writs crushed rival shares ~30% in a week — freezing European credit and sinking Sword Blade Bank"
                layout="horizontal"
                nodes={[
                  { id: "rivals", label: "RIVALS -30%", sub: "18 Aug writs hit" },
                  { id: "margin", label: "MARGIN CALLS", sub: "London & Amsterdam", isRed: true },
                  { id: "bank", label: "BANK FAILS", sub: "Sword Blade Sept 24", isRed: true },
                ]}
                edges={[
                  { from: "rivals", to: "margin", label: "FORCED SELLING" },
                  { from: "margin", to: "bank", label: "NO BOE RESCUE", isRed: true },
                  { from: "bank", to: "rivals", label: "CREDIT VANISHED", isRed: true },
                ]}
                surface="ink"
                x={88}
                y={168}
                width={1744}
                height={560}
                startFrame={-12}
                seed={3658}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/marble_bank_cutout.png"
                items={[
                  { label: "SPARK (18 AUG)", value: "4 RIVAL WRITS (-30%)" },
                  { label: "SWORD BLADE BANK", value: "FAILED SEPT 24, 1720", accent: true },
                  { label: "BANK OF ENGLAND", value: "REFUSED RESCUE BAILOUT", accent: true },
                ]}
                bottom={96}
                dark
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1_A + S1_B} durationInFrames={S1_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3659}>
            <SafeKicker label="SWORD BLADE BANK FAILURE · SEPTEMBER 24, 1720" tone="red" />
            <CutoutStage
              mode="callout-pin"
              cutoutSrc="media/nbe/marble_bank_cutout.png"
              cutoutWidth={540}
              rotationDeg={-2.5}
              x={190}
              y={224}
              arrowColor={NBE_SURFACES.ink.accentText}
              noteColor="#FAFAF7"
              startFrame={-10}
              callouts={[
                {
                  fromX: 1140,
                  fromY: 280,
                  toX: 740,
                  toY: 360,
                  label: "DEPOSITORS HALTED",
                  noteX: 1170,
                  noteY: 248,
                  curveOffset: -20,
                  startFrame: -8,
                },
                {
                  fromX: 1140,
                  fromY: 500,
                  toX: 750,
                  toY: 510,
                  label: "BOE REFUSED RESCUE",
                  noteX: 1170,
                  noteY: 468,
                  curveOffset: 16,
                  startFrame: -4,
                },
              ]}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/mint_scale_cutout.png"
              items={[
                { label: "HOUSE BANKER", value: "SWORD BLADE BANK" },
                { label: "FAILURE DATE", value: "SEPT 24, 1720", accent: true },
                { label: "LIQUIDITY SHOCK", value: "CREDIT VANISHED OVERNIGHT", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_exchange_alley_3d (511..1098, 587f) ==================== */}
      {/* STRICTLY SINGLE continuous Bright Studio 3D mount confined ONLY to b02_exchange_alley_3d */}
      <Sequence from={B2.startFrame} durationInFrames={B2.durationFrames}>
        <SouthSeaExchangeDiorama
          width={1920}
          height={1080}
          mode="bubble_collapse"
          title="1720 Exchange Alley Margin-Call Collapse"
          subtitle="South Sea Stock £1,050 Peak (Jun 25) → Sword Blade Bank Fails (Sept 24) → £124 December Floor (-88%)"
          startFrame={0}
          sweepDurationFrames={B2.durationFrames}
          zoomScale={1.0}
          showCallouts
          showLedgerGrid
          editorialLayer={B2_EXCHANGE_EDITORIAL}
        />
      </Sequence>

      {/* ==================== BEAT 3: b03_odlyzko_ledger_audit (1098..1705) ==================== */}
      <Sequence from={B3.startFrame} durationInFrames={S3_A}>
        <SplitFootageDesk
          src="media/ep36/broll/broll_10.mp4"
          mode="fullbleed"
          kicker="BANK OF ENGLAND TRANSFER BOOKS · ODLYZKO (2019)"
          badgeText="~£11K DIRECT"
          badgeSub="Royal Society audit reconciled Newton's ledgers to the pound."
          playbackRate={0.54}
          brightness={1.24}
        >
          <Sequence from={0} durationInFrames={S3_A_P1}>
            <BrollStickerPopupNBE
              stickerSrc="media/ep36/share_cert_cutout.png"
              label="£32K → £21K"
              sublabel="Direct ledger drop!"
              position="top-right"
              stickerSize={170}
              startFrame={-6}
              durationFrames={S3_A_P1 + 20}
              seed={3660}
            />
          </Sequence>
          <Sequence from={S3_A_P1} durationInFrames={S3_A_P2}>
            <BrollFloatingStatChartNBE
              title="MODERN VALUE OF £20,000"
              unitLabel="MEASURINGWORTH (2020 £)"
              bars={[
                { label: "UK Retail Prices (153×)", value: 3.06, displayValue: "£3.06M RPI" },
                { label: "UK Wage Scale (2,125×)", value: 42.5, displayValue: "£42.5M WAGE", isRed: true },
              ]}
              position="top-right"
              tone="paper"
              startFrame={-6}
              durationFrames={S3_A_P2 + 20}
            />
          </Sequence>
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A} durationInFrames={S3_B}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={3661}>
              <SafeKicker label="ODLYZKO (2019) · ROYAL SOCIETY NOTES & RECORDS LEDGER AUDIT" tone="red" />
              <PnLStatement
                filingTag="BANK OF ENGLAND TRANSFER LEDGERS · ODLYZKO (2019)"
                title="Isaac Newton's 1720 South Sea Autopsy"
                period="1720–1722"
                unitNote="(GBP · Julian Old Style archival accounting)"
                valueColLabel="LEDGER VALUE"
                pctColLabel="STATUS"
                x={140}
                y={178}
                width={1640}
                rotationDeg={0.35}
                startFrame={-24}
                framesPerRow={4}
                circleRowIndex={2}
                circleStartFrame={4}
                rows={[
                  {
                    label: "Start-1720 Wealth (~10,000 South Sea stock + £19,000 govt debt)",
                    value: "£32,000",
                    pct: "BASELINE",
                  },
                  {
                    label: "Mid-1722 Audited Holdings (21,696.32 post-crash South Sea stock)",
                    value: "£21,000",
                    pct: "AUDITED",
                  },
                  {
                    label: "Conservative Direct Ledger Drop (Start-1720 vs. Mid-1722)",
                    value: "-£11,000",
                    pct: "DIRECT HIT",
                    highlightRed: true,
                    isSubtotal: true,
                  },
                  {
                    label: "Round-Trip Damage (Forfeited >£20K Spring Gain + Locked Annuities)",
                    value: "£20K–£30K",
                    pct: "£3.06M RPI",
                    isTotal: true,
                    highlightRed: true,
                  },
                ]}
                footnote="Sources: Odlyzko (2019), Royal Society Notes & Records; MeasuringWorth 1720–2020 (£3.06M RPI / £42.5M UK average earnings)."
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep36/mint_scale_cutout.png"
                items={[
                  { label: "DIRECT LEDGER HIT", value: "~£11,000 (£32K → £21K)" },
                  { label: "ROUND-TRIP DAMAGE", value: "£20,000–£30,000 TOTAL", accent: true },
                  { label: "2020 MODERN SCALE", value: "£3.06M RPI / £42.5M WAGE", accent: true },
                ]}
                bottom={96}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3_A + S3_B} durationInFrames={S3_C}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={3662}>
            <SafeKicker label="THE £20,000 BILL IN MODERN TERMS · ROYAL SOCIETY & MEASURINGWORTH" tone="red" />
            <EvidenceHighlightCard
              sourceHeader="Odlyzko (2019, Royal Society) & MeasuringWorth 1720–2020"
              filingMeta="10 YEARS OF ROYAL MINT SALARY (~£2,000/YR) · 100 YEARS OF £200/YR MIDDLE-CLASS INCOME"
              excerptLines={[
                {
                  text: "Newton's direct wealth fell roughly £11,000 from £32,000 to £21,000 — yet counting forfeited spring profits and locked Long Annuities puts round-trip damage at £20,000 to £30,000.",
                  highlightPhrase: "£20,000 to £30,000",
                  highlightColor: "red",
                  highlightFrame: -6,
                },
                {
                  text: "In 2020 pounds, £20,000 equals £3.06 million by retail price inflation (153× RPI) — or £42.5 million scaled by UK average earnings (2,125×).",
                  highlightPhrase: "£3.06 million by retail price inflation",
                  highlightColor: "red",
                  highlightFrame: 4,
                },
              ]}
              marginNote="Family lore (£20K) matched the real round-trip damage!"
              x={140}
              y={174}
              width={1640}
              startFrame={-12}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/shilling_note_cutout.png"
              items={[
                { label: "2020 RPI SCALE (153×)", value: "£3.06 MILLION", accent: true },
                { label: "2020 WAGE SCALE (2,125×)", value: "£42.5 MILLION" },
                { label: "ROYAL MINT PAY SCALE", value: "~10 YRS OF £2,000/YR", accent: true },
              ]}
              bottom={96}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_sitting_still_paradox (1705..2121) ==================== */}
      <Sequence from={B4.startFrame} durationInFrames={S4_A}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3663}>
            <SafeKicker label="THE SITTING-STILL PARADOX · ODLYZKO (2019) COUNTERFACTUAL" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 170 }}>
              <StagedMarkerLineChart
                title="DOING *NOTHING* BEAT NEWTON'S PEAK RE-ENTRY"
                subtitle="Indexed South Sea wealth (100 = Mid-1719 baseline) · Untouched stock gained +36%–50% + dividends vs. -88% peak plunge"
                surface="ink"
                framed={false}
                width={1744}
                height={610}
                maxValue={185}
                calloutText="SIT STILL: +36%–50% VS PEAK BUY: -88%"
                calloutFrame={-6}
                seed={3663}
                series={[
                  {
                    name: "Sit Still (Mid-1719 → Mid-1723): +36%–50% + Dividends",
                    isRed: false,
                    revealStartFrame: -12,
                    revealDurationFrames: 24,
                    points: [
                      { label: "MID-1719 (£119)", value: 100, displayValue: "100 BASE" },
                      { label: "JUN 25 PEAK", value: 128, displayValue: "IGNORED" },
                      { label: "DEC 1720 CRASH", value: 112, displayValue: "HELD" },
                      { label: "MID-1723 FINISH", value: 150, displayValue: "+36%–50%" },
                    ],
                  },
                  {
                    name: "Newton Peak Re-Entry (£700–£1,050): -88% Peak Drop",
                    isRed: true,
                    revealStartFrame: -4,
                    revealDurationFrames: 26,
                    points: [
                      { label: "MID-1719 (£119)", value: 100, displayValue: "£119" },
                      { label: "JUN 25 PEAK", value: 168, displayValue: "£1,050 PEAK" },
                      { label: "DEC 1720 CRASH", value: 28, displayValue: "-88% DROP" },
                      { label: "MID-1723 FINISH", value: 66, displayValue: "-£11K/-£20K+" },
                    ],
                  },
                ]}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep36/share_cert_cutout.png"
              items={[
                { label: "UNTOUCHED STOCK (1719–23)", value: "+36% TO +50% + DIVS" },
                { label: "PEAK-TO-FLOOR CRASH", value: "£1,050 → £124 (-88%)", accent: true },
                { label: "THE REAL CULPRIT", value: "JUNE PEAK RE-ENTRY", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A} durationInFrames={S4_B}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3664}>
            <SafeKicker label="THE RE-ENTRY PENALTY · WHY TIMING DESTROYED A WINNING STOCK" tone="red" />
            <div style={{ position: "absolute", left: 120, top: 174 }}>
              <BubbleReEntryTrapBoard
                width={1680}
                startFrame={-12}
                stampFrame={6}
                headline="Sitting Still Won *+50%.* Re-Buying Lost *£20,000.*"
                stampLabel="TIMING TRAP"
                stampSub="UNTOUCHED STOCK FINISHED UP"
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4_A + S4_B} durationInFrames={S4_C}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={3665}>
            <SafeKicker label="CHAPTER 05 VERDICT · THE LEDGER'S SHARPEST IRONY" tone="red" />
            <div
              style={{
                position: "absolute",
                left: 88,
                right: 88,
                top: 196,
                display: "grid",
                gridTemplateColumns: "540px 1fr",
                gap: 36,
                alignItems: "stretch",
              }}
            >
              <HeroMetricCard
                tag="UNTOUCHED STOCK (1719–1723)"
                sub="Plus cash dividends — zero trades required"
                accent="red"
                width={540}
                startFrame={-12}
              >
                <RedPenWrap mode="circle" padY={12} startFrame={2} color="#FFFFFF">
                  +36%–50%
                </RedPenWrap>
              </HeroMetricCard>

              <div
                style={{
                  backgroundColor: "#181B22",
                  border: `2.5px solid ${NBE_SURFACES.ink.accentText}`,
                  borderLeft: `10px solid ${NBE_SURFACES.ink.accentText}`,
                  padding: "32px 38px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 16,
                  boxShadow: "0 20px 44px rgba(0,0,0,0.38)",
                }}
              >
                <div
                  style={{
                    fontFamily: NBE_FONTS.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: 1.8,
                    color: NBE_SURFACES.ink.accentText,
                  }}
                >
                  THE REAL LESSON ON THE TRANSFER BOOKS
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.serif,
                    fontSize: 44,
                    fontWeight: 800,
                    color: "#FAFAF7",
                    lineHeight: 1.12,
                  }}
                >
                  Newton didn&apos;t lose because he owned South Sea. He lost because he re-entered at £700–£1,000.
                </div>
                <div
                  style={{
                    fontFamily: NBE_FONTS.body,
                    fontSize: 22,
                    fontWeight: 600,
                    color: "rgba(250,250,247,0.82)",
                    lineHeight: 1.32,
                  }}
                >
                  Locking original 1719 shares in a drawer beat active bubble chasing by over £20,000.
                </div>
              </div>
            </div>

            <CutoutSpecimenStrip
              src="media/ep36/share_cert_cutout.png"
              tag="LOCK IT IN A DRAWER"
              caption="Untouched South Sea stock (mid-1719 to mid-1723) finished +36% to +50% higher plus dividends."
              left={88}
              bottom={250}
              width={1744}
            />

            <LowerLedgerAnchor
              cutoutSrc="media/ep36/newton_bust_cutout.png"
              items={[
                { label: "LOCKED IN DRAWER", value: "+36%–50% + DIVIDENDS" },
                { label: "JUNE RE-ENTRY", value: "-£11K DIRECT / £20K–£30K TOTAL", accent: true },
                { label: "NEXT QUESTION", value: "WHO ACTUALLY BEAT 1720?", accent: true },
              ]}
              bottom={96}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
