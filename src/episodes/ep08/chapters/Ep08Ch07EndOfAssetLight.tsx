import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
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

const CH07 = getEp08Chapter("ch07");
const B1 = getBeat(CH07, "bigtech_scoreboard"); // 0..1549
const B2 = getBeat(CH07, "utility_thesis"); // 1549..2744
const B3 = getBeat(CH07, "ep09_tease"); // 2744..3185

const S1 = sliceSubShots(B1, 145); // [141×9, 140×2]
const S2 = sliceSubShots(B2, 145); // [133×7, 132×2]
const S3 = sliceSubShots(B3, 145); // [111, 110×3]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](141) + S1[3](141) + S1[7](141) + S1[10](140) = 563
 * B2: S2[0](133) + S2[3](133) + S2[6](133) = 399
 * B3: S3[0](111) + S3[2](110) = 221
 * Total = 1183f (37.1% of 3185f).
 */
export const brollDurationFrames = 1183;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep08Ch07EndOfAssetLight: React.FC = () => {
  const sfxCues = buildBeatSfx(CH07.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[4].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B1.startFrame + S1[8].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B2.startFrame + S2[4].startFrame + 10, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.shutterSnap, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH07.voSrc}
        bgmSrc={CH07.bgmSrc}
        totalFrames={CH07.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.22}
        silenceDips={[
          { startFrame: 1510, endFrame: 1530, fadeFrames: 5 },
          { startFrame: 2708, endFrame: 2726, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: bigtech_scoreboard (0..1549) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_10_glass_skyline.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="CHAPTER 07 · THE END OF ASSET-LIGHT BIG TECH"
          markerNote="Zoom out across all five 2026 SEC filings."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={202}>
              <SafeKicker label="2026 SEC EDGAR PEER SCOREBOARD" tone="red" left={88} top={112} />
              <MarkerChart
                title="CapEx as % of Operating Cash Flow (2026 SEC Filings)"
                subtitle="Apple stays asset-light at 6.2% — Alphabet (103.8%) & Amazon (127.9%) crossed 100%"
                data={[
                  { label: "Apple", value: 6.2, displayValue: "6.2%" },
                  { label: "Microsoft", value: 63.4, displayValue: "63.4%" },
                  { label: "Meta", value: 85.7, displayValue: "85.7%" },
                  { label: "Alphabet", value: 103.8, displayValue: "103.8%", isRed: true },
                  { label: "Amazon", value: 127.9, displayValue: "127.9%", isRed: true },
                ]}
                x={88}
                y={215}
                width={1260}
                height={600}
                seed={202}
              />
              <div style={{ position: "absolute", left: 1390, top: 275 }}>
                <HeroMetricCard tag="LAST ASSET-LIGHT GIANT" sub="Only $9.0B CapEx on $145B OCF" accent="ink" width={440}>
                  6.2%
                </HeroMetricCard>
              </div>
              <SourceBadge tag="5-GIANT EDGAR AUDIT" text="AAPL/MSFT FY26 10-K · META/GOOGL/AMZN 9M26 10-Q" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      {/* Explicit leftPrefix="$" per EP07 lesson! */}
      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={203}>
            <SafeKicker label="THE OLD ERA VS. THE NEW ERA" tone="ink" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="APPLE FY26 FREE CASH FLOW"
              leftValue={136.1}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="$86.4B buybacks · Only 6.2% CapEx/OCF"
              unitCount={30}
              unitShape="coin"
              rightEyebrow="ALPHABET 9M26 FCF"
              rightStat="-$4.8B"
              rightSub="$0 buybacks · 103.8% CapEx/OCF"
              startFrame={0}
              slamFrame={18}
              x={88}
              y={220}
              width={1740}
              height={605}
            />
            <SourceBadge tag="AAPL vs GOOGL" text="AAPL FY26 10-K vs. GOOGL 9M 2026 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_02_smartphone_user.mp4"
          startFrom={14}
          mode="fullbleed"
          kicker="APPLE · THE LAST SURVIVOR"
          markerNote="$136.1B FCF and $86.4B in buybacks."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={205}>
            <SafeKicker label="THE HYPERSCALER CLIFF" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="2026 CAPEX / OCF AUDIT"
              subHeader="AUDITED SEC EDGAR FILINGS"
              footer="THREE GIANTS FROZE BUYBACKS AT $0"
              framesPerLine={1}
              items={[
                { label: "Apple (FY26 10-K)", price: "6.2% · +$136B" },
                { label: "Microsoft (FY26 10-K)", price: "63.4% · +$67B" },
                { label: "Meta (9M26 · $0 buybk)", price: "85.7% · +$14B" },
                { label: "Alphabet (9M26 · $0)", price: "103.8% · -$4.8B" },
                { label: "Amazon (9M26 · $0)", price: "127.9% · -$46.9B" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={140}
              y={205}
              width={740}
              rotationDeg={-1.2}
            />
            <div style={{ position: "absolute", left: 1000, top: 270 }}>
              <HeroMetricCard tag="META · GOOGL · AMZN" sub="All 3 halted stock buybacks" accent="red" width={500}>
                $0
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SEC EDGAR 2026" text="Five audited 10-K and 10-Q cash flow statements" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={206}>
            <SafeKicker label="MICROSOFT & META CROSSING OVER" tone="ink" left={88} top={112} />
            <MarkerChart
              title="2026 CapEx Outflows Across Big Tech ($ Billions)"
              subtitle="Amazon ($215.2B) & Alphabet ($132.0B) spent more in 9 months than OCF"
              data={[
                { label: "Apple (FY)", value: 9.0, displayValue: "$9B" },
                { label: "Meta (9M)", value: 83.1, displayValue: "$83B" },
                { label: "MSFT (FY)", value: 115.9, displayValue: "$116B" },
                { label: "GOOGL (9M)", value: 132.0, displayValue: "$132B", isRed: true },
                { label: "AMZN (9M)", value: 215.2, displayValue: "$215B", isRed: true },
              ]}
              x={88}
              y={215}
              width={1240}
              height={600}
              seed={206}
            />
            <div style={{ position: "absolute", left: 1380, top: 275 }}>
              <HeroMetricCard tag="AMAZON 9M CAPEX" sub="vs $168.3B operating cash" accent="ink" width={440}>
                $215.2B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="SEC EDGAR" text="AMZN 9M26 10-Q · FCF = -$46.9B" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={207}>
            <SafeKicker label="AMAZON HIT 127.9%" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="AMAZON 9M 2026 10-Q"
              subHeader="ACCESSION 0001018724-26-000040"
              footer="EVEN DEEPER INTO NEGATIVE FCF"
              framesPerLine={1}
              items={[
                { label: "Operating Cash Flow", price: "$168.3B" },
                { label: "Capital Spending (PP&E)", price: "$215.2B" },
                { label: "CapEx % of OCF", price: "127.9%" },
                { label: "Free Cash Flow", price: "-$46.9B" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={560}
              y={220}
              width={780}
              rotationDeg={-1.1}
            />
            <SourceBadge tag="AMZN Q3 10-Q" text="Filed October 30, 2026 · SEC EDGAR" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_11_crane_buildout.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="STRUCTURAL EARTHQUAKE"
          markerNote="Alphabet isn't an accident — it's the canary."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={209}>
            <SafeKicker label="THE BUYBACK ERA PAUSED" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 245, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Meta, Alphabet, and Amazon all hit{" "}
                <RedPenWrap mode="circle" startFrame={14} padX={12} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>$0</span>
                </RedPenWrap>{" "}
                in 2026 buybacks.
              </div>
            </div>
            <ForensicStamp
              topLabel="5-GIANT SHIFT"
              text="ASSET-HEAVY"
              subLabel="Capital intensity replaced zero-marginal-cost code"
              x={110}
              y={540}
              width={660}
              startFrame={18}
              rotationDeg={-2.4}
            />
            <SourceBadge tag="SEC EDGAR 2026" text="META, GOOGL & AMZN Q3 2026 10-Qs" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={210}>
            <SafeKicker label="THE 25-YEAR RULE BROKEN" tone="ink" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep07/rubber_stamp_cutout.png"
              backgroundWord="UTILITY"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={440}
              x={88}
              y={170}
              width={960}
              height={740}
              rotationDeg={-3}
            />
            <ThermalReceipt
              header="SOFTWARE → UTILITY"
              subHeader="1999–2024 VS. 2026 AI ERA"
              footer="RAILROAD-SCALE CAPITAL STRUCTURE"
              framesPerLine={1}
              items={[
                { label: "Old Big Tech", price: "Zero factories" },
                { label: "2026 AI Big Tech", price: "$100B+ grids" },
                { label: "Old Financing", price: "Cash buybacks" },
                { label: "2026 Financing", price: "100-yr bonds" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={1110}
              y={230}
              width={660}
            />
            <SourceBadge tag="STRUCTURAL SHIFT" text="Write code once → pour concrete & power first" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[10].startFrame} durationInFrames={S1[10].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_12_power_grid.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="19TH-CENTURY RAILROADS"
          markerNote="Century bonds, steel, and power grids."
        />
      </Sequence>

      {/* ==================== BEAT 2: utility_thesis (1549..2744) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_04_silicon_cpu.mp4"
          startFrom={10}
          mode="split"
          side="left"
          kicker="THE MAGIC EQUATION INVERTED"
          markerNote="Code used to scale without factories."
        >
          <SafeKicker label="25 YEARS OF SOFTWARE" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="2026 REALITY" sub="Concrete, cooling & TPUs first" accent="red" width={480}>
              INVERTED
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="More like railroads than code!" left={88} bottom={125} fontSize={40} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={212}>
              <SafeKicker label="TWO POSSIBLE FUTURES" tone="red" left={88} top={112} />
              <div
                style={{
                  position: "absolute",
                  left: 88,
                  right: 88,
                  top: 230,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 44,
                }}
              >
                <div
                  style={{
                    backgroundColor: NBE_COLORS.receipt,
                    border: `3.5px solid ${NBE_COLORS.ink}`,
                    borderTop: `11px solid ${NBE_COLORS.ink}`,
                    padding: "32px 38px",
                    boxShadow: "0 20px 44px rgba(17,17,17,0.14)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: NBE_COLORS.muted }}>
                    CASE A · INDUSTRIAL TOLLBOOTH
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.ink, marginTop: 12 }}>
                    $561B @ 35%
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: NBE_COLORS.inkSoft, marginTop: 16, lineHeight: 1.4 }}>
                    If Cloud backlog compounds at 35% margins, upfront data centers turn into the richest industrial tollbooth ever built.
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: NBE_COLORS.ink,
                    border: `3.5px solid ${NBE_COLORS.red}`,
                    borderTop: `11px solid ${NBE_COLORS.red}`,
                    padding: "32px 38px",
                    boxShadow: "0 20px 44px rgba(17,17,17,0.28)",
                  }}
                >
                  <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, color: "rgba(255,255,255,0.8)" }}>
                    CASE B · DEPRECIATION SQUEEZE
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 82, fontWeight: 700, color: NBE_COLORS.red, marginTop: 12 }}>
                    $125B DEBT
                  </div>
                  <div style={{ fontFamily: NBE_FONTS.body, fontSize: 26, color: "rgba(255,255,255,0.92)", marginTop: 16, lineHeight: 1.4 }}>
                    If compute pricing compresses while 5-year chip depreciation climbs, $125B in debt does not forgive easily.
                  </div>
                </div>
              </div>
              <SourceBadge tag="BALANCED AUDIT" text="Forensic corporate finance education — no forecasts" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={213}>
            <SafeKicker label="THE UTILITY TOOLKIT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="19TH-CENTURY PLAYBOOK"
              subHeader="ALPHABET 2026 CAPITAL TOOLS"
              footer="EXACT SAME FINANCING AS RAILROADS"
              framesPerLine={1}
              items={[
                { label: "100-Year Century Bonds", price: "Due 2126" },
                { label: "6.25% Preferred Shares", price: "$19.1B" },
                { label: "Physical Net PP&E", price: "$372.8B" },
                { label: "Non-Recourse Project Debt", price: "Waymo $5B" },
              ]}
              circleIndex={0}
              circleStartFrame={16}
              x={560}
              y={220}
              width={780}
              rotationDeg={-1.2}
            />
            <SourceBadge tag="TRACK 1 · 10-Q" text="All four tools documented in Q3 2026 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_01_server_rack.mp4"
          startFrom={22}
          mode="fullbleed"
          kicker="THE TOLLBOOTH BET"
          markerNote="35% Cloud margins at half-trillion scale."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={215}>
            <SafeKicker label="DEPRECIATION VS. DEBT" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 240, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                If compute prices compress while depreciation soars,
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>$125 billion in debt doesn't forgive easily.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="FIXED OBLIGATIONS"
              text="$125.1B DEBT"
              subLabel="Interest jumped 6.3× to $2.78B in 9M 2026"
              x={110}
              y={545}
              width={660}
              startFrame={18}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="NOTE 6 · 10-Q" text="Alphabet Q3 2026 Form 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={216}>
            <SafeKicker label="THE COMPLETE EP08 LEDGER" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="ALPHABET 9M 2026 SUMMARY"
              subHeader="EVERY AUDITED NUMBER IN ONE PLACE"
              footer="ALL NUMBERS DIRECT FROM SEC EDGAR"
              framesPerLine={1}
              items={[
                { label: "GAAP Net Income (63% paper)", price: "$201.2B" },
                { label: "Real Free Cash Flow", price: "-$4.8B" },
                { label: "AI CapEx Outflow", price: "$132.0B" },
                { label: "Outside Debt + Stock Raised", price: "$147.2B" },
                { label: "Google Cloud Backlog", price: "$560.8B" },
              ]}
              circleIndex={1}
              circleStartFrame={16}
              x={540}
              y={205}
              width={820}
              rotationDeg={-0.8}
            />
            <SourceBadge tag="SEC EDGAR" text="Accession 0001652044-26-000084" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_08_audit_desk.mp4"
          startFrom={22}
          mode="fullbleed"
          kicker="FORENSIC ACCOUNTING ONLY"
          markerNote="Never financial, tax, or investment advice."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={218}>
            <SafeKicker label="EDUCATIONAL DISCLAIMER" tone="ink" left={88} top={112} />
            <ForensicStamp
              topLabel="NOT BORING ECONOMICS · POLICY"
              text="EDUCATION ONLY"
              subLabel="Forensic corporate accounting explanation — never financial, tax, or investment advice"
              x={420}
              y={320}
              width={1080}
              startFrame={10}
              rotationDeg={-1.5}
            />
            <SourceBadge tag="SOURCES BELOW" text="Full SEC EDGAR URLs linked in video description" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={219}>
            <SafeKicker label="NEXT EPISODE PREVIEW" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 270, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.1 }}>
                Next episode: a wild economic thought experiment...
              </div>
            </div>
            <SourceBadge tag="COMING IN EP09" text="Economic Thought Experiment · Pillar 3" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: ep09_tease (2744..3185) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_10_glass_skyline.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="NEXT EPISODE · EP09 TEASE"
          markerNote="What if Adam Smith ran Amazon?"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="shutterSnap" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={222}>
              <SafeKicker label="COMING NEXT · EP09 THOUGHT EXPERIMENT" tone="red" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 245, right: 100 }}>
                <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 66, fontWeight: 800, color: NBE_COLORS.ink, lineHeight: 1.08 }}>
                  What happens if Adam Smith walks into Seattle
                  <div style={{ marginTop: 22 }}>
                    <RedPenWrap mode="underline" startFrame={12} padX={8} padY={12} color={NBE_COLORS.red}>
                      <span style={{ color: NBE_COLORS.red }}>as Amazon's CEO?</span>
                    </RedPenWrap>
                  </div>
                </div>
              </div>
              <ForensicStamp
                topLabel="1776 MEETS 2026"
                text="CELEBRATE OR BREAK UP?"
                subLabel="Subscribe so you don't miss EP09"
                x={110}
                y={555}
                width={760}
                startFrame={16}
                rotationDeg={-2.2}
              />
              <SourceBadge tag="EP09 NEXT" text="Wealth of Nations vs. Modern Marketplace" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_06_counting_dollars.mp4"
          startFrom={10}
          mode="fullbleed"
          kicker="NOT BORING ECONOMICS"
          markerNote="Real filings. Zero hype."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={224}>
            <SafeKicker label="NOT BORING ECONOMICS · EP08" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 260, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 108, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.96 }}>
                CELEBRATE ITS EMPIRE —
                <br />
                <span style={{ color: NBE_COLORS.red }}>OR BREAK IT INTO PIECES?</span>
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Subscribe for EP09 · Primary SEC links in description.
              </div>
            </div>
            <SourceBadge tag="EP08 COMPLETE" text="Forensic accounting education only" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
