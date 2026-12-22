import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CircularBankDiorama } from "../../../components/nbe/CircularBankDiorama";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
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
import { buildVerticalSfx, getEp02Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp02Vertical("teaser1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_60pct");
const bGoogle = B("beat_google");
const bFabless = B("fabless_capex");
const bFlip = B("flip_page70");
const bEquity = B("equity_22b");
const bCloud = B("cloud_27b");
const bLoop = B("loop_64b");
const bSupply = B("supply_95b");
const bCta = B("cta_audit");

const [hookA, hookB] = splitHalf(bHook.durationFrames);
const [goA, goB] = splitHalf(bGoogle.durationFrames);
const [fabA, fabB] = splitHalf(bFabless.durationFrames);
const [eqA, eqB] = splitHalf(bEquity.durationFrames);
const [clA, clB] = splitHalf(bCloud.durationFrames);
const [lpA, lpB] = splitHalf(bLoop.durationFrames);
const [supA, supB] = splitHalf(bSupply.durationFrames);
const [ctaA, ctaB] = splitHalf(bCta.durationFrames);

// Exact B-roll frames (sum = hookA 70 + goB 62 + fabA 71 + eqA 58 + clA 56 + lpA 80 + supA 59 + ctaA 58; every clip <= 150f)
export const brollDurationFrames = 514;

export const Ep02Teaser1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bHook.startFrame + hookA, src: "audio/sfx/sfx_punch_hit.wav", volume: 0.45, durationFrames: 28 },
    { frame: bEquity.startFrame + eqB + 6, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 36 },
    { frame: bLoop.startFrame + lpA, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.48, durationFrames: 42 },
    { frame: bSupply.startFrame + supB, src: "audio/sfx/sfx_card_slap.wav", volume: 0.46, durationFrames: 24 },
  ]);

  // 0.50s (15f) silence dip right before the $64.15B circular loop 3D reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bLoop.startFrame + lpA - 15),
      endFrame: bLoop.startFrame + lpA,
      fadeFrames: 4,
    },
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

      {/* Beat 1: hook_60pct — cold-open bright PCB B-roll -> crimson 60.4% slam */}
      <Sequence from={bHook.startFrame} durationInFrames={hookA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_03_circuit.mp4"
          kicker="FY2026 FORM 10-K · AUDIT"
          headline="60.4¢ KEPT."
          markerSub="on every $1 of sales"
          durationFrames={hookA}
          headlineTop={450}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hookA} durationInFrames={hookB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 470,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.5, color: "#FFD43B" }}>
              NVIDIA · FY2026
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.serif,
                fontSize: 132,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.92,
                letterSpacing: -4,
              }}
            >
              60.4%
            </div>
            <div
              style={{
                marginTop: 22,
                fontFamily: NBE_FONTS.condensed,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: "#FFFFFF",
              }}
            >
              OPERATING MARGIN ($130.4B)
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.hand, fontSize: 60, fontWeight: 700, color: "#FFD43B", transform: "rotate(-2deg)" }}>
              near-double Google&apos;s rate!
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: beat_google — MarkerChart -> skyscraper B-roll */}
      <Sequence from={bGoogle.startFrame} durationInFrames={goA}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Operating Profit"
            subtitle="GOOGL FY25 vs NVDA FY26 (10-K)"
            data={[
              { label: "Alphabet", value: 129.0, displayValue: "$129.0B" },
              { label: "NVIDIA", value: 130.4, displayValue: "$130.4B", isRed: true },
            ]}
            maxValue={160}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={760}
            startFrame={0}
            seed={21}
          />
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 1165,
              width: SAFE_9X16.width,
              textAlign: "center",
              fontFamily: NBE_FONTS.hand,
              fontSize: 54,
              fontWeight: 700,
              color: NBE_COLORS.red,
            }}
          >
            <RedPenWrap mode="underline" startFrame={12} durationFrames={12} strokeWidth={5}>
              on barely half the revenue
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bGoogle.startFrame + goA} durationInFrames={goB}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          kicker="GOOGL $402.8B vs NVDA $215.9B"
          headline="HALF THE REV."
          markerSub="higher operating profit"
          durationFrames={goB}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 3: fabless_capex — wafer split w/ GPU cutout -> 2.8% CapEx stat card */}
      <Sequence from={bFabless.startFrame} durationInFrames={fabA}>
        <VerticalSplitStack
          src="media/ep02/broll/broll_10_wafer_tech.mp4"
          kicker="ZERO CHIP FACTORIES"
          markerTag="fabless blueprint model"
          durationFrames={fabA}
          topHeight={720}
        >
          <PhotoCutout
            src="media/ep02/gpu_chip_cutout.png"
            x={210}
            y={795}
            width={520}
            rotationDeg={-3}
            startFrame={0}
          />
        </VerticalSplitStack>
      </Sequence>
      <Sequence from={bFabless.startFrame + fabA} durationInFrames={fabB}>
        <VerticalStatCard
          kicker="FY2026 CAPEX · $6.04B"
          bigNumber="2.8%"
          unitLabel="Of Total Revenue"
          subNote="vs Intel 27.7% CapEx"
          tickerText="SEC FORM 10-K · FY2026 · FABLESS · "
          circle
          durationFrames={fabB}
        />
      </Sequence>

      {/* Beat 4: flip_page70 — ink slam */}
      <Sequence from={bFlip.startFrame} durationInFrames={bFlip.durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 470,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.4, color: "#FFD43B" }}>
              NOW FLIP THE 10-K
            </div>
            <div
              style={{
                marginTop: 24,
                fontFamily: NBE_FONTS.serif,
                fontSize: 128,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.94,
              }}
            >
              Page 70.
            </div>
            <div
              style={{
                marginTop: 24,
                fontFamily: NBE_FONTS.condensed,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: NBE_COLORS.paper,
              }}
            >
              COMMITMENTS &amp; EQUITY FOOTNOTES
            </div>
            <div style={{ marginTop: 20, fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: NBE_COLORS.red }}>
              follow every dollar →
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 5: equity_22b — cash B-roll -> Page 70 thermal receipt */}
      <Sequence from={bEquity.startFrame} durationInFrames={eqA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_04_cash.mp4"
          kicker="NON-MARKETABLE EQUITY"
          headline="$22.25B"
          markerSub="parked in private AI stakes"
          durationFrames={eqA}
          headlineTop={465}
        />
      </Sequence>
      <Sequence from={bEquity.startFrame + eqA} durationInFrames={eqB}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="FORM 10-K · PAGE 70"
            subHeader="PRIVATE AI EQUITY STAKES"
            items={[
              { label: "FY2025 CARRYING", price: "$3.39B", muted: true },
              { label: "FY2026 CARRYING", price: "$22.25B", sublabel: "6.6× jump in one year" },
              { label: "CASH INVESTED FY26", price: "$17.50B", sublabel: "11.8× jump vs FY2025" },
            ]}
            footer="AUDITED BALANCE SHEET LINE"
            highlightIndex={1}
            highlightStartFrame={6}
            circleIndex={1}
            circleStartFrame={10}
            printStartFrame={-6}
            framesPerLine={5}
            x={SAFE_9X16.left + 32}
            y={420}
            width={752}
            rotationDeg={-1.4}
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 6: cloud_27b — datacenter B-roll -> ink + server rack cutout */}
      <Sequence from={bCloud.startFrame} durationInFrames={clA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_01_datacenter.mp4"
          kicker="CLOUD SERVICE AGREEMENTS"
          headline="$27.0B"
          markerSub="rented back from buyers"
          durationFrames={clA}
          brightness={1.24}
          contrast={1.12}
          headlineTop={465}
        />
      </Sequence>
      <Sequence from={bCloud.startFrame + clA} durationInFrames={clB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 475,
              width: 440,
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 19, fontWeight: 700, letterSpacing: 2, color: "#FFD43B" }}>
              FY2027 – FY2032+
            </div>
            <div style={{ marginTop: 16, fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
              $27B
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.paper, lineHeight: 1.08 }}>
              CLOUD RENT-BACK
              <br />
              COMMITMENTS
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1.0 }}>
              from its own customers
            </div>
          </div>
          <PhotoCutout
            src="media/ep02/server_rack_cutout.png"
            x={530}
            y={420}
            width={340}
            rotationDeg={3}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 7: loop_64b — [SILENCE DIP] -> B-roll buildup -> Bright Studio 3D CircularBankDiorama */}
      <Sequence from={bLoop.startFrame} durationInFrames={lpA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_05_office_ledger.mp4"
          kicker="DERIVED SUM · ANALYST FRAMING*"
          headline="+$11.4B + $3.5B"
          markerSub="pending deals + lease guarantees"
          durationFrames={lpA}
          brightness={1.12}
          headlineTop={460}
        />
      </Sequence>
      <Sequence from={bLoop.startFrame + lpA} durationInFrames={lpB}>
        <Vertical3DStageCard
          kicker="*ANALYST SUM OF 4 10-K LINES"
          headline="$64.15B Ecosystem Loop"
          pills={[
            { text: "TOTAL $64.15B*", accent: true },
            { text: "$27B CLOUD" },
            { text: "$22.25B EQUITY" },
          ]}
        >
          <CircularBankDiorama
            width={1080}
            height={1100}
            mode="loop"
            showLabels={false}
            zoomScale={0.58}
            sweepDurationFrames={lpB}
          />
        </Vertical3DStageCard>
      </Sequence>

      {/* Beat 8: supply_95b — power grid B-roll -> crimson $95.2B slam */}
      <Sequence from={bSupply.startFrame} durationInFrames={supA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_06_power_grid.mp4"
          kicker="CRITICAL AUDIT MATTER"
          headline="$95.2B"
          markerSub="non-stop supply commitments"
          durationFrames={supA}
          headlineTop={465}
        />
      </Sequence>
      <Sequence from={bSupply.startFrame + supA} durationInFrames={supB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 470,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.3, color: "#FFD43B" }}>
              AUDITOR FLAG · JAN 25, 2026
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92 }}>
              $95.2B
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, letterSpacing: 1.4, color: "#FFFFFF" }}>
              SUPPLY &amp; INVENTORY ORDERS
            </div>
            <div style={{ marginTop: 20, fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: "#FFD43B" }}>
              payable through FY2027
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 9: cta_audit — daylight building B-roll -> NBE crimson CTA */}
      <Sequence from={bCta.startFrame} durationInFrames={ctaA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_09_building.mp4"
          kicker="FULL FORENSIC 10-K AUDIT"
          headline="READ THE FILE"
          markerSub="all risks + circular math"
          durationFrames={ctaA}
          headlineTop={465}
        />
      </Sequence>
      <Sequence from={bCta.startFrame + ctaA} durationInFrames={ctaB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 430,
              width: SAFE_9X16.width,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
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
              Full 10-K Audit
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

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · EP02 TEASER" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
