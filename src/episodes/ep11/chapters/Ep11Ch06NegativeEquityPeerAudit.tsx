import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import { MarkerDonutChart, MarkerLineChart, MarkerWaterfallChart } from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { PaperVsCashReconciler } from "../../../components/nbe/PaperVsCashReconciler";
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
} from "../components/ep11Ui";
import { buildBeatSfx, getBeat, getEp11Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp11Chapter("ch06");
const B1 = getBeat(CH06, "negative_equity");
const B2 = getBeat(CH06, "peer_comparison");
const B3 = getBeat(CH06, "owner_squeeze_risk");

const S1 = sliceSubShots(B1, 145); // [143x4, 142x6]
const S2 = sliceSubShots(B2, 145); // [144x8, 143x3]
const S3 = sliceSubShots(B3, 145); // [135, 134x7]

/**
 * Exact sum of fullbleed & split B-roll <Sequence> durations:
 * B1: S1[0](143) + S1[3](143) + S1[6](142) + S1[9](142) = 570
 * B2: S2[0](144) + S2[3](144) + S2[6](144) + S2[10](143) = 575
 * B3: S3[0](135) + S3[3](134) + S3[6](134) = 403
 * Total = 1548f (38.0% of 4078f).
 */
export const brollDurationFrames = 1548;

const MotionHold: React.FC<{ seed: number; children: React.ReactNode }> = ({ seed, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ transform: antiFreezeMotion(frame, seed) }}>{children}</AbsoluteFill>;
};

export const Ep11Ch06NegativeEquityPeerAudit: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
    { frame: B1.startFrame + S1[5].startFrame + 8, src: "audio/sfx/sfx_receipt_print.wav", volume: 0.3, durationFrames: 26 },
    { frame: B2.startFrame + S2[2].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.32, durationFrames: 18 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 20 },
    { frame: B3.startFrame + S3[4].startFrame + 12, src: "audio/sfx/seismic_impact.wav", volume: 0.34, durationFrames: 24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.19}
        silenceDips={[
          { startFrame: 1394, endFrame: 1412, fadeFrames: 5 },
          { startFrame: 2975, endFrame: 2993, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: negative_equity (0..1424) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_03_downtown_skyline.mp4"
            mode="fullbleed"
            kicker="BOTTOM OF MARRIOTT'S FY2025 BALANCE SHEET"
            markerNote="Stockholders' Deficit: -$3,771 million."
          />
          <ContrastPenTag text="Negative net worth on a $26B profitable giant?!" left={88} bottom={124} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={612}>
            <SafeKicker label="MARRIOTT FY2025 BALANCE SHEET · EQUITY SECTION" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT INTERNATIONAL · CONSOLIDATED BALANCE SHEET"
              filingMeta="SEC FORM 10-K · AS OF DECEMBER 31, 2025"
              excerptLines={[
                { text: "Total Stockholders' Deficit: -$3,771 million — liabilities exceed GAAP book assets.", highlightPhrase: "-$3,771 million", highlightColor: "red", highlightFrame: 12 },
                { text: "Cumulative Treasury Stock (repurchased shares): -$27,900 million.", highlightPhrase: "-$27,900 million", highlightColor: "red", highlightFrame: 24 },
                { text: "Total Long-Term & Short-Term Debt: $16,204 million ($809M annual interest expense)." },
              ]}
              marginNote="Accounting artifact of massive stock buybacks!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.6}
            />
            <SourceBadge tag="MAR FY25 10-K" text="Item 8 Balance Sheet · Treasury Stock -$27.9B" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={613}>
              <SafeKicker label="HOW BUYBACKS PUSH BOOK EQUITY BELOW ZERO" tone="red" left={88} top={112} />
              <MarkerWaterfallChart
                title="FY2025 Cash Returned Outpaced Net Income by $1.42B"
                subtitle="MARRIOTT FY2025 FORM 10-K CASH FLOW STATEMENT ($ BILLIONS)"
                steps={[
                  { label: "Op. Cash Flow", delta: 3.21, displayValue: "$3.21B", kind: "start" },
                  { label: "CapEx / Tech", delta: -0.60, displayValue: "-$0.60B", kind: "negative" },
                  { label: "Buybacks", delta: -3.30, displayValue: "-$3.30B", kind: "negative" },
                  { label: "Dividends", delta: -0.72, displayValue: "-$0.72B", kind: "negative" },
                  { label: "Debt-Funded Gap", delta: -1.41, displayValue: "-$1.41B", kind: "total", isRed: true },
                ]}
                x={120}
                y={192}
                width={1680}
                height={700}
                startFrame={-24}
              />
              <SourceBadge tag="MAR FY25 10-K" text="Returned $4.02B ($3.30B buybacks + $0.72B div) on $2.60B net income" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_08_dollar_bills.mp4"
          mode="split"
          side="left"
          kicker="3-YEAR SHARE REPURCHASE BLITZ"
          markerNote="Because Marriott barely buys buildings, cash pours into stock buybacks."
        >
          <SafeKicker label="FY2023–FY2025 BUYBACKS" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="3-YEAR STOCK BUYBACKS" sub="Pushing treasury stock to -$27.9B" accent="red" width={490}>
              $11.0B
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="6.7× more paid to stock than CapEx!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={615}>
            <SafeKicker label="ACCOUNTING MATH — NOT BANKRUPTCY" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                CUMULATIVE TREASURY STOCK ON BALANCE SHEET
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 124, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                <RedPenWrap mode="circle" startFrame={14} padX={16} padY={10} color={NBE_COLORS.red}>
                  <span style={{ color: NBE_COLORS.red }}>-$27.9B</span>
                </RedPenWrap>{" "}
                TREASURY
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Buybacks at market value subtract directly from historical book equity.
              </div>
            </div>
            <ForensicStamp
              topLabel="EQUITY DEFICIT"
              text="BY DESIGN"
              subLabel="Zero-brick capital return"
              x={1280}
              y={316}
              width={540}
              startFrame={4}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={616}>
            <SafeKicker label="FY2025 CAPITAL ALLOCATION RECEIPT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="WHERE MARRIOTT SPENT CASH"
              subHeader="FY2025 AUDITED CASH FLOWS"
              items={[
                { label: "GAAP Net Income", price: "$2,601M" },
                { label: "Capital & Tech Spend (CapEx)", price: "$604M" },
                { label: "Share Buybacks (FY25)", price: "$3,300M" },
                { label: "Cash Dividends Paid", price: "$718M" },
                { label: "Total Returned to Holders", price: "$4,018M" },
              ]}
              circleIndex={4}
              circleStartFrame={24}
              footer="RETURNED 154% OF NET INCOME → NEGATIVE BOOK EQUITY"
              x={540}
              y={170}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_09_highway_skyline.mp4"
            mode="fullbleed"
            kicker="JUST $604M CAPEX ACROSS ~10,000 HOTELS"
            markerNote="That is ~$62K per hotel — because landlords fund the real renovations."
          />
          <ContrastPenTag text="Minimal bricks → maximum buyback firepower!" left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={618}>
            <SafeKicker label="BUYBACKS vs. BUILDING CAPEX · FY2025" tone="red" left={88} top={112} />
            <ComparisonScaleBoard
              leftEyebrow="CASH RETURNED TO SHAREHOLDERS (FY25)"
              leftValue={4.02}
              leftPrefix="$"
              leftSuffix="B"
              leftDecimals={2}
              leftSub="$3.30B buybacks + $0.72B dividends"
              unitCount={64}
              unitShape="coin"
              rightEyebrow="CAPITAL & TECH SPENDING (CAPEX)"
              rightStat="$0.60B"
              rightSub="6.7× more cash returned to investors than spent on physical assets!"
              rightCutoutSrc="media/ep11/hotel_keycard_cutout.png"
              startFrame={4}
              slamFrame={24}
              x={88}
              y={180}
              width={1744}
              height={760}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={619}>
            <SafeKicker label="CASH REALITY vs. PAPER DEFICIT" tone="ink" left={88} top={112} />
            <div style={{ position: "absolute", left: 120, top: 196 }}>
              <PaperVsCashReconciler
                filingTag="MARRIOTT FY2025 · BOOK EQUITY vs. OPERATING CASH"
                leftTitle="BOOK EQUITY SHEET"
                leftSubtitle="HISTORICAL ACCOUNTING"
                leftRows={[
                  { label: "Total Assets", value: "$27.9B", tone: "ink" },
                  { label: "Debt + Loyalty + Liab.", value: "$31.7B", tone: "muted" },
                  { label: "Treasury Stock Drag", value: "-$27.9B", tone: "red", highlight: true },
                ]}
                leftTotalLabel="STOCKHOLDERS' DEFICIT"
                leftTotalValue="-$3.77B"
                bridgeLabel="REAL CASH"
                rightTitle="ANNUAL CASH ENGINE"
                rightSubtitle="FY2025 SPENDABLE FLOWS"
                rightRows={[
                  { label: "Operating Cash Flow", value: "$3.21B", tone: "ink", highlight: true },
                  { label: "CapEx / Tech Spend", value: "-$0.60B", tone: "muted" },
                  { label: "Net Free Cash Engine", value: "$2.61B", tone: "red", highlight: true },
                ]}
                rightTotalLabel="ANNUAL DIVIDEND + BUYBACK"
                rightTotalValue="$4.02B"
                stampLabel="BUYBACK ENGINE"
                footerCaption="Asset-light fee cash replaces physical collateral — funding debt-backed buybacks."
                startFrame={4}
                stampFrame={30}
              />
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[9].startFrame} durationInFrames={S1[9].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_04_resort_towers.mp4"
          mode="split"
          side="right"
          kicker="NOW CHECK THE ENTIRE PEER GROUP"
          markerNote="Audit Hilton, Hyatt & Host Hotels side by side."
        >
          <SafeKicker label="4-COMPANY SPECTRUM" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="HILTON WHOLLY-OWNED" sub="9,158 hotels — ZERO owned!" accent="red" width={490}>
              0 HOTELS
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Hilton pushed zero-brick even further!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      {/* ==================== BEAT 2: peer_comparison (1424..3005) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_02_glass_towers.mp4"
            mode="fullbleed"
            kicker="HILTON WORLDWIDE (HLT) · FY2025 FORM 10-K"
            markerNote="9,158 hotels · 243M Honors members · ZERO wholly-owned properties."
          />
          <ContrastPenTag text="Hilton's 46 'ownership' hotels are all leased or minority JVs!" left={88} bottom={124} fontSize={40} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={622}>
            <SafeKicker label="HILTON WORLDWIDE (HLT) · ZERO-BRICK EXTREME" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="HILTON WORLDWIDE HOLDINGS INC. (HLT) · FY2025 FORM 10-K"
              filingMeta="SEC ACCESSION 0001585689-26-000007 · ITEM 1 & ITEM 8"
              excerptLines={[
                { text: "System: 9,158 properties (1,351,351 rooms), 243M Honors members — 0 wholly-owned hotels.", highlightPhrase: "0 wholly-owned hotels", highlightColor: "red", highlightFrame: 12 },
                { text: "Net PP&E: just $684M; physical CapEx only $101M; Ex-Reimb. Operating Margin: 54.4%.", highlightPhrase: "54.4%", highlightColor: "red", highlightFrame: 24 },
                { text: "Bought back $3,182M of stock in FY2025 → Stockholders' Deficit of -$5,388 million." },
              ]}
              marginNote="Even leaner bricks than Marriott!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={623}>
              <SafeKicker label="THE ASSET-LIGHT SPECTRUM · 4 AUDITED 10-Ks" tone="red" left={88} top={112} />
              <MarkerLineChart
                title="Fewer Bricks → Higher Operating Margin (%)"
                subtitle="EX-REIMBURSEMENT / OPERATING MARGIN ACROSS HOSPITALITY BUSINESS MODELS (FY25)"
                series={[
                  {
                    name: "Operating Margin %",
                    isRed: true,
                    points: [
                      { label: "Host (Landlord)", value: 14.0, displayValue: "14.0%" },
                      { label: "Hyatt (Transition)", value: 2.1, displayValue: "-$52M Net" },
                      { label: "Hilton (0 Owned)", value: 54.4, displayValue: "54.4%" },
                      { label: "Marriott (0.49%)", value: 59.3, displayValue: "59.3%" },
                    ],
                  },
                ]}
                annotation={{ pointIndex: 3, seriesIndex: 0, text: "59.3% Fee Margin!" }}
                x={120}
                y={192}
                width={1680}
                height={700}
                startFrame={-24}
              />
              <SourceBadge tag="4 AUDITED 10-Ks" text="HST 14.0% · H -$52M Net Loss · HLT 54.4% · MAR 59.3%" right={88} bottom={44} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_05_hotel_pool.mp4"
          mode="split"
          side="left"
          kicker="HYATT (H) · THE TRANSITION CASE"
          markerNote="Still unwinding a heavier owned-hotel legacy."
        >
          <SafeKicker label="HYATT FY2025 FORM 10-K" tone="ink" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="HYATT FY2025 NET INCOME" sub="Carrying $1.58B in hotel PP&E" accent="ink" width={490}>
              -$52M
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Heavier bricks dragged GAAP profit negative!" left={88} bottom={124} fontSize={36} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={625}>
            <SafeKicker label="HYATT HOTELS (H) · FY2025 AUDIT" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="HYATT (H) FY2025 10-K"
              subHeader="1,528 HOTELS · HEAVIER LEGACY"
              items={[
                { label: "Total GAAP Revenue", price: "$7,101M" },
                { label: "Owned & Leased Revenue", price: "$1,375M" },
                { label: "Net Property & Equipment", price: "$1,577M" },
                { label: "GAAP Net Income (Loss)", price: "-$52M" },
              ]}
              circleIndex={3}
              circleStartFrame={20}
              footer="PROOF WHY WALL STREET REWARDS PURE FRANCHISORS"
              x={540}
              y={180}
              width={840}
              rotationDeg={1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={626}>
            <SafeKicker label="STOCKHOLDERS' EQUITY ACROSS THE SECTOR ($B)" tone="red" left={88} top={112} />
            <MarkerChart
              title="Positive Equity for Bricks — Negative Equity for Flags"
              subtitle="BOOK EQUITY / DEFICIT VS. PHYSICAL REAL ESTATE (FY2025 10-Ks)"
              data={[
                { label: "Host PP&E", value: 10.64, displayValue: "$10.64B" },
                { label: "Host Equity", value: 6.56, displayValue: "+$6.56B" },
                { label: "MAR Deficit (abs)", value: 3.77, displayValue: "-$3.77B", isRed: true },
                { label: "HLT Deficit (abs)", value: 5.39, displayValue: "-$5.39B", isRed: true },
              ]}
              x={140}
              y={192}
              width={1620}
              height={700}
              startFrame={-24}
            />
            <SourceBadge tag="FY25 BALANCE SHEETS" text="MAR (-$3.77B) & HLT (-$5.39B) run negative equity via buybacks" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[6].startFrame} durationInFrames={S2[6].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_03_downtown_skyline.mp4"
          mode="split"
          side="right"
          kicker="HILTON'S $101M CAPEX BENCHMARK"
          markerNote="9,158 global hotels — only $101M in physical CapEx all year."
        >
          <SafeKicker label="ULTIMATE ZERO-BRICK" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="HILTON FY25 PHYSICAL CAPEX" sub="Across 1.35 million rooms!" accent="red" width={490}>
              $101M
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Roughly $75 per room per year!" left={88} bottom={124} fontSize={38} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[7].startFrame} durationInFrames={S2[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={628}>
            <SafeKicker label="FOUR COMPANIES · ONE ECONOMIC LAW" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 88, right: 88, top: 218, display: "grid", gridTemplateColumns: "0.92fr 1.08fr", gap: 52, alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 18, fontWeight: 700, letterSpacing: 2.0, color: "rgba(255,255,255,0.74)" }}>
                  MAR · HLT · H · HST AUDITED FY2025 10-Ks
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 112, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 16 }}>
                  DITCH CONCRETE. KEEP FEES.
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 44, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 22 }}>
                  Wall Street rewarded every chain that offloaded physical buildings.
                </div>
              </div>

              {/* Populated 4-Ticker Horizontal Peer Comparison Scorecard (visible from frame 0) */}
              <div style={{ backgroundColor: NBE_COLORS.receipt, border: `4px solid ${NBE_COLORS.red}`, borderTop: `12px solid ${NBE_COLORS.red}`, padding: "24px 30px", boxShadow: "0 24px 48px rgba(0,0,0,0.42)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px dashed ${NBE_COLORS.ruleStrong}`, paddingBottom: 12, marginBottom: 18 }}>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 16, fontWeight: 800, letterSpacing: 1.8, color: NBE_COLORS.red }}>
                    4-TICKER MARGIN vs. BRICKS SCOREBOARD
                  </span>
                  <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 14, fontWeight: 700, color: NBE_COLORS.muted }}>
                    FY2025 10-Ks
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {[
                    { ticker: "MAR", sub: "0.49% owned · $1.95B PP&E", pct: 98, stat: "59.3% OP", accent: true },
                    { ticker: "HLT", sub: "0% owned · $0.68B PP&E", pct: 90, stat: "54.4% OP", accent: true },
                    { ticker: "HST", sub: "76 owned · $10.64B PP&E", pct: 24, stat: "14.0% OP", accent: false },
                    { ticker: "H", sub: "Legacy owned · $1.58B PP&E", pct: 8, stat: "-$52M NET", accent: false },
                  ].map((row) => (
                    <div key={row.ticker}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                          <span style={{ fontFamily: NBE_FONTS.condensed, fontSize: 34, fontWeight: 700, color: row.accent ? NBE_COLORS.red : NBE_COLORS.ink }}>{row.ticker}</span>
                          <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 15, fontWeight: 600, color: NBE_COLORS.muted }}>{row.sub}</span>
                        </div>
                        <span style={{ fontFamily: NBE_FONTS.mono, fontSize: 22, fontWeight: 800, color: row.accent ? NBE_COLORS.red : NBE_COLORS.ink }}>{row.stat}</span>
                      </div>
                      <div style={{ height: 18, width: "100%", backgroundColor: "rgba(17,17,17,0.1)", border: `1.5px solid ${NBE_COLORS.ink}` }}>
                        <div style={{ height: "100%", width: `${row.pct}%`, backgroundColor: row.accent ? NBE_COLORS.red : NBE_COLORS.ink }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <SourceBadge tag="4 AUDITED 10-Ks" text="Asset-light franchisors (54%–59%) dwarf concrete REIT landlords (14%)" right={88} bottom={44} dark />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[8].startFrame} durationInFrames={S2[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={629}>
            <SafeKicker label="FULL 4-COMPANY SCOREBOARD · FY2025" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="HOSPITALITY 10-K MATRIX"
              subHeader="NET PP&E vs. MARGIN (FY2025)"
              items={[
                { label: "Hilton (0 owned · $0.68B PP&E)", price: "54.4% OP" },
                { label: "Marriott (51 own · $1.95B PP&E)", price: "59.3% OP" },
                { label: "Hyatt (1,528 htl · $1.58B PP&E)", price: "-$52M NET" },
                { label: "Host (76 hotels · $10.64B PP&E)", price: "14.0% OP" },
              ]}
              circleIndex={1}
              circleStartFrame={22}
              footer="SOURCE: MAR, HLT, H & HST FY2025 FORM 10-Ks"
              x={510}
              y={176}
              width={900}
              rotationDeg={-0.8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[9].startFrame} durationInFrames={S2[9].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={630}>
            <SafeKicker label="STILL — NO MODEL IS INVINCIBLE" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="MARRIOTT FY2025 FORM 10-K · ITEM 1A RISK FACTORS"
              filingMeta="THE THREE PRESSURE POINTS BUILT INTO ASSET-LIGHT LEVERAGE"
              excerptLines={[
                { text: "1. Debt Load: $16,204M in total debt costing $809M per year in interest expense.", highlightPhrase: "$809M per year", highlightColor: "red", highlightFrame: 12 },
                { text: "2. Owner Hurdle Squeeze: Only 32% of U.S./Canada managed hotels paid incentive fees in FY25.", highlightPhrase: "Only 32%", highlightColor: "red", highlightFrame: 24 },
                { text: "3. Top-Line Travel Shock: If room rates or travel demand drop, royalties fall immediately." },
              ]}
              marginNote="Read the fine print in Item 1A!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={0.5}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[10].startFrame} durationInFrames={S2[10].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_01_hotel_room.mp4"
            mode="fullbleed"
            kicker="ITEM 1A PRESSURE POINTS"
            markerNote="What breaks when borrowing costs squeeze hotel landlords?"
          />
          <ContrastPenTag text="Debt ($16.2B) + Owner Squeeze + Cycle Risk!" left={88} bottom={124} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: owner_squeeze_risk (3005..4078) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_06_construction_crane.mp4"
            mode="fullbleed"
            kicker="RISK #1 · INTEREST RATES & DEBT LOAD"
            markerNote="High rates squeeze franchisee developers AND cost Marriott $809M/yr."
          />
          <ContrastPenTag text="When franchisees can't refinance, pipeline slows!" left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={632}>
            <SafeKicker label="RISK #2 · INCENTIVE FEE HURDLE CRUNCH" tone="red" left={88} top={112} />
            <MarkerDonutChart
              title="Only 32% of U.S./Canada Managed Hotels Paid Incentive Fees"
              subtitle="MARRIOTT FY2025 FORM 10-K · OWNER PRIORITY RETURN HURDLES"
              slices={[
                { label: "Did NOT Clear Owner Hurdle (68%)", value: 68, displayValue: "68%" },
                { label: "Cleared Hurdle & Paid IMF (32%)", value: 32, displayValue: "32%", isRed: true },
              ]}
              centerLabel="32%"
              centerSub="PAID IMF"
              x={160}
              y={184}
              width={1560}
              height={700}
              startFrame={0}
            />
            <SourceBadge tag="MAR FY25 10-K" text="Rising hotel wages & financing squeezed managed property profits" right={88} bottom={44} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <AbsoluteFill style={{ backgroundColor: NBE_COLORS.red }}>
            <DarkLedgerGrid opacity={0.75} />
            <MotionHold seed={633}>
              <SafeKicker label="THE LANDLORD SQUEEZE WARNING" tone="ink" left={88} top={112} />
              <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
                <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.85)" }}>
                  U.S. &amp; CANADA MANAGED PROPERTIES · FY2025
                </div>
                <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 122, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                  68% MISSED HURDLES
                </div>
                <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: "#FFFFFF", marginTop: 26 }}>
                  If landlords stop earning returns, they stop building new flags.
                </div>
              </div>
              <ForensicStamp
                topLabel="ITEM 1A RISK"
                text="32% CLEARED"
                subLabel="Only 1 in 3 paid IMF"
                x={1280}
                y={316}
                width={540}
                startFrame={16}
                rotationDeg={-3}
              />
            </MotionHold>
          </AbsoluteFill>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <SplitFootageDesk
          src="media/ep11/broll/broll_07_credit_card.mp4"
          mode="split"
          side="left"
          kicker="CARD FEES CUSHION — NOT IMMUNITY"
          markerNote="+$200M card surge in 9M 2026 helps, but recessions hit travel fast."
        >
          <SafeKicker label="THE DEBT BILL" tone="red" left={88} top={112} />
          <div style={{ position: "absolute", left: 88, top: 264 }}>
            <HeroMetricCard tag="MAR INTEREST EXPENSE · FY25" sub="On $16.20B debt load" accent="red" width={490}>
              $809M/YR
            </HeroMetricCard>
          </div>
          <ContrastPenTag text="Debt-funded buybacks raise interest sensitivity!" left={88} bottom={124} fontSize={35} />
        </SplitFootageDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={635}>
            <SafeKicker label="ITEM 1A FRAGILITY CHECKLIST" tone="ink" left={88} top={112} />
            <ThermalReceipt
              header="ASSET-LIGHT STRESS TEST"
              subHeader="MARRIOTT FORM 10-K RISK AUDIT"
              items={[
                { label: "Total Corporate Debt", price: "$16,204M" },
                { label: "Annual Interest Expense", price: "$809M/YR" },
                { label: "U.S./CAN Managed Paid IMF", price: "ONLY 32%" },
                { label: "9M '26 Card Fee Cushion", price: "+$200M" },
              ]}
              circleIndex={2}
              circleStartFrame={20}
              footer="DOWNTURN IN TRAVEL HITS TOP-LINE ROYALTIES IMMEDIATELY"
              x={540}
              y={180}
              width={840}
              rotationDeg={-1.0}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={636}>
            <SafeKicker label="THE SYMBIOTIC TENSION" tone="red" left={88} top={112} />
            <div style={{ position: "absolute", left: 100, top: 254, width: 1080 }}>
              <div style={{ fontFamily: NBE_FONTS.mono, fontSize: 20, fontWeight: 700, letterSpacing: 2.2, color: "rgba(255,255,255,0.74)" }}>
                THE ULTIMATE CONSTRAINT
              </div>
              <div style={{ fontFamily: NBE_FONTS.condensed, fontSize: 120, fontWeight: 700, color: "#FFFFFF", lineHeight: 0.94, marginTop: 18 }}>
                NO LANDLORDS. NO FEES.
              </div>
              <div style={{ fontFamily: NBE_FONTS.hand, fontSize: 48, fontWeight: 700, color: NBE_COLORS.paper, marginTop: 26 }}>
                Marriott must keep the brand valuable enough for owners to borrow.
              </div>
            </div>
            <ForensicStamp
              topLabel="CHAPTER 7"
              text="FINAL VERDICT"
              subLabel="Put all 4 10-Ks together"
              x={1280}
              y={316}
              width={540}
              startFrame={18}
              rotationDeg={-3}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep11/broll/broll_09_highway_skyline.mp4"
            mode="fullbleed"
            kicker="PUTTING ALL FOUR FILINGS TOGETHER"
            markerNote="Now the entire skyline makes crystal-clear economic sense."
          />
          <ContrastPenTag text="Next: the structural law hiding inside every hotel lobby." left={88} bottom={124} fontSize={42} />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={638}>
            <SafeKicker label="READY FOR THE CLOSING VERDICT" tone="red" left={88} top={112} />
            <EvidenceHighlightCard
              sourceHeader="FOUR-FILING AUDIT SYNTHESIS · FY2025–2026"
              filingMeta="MAR · HLT · H · HST COMPLETE"
              excerptLines={[
                { text: "Marriott & Hilton traded concrete for fee tollbooths: 59.3% & 54.4% margins, negative equity." },
                { text: "Host Hotels kept the 76 buildings: $10.64B PP&E, $644M CapEx, 14.0% operating margin." },
                { text: "Result: two completely different industries operating behind one front desk.", highlightPhrase: "two completely different industries", highlightColor: "red", highlightFrame: 16 },
              ]}
              marginNote="Final verdict coming up!"
              x={140}
              y={230}
              width={1620}
              rotationDeg={-0.4}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>
    </AbsoluteFill>
  );
};
