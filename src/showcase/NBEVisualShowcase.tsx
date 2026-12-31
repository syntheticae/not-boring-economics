import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { GraphPaperDesk } from "../components/nbe/GraphPaperDesk";
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerLineChart,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../components/nbe/MarkerCharts";
import { CutoutStage } from "../components/nbe/CutoutStage";
import { EvidenceHighlightCard } from "../components/nbe/EvidenceHighlightCard";
import { ComparisonScaleBoard } from "../components/nbe/ComparisonScaleBoard";
import { DeskCameraCanvas } from "../components/nbe/DeskCameraCanvas";
import { paperTearWipe, redMarkerWipe } from "../components/nbe/NBETransitions";
import { NBE_COLORS, NBE_FONTS } from "../design/tokens";

const Badge: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      position: "absolute",
      left: 88,
      top: 52,
      backgroundColor: NBE_COLORS.ink,
      color: "#FFFFFF",
      fontFamily: NBE_FONTS.mono,
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: 2,
      padding: "8px 16px",
      zIndex: 40,
    }}
  >
    {label}
  </div>
);

/**
 * 6-Beat Proof Showcase (180 frames @ 30fps) verifying ALL NBE v4 engine upgrades:
 * MarkerLineChart, MarkerDonutChart, MarkerWaterfallChart, MarkerSplitBar,
 * MarkerFlowDiagram, CutoutStage, EvidenceHighlightCard, ComparisonScaleBoard,
 * DeskCameraCanvas, and @remotion/transitions (paperTearWipe + redMarkerWipe).
 */
export const NBEVisualShowcase: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Beat 1 (f0..35, still @ f24): MarkerLineChart + MarkerDonutChart */}
        <TransitionSeries.Sequence durationInFrames={36}>
          <GraphPaperDesk>
            <Badge label="V4 SHOWCASE · 01 / LINE + DONUT" />
            <MarkerLineChart
              title="Margin Divergence"
              subtitle="ILLUSTRATIVE SAMPLE · FY22–FY26"
              x={88}
              y={150}
              width={920}
              height={620}
              fillGapBetweenFirstTwo
              annotation={{ pointIndex: 4, seriesIndex: 0, text: "the gap widens" }}
              series={[
                {
                  name: "Ad Engine",
                  isRed: true,
                  points: [
                    { label: "2022", value: 38, displayValue: "38%" },
                    { label: "2023", value: 44 },
                    { label: "2024", value: 51 },
                    { label: "2025", value: 58 },
                    { label: "2026", value: 64, displayValue: "64%" },
                  ],
                },
                {
                  name: "Retail",
                  points: [
                    { label: "2022", value: 14, displayValue: "14%" },
                    { label: "2023", value: 12 },
                    { label: "2024", value: 10 },
                    { label: "2025", value: 9 },
                    { label: "2026", value: 8, displayValue: "8%" },
                  ],
                },
              ]}
            />
            <MarkerDonutChart
              title="Profit Share"
              subtitle="1 RED POP-OUT SLICE"
              x={1040}
              y={150}
              width={800}
              height={620}
              centerLabel="89%"
              centerSub="MAIN ENGINE"
              slices={[
                { label: "Core Engine", value: 89, displayValue: "89%", isRed: true },
                { label: "Legacy", value: 11, displayValue: "11%" },
              ]}
            />
          </GraphPaperDesk>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearWipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        {/* Beat 2 (still @ f54): MarkerWaterfallChart */}
        <TransitionSeries.Sequence durationInFrames={36}>
          <GraphPaperDesk>
            <Badge label="V4 SHOWCASE · 02 / WATERFALL BRIDGE" />
            <MarkerWaterfallChart
              title="Unit Economics of a $299 Ticket"
              subtitle="ILLUSTRATIVE BRIDGE · HOW CARD CHECKS FLIP PROFIT"
              startFrame={-2}
              x={110}
              y={150}
              width={1680}
              height={760}
              steps={[
                { label: "Ticket", delta: 299, displayValue: "$299", kind: "start" },
                { label: "Fuel", delta: -115, displayValue: "-$115", kind: "negative" },
                { label: "Crew/Fleet", delta: -155, displayValue: "-$155", kind: "negative" },
                { label: "Flight Profit", delta: 29, displayValue: "$29", kind: "total" },
                { label: "Card Check", delta: 41, displayValue: "+$41", kind: "positive", isRed: true },
              ]}
            />
          </GraphPaperDesk>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={redMarkerWipe()}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        {/* Beat 3 (still @ f84): MarkerFlowDiagram + MarkerSplitBar */}
        <TransitionSeries.Sequence durationInFrames={36}>
          <GraphPaperDesk>
            <Badge label="V4 SHOWCASE · 03 / FLOW LOOP + SPLIT BAR" />
            <MarkerFlowDiagram
              title="Circular Money Loop"
              subtitle="2–4 NODE ROUGHJS LEDGER DIAGRAM"
              x={110}
              y={130}
              width={1680}
              height={500}
              layout="horizontal"
              nodes={[
                { id: "a", label: "BANK / ISSUER", sub: "Buys wholesale points" },
                { id: "b", label: "AIRLINE", sub: "$8.2B Cash Inflow", isRed: true },
                { id: "c", label: "CARDHOLDER", sub: "Earns miles on spend" },
              ]}
              edges={[
                { from: "a", to: "b", label: "$8.2B CASH", isRed: true },
                { from: "b", to: "c", label: "POINTS" },
                { from: "c", to: "a", label: "APR + FEES" },
              ]}
            />
            <MarkerSplitBar
              title="Revenue vs. Profit Concentration"
              x={220}
              y={665}
              width={1480}
              height={320}
              segments={[
                { label: "Core Operations", value: 38, displayValue: "38%" },
                { label: "High-Margin Engine", value: 52, displayValue: "52%", isRed: true },
                { label: "Other", value: 10, displayValue: "10%" },
              ]}
            />
          </GraphPaperDesk>
        </TransitionSeries.Sequence>

        {/* Beat 4 (still @ f114): CutoutStage z-depth-sandwich */}
        <TransitionSeries.Sequence durationInFrames={32}>
          <GraphPaperDesk>
            <Badge label="V4 SHOWCASE · 04 / CUTOUT Z-DEPTH SANDWICH" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep03/gold_card_cutout.png"
              backgroundWord="FLYING BANK"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={560}
              rotationDeg={-6}
            />
          </GraphPaperDesk>
        </TransitionSeries.Sequence>

        {/* Beat 5 (still @ f144): EvidenceHighlightCard */}
        <TransitionSeries.Sequence durationInFrames={30}>
          <GraphPaperDesk>
            <Badge label="V4 SHOWCASE · 05 / EVIDENCE HIGHLIGHT CARD" />
            <EvidenceHighlightCard
              sourceHeader="SEC FORM 10-K · VERIFIED EXCERPT"
              filingMeta="Item 7 · Management's Discussion & Analysis"
              x={260}
              y={195}
              width={1400}
              startFrame={0}
              excerptLines={[
                {
                  text: "Loyalty program remuneration totaled $8.2 billion during fiscal year 2025,",
                  highlightPhrase: "$8.2 billion",
                  highlightColor: "yellow",
                  highlightFrame: 2,
                },
                {
                  text: "representing an 11% increase compared to the prior annual period,",
                  highlightPhrase: "11% increase",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "funded predominantly by multi-year co-brand credit card partnerships.",
                },
              ]}
              marginNote="bigger than flying profit!"
            />
          </GraphPaperDesk>
        </TransitionSeries.Sequence>

        {/* Beat 6 (still @ f170): ComparisonScaleBoard + DeskCameraCanvas peek */}
        <TransitionSeries.Sequence durationInFrames={26}>
          <DeskCameraCanvas
            keyframes={[
              { frame: 0, fx: 960, fy: 540, zoom: 1.0 },
              { frame: 25, fx: 980, fy: 540, zoom: 1.03 },
            ]}
          >
            <Badge label="V4 SHOWCASE · 06 / COMPARISON SCALE BOARD" />
            <ComparisonScaleBoard
              leftEyebrow="SELLING 80 ECONOMY SEATS"
              leftValue={29}
              leftPrefix="$"
              leftSuffix=""
              leftDecimals={0}
              leftSub="per passenger operating profit"
              unitCount={80}
              unitShape="ticket"
              rightEyebrow="1 CO-BRAND CREDIT CARD"
              rightStat="$41"
              rightSub="cash per flyer from the bank!"
              rightCutoutSrc="media/ep03/gold_card_cutout.png"
              startFrame={0}
              slamFrame={4}
            />
          </DeskCameraCanvas>
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
