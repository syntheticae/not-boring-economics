import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { PhotoCutout } from "../../../components/nbe/PhotoCutout";
import { PnLStatement } from "../../../components/nbe/PnLStatement";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import {
  SAFE_9X16,
  VerticalCaptionBand,
  VerticalFullBleedBroll,
  VerticalProgressBar,
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp02Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp02Vertical("short1");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_google");
const bGoogle = B("google_num");
const bNvda = B("nvda_num");
const bPerEmp = B("per_emp");
const bIntel = B("intel_pain");
const bCapex = B("nvda_capex");
const bTsmc = B("tsmc_out");
const bMargins = B("margins_71");
const bVerdict = B("verdict_ip");

const [hkA, hkB] = splitHalf(bHook.durationFrames);
const [goA, goB] = splitHalf(bGoogle.durationFrames);
const [nvA, nvB] = splitHalf(bNvda.durationFrames);
const [peA, peB] = splitHalf(bPerEmp.durationFrames);
const [inA, inB] = splitHalf(bIntel.durationFrames);
const [ncA, ncB] = splitHalf(bCapex.durationFrames);
const [tsA, tsB] = splitHalf(bTsmc.durationFrames);
const [veA, veB] = splitHalf(bVerdict.durationFrames);

// Exact B-roll frames (sum = hkA 64 + goA 87 + nvA 77 + peB 63 + inB 98 + ncB 70 + tsB 59 + veA 70; every clip <= 150f)
export const brollDurationFrames = 588;

export const Ep02Short1Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bNvda.startFrame + nvB + 12, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.4, durationFrames: 26 },
    { frame: bIntel.startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 34 },
    { frame: bMargins.startFrame + 6, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.48, durationFrames: 42 },
    { frame: bVerdict.startFrame + veB + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.5, durationFrames: 24 },
  ]);

  // 0.47s (14f) silence dip right before "71.1%" gross margin reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bMargins.startFrame - 8),
      endFrame: bMargins.startFrame + 6,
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

      {/* Beat 1: hook_google — daylight tower B-roll -> crimson 42K headcount slam */}
      <Sequence from={bHook.startFrame} durationInFrames={hkA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_09_building.mp4"
          kicker="42,000 EMPLOYEES · FY2026"
          headline="OUT-EARNED."
          markerSub="Google's entire empire"
          durationFrames={hkA}
          headlineTop={450}
        />
      </Sequence>
      <Sequence from={bHook.startFrame + hkA} durationInFrames={hkB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 465,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.5, color: "#FFD43B" }}>
              HEADCOUNT · 38 COUNTRIES
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 132, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92 }}>
              42,000
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, letterSpacing: 1.4, color: "#FFFFFF" }}>
              31K R&amp;D · 11K OPS &amp; SALES
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.hand, fontSize: 58, fontWeight: 700, color: "#FFD43B" }}>
              beats Alphabet&apos;s operating profit
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: google_num — skyscraper B-roll -> Alphabet stat card */}
      <Sequence from={bGoogle.startFrame} durationInFrames={goA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          kicker="ALPHABET · FY2025 10-K"
          headline="$402.8B"
          markerSub="ads + cloud revenue"
          durationFrames={goA}
          headlineTop={465}
        />
      </Sequence>
      <Sequence from={bGoogle.startFrame + goA} durationInFrames={goB}>
        <VerticalStatCard
          kicker="ALPHABET OPERATING INCOME"
          bigNumber="$129.0B"
          unitLabel="32.0% Operating Margin"
          subNote="CapEx $91.45B (22.7% of rev)"
          tickerText="ALPHABET · FY2025 FORM 10-K · "
          circle={false}
          durationFrames={goB}
        />
      </Sequence>

      {/* Beat 3: nvda_num — circuit B-roll -> MarkerChart head-to-head */}
      <Sequence from={bNvda.startFrame} durationInFrames={nvA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_03_circuit.mp4"
          kicker="NVIDIA · FY2026 10-K"
          headline="$215.9B"
          markerSub="barely half the sales"
          durationFrames={nvA}
          headlineTop={465}
        />
      </Sequence>
      <Sequence from={bNvda.startFrame + nvA} durationInFrames={nvB}>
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
            seed={37}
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
              60.4% margin vs 32.0%
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 4: per_emp — ink punch -> daylight office desk B-roll */}
      <Sequence from={bPerEmp.startFrame} durationInFrames={peA}>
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
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.3, color: "#FFD43B" }}>
              NET INCOME ÷ ~42,000 STAFF
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 124, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
              $2.86M
            </div>
            <div style={{ marginTop: 20, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, letterSpacing: 1.4, color: NBE_COLORS.paper }}>
              NET PROFIT PER EMPLOYEE
            </div>
            <div style={{ marginTop: 20, fontFamily: NBE_FONTS.hand, fontSize: 54, fontWeight: 700, color: NBE_COLORS.red }}>
              $5.14M revenue per worker
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bPerEmp.startFrame + peA} durationInFrames={peB}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_08_office_desk.mp4"
          kicker="FY2026 DERIVED RATIO"
          headline="$2.86M / HEAD"
          markerSub="$120.1B net income"
          durationFrames={peB}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 5: intel_pain — Intel 10-K PnL ledger -> microchip B-roll */}
      <Sequence from={bIntel.startFrame} durationInFrames={inA}>
        <GraphPaperDesk drift>
          <PnLStatement
            filingTag="FY2025 FORM 10-K · INTEL"
            title="Factory Heavy"
            period="FY2025"
            rows={[
              { label: "Total Revenue", value: "$52,853", pct: "100%" },
              { label: "Gross Margin", value: "34.8%", pct: "LOW", indent: true },
              { label: "CapEx Spend", value: "$14,650", pct: "27.7%", indent: true },
              { label: "Operating Loss", value: "-$2,210", pct: "-4.2%", isTotal: true, highlightRed: true },
            ]}
            activeRowIndex={3}
            circleRowIndex={3}
            circleStartFrame={18}
            startFrame={0}
            framesPerRow={8}
            x={SAFE_9X16.left}
            y={480}
            width={SAFE_9X16.width}
            rotationDeg={-0.6}
            footnote="Intel FY2025 Form 10-K (USD in millions)"
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bIntel.startFrame + inA} durationInFrames={inB}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_02_microchip.mp4"
          kicker="HARDWARE BURNS CASH"
          headline="-$2.2B LOSS"
          markerSub="$14.65B spent on fabs"
          durationFrames={inB}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 6: nvda_capex — $6.04B stat card -> GTX GPU punch cut */}
      <Sequence from={bCapex.startFrame} durationInFrames={ncA}>
        <VerticalStatCard
          kicker="NVIDIA CAPEX · FY2026"
          bigNumber="$6.04B"
          unitLabel="Just 2.8% Of Sales"
          subNote="vs Intel 27.7% CapEx"
          tickerText="SEC FORM 10-K · FY2026 · PP&E · "
          circle
          durationFrames={ncA}
        />
      </Sequence>
      <Sequence from={bCapex.startFrame + ncA} durationInFrames={ncB}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_07_gpu_gtx.mp4"
          kicker="FABLESS ARCHITECTURE"
          headline="2.8% CAPEX"
          markerSub="zero owned chip fabs"
          durationFrames={ncB}
          brightness={1.32}
          contrast={1.16}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 7: tsmc_out — ink + GPU cutout -> CPU socket B-roll */}
      <Sequence from={bTsmc.startFrame} durationInFrames={tsA}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 345,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 21, fontWeight: 700, letterSpacing: 2.3, color: "#FFD43B" }}>
              SOFTWARE + BLUEPRINTS
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.serif, fontSize: 82, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
              CUDA Locks It.
            </div>
          </div>
          <PhotoCutout
            src="media/ep02/gpu_chip_cutout.png"
            x={190}
            y={570}
            width={580}
            rotationDeg={-3.5}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bTsmc.startFrame + tsA} durationInFrames={tsB}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_11_cpu_socket.mp4"
          kicker="OUTSOURCED SILICON"
          headline="TSMC BUILDS."
          markerSub="NVIDIA collects the toll"
          durationFrames={tsB}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 8: margins_71 — [SILENCE DIP] -> 71.1% gross margin stat card */}
      <Sequence from={bMargins.startFrame} durationInFrames={bMargins.durationFrames}>
        <VerticalStatCard
          kicker="GROSS PROFIT · $153.46B"
          bigNumber="71.1%"
          unitLabel="FY2026 Gross Margin"
          subNote="vs Intel 34.8% · AMD 49.5%"
          tickerText="AUDITED GROSS MARGIN · FY2026 · "
          circle
          durationFrames={bMargins.durationFrames}
        />
      </Sequence>

      {/* Beat 9: verdict_ip — cash B-roll -> crimson IP TOLLBOOTH stamp */}
      <Sequence from={bVerdict.startFrame} durationInFrames={veA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_04_cash.mp4"
          kicker="NOT A FACTORY BUSINESS"
          headline="PURE IP."
          markerSub="software-like economics"
          durationFrames={veA}
          headlineTop={465}
        />
      </Sequence>
      <Sequence from={bVerdict.startFrame + veA} durationInFrames={veB}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 390,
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
                width: 170,
                height: 170,
                borderRadius: "50%",
                border: `4px solid ${NBE_COLORS.ink}`,
                boxShadow: "0 16px 34px rgba(17,19,22,0.3)",
              }}
            />
            <div style={{ marginTop: 28, fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
              Design The Blueprint.
              <br />
              Keep 60.4%.
            </div>
          </div>
          <ForensicStamp
            topLabel="AUDITED · FY2026 FORM 10-K"
            text="IP TOLLBOOTH"
            subLabel="VERIFIED ECONOMICS"
            x={165}
            y={920}
            width={560}
            startFrame={0}
            rotationDeg={-5}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · IP TOLLBOOTH" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
