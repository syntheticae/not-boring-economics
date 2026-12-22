import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { CircularBankDiorama } from "../../../components/nbe/CircularBankDiorama";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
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
  VerticalStatCard,
} from "../../../components/nbe/VerticalEditorialKit";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import { buildVerticalSfx, getEp02Vertical, getVBeat, splitHalf } from "./verticalHelpers";

const CLIP = getEp02Vertical("short2");
const B = (role: string) => getVBeat(CLIP, role);

const bHook = B("hook_page70");
const bStake = B("stake_jump");
const bBuy = B("buy_17b");
const bCommit = B("commit_11b");
const bCloud = B("cloud_27b");
const bGuar = B("guar_35b");
const bSum = B("sum_64b");
const bRisk = B("risk_ar");
const bVerdict = B("verdict_loop");

function splitThirds(dur: number): [number, number, number] {
  const a = Math.floor(dur / 3);
  const b = Math.floor((dur - a) / 2);
  return [a, b, dur - a - b];
}

const [stA, stB, stC] = splitThirds(bStake.durationFrames);
const [buA, buB, buC] = splitThirds(bBuy.durationFrames);
const [clA, clB] = splitHalf(bCloud.durationFrames);
const [guA, guB] = splitHalf(bGuar.durationFrames);
const suIntro = 46; // matches "Total ecosystem loop?" (877 -> 923f)
const su3d = bSum.durationFrames - suIntro;
const [veA, veB] = splitHalf(bVerdict.durationFrames);

// Exact B-roll frames (sum = bHook 98 + stC 76 + buB 77 + bCommit 92 + clB 62 + guB 53 + veA 83; every clip <= 150f)
export const brollDurationFrames = 541;

export const Ep02Short2Vertical: React.FC = () => {
  const sfxCues = buildVerticalSfx(CLIP.beats, [
    { frame: bStake.startFrame + stB + 10, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.4, durationFrames: 26 },
    { frame: bCloud.startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.34, durationFrames: 34 },
    { frame: bSum.startFrame + suIntro, src: "audio/sfx/sfx_cha_ching.wav", volume: 0.48, durationFrames: 42 },
    { frame: bVerdict.startFrame + veB + 6, src: "audio/sfx/sfx_card_slap.wav", volume: 0.5, durationFrames: 24 },
  ]);

  // 0.47s (14f) silence dip right before "$64.15B" ecosystem loop reveal
  const silenceDips = [
    {
      startFrame: Math.max(0, bSum.startFrame + suIntro - 14),
      endFrame: bSum.startFrame + suIntro,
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

      {/* Beat 1: hook_page70 — cold-open office ledger B-roll */}
      <Sequence from={bHook.startFrame} durationInFrames={bHook.durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_05_office_ledger.mp4"
          kicker="NVIDIA FY2026 FORM 10-K"
          headline="PAGE 70."
          markerSub="follow the cash →"
          durationFrames={bHook.durationFrames}
          brightness={1.12}
          headlineTop={455}
        />
      </Sequence>

      {/* Beat 2: stake_jump — crimson 6.6x -> MarkerChart -> cash B-roll */}
      <Sequence from={bStake.startFrame} durationInFrames={stA}>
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
              PRIVATE AI EQUITY STAKES
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.serif, fontSize: 138, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92 }}>
              6.6×
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, letterSpacing: 1.4, color: "#FFFFFF" }}>
              JUMP IN ONE FISCAL YEAR
            </div>
            <div style={{ marginTop: 20, fontFamily: NBE_FONTS.hand, fontSize: 56, fontWeight: 700, color: "#FFD43B" }}>
              $3.39B → $22.25B
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bStake.startFrame + stA} durationInFrames={stB}>
        <GraphPaperDesk drift>
          <MarkerChart
            title="Private Equity Stakes"
            subtitle="NON-MARKETABLE SECURITIES (10-K)"
            data={[
              { label: "FY2025", value: 3.39, displayValue: "$3.39B" },
              { label: "FY2026", value: 22.25, displayValue: "$22.25B", isRed: true },
            ]}
            maxValue={26.5}
            x={SAFE_9X16.left}
            y={380}
            width={SAFE_9X16.width}
            height={760}
            startFrame={0}
            seed={47}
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
            <RedPenWrap mode="underline" startFrame={10} durationFrames={12} strokeWidth={5}>
              6.6× balance sheet surge
            </RedPenWrap>
          </div>
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bStake.startFrame + stA + stB} durationInFrames={stC}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_04_cash.mp4"
          kicker="NON-MARKETABLE EQUITY"
          headline="$22.25B"
          markerSub="up from $3.39B in FY25"
          durationFrames={stC}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 3: buy_17b — $17.5B stat -> circuit B-roll -> Groq $13B ink + cutout */}
      <Sequence from={bBuy.startFrame} durationInFrames={buA}>
        <VerticalStatCard
          kicker="CASH OUTFLOW · 11.8× JUMP"
          bigNumber="$17.5B"
          unitLabel="Private Firm Purchases"
          subNote="vs $1.49B in FY2025"
          tickerText="CASH FLOW STATEMENT · FY2026 · "
          circle
          durationFrames={buA}
        />
      </Sequence>
      <Sequence from={bBuy.startFrame + buA} durationInFrames={buB}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_03_circuit.mp4"
          kicker="PLUS · SEPARATE CASH LINE"
          headline="$13.0B GROQ"
          markerSub="IP license arrangement"
          durationFrames={buB}
          headlineTop={465}
        />
      </Sequence>
      <Sequence from={bBuy.startFrame + buA + buB} durationInFrames={buC}>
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
              GROQ, INC. · CASH OUTFLOW
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
              +$13.0B
            </div>
            <div style={{ marginTop: 14, fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, letterSpacing: 1.4, color: NBE_COLORS.paper }}>
              IP LICENSE ARRANGEMENT
            </div>
          </div>
          <PhotoCutout
            src="media/ep02/gpu_chip_cutout.png"
            x={210}
            y={645}
            width={540}
            rotationDeg={-3}
            startFrame={0}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 4: commit_11b — bright office desk B-roll */}
      <Sequence from={bCommit.startFrame} durationInFrames={bCommit.durationFrames}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_08_office_desk.mp4"
          kicker="PENDING · THROUGH FY2027"
          headline="+$11.4B"
          markerSub="investment commitments"
          durationFrames={bCommit.durationFrames}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 5: cloud_27b — CSA schedule receipt -> datacenter B-roll */}
      <Sequence from={bCloud.startFrame} durationInFrames={clA}>
        <GraphPaperDesk drift>
          <ThermalReceipt
            header="CLOUD AGREEMENTS"
            subHeader="FY2027 – FY2032+ SCHEDULE"
            items={[
              { label: "FY2027", price: "$7.0B", muted: true },
              { label: "FY2028", price: "$6.0B", muted: true },
              { label: "FY2029 – FY2030", price: "$10.0B", muted: true },
              { label: "FY2031 – FY2032+", price: "$4.0B", muted: true },
              { label: "TOTAL CSA", price: "$27.0B", sublabel: "Supports R&D compute" },
            ]}
            footer="RENTED FROM OWN CUSTOMERS"
            highlightIndex={4}
            highlightStartFrame={6}
            circleIndex={4}
            circleStartFrame={10}
            printStartFrame={-6}
            framesPerLine={4}
            x={SAFE_9X16.left + 32}
            y={380}
            width={752}
            rotationDeg={-1.2}
          />
        </GraphPaperDesk>
      </Sequence>
      <Sequence from={bCloud.startFrame + clA} durationInFrames={clB}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_01_datacenter.mp4"
          kicker="CLOUD RENT-BACK · CSA"
          headline="$27.0B"
          markerSub="compute from its own buyers"
          durationFrames={clB}
          brightness={1.24}
          contrast={1.12}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 6: guar_35b — ink + server rack cutout -> blue-sky power grid B-roll */}
      <Sequence from={bGuar.startFrame} durationInFrames={guA}>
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
              PAGE 70 · GUARANTEES
            </div>
            <div style={{ marginTop: 16, fontFamily: NBE_FONTS.serif, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
              $3.5B
            </div>
            <div style={{ marginTop: 18, fontFamily: NBE_FONTS.condensed, fontSize: 38, fontWeight: 700, color: NBE_COLORS.paper, lineHeight: 1.08 }}>
              LAND, POWER &amp;
              <br />
              SHELL LEASES
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.red, lineHeight: 1.02 }}>
              for early-stage partners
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
      <Sequence from={bGuar.startFrame + guA} durationInFrames={guB}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_06_power_grid.mp4"
          kicker="LEASE BACKSTOP"
          headline="+$3.5B"
          markerSub="land, power & shell"
          durationFrames={guB}
          headlineTop={465}
        />
      </Sequence>

      {/* Beat 7: sum_64b — [SILENCE DIP] -> crimson buildup -> Bright Studio 3D CircularBankDiorama */}
      <Sequence from={bSum.startFrame} durationInFrames={suIntro}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
          <div
            style={{
              position: "absolute",
              left: SAFE_9X16.left,
              top: 500,
              width: SAFE_9X16.width,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 700, letterSpacing: 2.4, color: "#FFD43B" }}>
              STACK ALL 4 DISCLOSURES
            </div>
            <div style={{ marginTop: 24, fontFamily: NBE_FONTS.serif, fontSize: 96, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
              Total Loop?
            </div>
            <div style={{ marginTop: 22, fontFamily: NBE_FONTS.hand, fontSize: 54, fontWeight: 700, color: "#FFD43B" }}>
              analyst derived sum*
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={bSum.startFrame + suIntro} durationInFrames={su3d}>
        <Vertical3DStageCard
          kicker="*DERIVED SUM (22.25+11.4+27+3.5)"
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
            sweepDurationFrames={su3d}
          />
        </Vertical3DStageCard>
      </Sequence>

      {/* Beat 8: risk_ar — 3 buyers hold 56% of AR PnLStatement */}
      <Sequence from={bRisk.startFrame} durationInFrames={bRisk.durationFrames}>
        <GraphPaperDesk drift>
          <PnLStatement
            filingTag="FY2026 · ACCOUNTS RECEIVABLE"
            title="Unpaid Invoices"
            period="JAN 25, 2026"
            rows={[
              { label: "Total Net AR", value: "$38,466", pct: "+66.8%" },
              { label: "Customer A", value: "25%", pct: "TOP 1", indent: true },
              { label: "Customer B", value: "18%", pct: "TOP 2", indent: true },
              { label: "Customer C", value: "13%", pct: "TOP 3", indent: true },
              { label: "Top 3 Combined", value: "56%", pct: "vs 33%", isTotal: true, highlightRed: true },
            ]}
            activeRowIndex={4}
            circleRowIndex={4}
            circleStartFrame={16}
            startFrame={0}
            framesPerRow={6}
            x={SAFE_9X16.left}
            y={435}
            width={SAFE_9X16.width}
            rotationDeg={-0.6}
            footnote="FY2026 10-K (USD in millions · FY25 top 2: 33%)"
          />
        </GraphPaperDesk>
      </Sequence>

      {/* Beat 9: verdict_loop — skyscrapers B-roll -> crimson REFLEXIVE LOOP stamp */}
      <Sequence from={bVerdict.startFrame} durationInFrames={veA}>
        <VerticalFullBleedBroll
          src="media/ep02/broll/broll_12_skyscrapers.mp4"
          kicker="BOOM-TIME ROCKET FUEL"
          headline="RUNS HOT."
          markerSub="until credit freezes"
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
            <div style={{ marginTop: 28, fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 0.98 }}>
              Rocket Fuel Up.
              <br />
              Reflexive Down.
            </div>
          </div>
          <ForensicStamp
            topLabel="ANALYST FRAMING · NOT 10-K TERM"
            text="REFLEXIVE LOOP"
            subLabel="EDUCATIONAL AUDIT ONLY"
            x={165}
            y={920}
            width={560}
            startFrame={0}
            rotationDeg={-5}
          />
        </AbsoluteFill>
      </Sequence>

      <VerticalProgressBar totalFrames={CLIP.durationFrames} label="NBE · PAGE 70 LOOP" />
      <VerticalCaptionBand words={CLIP.words} />
    </AbsoluteFill>
  );
};
