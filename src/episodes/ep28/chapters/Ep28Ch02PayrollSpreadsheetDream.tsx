import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  BrollFloatingStatChartNBE,
  BrollRedMarkerSpotNBE,
  BrollStickerPopupNBE,
} from "../../../components/nbe/BrollOverlayKitNBE";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import {
  CutoutSpecimenStrip,
  HeroMetricCard,
  LowerLedgerAnchor,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../../../components/nbe/EpisodeEditorialKit";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  EditorialBarChart,
  MarkerFlowDiagram,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFlapCounterNBE } from "../../../components/nbe/SplitFlapCounterNBE";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_SURFACES } from "../../../design/tokens";
import { buildBeatBlooms, buildBeatSfx, getBeat, getEp28Chapter, sliceSubShots } from "./chapterHelpers";

const CH02 = getEp28Chapter("ch02");
const B1 = getBeat(CH02, "b01_cashier_wage_scale"); // 0..586 (586f)
const B2 = getBeat(CH02, "b02_pod_math_dream"); // 586..1105 (519f)
const B3 = getBeat(CH02, "b03_payback_illusion"); // 1105..1605 (500f)
const B4 = getBeat(CH02, "b04_hidden_job_blindspot"); // 1605..2038 (433f)

const S1 = sliceSubShots(B1, 148); // [147, 147, 146, 146]
const S2 = sliceSubShots(B2, 136); // [130, 130, 130, 129]
const S3 = sliceSubShots(B3, 136); // [125, 125, 125, 125]
const S4 = sliceSubShots(B4, 148); // [145, 144, 144]

/**
 * 5 unique daylight B-roll shots, 0 within-chapter repeats, 0 overlap with Ch01 or Ch03:
 * S1[0](147, broll_06_mobile_pay) + S1[3](146, broll_07_customer_browse)
 * + S2[3](129, broll_08_dollar_fan) + S3[2](125, broll_09_dollar_spread)
 * + S4[1](144, broll_10_cash_hands)
 * = 691f (33.9% of 2038f).
 */
export const brollDurationFrames = 691;

export const Ep28Ch02PayrollSpreadsheetDream: React.FC = () => {
  const sfxCues = buildBeatSfx(CH02.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_pen_scratch.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[0].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.2, durationFrames: 18 },
    { frame: B3.startFrame + S3[0].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.18, durationFrames: 22 },
    { frame: B4.startFrame + S4[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.2, durationFrames: 18 },
    { frame: B4.startFrame + S4[2].startFrame + 8, src: "audio/sfx/sfx_barcode_beep.wav", volume: 0.18, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH02.voSrc}
        bgmSrc={CH02.bgmSrc}
        bgmMode="master"
        totalFrames={CH02.durationFrames}
        bgmIntroVol={0.34}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildBeatBlooms(CH02.beats)}
        silenceDips={[{ startFrame: B4.startFrame - 12, endFrame: B4.startFrame, fadeFrames: 5 }]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: b01_cashier_wage_scale (0..586) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_06_mobile_pay.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="CHAPTER 02 · THE $98,000 PAYROLL PITCH BEHIND KIOSKS"
          badgeText="FRONT-END PAYROLL LEDGER"
          badgeSub="One of the largest controllable expenses on a grocery store's ledger: front-end cashier wages."
          brightness={1.08}
        >
          <BrollRedMarkerSpotNBE
            kind="bracket"
            x={470}
            y={220}
            width={980}
            height={340}
            label="$15.81/HR · 3.11M CASHIER JOBS NATIONWIDE"
            startFrame={10}
            durationFrames={124}
            seed={2820}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2821}>
            <SafeKicker label="BLS OEWS (MAY 2025) · WHY LABOR JUMPS OFF BOARDROOM SLIDES" tone="red" />
            <MarkerChart
              title="BLS *$32.9K* CASHIER vs. 3-FTE POD CUT"
              subtitle="Annual base wages ($ Thousands): median U.S. cashier ($15.81/hr) vs. replacing 3 clerks per pod"
              data={[
                { label: "1 Cashier (BLS)", value: 32.88, displayValue: "$32.9K" },
                { label: "2 FTE Cut", value: 65.76, displayValue: "$65.8K" },
                { label: "3-FTE Pod Cut", value: 98.64, displayValue: "$98.6K", isRed: true },
              ]}
              maxValue={115}
              startFrame={-8}
              surface="cream"
              x={88}
              y={178}
              width={1060}
              height={640}
              seed={2821}
            />
            <div style={{ position: "absolute", right: 88, top: 204 }}>
              <HeroMetricCard
                tag="MEDIAN U.S. CASHIER (BLS)"
                sub="$32,880/yr · 3.11M cashier jobs!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={10}>
                  $15.81/HR
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="CONTROLLABLE STORE COST"
              caption="Across 3.11M American cashier jobs, trimming front-end shifts looked like instant profit expansion."
              right={88}
              bottom={156}
              width={640}
            />
            <SourceBadge
              tag="U.S. BLS OEWS"
              text="May 2025 Cashiers (41-2011): $15.81/hr · $32,880/yr · 3.11M Jobs"
              right={88}
              bottom={76}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2822}>
            <SafeKicker label="NATIONWIDE PAYROLL SCALE · BOARDROOM TARGET #1" tone="red" />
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
                tag="MEDIAN HOURLY WAGE"
                sub="Latest BLS cashier benchmark!"
                accent="light"
                width={510}
              >
                $15.81
              </HeroMetricCard>
              <HeroMetricCard
                tag="ANNUAL BASE PER CLERK"
                sub="Before payroll taxes & benefits!"
                accent="ink"
                width={510}
              >
                <RedPenWrap mode="underline" padY={10} color={NBE_SURFACES.ink.accentText} startFrame={8}>
                  $32,880
                </RedPenWrap>
              </HeroMetricCard>
              <HeroMetricCard
                tag="U.S. CASHIER WORKFORCE"
                sub="Over three million front-end jobs!"
                accent="red"
                width={510}
              >
                <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={12}>
                  3.11M
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <CutoutSpecimenStrip
              src="media/nbe/cash_brick_cutout.png"
              tag="FRONT-END PAYROLL · 3.11M ROLES"
              caption="At $15.81/hr median ($32,880/yr base), front-end checkout wages jumped straight to the top of retail cost-cutting slides."
              left={88}
              bottom={156}
              width={1180}
            />
            <SourceBadge
              tag="BLS MAY 2025"
              text="SOC 41-2011 Cashiers · $15.81/hr Median · 3,106,300 Jobs"
              right={88}
              bottom={76}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_07_customer_browse.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="BOARDROOM SLIDE MATH · 3.11M CASHIER JOBS"
          badgeText="LABOR JUMPS OFF THE SLIDE"
          badgeSub="Spread $32,880 a year across more than three million cashier roles nationwide."
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="POD WAGE TARGET (BASE)"
            unitLabel="BLS MAY 2025"
            bars={[
              { label: "1 Full-Time Cashier", value: 32.88, displayValue: "$32,880/yr" },
              { label: "3 Roles Cut Per Pod", value: 98.64, displayValue: "$98,640/yr", isRed: true },
            ]}
            position="top-right"
            tone="ink"
            startFrame={-8}
            durationFrames={136}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: b02_pod_math_dream (586..1105) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2823}>
              <SafeKicker label="THE HARDWARE VENDOR PITCH · POS LANE vs. 4-KIOSK POD" tone="ink" />
              <ComparisonScaleBoard
                leftEyebrow="TRADITIONAL POS REGISTER LANE"
                leftValue={1500}
                leftPrefix="$"
                leftSub="Cheap register hardware (~$1,500) — yet demands a paid human clerk on every shift"
                unitCount={25}
                unitShape="box"
                rightEyebrow="4-KIOSK SELF-CHECKOUT POD"
                rightStat="$125,000"
                rightSub="Steep hardware upfront — yet 1 store attendant oversees 4 to 6 kiosks simultaneously!"
                rightCutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                startFrame={0}
                slamFrame={14}
                x={88}
                y={184}
                width={1744}
                height={632}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/nbe/card_cutout.png"
                items={[
                  { label: "STANDARD POS LANE", value: "~$1,500 HARDWARE" },
                  { label: "4-KIOSK POD INSTALLED", value: "~$125,000 CAPEX", accent: true },
                  { label: "ATTENDANT SPAN", value: "1 CLERK / 4–6 KIOSKS", accent: true },
                ]}
                bottom={68}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2824}>
            <SafeKicker label="UPFRONT HARDWARE GAP · 83X HIGHER REGISTER CAPEX" tone="red" />
            <div style={{ position: "absolute", left: 88, top: 186 }}>
              <EditorialBarChart
                title="4-KIOSK POD COSTS *~$125,000* INSTALLED"
                subtitle="Upfront checkout hardware & installation cost per lane cluster (excluding later AI vision upgrades)"
                rows={[
                  {
                    label: "Traditional Cashier POS Lane",
                    value: 1500,
                    displayValue: "~$1,500",
                    note: "Needs 1 clerk/lane",
                  },
                  {
                    label: "Single Self-Checkout Kiosk Unit",
                    value: 31250,
                    displayValue: "~$31.3K",
                    note: "Per-unit average",
                  },
                  {
                    label: "4-Lane Self-Checkout Pod (Installed)",
                    value: 125000,
                    displayValue: "~$125K",
                    isRed: true,
                    note: "83x POS register",
                  },
                ]}
                surface="ink"
                framed={false}
                width={1744}
                height={530}
                startFrame={2}
                rowStaggerFrames={7}
                barDurationFrames={14}
                seed={2824}
              />
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "POS REGISTER", value: "~$1,500" },
                { label: "4-KIOSK POD", value: "~$125,000", accent: true },
                { label: "VENDOR PROMISE", value: "CAPEX PAID BY WAGE CUTS", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk surface="cream">
          <MotionHold seed={2825}>
            <SafeKicker label="THE STAFFING RATIO · ONE ATTENDANT OVER 4 TO 6 KIOSKS" tone="red" />
            <MarkerFlowDiagram
              title="HOW VENDORS SOLD THE *$125K* POD"
              subtitle="Swap four dedicated shift registers for one roving attendant overseeing an entire kiosk bank"
              layout="horizontal"
              surface="cream"
              nodes={[
                { id: "m1", label: "4 POS LANES", sub: "$1.5K ea · 4 clerks" },
                { id: "m2", label: "$125K POD", sub: "4–6 kiosk bank" },
                { id: "m3", label: "1 ATTENDANT", sub: "Watches whole pod" },
                { id: "m4", label: "3 FTE CUT", sub: "+$98.6K/yr base", isRed: true },
              ]}
              edges={[
                { from: "m1", to: "m2", label: "Upgrade" },
                { from: "m2", to: "m3", label: "Consolidate" },
                { from: "m3", to: "m4", label: "Payroll Cut", isRed: true },
              ]}
              x={88}
              y={180}
              width={1744}
              height={460}
              startFrame={-24}
              seed={2825}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/pos_tip_screen_cutout.png"
              items={[
                { label: "OLD FRONT END", value: "4 PAID CASHIERS" },
                { label: "NEW KIOSK POD", value: "1 ROVING ATTENDANT", accent: true },
                { label: "NET HEADCOUNT", value: "-3 FULL-TIME ROLES", accent: true },
              ]}
              bottom={72}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_08_dollar_fan.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="ONE ATTENDANT · FOUR TO SIX KIOSKS AT ONCE"
          badgeText="STEEP CAPEX · FAST ROI PITCH"
          badgeSub="Steep hardware upfront, sure — yet one attendant overseeing four to six kiosks made executives lean in."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="4–6 KIOSKS"
            sublabel="Just 1 clerk watching!"
            position="top-right"
            stickerSize={196}
            startFrame={8}
            durationFrames={112}
            seed={2826}
          />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 3: b03_payback_illusion (1105..1605) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={16}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2827}>
              <SafeKicker label="THE NAPKIN MATH · SIGN THE PURCHASE ORDER" tone="red" />
              <ThermalReceipt
                header="4-KIOSK POD PAYBACK AUDIT"
                subHeader="BASE WAGES ONLY · BLS MAY 2025"
                items={[
                  { label: "4 Cashiers → 1 Attendant", price: "3 FTE CUT", sublabel: "Full-time equivalents saved" },
                  { label: "Median Cashier Base", price: "$32,880/YR", sublabel: "$15.81/hr × 2,080 hrs" },
                  { label: "Annual Base Wage Cut", price: "+$98,640/YR", sublabel: "Excludes tax & scheduling" },
                  { label: "4-Kiosk Pod CapEx", price: "-$125,000", sublabel: "Installed hardware outlay" },
                  { label: "Paper Payback", price: "~1.27 YRS", sublabel: "Barely over 1 year w/ tax" },
                ]}
                footer="4 CASHIERS -> 1 ATTENDANT = +$98,640/YR"
                circleIndex={2}
                circleStartFrame={14}
                x={104}
                y={178}
                width={660}
                printStartFrame={-18}
                framesPerLine={4}
              />
              <div style={{ position: "absolute", left: 836, top: 204, width: 996 }}>
                <HeroMetricCard
                  tag="4 CASHIERS → 1 ATTENDANT"
                  sub="Base wage savings per pod, every year!"
                  accent="red"
                  width={510}
                >
                  <RedPenWrap mode="circle" padY={10} color="#FFFFFF" startFrame={10}>
                    +$98,640
                  </RedPenWrap>
                </HeroMetricCard>
              </div>
              <CutoutSpecimenStrip
                src="media/nbe/cash_brick_cutout.png"
                tag="PAYBACK IN BARELY OVER A YEAR"
                caption="Factor in payroll taxes and scheduling overhead, and $125K metal boxes promised full payback in ~13–15 months."
                right={88}
                bottom={156}
                width={996}
              />
              <SourceBadge
                tag="BLS MAY 2025"
                text="3 × $32,880 = $98,640/yr Base Wages · $125K Pod CapEx"
                right={88}
                bottom={76}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2828}>
            <SafeKicker label="THE PAPER PAYBACK CURVE · BEFORE SHRINK ENTERS" tone="red" />
            <MarkerWaterfallChart
              title="WHY CHAINS *SIGNED* THE PURCHASE ORDER"
              subtitle="Boardroom spreadsheet ($ Thousands): upfront $125K pod vs. Year-1 labor offsets (assuming 0% extra shrink)"
              steps={[
                { label: "Pod CapEx", delta: -125, displayValue: "-$125K", kind: "start" },
                { label: "3-FTE Wages", delta: 98.6, displayValue: "+$98.6K", kind: "positive" },
                { label: "Tax & Sched.", delta: 18.0, displayValue: "+$18K", kind: "positive" },
                { label: "Yr-1 Balance", delta: -8.4, displayValue: "-$8.4K", kind: "total", isRed: true },
                { label: "Yr-2 Paper Win", delta: 98.6, displayValue: "+$98.6K", kind: "positive" },
              ]}
              surface="ink"
              x={88}
              y={178}
              width={1744}
              height={620}
              startFrame={-8}
              seed={2828}
            />
            <LowerLedgerAnchor
              cutoutSrc="media/nbe/rubber_stamp_cutout.png"
              items={[
                { label: "UPFRONT OUTLAY", value: "-$125,000" },
                { label: "YR-1 LABOR OFFSET", value: "+$98.6K BASE + TAX" },
                { label: "PAPER PAYBACK", value: "~13–15 MONTHS", accent: true },
              ]}
              bottom={64}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_09_dollar_spread.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="PAYROLL TAXES & SCHEDULING OVERHEAD · FULL PAYBACK"
          badgeText="BARELY OVER A YEAR"
          badgeSub="Run that napkin math on paper, and almost any retail CFO would have signed the purchase order."
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/rubber_stamp_cutout.png"
            label="PO APPROVED"
            sublabel="~1.3 yr paper ROI!"
            position="top-right"
            stickerSize={192}
            startFrame={8}
            durationFrames={108}
            seed={2829}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <GraphPaperDesk surface="crimson">
          <MotionHold seed={2830}>
            <SafeKicker label="THE UNSPOKEN ASSUMPTION · PURE SAVINGS AFTER YEAR ONE" tone="ink" />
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
                label="PAST THE BREAK-EVEN DATE ON PAPER"
                fromValue="$125K CAPEX"
                toValue="PURE SAVINGS?"
                flipFrame={10}
                flipDuration={14}
                tone="ink"
                width={840}
                fontSize={72}
              />
              <HeroMetricCard
                tag="WHAT THE SHEET ASSUMED"
                sub="Zero extra missing merchandise!"
                accent="light"
                width={500}
              >
                <RedPenWrap mode="x-strike" padY={10} startFrame={14}>
                  0% LEAK?
                </RedPenWrap>
              </HeroMetricCard>
            </div>
            <LowerLedgerAnchor
              cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
              items={[
                { label: "YEAR 1 GOAL", value: "PAY OFF $125K BOXES" },
                { label: "YEARS 2–5 DREAM", value: "+$98.6K/YR PURE GAIN" },
                { label: "MISSING LINE ITEM", value: "INVENTORY SHRINK", accent: true },
              ]}
              bottom={72}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 4: b04_hidden_job_blindspot (1605..2038) ==================== */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={14}>
          <GraphPaperDesk surface="cream">
            <MotionHold seed={2831}>
              <SafeKicker label="THE HUGE REALITY EXECUTIVES MISSED · FRONT-END BLINDSPOT" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="OPERATIONAL AUDIT · WHAT HUMAN CASHIERS ACTUALLY DO"
                filingMeta="FRONT-END LOSS PREVENTION · SPREADSHEET vs. STORE FLOOR"
                excerptLines={[
                  {
                    text: "Executives treated human cashiers like slow barcode-scanning machines that could be swapped out for free customer hands.",
                    highlightPhrase: "slow barcode-scanning machines",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "In reality, CASHIERS GUARD INVENTORY while moving every single loaded cart out the door.",
                    highlightPhrase: "CASHIERS GUARD INVENTORY",
                    highlightColor: "red",
                    highlightFrame: 18,
                  },
                ]}
                marginNote="Trained clerks are the store's #1 loss filter!"
                x={140}
                y={192}
                width={1540}
                startFrame={-8}
              />
              <LowerLedgerAnchor
                cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
                items={[
                  { label: "BOARDROOM VIEW", value: "SLOW BARCODE SCANNERS" },
                  { label: "STORE FLOOR TRUTH", value: "CASHIERS GUARD INVENTORY", accent: true },
                  { label: "HIDDEN VALUE", value: "REAL-TIME LOSS FILTER", accent: true },
                ]}
                bottom={72}
              />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <SplitFootageDesk
          src="media/ep28/broll/broll_10_cash_hands.mp4"
          playbackRate={0.96}
          mode="fullbleed"
          kicker="TRAINED CLERKS · SPEED PLUS INVENTORY PROTECTION"
          badgeText="CASHIERS GUARD INVENTORY"
          badgeSub="Every beep, bottom-of-cart water pack, and produce PLU code gets checked automatically by trained eyes."
          brightness={1.04}
        >
          <BrollRedMarkerSpotNBE
            kind="circle"
            x={600}
            y={230}
            width={720}
            height={320}
            label="HUMAN LOSS FILTER AT EVERY LANE"
            startFrame={10}
            durationFrames={120}
            seed={2832}
          />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <GraphPaperDesk surface="ink">
          <MotionHold seed={2833}>
            <SafeKicker label="THE HIDDEN JOB · WHAT VANISHED WHEN CLERKS LEFT" tone="red" />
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
                  label: "HEARS EVERY BEEP",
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
                  label: "SPOTS BOTTOM CART",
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
                { label: "WHAT THEY CUT", value: "3 CASHIER WAGES" },
                { label: "WHAT THEY LOST", value: "FRONT-END LOSS GUARD", accent: true },
                { label: "UP NEXT (CH03)", value: "THE 2% MARGIN TRAP", accent: true },
              ]}
              bottom={68}
              dark
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
