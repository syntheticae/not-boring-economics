import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { IsoDiorama } from "../../../components/nbe/IsoDiorama";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import {
  SAFE_9X16,
  Vertical3DStageCard,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalSplitStack,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp01Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp01Vertical("teaser1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_receipt");
const bHotdog = B("hotdog_150");
const bChicken = B("chicken_499");
const bLine3 = B("line3_65");
const bSales = B("sales_270b");
const bMargin = B("margin_2cents");
const bFees = B("fees_532b");
const bShare = B("share_51pct");
const bDiorama = B("diorama_vault");
const bCta = B("cta_audit");

const [hookA, hookB] = splitHalf(bHook.durationFrames);
const [hdA, hdB] = splitHalf(bHotdog.durationFrames);
const [l3A, l3B] = splitHalf(bLine3.durationFrames);
const [saA, saB] = splitHalf(bSales.durationFrames);
const [maA, maB] = splitHalf(bMargin.durationFrames);
const [feA, feB] = splitHalf(bFees.durationFrames);
const dioIntro = Math.min(30, Math.floor(bDiorama.durationFrames * 0.24));
const dio3d = bDiorama.durationFrames - dioIntro;
const [ctaA, ctaB] = splitHalf(bCta.durationFrames);

// Exact B-roll frames (sum = fullbleed + split footage sequences; excludes broll_02_cart.mp4!)
export const brollDurationFrames = 565;

export const Ep01Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bHotdog.startFrame + 6, src: "audio/ep01/sfx_receipt_print.wav", volume: 0.34, durationFrames: 38 },
    { frame: bLine3.startFrame + 16, src: "audio/ep01/sfx_marker_squeak.wav", volume: 0.42, durationFrames: 26 },
    { frame: bFees.startFrame + feA, src: "audio/ep01/sfx_cha_ching.wav", volume: 0.48, durationFrames: 45 },
    { frame: bShare.startFrame + 8, src: "audio/ep01/sfx_punch_hit.wav", volume: 0.45, durationFrames: 30 },
  ]);

  // 0.50s (15f) silence dip right before the $5.32B reveal card
  const silenceDips = [
    { startFrame: Math.max(0, bFees.startFrame + feA - 15), endFrame: bFees.startFrame + feA, fadeFrames: 4 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CLIP.voSrc}
        bgmSrc={CLIP.bgmSrc}
        totalFrames={CLIP.durationFrames}
        sfxCues={sfxCues}
        silenceDips={silenceDips}
        bgmIntroVol={0.22}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
      />

      {/* Beat 1: Cold open daylight warehouse -> bold crimson $275B card */}
      <Sequence from={bHook.startFrame} durationInFrames={hookA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_01_warehouse.mp4"
          kicker="FY2025 FORM 10-K · AUDIT"
          headline="ONE RECEIPT."
          markerSub="$275B empire hiding inside"
          durationFrames={hookA}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hookA} durationInFrames={hookB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: SAFE_9X16.width, marginRight: 120, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.5, color: "#FFD43B" }}>
              COSTCO WHOLESALE
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92, letterSpacing: -4 }}>
              $275B
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.hand, fontSize: 64, fontWeight: 700, color: "#FFD43B", transform: "rotate(-2deg)" }}>
              read the receipt!
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: $1.50 hot dog split + cutout */}
      <Sequence from={bHotdog.startFrame} durationInFrames={hdA}>
        <VerticalSplitStack
          src="media/ep01/broll/broll_03_food.mp4"
          kicker="LINE 1 · SINCE 1985"
          markerTag="never raised once"
          durationFrames={hdA}
          topHeight={760}
        >
          <ThermalReceipt
            header="COSTCO AUDIT"
            subHeader="LINE 1 CHECK"
            items={[{ label: "HOT DOG + SODA", price: "$1.50", sublabel: "Same price since 1985" }]}
            footer="FOOD COURT ANCHOR"
            showBarcode={false}
            printStartFrame={-4}
            framesPerLine={6}
            x={SAFE_9X16.left + 38}
            y={820}
            width={740}
            rotationDeg={-1.4}
          />
        </VerticalSplitStack>
      </Sequence>
      <Sequence from={bHotdog.startFrame + hdA} durationInFrames={hdB}>
        <GraphPaperDesk drift scale={1.03}>
          <div style={{ position: "absolute", left: SAFE_9X16.left, top: 320, width: SAFE_9X16.width, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.2, color: NBE_COLORS.muted }}>
              40 YEARS · ZERO PRICE HIKES
            </div>
            <div style={{ marginTop: 26, fontFamily: NBE_FONTS.serif, fontSize: 122, fontWeight: 900, color: NBE_COLORS.ink, lineHeight: 0.94 }}>
              $1.50
            </div>
          </div>
          <PhotoCutout
            src="media/nbe/hotdog_cutout.png"
            x={160}
            y={615}
            width={640}
            rotationDeg={-4}
            startFrame={0}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 3: $4.99 chicken */}
      <Sequence from={bChicken.startFrame} durationInFrames={bChicken.durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_11_rotisserie.mp4"
          kicker="LINE 2 · LOSS LEADER"
          headline="$4.99 BIRD"
          markerSub="barely breaking even"
          durationFrames={bChicken.durationFrames}
          headlineTop={450}
        />
      </Sequence>

      {/* Beat 4: Line 3 $65 circled -> card terminal B-roll */}
      <Sequence from={bLine3.startFrame} durationInFrames={l3A}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="WAREHOUSE RECEIPT"
            subHeader="STOP & READ LINE 3"
            items={[
              { label: "HOT DOG + SODA", price: "$1.50", muted: true },
              { label: "ROTISSERIE CHICKEN", price: "$4.99", muted: true },
              { label: "GOLD STAR CARD", price: "$65.00", sublabel: "Annual fee just to enter" },
            ]}
            footer="THE REAL ENGINE"
            highlightIndex={2}
            highlightStartFrame={6}
            circleIndex={2}
            circleStartFrame={10}
            printStartFrame={-8}
            framesPerLine={5}
            x={SAFE_9X16.left + 32}
            y={375}
            width={752}
            rotationDeg={-1.6}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bLine3.startFrame + l3A} durationInFrames={l3B}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_06_card.mp4"
          kicker="LINE 3 · ACCESS FEE"
          headline="$65 / YEAR"
          markerSub="before you buy a single box"
          durationFrames={l3B}
        />
      </Sequence>

      {/* Beat 5: $269.9B sales */}
      <Sequence from={bSales.startFrame} durationInFrames={saA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_04_shelves.mp4"
          kicker="FY2025 NET SALES"
          headline="$269.9B"
          markerSub="bulk merchandise sold"
          durationFrames={saA}
          headlineTop={480}
        />
      </Sequence>
      <Sequence from={bSales.startFrame + saA} durationInFrames={saB}>
        <VerticalStatCard
          kicker="FY2025 FORM 10-K · MERCHANDISE"
          bigNumber="$269.9B"
          unitLabel="Annual Net Sales"
          subNote="up 8.1% year over year"
          circle={false}
          durationFrames={saB}
        />
      </Sequence>

      {/* Beat 6: Retail kept $5.06B (<2¢ per dollar) */}
      <Sequence from={bMargin.startFrame} durationInFrames={maA}>
        <GraphPaperDesk drift>
          <PnLStatement
            filingTag="FY2025 · RETAIL EX-FEES"
            title="Operating Profit"
            period="FY2025"
            rows={[
              { label: "Net Sales", value: "$269,912", pct: "100%" },
              { label: "Merchandise Cost", value: "-$239,886", pct: "-88.9%", indent: true },
              { label: "SG&A Overhead", value: "-$24,966", pct: "-9.3%", indent: true },
              { label: "Retail Op. Income", value: "$5,060", pct: "1.87%", isTotal: true, highlightRed: true },
            ]}
            activeRowIndex={3}
            circleRowIndex={3}
            circleStartFrame={18}
            startFrame={0}
            framesPerRow={8}
            x={SAFE_9X16.left}
            y={500}
            width={SAFE_9X16.width}
            rotationDeg={-0.6}
            footnote="Costco FY2025 Form 10-K (USD in millions)"
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bMargin.startFrame + maA} durationInFrames={maB}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_05_forklift.mp4"
          kicker="RAZOR-THIN RETAIL"
          headline="< 2¢ KEPT"
          markerSub="on every dollar scanned"
          durationFrames={maB}
          headlineTop={470}
        />
      </Sequence>

      {/* Beat 7: [SILENCE DIP] -> $5.32B Membership Fees */}
      <Sequence from={bFees.startFrame} durationInFrames={feA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_06_card.mp4"
          kicker="NOW CHECK THE CARD"
          headline="PURE MARGIN"
          durationFrames={feA}
          headlineTop={390}
        >
          <PhotoCutout
            src="media/nbe/card_cutout.png"
            x={160}
            y={690}
            width={620}
            rotationDeg={-5}
            startFrame={4}
          />
        </VerticalFullBleedBroll>
      </Sequence>
      <Sequence from={bFees.startFrame + feA} durationInFrames={feB}>
        <VerticalStatCard
          kicker="MEMBERSHIP FEES · 1.93% OF REV"
          bigNumber="$5.32B"
          unitLabel="High-Margin Fee Income"
          subNote="almost zero extra cost"
          circle
          durationFrames={feB}
        />
      </Sequence>

      {/* Beat 8: 51.3% Operating Profit Chart */}
      <Sequence from={bShare.startFrame} durationInFrames={bShare.durationFrames}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Operating Profit Split"
            subtitle="FY2025 TOTAL: $10.38B (FORM 10-K)"
            data={[
              { label: "Retail Goods", value: 5.06, displayValue: "$5.06B" },
              { label: "Card Fees", value: 5.32, displayValue: "$5.32B", isRed: true },
            ]}
            maxValue={6.4}
            x={SAFE_9X16.left}
            y={375}
            width={SAFE_9X16.width}
            height={780}
            startFrame={0}
            seed={41}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 1170,
              width: SAFE_9X16.width,
              textAlign: "center",
              fontFamily: NBE_FONTS.hand,
              fontSize: 58,
              fontWeight: 700,
              color: NBE_COLORS.red,
            }}
          >
            <RedPenWrap mode="underline" startFrame={16} durationFrames={12} strokeWidth={5}>
              51.3% from plastic cards
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 9: Quick float tease -> Bright Studio 3D IsoDiorama */}
      <Sequence from={bDiorama.startFrame} durationInFrames={dioIntro}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink, justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: SAFE_9X16.width, marginRight: 120, textAlign: "center" }}>
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.2, color: "#FFD43B" }}>
              BALANCE SHEET BONUS
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 900, color: "#FFFFFF" }}>
              ~$4.5B
            </div>
            <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 36, color: "#FAFAF7", letterSpacing: 1.5 }}>
              INTEREST-FREE FLOAT
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bDiorama.startFrame + dioIntro} durationInFrames={dio3d}>
        <Vertical3DStageCard
          kicker="THE HIDDEN ENGINE · 3D AUDIT"
          headline="Retail Crowd → Fee Vault"
          pills={[
            { text: "FEES $5.32B (51.3%)", accent: true },
            { text: "RETAIL $5.06B" },
            { text: "FLOAT ~$4.52B" },
          ]}
        >
          <IsoDiorama
            width={1080}
            height={1100}
            showLabels={false}
            zoomScale={0.68}
            sweepDurationFrames={dio3d}
          />
        </Vertical3DStageCard>
      </Sequence>

      {/* Beat 10: Funnel CTA to Related Video */}
      <Sequence from={bCta.startFrame} durationInFrames={ctaA}>
        <VerticalFullBleedBroll
          src="media/ep01/broll/broll_14_cash_bills.mp4"
          kicker="FULL 13-MIN AUDIT"
          headline="10-K DECODED"
          markerSub="all 3 risks + full math"
          durationFrames={ctaA}
          headlineTop={460}
        />
      </Sequence>
      <Sequence from={bCta.startFrame + ctaA} durationInFrames={ctaB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red, justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: SAFE_9X16.width, marginRight: 120, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <Img
              src={staticFile("media/brand/NBE_Logo_v5_SignalRed.png")}
              style={{
                width: 240,
                height: 240,
                borderRadius: "50%",
                border: `5px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 20px 44px rgba(17,19,22,0.34)",
              }}
            />
            <div style={{ marginTop: 34, fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98 }}>
              Full Audit Live
            </div>
            <div
              style={{
                marginTop: 24,
                backgroundColor: "#FFD43B",
                color: NBE_COLORS.ink,
                border: `3.5px solid ${NBE_COLORS.ink}`,
                padding: "14px 26px",
                fontFamily: NBE_FONTS.condensed,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: 1.2,
                boxShadow: "6px 6px 0px #111316",
              }}
            >
              TAP RELATED VIDEO ↓
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP01 TEASER" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
