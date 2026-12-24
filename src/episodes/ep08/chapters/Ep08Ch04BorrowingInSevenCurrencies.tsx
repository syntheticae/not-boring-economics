import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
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

const CH04 = getEp08Chapter("ch04");
const B1 = getBeat(CH04, "buyback_freeze"); // 0..841
const B2 = getBeat(CH04, "seven_currencies"); // 841..2426
const B3 = getBeat(CH04, "stock_dilution"); // 2426..3581

const S1 = sliceSubShots(B1, 145); // [141, 140, 140, 140, 140, 140]
const S2 = sliceSubShots(B2, 145); // [145, 144×10]
const S3 = sliceSubShots(B3, 145); // [145×3, 144×5]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](141) + S1[4](140) = 281
 * B2: S2[0](145) + S2[3](144) + S2[6](144) + S2[9](144) = 577
 * B3: S3[0](145) + S3[3](144) + S3[6](144) = 433
 * Total = 1291f (36.1% of 3581f).
 */
export const brollDurationFrames = 1291;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep08Ch04BorrowingInSevenCurrencies: React.FC = () => {
  const sfxCues = buildBeatSfx(CH04.beats, [
    { frame: B1.startFrame + S1[1].startFrame + 8, src: "audio/sfx/sfx_card_slap.wav", volume: 0.32, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[4].startFrame + 14, src: "audio/sfx/sfx_marker_squeak.wav", volume: 0.3, durationFrames: 18 },
    { frame: B2.startFrame + S2[7].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
    { frame: B3.startFrame + S3[1].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.32, durationFrames: 20 },
    { frame: B3.startFrame + S3[4].startFrame + 10, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 28 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH04.voSrc}
        bgmSrc={CH04.bgmSrc}
        totalFrames={CH04.durationFrames}
        bgmIntroVol={0.21}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 804, endFrame: 822, fadeFrames: 5 },
          { startFrame: 2388, endFrame: 2406, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: buyback_freeze (0..841) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_05_cash_fan.mp4"
          mode="fullbleed"
          kicker="CHAPTER 04 · 100-YEAR BONDS & ZERO BUYBACKS"
          markerNote="For a decade, Big Tech was a buyback machine."
        />
      </Sequence>

      {/* Explicit leftPrefix="$" per EP07 lesson! */}
      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={102}>
            <SafeKicker label="THE CAPITAL MACHINE THROWN IN REVERSE" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="FY 2024 STOCK BUYBACKS"
              leftValue={62.2}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={1}
              leftSub="Retired $169.4B across FY23–FY25"
              unitCount={30}
              unitShape="coin"
              rightEyebrow="9M 2026 BUYBACKS"
              rightStat="$0"
              rightSub="100% halted — raised $147.2B instead"
              startFrame={0}
              slamFrame={18}
              x={88}
              y={220}
              width={1740}
              height={605}
            />
            <SourceBadge tag="CASH FLOW STMT" text="Repurchases of stock: $62.2B (FY24) → $0 (9M 2026)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={103}>
            <SafeKicker label="FOUR-YEAR BUYBACK CLIFF" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Alphabet Annual Stock Repurchases ($ Billions)"
              subtitle="From $62.2B/year straight to absolute zero in 9M 2026"
              data={[
                { label: "FY2023", value: 61.5, displayValue: "$61.5B" },
                { label: "FY2024", value: 62.2, displayValue: "$62.2B" },
                { label: "FY2025", value: 45.7, displayValue: "$45.7B" },
                { label: "9M 2026", value: 0.4, displayValue: "$0", isRed: true },
              ]}
              x={88}
              y={215}
              width={1180}
              height={595}
              seed={103}
            />
            <ForensicStamp
              topLabel="9M 2026 LINE ITEM"
              text="$0 BUYBACKS"
              subLabel="Every dollar diverted to AI servers"
              x={1310}
              y={330}
              width={500}
              startFrame={16}
              rotationDeg={-3}
            />
            <SourceBadge tag="10-K & 10-Q" text="Alphabet Financing Activities · FY23–9M 2026" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={104}>
            <SafeKicker label="THE $147.2B REVERSAL" tone="red" left={88} top={112} />
            <ThermalReceipt
              header="OUTSIDE CAPITAL RAISED"
              subHeader="9M 2026 · FINANCING CASH FLOW"
              footer="UP +287.2% VS 9M 2025 ($38.0B)"
              framesPerLine={1}
              items={[
                { label: "Net Debt Issuance", price: "+$85.2B" },
                { label: "Common Stock Issued", price: "+$42.9B" },
                { label: "6.25% Preferred Stock", price: "+$19.1B" },
                { label: "TOTAL RAISED", price: "$147.2B" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={150}
              y={220}
              width={680}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", left: 960, top: 270 }}>
              <HeroMetricCard tag="OUTSIDE MARKET TAP" sub="Bonds + Common + Preferred" accent="red" width={500}>
                $147.2B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Consolidated Statements of Cash Flows" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_10_glass_skyline.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="OPEN NOTE 6 · DEBT SCHEDULE"
          markerNote="Your jaw hits the desk."
        />
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={106}>
            <SafeKicker label="LONG-TERM DEBT MULTIPLIER" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                In 21 months, Alphabet's long-term debt jumped{" "}
                <RedPenWrap mode="circle" startFrame={14} padX={12} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>11.5×</span>
                </RedPenWrap>
                .
              </div>
            </div>
            <ForensicStamp
              topLabel="DEC 2024 → SEP 2026"
              text="$10.9B → $125.1B"
              subLabel="Face value: $127.5B (Note 6)"
              x={110}
              y={540}
              width={660}
              startFrame={18}
              rotationDeg={-2.2}
            />
            <SourceBadge tag="NOTE 6 · DEBT" text="Carrying value of long-term debt" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 2: seven_currencies (841..2426) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_09_boardroom_audit.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="NOTE 6 · LONG-TERM DEBT"
          markerNote="From $10.9B to $125.1B in 21 months."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={112}>
              <SafeKicker label="11.5× DEBT SURGE · NOTE 6" tone="red" left={88} top={112} />
              <MarkerWaterfallChart
                title="Alphabet Long-Term Debt Build-Up ($ Billions)"
                subtitle="11.5× surge in 21 months: $10.9B (Dec 24) + $35.6B + $78.6B = $125.1B"
                steps={[
                  { label: "Dec 2024", delta: 10.9, displayValue: "$10.9B", kind: "start" },
                  { label: "+FY2025", delta: 35.6, displayValue: "+$35.6B", kind: "positive" },
                  { label: "+9M 2026", delta: 78.6, displayValue: "+$78.6B", kind: "positive", isRed: true },
                  { label: "Sep 2026", delta: 125.1, displayValue: "$125.1B", kind: "total", isRed: true },
                ]}
                x={88}
                y={205}
                width={1180}
                height={615}
                seed={112}
              />
              <div style={{ position: "absolute", left: 1320, top: 270 }}>
                <HeroMetricCard tag="DEBT MULTIPLIER" sub="In just 21 months" accent="red" width={480}>
                  11.5×
                </HeroMetricCard>
              </div>
              <SourceBadge tag="NOTE 6 · 10-Q" text="Face value $127.5B as of Sep 30, 2026" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={113}>
            <SafeKicker label="SEVEN GLOBAL BOND MARKETS" tone="ink" left={88} top={112} />
            <MarkerDonutChart
              title="2026 Bond Issuances by Currency ($B Eq.)"
              subtitle="USD, EUR, GBP (incl. 2126 century bonds), CAD, AUD, CHF, JPY"
              slices={[
                { label: "U.S. Dollar (USD)", value: 45.0, displayValue: "$45.0B" },
                { label: "Euro (EUR)", value: 10.2, displayValue: "$10.2B" },
                { label: "British Pound (to 2126)", value: 7.3, displayValue: "$7.3B", isRed: true },
                { label: "CAD + AUD + CHF + JPY", value: 17.3, displayValue: "$17.3B" },
              ]}
              centerLabel="7 FX"
              centerSub="CURRENCIES"
              x={88}
              y={205}
              width={1160}
              height={640}
            />
            <div style={{ position: "absolute", left: 1320, top: 275 }}>
              <HeroMetricCard tag="NET DEBT PROCEEDS" sub="9M 2026 Cash Flow Stmt" accent="ink" width={480}>
                $85.2B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOTE 6 · 10-Q" text="USD, EUR, GBP, CAD ($6.0B), AUD ($3.9B), CHF/JPY ($3.7B ea.)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_07_dollar_calculator.mp4"
          startFrom={12}
          mode="fullbleed"
          kicker="7 CURRENCIES TAPPED"
          markerNote="USD, EUR, GBP, CAD, AUD, CHF, JPY."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={115}>
            <SafeKicker label="THE 100-YEAR BOND" tone="red" left={88} top={112} />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep08/century_bond_cutout.png"
              backgroundWord="2126"
              backgroundWordColor={NBE_COLORS.red}
              cutoutWidth={580}
              x={88}
              y={170}
              width={960}
              height={750}
              rotationDeg={-2}
            />
            <ThermalReceipt
              header="GBP CENTURY BOND"
              subHeader="NOTE 6 · BRITISH POUND NOTES"
              footer="STILL DUE A CENTURY FROM NOW"
              framesPerLine={1}
              items={[
                { label: "Currency", price: "GBP (£)" },
                { label: "Total GBP Tranche", price: "$7.3B eq." },
                { label: "Final Maturity Year", price: "2126" },
                { label: "Term Length", price: "100 YEARS" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={1110}
              y={235}
              width={660}
            />
            <SourceBadge tag="NOTE 6 · 10-Q" text="GBP notes maturing 2029–2126" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={116}>
            <SafeKicker label="FULL SEVEN-CURRENCY LEDGER" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="2026 GLOBAL DEBT BLITZ"
              subHeader="NOTE 6 · MAJOR ISSUANCES"
              footer="ALL SEVEN CURRENCY MARKETS"
              framesPerLine={1}
              items={[
                { label: "USD (2028–2066, 3.7–6.5%)", price: "$45.0B" },
                { label: "EUR (2030–2063)", price: "$10.2B" },
                { label: "GBP (2029–2126 Century)", price: "$7.3B" },
                { label: "CAD / AUD", price: "$9.9B" },
                { label: "CHF / JPY", price: "$7.4B" },
              ]}
              circleIndex={2}
              circleStartFrame={16}
              x={560}
              y={215}
              width={780}
              rotationDeg={1.2}
            />
            <ContrastPenTag text="7 currencies in 9 months!" left={96} top={390} tone="red" fontSize={42} />
            <SourceBadge tag="NOTE 6 · 10-Q" text="CAD $6.0B · AUD $3.9B · CHF $3.7B · JPY $3.7B" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_03_microchip_board.mp4"
          startFrom={14}
          mode="fullbleed"
          kicker="MATURITY MISMATCH"
          markerNote="100-year debt for 5-year chips."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={118}>
            <SafeKicker label="ASSET LIFE VS. DEBT LIFE" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="BOND MATURITY (GBP CENTURY)"
              leftValue={100}
              leftSuffix=" yrs"
              leftSub="Doesn't come due until 2126"
              unitCount={30}
              unitShape="box"
              rightEyebrow="AI SERVER LIFE"
              rightStat="5–6 yrs"
              rightSub="Depreciation hits way faster than maturity"
              rightCutoutSrc="media/ep02/gpu_chip_cutout.png"
              startFrame={0}
              slamFrame={18}
              x={88}
              y={220}
              width={1740}
              height={605}
            />
            <SourceBadge tag="ASSET-LIABILITY GAP" text="100-year GBP notes vs. 5–6 yr server useful life" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={119}>
            <SafeKicker label="THE INTEREST BILL ARRIVES" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Alphabet 9-Month Interest Expense ($ Millions)"
              subtitle="Jumped 6.3× YoY — even AFTER capitalizing $1.0B onto the balance sheet"
              data={[
                { label: "9M 2025", value: 438, displayValue: "$438M" },
                { label: "9M 2026", value: 2778, displayValue: "$2.78B", isRed: true },
              ]}
              x={88}
              y={215}
              width={1140}
              height={595}
              seed={119}
            />
            <div style={{ position: "absolute", left: 1300, top: 270 }}>
              <HeroMetricCard tag="INTEREST JUMP" sub="Plus $1.0B capitalized" accent="red" width={500}>
                6.3×
              </HeroMetricCard>
            </div>
            <SourceBadge tag="Q3 2026 10-Q" text="Interest expense: $438M → $2,778M (+$1.0B cap.)" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_05_cash_fan.mp4"
          startFrom={18}
          mode="fullbleed"
          kicker="EVEN $85B WASN'T ENOUGH"
          markerNote="Next came a historic stock sale."
        />
      </Sequence>

      <Sequence from={B2.startFrame + S2[10].startFrame} durationInFrames={S2[10].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={121}>
            <SafeKicker label="JUNE 2026 · EQUITY BLITZ" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 255, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 64, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                $85.2 billion in bonds wasn't enough—
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={14} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>Alphabet sold $61.9B in new stock too.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <SourceBadge tag="NOTE 11 · EQUITY" text="June 2026 public + Berkshire + ATM + Preferred" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: stock_dilution (2426..3581) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_08_audit_desk.mp4"
          startFrom={14}
          mode="fullbleed"
          kicker="JUNE 2026 · HISTORIC EQUITY BLITZ"
          markerNote="Public offering + Berkshire + ATM + Preferred."
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={12}>
          <GraphPaperDesk>
            <MotionHold seed={132}>
              <SafeKicker label="NOTE 11 · FOUR EQUITY TAPS" tone="red" left={88} top={112} />
              <ThermalReceipt
                header="JUNE–SEP 2026 STOCK SALES"
                subHeader="NOTE 11 · STOCKHOLDERS' EQUITY"
                footer="TOTAL EQUITY & PREF: $61.9B"
                framesPerLine={1}
                items={[
                  { label: "Public Common Offering", price: "$20.5B" },
                  { label: "Berkshire Private Deal", price: "$10.0B" },
                  { label: "Q3 ATM Sales ($40B tap)", price: "$12.4B" },
                  { label: "6.25% Conv. Preferred", price: "$19.1B" },
                ]}
                circleIndex={3}
                circleStartFrame={16}
                x={140}
                y={220}
                width={700}
                rotationDeg={-1.4}
              />
              <div style={{ position: "absolute", left: 970, top: 270 }}>
                <HeroMetricCard tag="BERKSHIRE HATHAWAY" sub="28M shares · June 4, 2026" accent="ink" width={500}>
                  $10.0B
                </HeroMetricCard>
              </div>
              <SourceBadge tag="NOTE 11 · 10-Q" text="GOOGM / GOOGN 6.25% Mandatory Convertible Preferred" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={133}>
            <SafeKicker label="THE $40B ATM TAP" tone="ink" left={88} top={112} />
            <MarkerChart
              title="Alphabet 9M 2026 Equity & Preferred Breakdown ($B)"
              subtitle="Common stock ($42.9B) + first-ever 6.25% Preferred ($19.1B)"
              data={[
                { label: "Public Common", value: 20.5, displayValue: "$20.5B" },
                { label: "6.25% Pref.", value: 19.1, displayValue: "$19.1B", isRed: true },
                { label: "Q3 ATM Tap", value: 12.4, displayValue: "$12.4B" },
                { label: "Berkshire", value: 10.0, displayValue: "$10.0B" },
              ]}
              x={88}
              y={215}
              width={1180}
              height={595}
              seed={133}
            />
            <div style={{ position: "absolute", left: 1320, top: 270 }}>
              <HeroMetricCard tag="ATM PROGRAM CAP" sub="$12.4B tapped in Q3 alone" accent="light" width={480}>
                $40.0B
              </HeroMetricCard>
            </div>
            <SourceBadge tag="NOTE 11 · 10-Q" text="ATM sales used primarily to cover employee RSU taxes" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_09_boardroom_audit.mp4"
          startFrom={20}
          mode="split"
          side="right"
          kicker="JUNE 5, 2026 · FIRST EVER"
          markerNote="Google issued 6.25% preferred stock."
        >
          <SafeKicker label="SERIES A & B PREFERRED" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 260 }}>
            <HeroMetricCard tag="MANDATORY CONVERTIBLE" sub="Tickers GOOGM / GOOGN" accent="red" width={480}>
              6.25%
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="$19.1B net · $384M dividends in 9M" left={88} bottom={125} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={135}>
            <SafeKicker label="THE HISTORIC ROLE REVERSAL" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="OLD GOOGLE VS. 2026 GOOGLE"
              subHeader="CAPITAL ALLOCATION FLIP"
              footer="FROM CASH RETURN TO CASH HUNGER"
              framesPerLine={1}
              items={[
                { label: "FY24 Share Buybacks", price: "$62.2B" },
                { label: "9M 2026 Share Buybacks", price: "$0" },
                { label: "9M 2026 Stock Issued", price: "$42.9B" },
                { label: "9M 2026 Preferred (6.25%)", price: "$19.1B" },
              ]}
              circleIndex={3}
              circleStartFrame={16}
              x={560}
              y={220}
              width={780}
              rotationDeg={-1.2}
            />
            <SourceBadge tag="NOTE 11 · 10-Q" text="Alphabet Q3 2026 Form 10-Q" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={136}>
            <SafeKicker label="PAUSE AND READ THAT AGAIN" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 245, right: 100 }}>
              <div style={{ fontFamily: NBE_FONTS.serif, fontSize: 62, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08 }}>
                Google is issuing 6.25% preferred stock
                <div style={{ marginTop: 22 }}>
                  <RedPenWrap mode="underline" startFrame={16} padX={8} padY={12} color={NBE_COLORS.red}>
                    <span style={{ color: NBE_COLORS.red }}>and diluting shares to build servers.</span>
                  </RedPenWrap>
                </div>
              </div>
            </div>
            <ForensicStamp
              topLabel="OUTSIDE CAPITAL"
              text="$147.2B"
              subLabel="Raised in just 9 months of 2026"
              x={110}
              y={535}
              width={620}
              startFrame={0}
              rotationDeg={-2.5}
            />
            <div style={{ position: "absolute", left: 1220, top: 500 }}>
              <HeroMetricCard tag="FIRST-EVER PREFERRED" sub="Mandatory convertible (GOOGM/N)" accent="red" width={500} startFrame={0}>
                6.25%
              </HeroMetricCard>
            </div>
            <SourceBadge tag="FORENSIC SHIFT" text="First-ever preferred issuance in Alphabet history" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep08/broll/broll_01_server_rack.mp4"
          startFrom={24}
          mode="fullbleed"
          kicker="AND WHEN EVERY DOLLAR IS SPOKEN FOR..."
          markerNote="What happens to Alphabet's moonshots?"
        />
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={138}>
            <SafeKicker label="NEXT · WAYMO CUT LOOSE" tone="red" left={88} top={112} />
            <ForensicStamp
              topLabel="CHAPTER 05 · 3D DIORAMA"
              text="WAYMO'S $5B LOAN"
              subLabel="Why Google refused to co-sign"
              x={560}
              y={320}
              width={800}
              startFrame={10}
              rotationDeg={-2.5}
            />
            <SourceBadge tag="CH04 → CH05" text="Q3 2026 10-Q · Liquidity Disclosure" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
