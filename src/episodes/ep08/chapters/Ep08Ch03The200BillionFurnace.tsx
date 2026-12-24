import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerLineChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { RedPenWrap } from "../../../components/nbe/RedPen";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS, NBE_FONTS } from "../../../design/tokens";
import {
  antiFreezeMotion,
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  SafeKicker,
  SourceBadge,
} from "../components/ep08Ui";
import { buildBeatSfx, getBeat, getEp08Chapter, sliceSubShots } from "./chapterHelpers";

const CH03 = getEp08Chapter("ch03");
const B1 = getBeat(CH03, "capex_explosion"); // 0..1354
const B2 = getBeat(CH03, "quarterly_cliff"); // 1354..2126
const B3 = getBeat(CH03, "desk_scale"); // 2126..3322

const S1 = sliceSubShots(B1, 145); // [136,136,136,136,135,135,135,135,135,135]
const S2 = sliceSubShots(B2, 145); // [129,129,129,129,128,128]
const S3 = sliceSubShots(B3, 145); // [133,133,133,133,133,133,133,133,132]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](136) + S1[3](136) + S1[6](135) + S1[9](135) = 542
 * B2: S2[0](129) + S2[3](129) = 258
 * B3: S3[0](133) + S3[5](133) + S3[7](133) = 399
 * Total = 1199f (36.1% of 3322f).
 */
export const brollDurationFrames = 1199;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep08Ch03The200BillionFurnace: React.FC = () => {
  const sfxCues = buildBeatSfx(CH03.beats, [
    { frame: B1.startFrame + S1[4].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[7].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B2.startFrame + S2[4].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[6].startFrame + 14, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
  ]);

  // Continuous 3-shot DeskCameraCanvas span inside Beat 3 (S3[1] + S3[2] + S3[3] = 399f, moving camera every ~133f!)
  const deskSpanStart = B3.startFrame + S3[1].startFrame;
  const deskSpanDur = S3[1].durationFrames + S3[2].durationFrames + S3[3].durationFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH03.voSrc}
        bgmSrc={CH03.bgmSrc}
        totalFrames={CH03.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 1318, endFrame: 1336, fadeFrames: 5 },
          { startFrame: 2088, endFrame: 2108, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: capex_explosion (0..1354) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          mode="fullbleed"
          kicker="CHAPTER 03 · THE $132B AI FURNACE"
          markerNote="Real Search cash — swallowed by steel & silicon."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={71}>
            <SafeKicker label="CORE ENGINE CHECK · 9M 2026" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="GOOGLE SERVICES ENGINE"
              subHeader="9M 2026 · Q3 FORM 10-Q"
              footer="STILL A HISTORIC CASH GUSHER"
              framesPerLine={1}
              items={[
                { label: "Google Search & Other", price: "$187.0B" },
                { label: "YouTube Ads", price: "$32.1B" },
                { label: "Subs, Platforms & Net.", price: "$61.3B" },
                { label: "Services Operating Profit", price: "$119.3B" },
                { label: "Services Operating Margin", price: "42.5%" },
              ]}
              circleIndex={4}
              circleStartFrame={16}
              x={140}
              y={210}
              width={680}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", left: 960, top: 270 }}>
              <HeroMetricCard tag="REAL OPERATING CASH" sub="Generated in 9 months (+13.2%)" accent="ink" width={500}>
                $127.1B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SEGMENT TABLE" text="Google Services 9M 2026: $280.5B rev" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={72}>
            <SafeKicker label="SEARCH + YOUTUBE SCALE" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Alphabet Revenue Mix (9M 2026, $ Billions)"
              subtitle="Search and Cloud both grew sharply while cash still turned red"
              data={[
                { label: "Search", value: 187.0, displayValue: "$187.0B" },
                { label: "Cloud", value: 75.5, displayValue: "$75.5B", isRed: true },
                { label: "YouTube", value: 32.1, displayValue: "$32.1B" },
                { label: "Other Bets", value: 1.2, displayValue: "$1.2B" },
              ]}
              x={88}
              y={215}
              width={1180}
              height={595}
              seed={72}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="TOTAL 9M REVENUE" sub="Up +23.6% YoY" accent="light" width={480}>
                $357.3B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Consolidated Segment Breakdown" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_01_server_rack.mp4"
          mode="fullbleed"
          kicker="INVESTING ACTIVITIES · LINE 01"
          markerNote="Here is where the $127B vanished."
          badgeText="$132.0B"
          badgeSub="9M 2026 CapEx (+107.5% YoY)"
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={75}>
              <SafeKicker label="THE CROSSOVER · CAPEX BEATS OCF" tone="red" left={88} top={112} />
              <MarkerLineChart
                title="Alphabet CapEx vs. Operating Cash Flow ($B)"
                subtitle="Full years FY23–FY25 vs. just 9 months of 2026 — CapEx crossed OCF"
                series={[
                  {
                    name: "Operating Cash Flow",
                    points: [
                      { label: "FY23", value: 101.7, displayValue: "$102B" },
                      { label: "FY24", value: 125.3, displayValue: "$125B" },
                      { label: "FY25", value: 164.7, displayValue: "$165B" },
                      { label: "9M 2026", value: 127.1, displayValue: "$127B" },
                    ],
                  },
                  {
                    name: "CapEx (PP&E)",
                    isRed: true,
                    points: [
                      { label: "FY23", value: 32.3, displayValue: "$32B" },
                      { label: "FY24", value: 52.5, displayValue: "$53B" },
                      { label: "FY25", value: 91.4, displayValue: "$91B" },
                      { label: "9M 2026", value: 132.0, displayValue: "$132B" },
                    ],
                  },
                ]}
                fillGapBetweenFirstTwo={true}
                annotation={{ pointIndex: 3, seriesIndex: 1, text: "103.8% of OCF!" }}
                x={88}
                y={205}
                width={1260}
                height={620}
                seed={75}
              />
              <div style={{ position: "absolute", left: 1390, top: 270 }}>
                <HeroMetricCard tag="CAPEX / OCF RATIO" sub="Crossed 100% into the red" accent="red" width={440}>
                  103.8%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="10-K & 10-Q" text="Purchases of property and equipment" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={76}>
            <SafeKicker label="4× IN THREE YEARS" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Alphabet Capital Spending Explosion ($ Billions)"
              subtitle="9M 2026 alone is 4.1× all of FY2023"
              data={[
                { label: "FY2023", value: 32.3, displayValue: "$32.3B" },
                { label: "FY2024", value: 52.5, displayValue: "$52.5B" },
                { label: "FY2025", value: 91.4, displayValue: "$91.4B" },
                { label: "9M 2026", value: 132.0, displayValue: "$132.0B", isRed: true },
              ]}
              x={88}
              y={215}
              width={1180}
              height={595}
              seed={76}
            />
            <ForensicStamp
              topLabel="9M 2026 VS FY23"
              text="4.1× CAPEX"
              subLabel="Doubled +107.5% vs 9M 2025 ($63.6B)"
              x={1310}
              y={330}
              width={500}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="SEC EDGAR" text="FY23-FY25 10-K · Q3 2026 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_03_microchip_board.mp4"
          mode="fullbleed"
          kicker="CUSTOM TPU SILICON"
          markerNote="Every quarter buys a new fleet."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={78}>
            <SafeKicker label="YOY CASH SWING" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="9M 2025 VS. 9M 2026"
              subHeader="THE -$53.5B FREE CASH SWING"
              footer="OCF UP +$14.8B · CAPEX UP +$68.4B"
              framesPerLine={1}
              items={[
                { label: "9M 2025 Free Cash Flow", price: "+$48.7B" },
                { label: "9M 2026 Operating Cash", price: "+$127.1B" },
                { label: "9M 2026 CapEx Outflow", price: "-$132.0B" },
                { label: "9M 2026 Free Cash Flow", price: "-$4.8B" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={150}
              y={220}
              width={700}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", left: 980, top: 270 }}>
              <HeroMetricCard tag="1-YEAR FCF SWING" sub="From +$48.7B to -$4.8B" accent="red" width={500}>
                -$53.5B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Cash Flow Statement comparison" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={79}>
            <SafeKicker label="RUN-RATE ALERT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 245, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Spending jumped from $35.7B in Q1
                <div style={{ marginTop: 22 }}>
                  to{" "}
                  <RedPenWrap mode="circle" startFrame={16} padX={12} padY={10} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>$51.4B</span>
                  </RedPenWrap>{" "}
                  in Q3 alone.
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="Q3 ANNUALIZED PACE"
              text=">$200B/YR"
              subLabel="Hardware spending accelerating every quarter"
              x={110}
              y={545}
              width={660}
              startFrame={18}
              rotationDeg={-2.4}
            />
            <SourceBadge tag="Q1–Q3 10-Q" text="Quarterly CapEx: $35.7B → $44.9B → $51.4B" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          mode="fullbleed"
          kicker="QUARTER BY QUARTER"
          markerNote="Watch free cash flow fall off a cliff."
        />
      </Sequence>

      {/* ==================== BEAT 2: quarterly_cliff (1354..2126) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_12_power_grid.mp4"
          mode="split"
          side="left"
          kicker="2026 QUARTERLY CLIFF"
          markerNote="Every 90 days got steeper."
        >
          <SafeKicker label="Q1 → Q2 → Q3 2026" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="Q3 2026 SINGLE-QTR FCF" sub="$42.3B OCF − $51.4B CapEx" accent="red" width={480}>
              -$9.1B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Flipped red in Q2, deeper in Q3!" left={88} bottom={125} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={82}>
              <SafeKicker label="QUARTERLY FREE CASH FLOW WATERFALL" tone="red" left={88} top={112} />
              <MarkerWaterfallChart
                title="2026 Quarterly Free Cash Flow Cliff ($ Billions)"
                subtitle="Cumulative 9M 2026 FCF bridge: Q1 +$10.1B → Q2 -$5.9B → Q3 -$9.1B = -$4.8B"
                steps={[
                  { label: "Q1 2026", delta: 10.1, displayValue: "+$10.1B", kind: "start" },
                  { label: "Q2 2026", delta: -5.9, displayValue: "-$5.9B", kind: "negative", isRed: true },
                  { label: "Q3 2026", delta: -9.0, displayValue: "-$9.1B", kind: "negative", isRed: true },
                  { label: "9M Total", delta: -4.8, displayValue: "-$4.8B", kind: "total", isRed: true },
                ]}
                x={88}
                y={205}
                width={1220}
                height={620}
                seed={82}
              />
              <div style={{ position: "absolute", left: 1360, top: 270 }}>
                <HeroMetricCard tag="Q3 CAPEX ALONE" sub="Spent in just 90 days" accent="ink" width={460}>
                  $51.4B
                </HeroMetricCard>
              </div>
              <SourceBadge tag="Q1–Q3 10-Q" text="Derived directly from Q1, Q2, Q3 2026 SEC filings" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={83}>
            <SafeKicker label="THE THREE-QUARTER RECEIPT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="QUARTERLY CASH BURN"
              subHeader="OCF MINUS CAPEX (2026)"
              footer="ROUNDED TO $0.1B PER 10-Q"
              framesPerLine={1}
              items={[
                { label: "Q1: $45.8B − $35.7B", price: "+$10.1B" },
                { label: "Q2: $39.1B − $44.9B", price: "-$5.9B" },
                { label: "Q3: $42.3B − $51.4B", price: "-$9.1B" },
                { label: "9M CUMULATIVE FCF", price: "-$4.8B" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={560}
              y={220}
              width={780}
              rotationDeg={-1.1}
            />
            <ContrastPenTag text="-$100M/day cash deficit in Q3!" left={96} top={400} tone="red" fontSize={38} />
            <SourceBadge tag="SEC EDGAR" text="Q1 (Apr 30), Q2 (Jul 23), Q3 (Oct 29) 10-Qs" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_04_silicon_cpu.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="51.4 BILLION IN 90 DAYS"
          markerNote="Over $550M wired out every single day."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={85}>
            <SafeKicker label="THE ACCELERATING GAP" tone="red" left={88} top={112} />
            <MarkerLineChart
              title="2026 Quarterly CapEx vs. Operating Cash Flow ($B)"
              subtitle="CapEx climbed +44% from Q1 ($35.7B) to Q3 ($51.4B), crossing above OCF"
              series={[
                {
                  name: "Operating Cash Flow",
                  points: [
                    { label: "Q1 2026", value: 45.8, displayValue: "$45.8B" },
                    { label: "Q2 2026", value: 39.1, displayValue: "$39.1B" },
                    { label: "Q3 2026", value: 42.3, displayValue: "$42.3B" },
                  ],
                },
                {
                  name: "CapEx (PP&E)",
                  isRed: true,
                  points: [
                    { label: "Q1 2026", value: 35.7, displayValue: "$35.7B" },
                    { label: "Q2 2026", value: 44.9, displayValue: "$44.9B" },
                    { label: "Q3 2026", value: 51.4, displayValue: "$51.4B" },
                  ],
                },
              ]}
              fillGapBetweenFirstTwo={true}
              annotation={{ pointIndex: 2, seriesIndex: 1, text: "+44% vs Q1!" }}
              x={88}
              y={205}
              width={1180}
              height={615}
              seed={85}
            />
            <ForensicStamp
              topLabel="Q3 JUMP"
              text="+44% VS Q1"
              subLabel="In just six months"
              x={1320}
              y={330}
              width={480}
              startFrame={8}
              rotationDeg={-3}
            />
            <SourceBadge tag="Q1–Q3 10-Q" text="Alphabet PP&E purchases accelerated all year" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={86}>
            <SafeKicker label="AND THERE IS MORE ON THE BALANCE SHEET" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                $132B wasn't even the full bill—
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>slide across the balance sheet.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <SourceBadge tag="SUPPLEMENTAL" text="Unpaid PP&E ($35.9B) + Wiz ($29.5B)" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: desk_scale (2126..3322) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          startFrom={16}
          mode="fullbleed"
          kicker="SLIDE ACROSS THE BALANCE SHEET"
          markerNote="Unpaid invoices + a $29.5B acquisition."
        />
      </Sequence>

      {/* Continuous 3-station DeskCameraCanvas shot (worldWidth=6400 guarantees 0px bleed between stations!) */}
      <Sequence from={deskSpanStart} durationInFrames={deskSpanDur}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={12}>
          <DeskCameraCanvas
            worldWidth={6400}
            worldHeight={1500}
            keyframes={[
              { frame: 0, fx: 960, fy: 640, zoom: 1.0 },
              { frame: 105, fx: 960, fy: 640, zoom: 1.04 },
              { frame: 165, fx: 3100, fy: 640, zoom: 1.0 },
              { frame: 255, fx: 3100, fy: 640, zoom: 1.04 },
              { frame: 315, fx: 5160, fy: 640, zoom: 1.02 },
              { frame: deskSpanDur - 1, fx: 5160, fy: 640, zoom: 1.06 },
            ]}
          >
            {/* Station 1 (x=180..1580, viewport 0..1920): Unpaid PP&E + Wiz Acquisition Receipt */}
            <SafeKicker label="BALANCE SHEET · STATION 01" tone="red" left={180} top={220} />
            <ThermalReceipt
              header="EXTRA 2026 CASH DRAINS"
              subHeader="SUPPLEMENTAL & NOTE 8"
              footer="ON TOP OF $132.0B CAPEX"
              framesPerLine={1}
              items={[
                { label: "CapEx Wired Out (9M)", price: "$132.0B" },
                { label: "Unpaid PP&E in AP", price: "+$35.9B" },
                { label: "Wiz Acquisition (Mar 11)", price: "+$29.5B" },
                { label: "Total Acquisitions Cash", price: "$34.1B" },
              ]}
              circleIndex={1}
              circleStartFrame={24}
              x={180}
              y={320}
              width={660}
              rotationDeg={-1.2}
            />
            <ForensicStamp
              topLabel="STILL IN ACCOUNTS PAYABLE"
              text="$35.9B DUE"
              subLabel="Up +146.5% vs $14.6B a year earlier"
              x={940}
              y={430}
              width={480}
              startFrame={20}
              rotationDeg={2.0}
            />

            {/* Station 2 (x=2280..3920, viewport 2140..4060 — 700px+ clear of S1 & S3!): Net PP&E */}
            <SafeKicker label="BALANCE SHEET · STATION 02" tone="ink" left={2280} top={220} />
            <MarkerChart
              title="Net Property & Equipment ($ Billions)"
              subtitle="More than doubled in just 21 months (Dec 24 → Sep 26)"
              data={[
                { label: "Dec 2024", value: 171.0, displayValue: "$171.0B" },
                { label: "Dec 2025", value: 246.6, displayValue: "$246.6B" },
                { label: "Sep 2026", value: 372.8, displayValue: "$372.8B", isRed: true },
              ]}
              startFrame={105}
              x={2280}
              y={310}
              width={1060}
              height={560}
              seed={91}
            />
            <ForensicStamp
              topLabel="21-MONTH JUMP"
              text="2.2× NET PP&E"
              subLabel="+$201.8B added in steel & servers"
              x={3410}
              y={420}
              width={480}
              startFrame={130}
              rotationDeg={-2.2}
            />

            {/* Station 3 (x=4540..5820, viewport 4200..6120): $1.003 Trillion Assets + Server Rack Cutout */}
            <SafeKicker label="BALANCE SHEET · STATION 03" tone="red" left={4560} top={220} />
            <div style={{ position: "absolute", left: 4560, top: 345 }}>
              <HeroMetricCard tag="TOTAL ALPHABET ASSETS" sub="Up from $450.3B in Dec 2024" accent="red" width={500} startFrame={255}>
                $1.003T
              </HeroMetricCard>
            </div>
            <Img
              src={staticFile("media/ep02/server_rack_cutout.png")}
              style={{
                position: "absolute",
                left: 5180,
                top: 320,
                width: 340,
                height: "auto",
                filter: "drop-shadow(0 20px 26px rgba(17,17,17,0.28))",
              }}
            />
          </DeskCameraCanvas>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={95}>
            <SafeKicker label="WIZ DEAL · MARCH 11, 2026" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="WIZ ACQUISITION · NOTE 8"
              subHeader="CLOSED MARCH 11, 2026"
              footer="FOLDED INTO GOOGLE CLOUD"
              framesPerLine={1}
              items={[
                { label: "Purchase Price (Cash)", price: "$29.5B" },
                { label: "Goodwill Added", price: "$22.7B" },
                { label: "Intangibles Added", price: "$8.3B" },
                { label: "9M Total Acquisitions", price: "$34.1B" },
              ]}
              circleIndex={0}
              circleStartFrame={16}
              x={150}
              y={220}
              width={680}
              rotationDeg={-1.3}
            />
            <div style={{ position: "absolute", left: 960, top: 270 }}>
              <HeroMetricCard tag="TRILLION-DOLLAR DESK" sub="Total assets crossed $1T" accent="ink" width={500}>
                $1.003T
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOTE 8 · 10-Q" text="Alphabet Balance Sheet · Sep 30, 2026" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_01_server_rack.mp4"
          startFrom={15}
          brightness={1.32}
          mode="fullbleed"
          kicker="STEEL, POWER & SILICON"
          markerNote="Physical infrastructure swallowed every dollar."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={97}>
            <SafeKicker label="BALANCE SHEET TRANSFORMATION" tone="red" left={88} top={112} />
            <MarkerChart
              title="Alphabet Total Assets: 21-Month Surge ($ Billions)"
              subtitle="From $450.3B (Dec 2024) straight past $1 Trillion (Sep 2026)"
              data={[
                { label: "Dec 2024", value: 450.3, displayValue: "$450B" },
                { label: "Sep 2026", value: 1003.3, displayValue: "$1.003T", isRed: true },
              ]}
              x={88}
              y={215}
              width={1140}
              height={595}
              seed={97}
            />
            <ForensicStamp
              topLabel="NET PP&E"
              text="$372.8B"
              subLabel="More than doubled from $171.0B"
              x={1300}
              y={330}
              width={500}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="BALANCE SHEET" text="GOOGL Q3 2026 10-Q · Consolidated Balance Sheets" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_12_power_grid.mp4"
          startFrom={20}
          mode="fullbleed"
          kicker="THE FUNDING QUESTION"
          markerNote="When CapEx beats cash flow, who pays?"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[8].startFrame} durationInFrames={S3[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={99}>
            <SafeKicker label="NEXT · CHAPTER 04" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 260, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.1 }}>
                When a software monopoly runs short of cash—
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>it hits global bond markets in 7 currencies.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <SourceBadge tag="CH03 → CH04" text="Note 6 Debt Schedule & Note 11 Equity" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
