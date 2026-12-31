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
import { CheckoutLeakageLedgerBoard } from "../../../components/nbe/CheckoutLeakageLedgerBoard";
import { buildVerticalBlooms, buildVerticalSfx, getEp28Vertical, getVBeat, sliceVSubShots } from "./verticalHelpers";

const CLIP = getEp28Vertical("short1");
const B1 = getVBeat(CLIP, "hook"); // 0..247 (247f)
const B2 = getVBeat(CLIP, "payroll_bait"); // 247..643 (396f)
const B3 = getVBeat(CLIP, "margin_wipeout"); // 643..1154 (511f)
const B4 = getVBeat(CLIP, "loop_turn"); // 1154..1358 (204f)

const S1 = sliceVSubShots(B1, 84); // [83, 82, 82]
const S2 = sliceVSubShots(B2, 80); // [80, 79, 79, 79, 79]
const S3 = sliceVSubShots(B3, 86); // [86, 85, 85, 85, 85, 85]
const S4 = sliceVSubShots(B4, 68); // [68, 68, 68]

/**
 * 8 unique daylight B-roll shots (exact ep28_tsx_plan short1 allocation broll_01..broll_08, 0 duplicates, <= 2.83s per cut):
 * S1[0](83, broll_01_cart_aisle) + S1[2](82, broll_02_cart_row)
 * + S2[0](80, broll_04_cashier_count) + S2[2](79, broll_05_cashier_hand) + S2[4](79, broll_06_mobile_pay)
 * + S3[1](85, broll_07_customer_browse) + S3[3](85, broll_08_dollar_fan) + S3[5](85, broll_03_mall_dome)
 * = 658f (48.5% of 1358f).
 */
export const brollDurationFrames = 658;

/** Aligns VerticalEvidenceStrip cleanly inside SAFE_9X16 (x: 72..888) below VerticalProgressBar (top: 300). */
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
    <VerticalEvidenceStrip badge={badge} sourceRight={sourceRight} top={300} />
  </div>
);

export const Ep28Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: 4, src: "audio/sfx/sfx_barcode_beep.wav", volume: 0.18, durationFrames: 18 },
    { frame: B2.startFrame + S2[3].startFrame + 2, src: "audio/sfx/sfx_card_slap.wav", volume: 0.2, durationFrames: 16 },
    { frame: B3.startFrame + S3[0].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.22, durationFrames: 16 },
    { frame: B3.startFrame + S3[4].startFrame + 2, src: "audio/sfx/sub_drop.wav", volume: 0.2, durationFrames: 20 },
    { frame: B4.startFrame + S4[1].startFrame + 2, src: "audio/sfx/paper_snap.wav", volume: 0.2, durationFrames: 16 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        bgmMode="embedded"
        totalFrames={CLIP.durationFrames}
        bgmIntroVol={0.36}
        bgmUnderVoVol={0.28}
        bgmOutroVol={0.34}
        pauseBloomWindows={buildVerticalBlooms(CLIP.beats)}
        silenceDips={[
          { startFrame: 617, endFrame: 633, fadeFrames: 4 },
          { startFrame: 1132, endFrame: 1148, fadeFrames: 4 },
        ]}
        sfxCues={sfxCues}
      />

      {/* Beat 1: hook (0..247) */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_01_cart_aisle.mp4"
          kicker="GROCERY UNIT ECONOMICS · FMI"
          headline="$100 → $2 PROFIT"
          markerSub="Stores keep barely 2 cents per dollar."
          durationFrames={S1[0].durationFrames}
          brightness={1.12}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            label="RAZOR MARGIN"
            sublabel="1.6–2.1% net kept!"
            position="bottom-right"
            stickerSize={148}
            vertical
            startFrame={4}
            durationFrames={72}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="THE 10-CART WIPEOUT · FMI"
          title="1 STEAK = ~10 CARTS"
          sub="One unscanned $20 steak erases nearly ten full paid carts!"
          sourceRight="FMI SPEAKS (2023–25)"
          rows={[
            { label: "Paid $100 Cart Profit", value: "~$2.00 NET" },
            { label: "One Unscanned Steak", value: "-$20.00 LOSS", accent: true },
            { label: "Paid Carts Wiped Out", value: "~10 CARTS", accent: true },
          ]}
          footer="GROCERY NET MARGIN: 1.6% (2023) TO ~2.1% (2025)"
          bottomCallout={{
            label: "MARGIN WIPEOUT",
            note: "1 missed $20 scan erases 10 sales",
            metric: "~10 CARTS",
          }}
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_02_cart_row.mp4"
          kicker="TEN PAID CARTS · ZERO PROFIT"
          headline="ONE MISSED BEEP"
          markerSub="Wipes out ten shoppers' checkout margin."
          durationFrames={S1[2].durationFrames}
          brightness={1.1}
        />
      </Sequence>

      {/* Beat 2: payroll_bait (247..643) */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_04_cashier_count.mp4"
          kicker="BLS MAY 2025 · CASHIER WAGES"
          headline="4 → 1 ATTENDANT"
          markerSub="Retailers swapped 4 lanes for 1 monitor."
          durationFrames={S2[0].durationFrames}
          brightness={1.06}
        >
          <BrollStickerPopupNBE
            stickerSrc="media/nbe/cash_brick_cutout.png"
            label="BASE PAYROLL CUT"
            sublabel="$15.81/hr × 3 cut!"
            position="bottom-left"
            stickerSize={148}
            vertical
            startFrame={6}
            durationFrames={68}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="THE SPREADSHEET PITCH · BLS"
          title="+$98,640 / YR"
          sub="Replacing 4 cashiers with 1 attendant looked like pure savings!"
          sourceRight="BLS OEWS MAY 2025"
          rows={[
            { label: "Median Cashier Wage", value: "$15.81 / HR" },
            { label: "3 Cashiers Replaced", value: "+$98,640 / YR", accent: true },
            { label: "4-Kiosk Pod CapEx", value: "~$125,000", accent: true },
          ]}
          footer="3.11M US CASHIERS · $32,880/YR MEDIAN BASE WAGE"
          bottomCallout={{
            label: "PAPER SAVINGS",
            note: "Before real lane shrink hits",
            metric: "+$98.6K",
          }}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_05_cashier_hand.mp4"
          kicker="BASE WAGE ARITHMETIC"
          headline="$98,640 SAVED"
          markerSub="On paper, cutting 3 wages looked easy."
          durationFrames={S2[2].durationFrames}
          brightness={1.04}
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="FREE CUSTOMER LABOR · THE PITCH" sourceRight="BLS · ECR LOSS" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            x={556}
            y={404}
            cutoutWidth={268}
            rotationDeg={-6}
            startFrame={-24}
            callouts={[
              {
                label: "YOU SCAN\nFOR $0 / HR",
                noteX: 84,
                noteY: 422,
                fromX: 332,
                fromY: 492,
                toX: 562,
                toY: 486,
                curveOffset: -24,
                startFrame: -14,
              },
              {
                label: "NO TRAINED\nCASHIER EYE",
                noteX: 84,
                noteY: 632,
                fromX: 362,
                fromY: 696,
                toX: 630,
                toY: 668,
                curveOffset: 22,
                startFrame: -8,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 862,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.ink,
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
              UNPAID CLERK SPREADSHEET ASSUMPTION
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
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Trained Cashier Pay (BLS)
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                $15.81 / HR
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Shopper Scan &amp; Bag Wage
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                $0 / HR
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/cash_brick_cutout.png"
            tag="SPREADSHEET BLIND SPOT"
            caption="Payroll savings only hold if unpaid shoppers scan every single barcode cleanly."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="BLS MAY 2025"
            text="4 Cashiers → 1 Attendant · $98,640 Base Wages"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_06_mobile_pay.mp4"
          kicker="CORPORATE SPREADSHEET DREAM"
          headline="FREE LABOR"
          markerSub="Shoppers scanned & bagged for $0."
          durationFrames={S2[4].durationFrames}
          brightness={1.1}
        />
      </Sequence>

      {/* Beat 3: margin_wipeout (643..1154) */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk surface="cream" vertical>
            <SafeEvidenceStrip badge="EP28 FORENSIC LEDGER · POD BREAK-EVEN" sourceRight="ECR · BLS · FMI" />
            <MotionHold seed={281}>
              <div
                style={{
                  position: "absolute",
                  left: SAFE_9X16.left + 4,
                  top: 364,
                  width: 916,
                  transform: "scale(0.88)",
                  transformOrigin: "top left",
                }}
              >
                <CheckoutLeakageLedgerBoard
                  compact
                  width={916}
                  startFrame={-24}
                  stampFrame={10}
                  modelBadge="4-KIOSK POD BREAK-EVEN"
                  sourceTag="ECR · BLS · FMI"
                  headline="Wage Cut vs. *2× Shrink*"
                  laborRows={[
                    { label: "CASHIER WAGE", value: "$15.81/HR", sub: "BLS May 2025 median" },
                    { label: "4 → 1 ATTENDANT", value: "+$98.6K/YR", sub: "3 FTE wages cut/pod", accent: true },
                    { label: "4-KIOSK CAPEX", value: "~$125K", sub: "vs. $1.5K POS lane" },
                  ]}
                  stampLabel="WIPED OUT"
                  stampSub="NET NEGATIVE POD"
                />
              </div>
            </MotionHold>
            <CutoutSpecimenStrip
              src="media/ep28/cutouts/barcode_scanner_cutout.png"
              tag="POD BREAK-EVEN FLIP"
              caption="On ~$8M/yr pod volume, +1.5% extra shrink (-$120K) wipes out $98.6K in wage cuts."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ECR · BLS · FMI"
              text="4-Lane SCO Pod · +$98.6K Wages vs. -$120K+ Shrink"
              left={SAFE_9X16.left + 8}
              bottom={636}
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_07_customer_browse.mp4"
          kicker="INDEPENDENT AUDIT · ECR LOSS"
          headline="MISSING GOODS"
          markerSub="Auditors measured actual lane shrink."
          durationFrames={S3[1].durationFrames}
          brightness={1.08}
        >
          <BrollFloatingStatChartNBE
            title="SCO LOSS MULTIPLIER"
            unitLabel="ECR / NRF"
            bars={[
              { label: "High-SCO Format Loss", value: 4.0, displayValue: "~4.0%", isRed: true },
              { label: "US Retail Shrink Avg", value: 1.6, displayValue: "1.6%" },
            ]}
            position="bottom-right"
            tone="ink"
            vertical
            startFrame={-10}
            durationFrames={82}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk surface="ink" vertical>
            <SafeEvidenceStrip badge="SHRINK GAP · STAFFED vs. KIOSK" sourceRight="ECR · NRF · FMI" />
            <div style={{ position: "absolute", left: SAFE_9X16.left + 6, top: 368 }}>
              <EditorialBarChart
                title="2× HIGHER *LOSS*"
                subtitle="Missing inventory rate vs. thin grocery profit margin"
                rows={[
                  { label: "High-SCO Format Loss", value: 4.0, displayValue: "~4.0%", isRed: true, note: "up to +147% higher" },
                  { label: "Grocery Net Margin", value: 2.1, displayValue: "1.6–2.1%", note: "FMI thin buffer" },
                  { label: "US Retail Shrink Avg", value: 1.6, displayValue: "1.6%", note: "NRF baseline" },
                ]}
                surface="ink"
                framed={false}
                width={SAFE_9X16.width - 12}
                height={540}
                startFrame={-18}
                rowStaggerFrames={6}
                barDurationFrames={14}
                seed={281}
              />
            </div>
            <CutoutSpecimenStrip
              src="media/ep28/cutouts/banana_bunch_cutout.png"
              tag="UP TO +147% HIGHER LOSS"
              caption="University of Leicester / ECR audits measured 33% to 147% higher loss at self-checkout."
              left={SAFE_9X16.left + 8}
              bottom={698}
              width={SAFE_9X16.width - 16}
            />
            <SourceBadge
              tag="ECR · NRF · FMI"
              text="1.6% US Avg vs. ~4.0% High-SCO (+33%–147%)"
              left={SAFE_9X16.left + 8}
              bottom={636}
              dark
            />
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_08_dollar_fan.mp4"
          kicker="RAZOR-THIN GROCERY MARGIN"
          headline="1.6–2.1% NET"
          markerSub="Zero cushion for double the shrink."
          durationFrames={S3[3].durationFrames}
          brightness={1.06}
        >
          <BrollFloatingStatChartNBE
            title="4-LANE POD MATH"
            unitLabel="PER YEAR"
            bars={[
              { label: "Extra Shrink Leak", value: 120, displayValue: "-$120K+", isRed: true },
              { label: "Base Wage Savings", value: 98.6, displayValue: "+$98.6K" },
            ]}
            position="bottom-left"
            tone="paper"
            vertical
            startFrame={4}
            durationFrames={76}
          />
        </VerticalFullBleedBroll>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="PAYROLL WIPED OUT · NET LOSS"
          title="INTO THE RED"
          sub="An extra sliver of shrink erases every dollar saved on wages!"
          sourceRight="ECR · BLS · FMI"
          rows={[
            { label: "Base Wages Cut (3 FTE)", value: "+$98,640 / YR" },
            { label: "Extra Shrink (+1.5% Vol)", value: "-$120,000 / YR", accent: true },
            { label: "Net Kiosk Pod Margin", value: "NEGATIVE", accent: true },
          ]}
          footer="EXCLUDES ~$125K POD CAPEX, IT & AI VISION CAMERAS"
          bottomCallout={{
            label: "NET POD VERDICT",
            note: "Leakage exceeds base payroll cut",
            metric: "IN THE RED",
          }}
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep28/broll/broll_03_mall_dome.mp4"
          kicker="FLOOR ECONOMICS REVERSED"
          headline="SAVINGS GONE"
          markerSub="Extra shrink flips the whole pod red."
          durationFrames={S3[5].durationFrames}
          brightness={1.1}
        />
      </Sequence>

      {/* Beat 4: loop_turn (1154..1358) — ZERO promo outro; seamless loop into Beat 1 */}
      <Sequence from={B4.startFrame + S4[0].startFrame} durationInFrames={S4[0].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="ink"
          eyebrow="THE GREAT RETAIL RETREAT"
          title="CAPS & PULLOUTS"
          sub="Target capped express lanes; Dollar General pulled 12,000 stores!"
          sourceRight="TARGET · DG (2024)"
          rows={[
            { label: "Target Express Cap", value: "<= 10 ITEMS", accent: true },
            { label: "Dollar General Pullout", value: "12,000 STORES", accent: true },
            { label: "Booths (UK Grocer)", value: "26 OF 28 CUT" },
          ]}
          footer="MARCH–JUNE 2024 RETAIL CHECKOUT REVERSAL"
          bottomCallout={{
            label: "FLOOR RETREAT",
            note: "Machines capped or ripped off floor",
            metric: "12K STORES",
          }}
        />
      </Sequence>

      <Sequence from={B4.startFrame + S4[1].startFrame} durationInFrames={S4[1].durationFrames}>
        <GraphPaperDesk surface="cream" vertical>
          <SafeEvidenceStrip badge="EXPRESS CAPS · KIOSK PULLOUTS" sourceRight="TARGET · DG · FMI" />
          <CutoutStage
            mode="callout-pin"
            cutoutSrc="media/ep28/cutouts/barcode_scanner_cutout.png"
            x={558}
            y={404}
            cutoutWidth={256}
            rotationDeg={6}
            startFrame={-24}
            callouts={[
              {
                label: "TARGET:\n10-ITEM CAP",
                noteX: 84,
                noteY: 422,
                fromX: 334,
                fromY: 492,
                toX: 564,
                toY: 486,
                curveOffset: -22,
                startFrame: -14,
              },
              {
                label: "12,000 STORES\nPULLED BACK",
                noteX: 84,
                noteY: 632,
                fromX: 376,
                fromY: 696,
                toX: 624,
                toY: 668,
                curveOffset: 24,
                startFrame: -8,
              },
            ]}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left + 8,
              top: 862,
              width: SAFE_9X16.width - 16,
              backgroundColor: NBE_COLORS.ink,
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
              2024 CHECKOUT FLOOR REVERSAL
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
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Target Express Limit
              </span>
              <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
                10 ITEMS MAX
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 8 }}>
              <span style={{ fontFamily: NBE_FONTS.body, fontSize: 21, fontWeight: 700, color: "#FFFFFF" }}>
                Dollar General Kiosk Cut
              </span>
              <span
                style={{
                  fontFamily: NBE_FONTS.condensed,
                  fontSize: 34,
                  fontWeight: 700,
                  color: NBE_SURFACES.ink.accentText,
                }}
              >
                12,000 STORES
              </span>
            </div>
          </div>
          <CutoutSpecimenStrip
            src="media/nbe/cash_brick_cutout.png"
            tag="THIN MARGIN REALITY"
            caption="When every $100 cart nets barely $2, extra checkout shrink flips the math fast."
            left={SAFE_9X16.left + 8}
            bottom={698}
            width={SAFE_9X16.width - 16}
          />
          <SourceBadge
            tag="TARGET · DG · FMI"
            text="Express Caps & Pullouts · 2024 Floor Reversal"
            left={SAFE_9X16.left + 8}
            bottom={636}
          />
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B4.startFrame + S4[2].startFrame} durationInFrames={S4[2].durationFrames}>
        <VerticalForensicSlab
          revealStartFrame={-46}
          surface="crimson"
          eyebrow="THE 10-CART MATH · LOOP"
          title="BECAUSE..."
          sub="One missed $20 steak still wipes out ten paid grocery carts!"
          sourceRight="FMI · ECR · BLS"
          rows={[
            { label: "$100 Cart Net Profit", value: "~$2.00 KEPT" },
            { label: "High-SCO Loss Rate", value: "UP TO 2×+", accent: true },
            { label: "Payroll Pitch Outcome", value: "WIPED OUT", accent: true },
          ]}
          footer="WHEN YOU PAY $100 FOR GROCERIES..."
          bottomCallout={{
            label: "LOOP BACK",
            note: "Store keeps barely $2 per $100 cart",
            metric: "$100 → $2",
          }}
        />
      </Sequence>

      <VerticalCaptionBand words={CLIP.words} />
      <VerticalProgressBar totalFrames={CLIP.durationFrames} />
    </AbsoluteFill>
  );
};
