import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CinemaAudioBedNBE } from "../../../components/nbe/CinemaAudioBedNBE";
import { ComparisonScaleBoard } from "../../../components/nbe/ComparisonScaleBoard";
import { CutoutStage } from "../../../components/nbe/CutoutStage";
import { DeskCameraCanvas } from "../../../components/nbe/DeskCameraCanvas";
import { EvidenceHighlightCard } from "../../../components/nbe/EvidenceHighlightCard";
import { ForensicStamp } from "../../../components/nbe/ForensicStamp";
import { GraphPaperDesk } from "../../../components/nbe/GraphPaperDesk";
import { MarkerChart } from "../../../components/nbe/MarkerChart";
import {
  MarkerDonutChart,
  MarkerFlowDiagram,
  MarkerLineChart,
  MarkerSplitBar,
  MarkerWaterfallChart,
} from "../../../components/nbe/MarkerCharts";
import { BeatTransitionWrap, NBE_TRANSITION_SFX } from "../../../components/nbe/NBETransitions";
import { SplitFootageDesk } from "../../../components/nbe/SplitFootageDesk";
import { ThermalReceipt } from "../../../components/nbe/ThermalReceipt";
import { NBE_COLORS } from "../../../design/tokens";
import {
  ContrastPenTag,
  DarkLedgerGrid,
  HeroMetricCard,
  MotionHold,
  SafeKicker,
  SourceBadge,
} from "../components/ep16Ui";
import { buildBeatSfx, getBeat, getEp16Chapter, sliceSubShots } from "./chapterHelpers";

const CH06 = getEp16Chapter("ch06");
const B1 = getBeat(CH06, "sec_10k_lease_mountain"); // 0..1288 (1288f)
const B2 = getBeat(CH06, "pbm_and_online_squeeze"); // 1288..2054 (766f)
const B3 = getBeat(CH06, "three_thousand_closures"); // 2054..3077 (1023f)

const S1 = sliceSubShots(B1, 145); // 9 shots: [144, 143, 143, 143, 143, 143, 143, 143, 143]
const S2 = sliceSubShots(B2, 145); // 6 shots: [128, 128, 128, 128, 127, 127]
const S3 = sliceSubShots(B3, 145); // 8 shots: [128, 128, 128, 128, 128, 128, 128, 127]

/**
 * 7 unique daylight B-roll shots, 0 within-chapter repeats:
 * S1[0](144, broll_15_lease_contract) + S1[4](143, broll_02_intersection_top)
 * + S1[7](143, broll_01_boulevard_aerial) + S2[0](128, broll_16_supermarket_aisle)
 * + S2[3](128, broll_10_takeaway_bags) + S3[0](128, broll_14_retail_walkway)
 * + S3[4](128, broll_18_downtown_skyline) = 942f (30.6% of 3077f).
 */
export const brollDurationFrames = 942;

export const Ep16Ch06ThePharmacyReckoning: React.FC = () => {
  const sfxCues = buildBeatSfx(CH06.beats, [
    { frame: B1.startFrame + S1[2].startFrame + 2, src: NBE_TRANSITION_SFX.paperTear, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 2, src: NBE_TRANSITION_SFX.deskSlide, volume: 0.34, durationFrames: 18 },
    { frame: B2.startFrame + S2[1].startFrame + 8, src: "audio/sfx/sub_drop.wav", volume: 0.28, durationFrames: 24 },
    { frame: B3.startFrame + S3[2].startFrame + 2, src: NBE_TRANSITION_SFX.redMarker, volume: 0.34, durationFrames: 18 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: NBE_COLORS.paper }}>
      <CinemaAudioBedNBE
        voSrc={CH06.voSrc}
        bgmSrc={CH06.bgmSrc}
        totalFrames={CH06.durationFrames}
        bgmIntroVol={0.2}
        bgmUnderVoVol={0.11}
        bgmOutroVol={0.2}
        silenceDips={[
          { startFrame: 1272, endFrame: 1288, fadeFrames: 5 },
          { startFrame: 2038, endFrame: 2054, fadeFrames: 5 },
        ]}
        sfxCues={sfxCues}
      />

      {/* ==================== BEAT 1: sec_10k_lease_mountain (0..1288) ==================== */}
      <Sequence from={B1.startFrame + S1[0].startFrame} durationInFrames={S1[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_15_lease_contract.mp4"
            mode="fullbleed"
            kicker="CHAPTER 06 · AUDITED SEC FORM 10-K & 10-Q LEASE FORENSICS"
            markerNote="ASC 842 accounting rules forced 20-year corner leases onto corporate balance sheets."
          />
          <ContrastPenTag text="Corporations can't hide long-term store rent off the books!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[1].startFrame} durationInFrames={S1[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={101}>
            <SafeKicker label="ASC 842 LEASE ACCOUNTING · ON-BALANCE-SHEET TRANSPARENCY" tone="ink" />
            <ThermalReceipt
              header="CVS HEALTH · FY2025 FORM 10-K"
              subHeader="CIK 0000064803 · ACCESSION -26-000010"
              items={[
                { label: "U.S. Retail Pharmacy Footprint", price: "> 9,000 STORES" },
                { label: "Operating Lease Liabilities", price: "$15.38B" },
                { label: "Annual Operating Lease Cost", price: "$2.40B / YR" },
              ]}
              highlightIndex={1}
              highlightStartFrame={6}
              printStartFrame={-34}
              x={160}
              y={220}
              width={630}
              rotationDeg={-1.5}
            />
            <div style={{ position: "absolute", right: 110, top: 278 }}>
              <HeroMetricCard tag="CVS OPERATING LEASE DEBT" sub="Dec 31, 2025 audited balance sheet!" accent="light">
                $15.38B
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[2].startFrame} durationInFrames={S1[2].durationFrames}>
        <BeatTransitionWrap kind="paperTear" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={102}>
              <SafeKicker label="SEC EDGAR XBRL AUDIT · CVS HEALTH FY2025 FORM 10-K" tone="red" />
              <EvidenceHighlightCard
                sourceHeader="CVS HEALTH CORPORATION · FY2025 FORM 10-K (SEC EDGAR)"
                filingMeta="NOTE 6 LEASES (ASC 842) · CIK 0000064803 · FILED FEB 2026"
                excerptLines={[
                  {
                    text: "Total operating lease liabilities across >9,000 retail pharmacy",
                  },
                  {
                    text: "and clinic locations stood at $15.38 billion as of December 31, 2025,",
                    highlightPhrase: "$15.38 billion as of December 31, 2025",
                    highlightColor: "red",
                    highlightFrame: 6,
                  },
                  {
                    text: "with annual operating lease cost of $2.40 billion in fiscal 2025.",
                    highlightPhrase: "$2.40 billion in fiscal 2025",
                    highlightColor: "red",
                    highlightFrame: 16,
                  },
                ]}
                marginNote="Now check across the crosswalk!"
                startFrame={-8}
                x={150}
                y={224}
                width={1600}
                rotationDeg={-0.4}
              />
              <SourceBadge tag="SEC EDGAR" text="CIK 0000064803 · ASC 842 OPERATING LEASE DISCLOSURE" left={150} bottom={64} />
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B1.startFrame + S1[3].startFrame} durationInFrames={S1[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={103}>
            <SafeKicker label="ACROSS THE CROSSWALK · WALGREENS BOOTS ALLIANCE (WBA)" tone="red" />
            <ThermalReceipt
              header="WALGREENS · FORM 10-K & Q3 10-Q"
              subHeader="CIK 0001618921 · 8,560 U.S. STORES"
              items={[
                { label: "FY2024 10-K Lease Liabilities", price: "$23.30B" },
                { label: "May 2025 10-Q Lease Liabilities", price: "$21.66B" },
                { label: "Typical Initial Corner Term", price: "10–25 YEARS" },
                { label: "Annual Operating Lease Cost", price: "$3.47B / YR" },
              ]}
              circleIndex={1}
              circleStartFrame={10}
              printStartFrame={-38}
              x={160}
              y={210}
              width={640}
              rotationDeg={-1.4}
            />
            <div style={{ position: "absolute", right: 110, top: 278 }}>
              <HeroMetricCard tag="WALGREENS LEASE LIABILITIES" sub="$3.47B/yr in annual store lease cost!" accent="red">
                $21.66B
              </HeroMetricCard>
            </div>
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[4].startFrame} durationInFrames={S1[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_02_intersection_top.mp4"
            mode="fullbleed"
            kicker="8,560 WALGREENS vs. 9,000+ CVS · TWIN CORNER FOOTPRINTS"
            markerNote="Two rival balance sheets carrying multi-decade corner rent on the same intersections."
          />
          <ContrastPenTag text="Walgreens alone carried $23.3B at FY24 peak ($21.66B mid-2025)!" left={88} bottom={120} fontSize={40} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[5].startFrame} durationInFrames={S1[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={105}>
            <SafeKicker label="SEC EDGAR XBRL AUDIT · WALGREENS BOOTS ALLIANCE" tone="ink" />
            <EvidenceHighlightCard
              sourceHeader="WALGREENS BOOTS ALLIANCE · FY2024 10-K & Q3 FY25 10-Q"
              filingMeta="CIK 0001618921 · ASC 842 LEASE OBLIGATIONS across 8,560 U.S. STORES"
              excerptLines={[
                {
                  text: "Initial U.S. retail pharmacy lease terms typically span 10 to 25 years;",
                },
                {
                  text: "operating lease liabilities totaled $23.30B in FY24 ($21.66B May 2025),",
                  highlightPhrase: "$23.30B in FY24 ($21.66B May 2025)",
                  highlightColor: "red",
                  highlightFrame: 6,
                },
                {
                  text: "requiring $3.47 billion in annual operating lease expense.",
                  highlightPhrase: "$3.47 billion in annual operating lease expense",
                  highlightColor: "red",
                  highlightFrame: 16,
                },
              ]}
              marginNote="10–25 yr lock-in with zero exit button!"
              startFrame={-8}
              x={150}
              y={224}
              width={1600}
              rotationDeg={0.5}
            />
            <SourceBadge tag="SEC EDGAR" text="ACCESSION 0001618921-24-000084 & 0001618921-25-000056" left={150} bottom={64} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B1.startFrame + S1[6].startFrame} durationInFrames={S1[6].durationFrames}>
        <DeskCameraCanvas
          worldWidth={1920}
          worldHeight={1080}
          keyframes={[
            { frame: 0, fx: 940, fy: 540, zoom: 1.01 },
            { frame: S1[6].durationFrames - 8, fx: 980, fy: 540, zoom: 1.025 },
          ]}
        >
          <MarkerDonutChart
            title="$37.0B Lease Mountain"
            subtitle="ASC 842 LEASE DEBT (CVS + WBA)"
            slices={[
              { label: "Walgreens", value: 21.66, displayValue: "$21.66B", isRed: true },
              { label: "CVS Health", value: 15.38, displayValue: "$15.38B" },
            ]}
            centerLabel="$37B"
            centerSub="LEASE DEBT"
            x={96}
            y={194}
            width={850}
            height={640}
            startFrame={-20}
          />
          <MarkerChart
            title="Annual Lease Cost ($B / Yr)"
            subtitle="COMBINED $5.87B EVERY YEAR"
            data={[
              { label: "CVS FY25", value: 2.4, displayValue: "$2.40B" },
              { label: "WBA FY24", value: 3.47, displayValue: "$3.47B" },
              { label: "Combined", value: 5.87, displayValue: "$5.87B/YR", isRed: true },
            ]}
            maxValue={6.8}
            x={980}
            y={200}
            width={840}
            height={640}
            startFrame={-20}
          />
        </DeskCameraCanvas>
      </Sequence>

      <Sequence from={B1.startFrame + S1[7].startFrame} durationInFrames={S1[7].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_01_boulevard_aerial.mp4"
            mode="fullbleed"
            kicker="$37.04 BILLION IN LOCKED REAL ESTATE · $5.87B ANNUAL RENT"
            markerNote="For 20 years, fat prescription margins & front-store impulse baskets paid that rent."
          />
          <ContrastPenTag text="Then two economic jaws snapped shut simultaneously!" left={88} bottom={120} fontSize={44} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B1.startFrame + S1[8].startFrame} durationInFrames={S1[8].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={108}>
            <SafeKicker label="THE $37 BILLION HARD-CORNER BALANCE SHEET" tone="ink" />
            <CutoutStage
              mode="z-depth-sandwich"
              cutoutSrc="media/ep16/red_storefront_cutout.png"
              backgroundWord="$37.0B"
              backgroundWordColor={NBE_COLORS.red}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={510}
            />
            <div style={{ position: "absolute", right: 88, top: 278 }}>
              <HeroMetricCard tag="ANNUAL RENT DRAIN" sub="$5.87B/yr before selling one bottle!" accent="ink">
                $5.87B/YR
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      {/* ==================== BEAT 2: pbm_and_online_squeeze (1288..2054) ==================== */}
      <Sequence from={B2.startFrame + S2[0].startFrame} durationInFrames={S2[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_16_supermarket_aisle.mp4"
            mode="fullbleed"
            kicker="THE OLD SUBSIDY · RX TRAFFIC + HIGH-MARGIN FRONT AISLES"
            markerNote="Patients walked in for prescriptions and grabbed markup shampoo, candy & batteries."
          />
          <ContrastPenTag text="Front-of-store impulse items subsidized peak corner rent!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[1].startFrame} durationInFrames={S2[1].durationFrames}>
        <BeatTransitionWrap kind="deskSlide" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={110}>
              <SafeKicker label="TWO JAWS SNAP SHUT ON CORNER UNIT ECONOMICS" tone="red" />
              <MarkerWaterfallChart
                title="How Twin-Corner Store Margins Got Crushed"
                subtitle="ILLUSTRATIVE STORE CONTRIBUTION BRIDGE UNDER PBM + E-COMMERCE SQUEEZE"
                steps={[
                  { label: "Peak Era", delta: 100, displayValue: "100%", kind: "start" },
                  { label: "PBM Squeeze", delta: -34, displayValue: "-34% RX", kind: "negative", isRed: true },
                  { label: "Online Cart", delta: -28, displayValue: "-28% FRONT", kind: "negative", isRed: true },
                  { label: "Fixed NNN", delta: -26, displayValue: "-26% RENT", kind: "negative", isRed: true },
                  { label: "Thin Net", delta: 12, displayValue: "12% LEFT", kind: "total", isRed: true },
                ]}
                x={88}
                y={200}
                width={1120}
                height={660}
                startFrame={-10}
              />
              <div style={{ position: "absolute", right: 88, top: 280 }}>
                <HeroMetricCard tag="DOUBLE SQUEEZE" sub="PBM fee cuts + online front-store drain!" accent="red">
                  2 JAWS
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B2.startFrame + S2[2].startFrame} durationInFrames={S2[2].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={111}>
            <SafeKicker label="JAW #1 & JAW #2 · REVENUE DRAIN vs. FIXED RENT" tone="ink" />
            <MarkerFlowDiagram
              title="Why the 20-Year Hard-Corner Model Broke"
              subtitle="REVENUE MOVED TO SCREENS — FIXED TRIPLE-NET LEASES STAYED ON ASPHALT"
              layout="horizontal"
              nodes={[
                { id: "j1", label: "PBM SQUEEZE", sub: "THIN RX MARGIN" },
                { id: "j2", label: "AMAZON / COSTCO", sub: "DRAIN TOILETRIES" },
                { id: "j3", label: "MAIL-ORDER RX", sub: "SKIP DRIVE-THRU" },
                { id: "j4", label: "20-YR NNN RENT", sub: "STILL LOCKED!", isRed: true },
              ]}
              edges={[
                { from: "j1", to: "j2", label: "BACK COUNTER" },
                { from: "j2", to: "j3", label: "FRONT AISLE" },
                { from: "j3", to: "j4", label: "TRAP!", isRed: true },
              ]}
              x={120}
              y={200}
              width={1680}
              height={660}
              startFrame={-8}
            />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[3].startFrame} durationInFrames={S2[3].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_10_takeaway_bags.mp4"
            mode="fullbleed"
            kicker="PORCH DELIVERY REPLACES THE LEFT-TURN IMPULSE TRIP"
            markerNote="Amazon, Target, and Costco drained away the high-margin front-of-store basket."
          />
          <ContrastPenTag text="Splitting one corner's shrinking traffic = mathematical poison!" left={88} bottom={120} fontSize={42} tone="red" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B2.startFrame + S2[4].startFrame} durationInFrames={S2[4].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={113}>
            <SafeKicker label="THE DIVERGENCE · FALLING FOOT TRAFFIC vs. RIGID LEASE BILLS" tone="ink" />
            <MarkerLineChart
              title="In-Store Front Basket vs. Fixed 20-Year Corner Rent"
              subtitle="INDEXED STORE ECONOMICS (2015 = 100) · RIGID NNN RENT NEVER ADJUSTS DOWN"
              series={[
                {
                  name: "Fixed Corner NNN Lease Obligation",
                  isRed: true,
                  points: [
                    { label: "2015", value: 100 },
                    { label: "2019", value: 104 },
                    { label: "2023", value: 108 },
                    { label: "2025", value: 110, displayValue: "110 (LOCKED)" },
                  ],
                },
                {
                  name: "Front-Store Walk-In Margin Pool",
                  points: [
                    { label: "2015", value: 100 },
                    { label: "2019", value: 86 },
                    { label: "2023", value: 68 },
                    { label: "2025", value: 54, displayValue: "54 (SHRUNK)" },
                  ],
                },
              ]}
              fillGapBetweenFirstTwo
              annotation={{ pointIndex: 3, seriesIndex: 0, text: "Unsustainable corner rent gap" }}
              x={88}
              y={196}
              width={1100}
              height={660}
              startFrame={-10}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="OVERLAPPING STORE DENSITY" sub="Paying double rent to split half a crowd!" accent="ink">
                TOXIC
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B2.startFrame + S2[5].startFrame} durationInFrames={S2[5].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={114}>
            <SafeKicker label="WHEN HOTELLING'S EQUILIBRIUM COLLAPSES" tone="red" />
            <ThermalReceipt
              header="TWIN-CORNER STRESS TEST"
              subHeader="POST-E-COMMERCE REALITY"
              items={[
                { label: "Co-Pay Price Shield", price: "CRUSHED BY PBMs" },
                { label: "Impulse Front Basket", price: "MOVED ONLINE" },
                { label: "15–25 Yr Corner Lease", price: "LOCKED!" },
              ]}
              circleIndex={2}
              circleStartFrame={8}
              printStartFrame={-34}
              x={170}
              y={220}
              width={630}
              rotationDeg={-1.4}
            />
            <ForensicStamp
              topLabel="ASC 842 + PBM MARGIN COMPRESSION"
              text="DOUBLE RENT TRAP"
              subLabel="SHRINKING TRAFFIC CANNOT FEED TWO CORNERS"
              startFrame={8}
              x={950}
              y={390}
              width={780}
              rotationDeg={-5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      {/* ==================== BEAT 3: three_thousand_closures (2054..3077) ==================== */}
      <Sequence from={B3.startFrame + S3[0].startFrame} durationInFrames={S3[0].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_14_retail_walkway.mp4"
            mode="fullbleed"
            kicker="THE MASS STOREFRONT RETREAT (2022–2026)"
            markerNote="CVS shuttered 900 stores (2022–2024) + ~270 more in 2025 to thin overlapping density."
          />
          <ContrastPenTag text="CVS alone closed ~1,170 overlapping retail locations!" left={88} bottom={120} fontSize={44} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[1].startFrame} durationInFrames={S3[1].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={116}>
            <SafeKicker label="AUDITED CLOSURE WAVE ACROSS ALL THREE U.S. CHAINS" tone="ink" />
            <MarkerChart
              title="U.S. Pharmacy Storefront Closures & Liquidations"
              subtitle="SEC FILINGS & CHAPTER 11 RESTRUCTURING DISCLOSURES (2022–2026)"
              data={[
                { label: "CVS (22–25)", value: 1170, displayValue: "~1,170" },
                { label: "WBA Plan", value: 1200, displayValue: "1,200 (14%)", isRed: true },
                { label: "Rite Aid Ch.11", value: 1200, displayValue: "1,200+ (ALL)" },
              ]}
              maxValue={1450}
              x={88}
              y={200}
              width={1080}
              height={660}
              startFrame={-8}
            />
            <div style={{ position: "absolute", right: 88, top: 280 }}>
              <HeroMetricCard tag="COMBINED RETREAT" sub="Over 3,570 corner drugstores dark!" accent="red">
                3,570+
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[2].startFrame} durationInFrames={S3[2].durationFrames}>
        <BeatTransitionWrap kind="redMarker" durationFrames={10}>
          <GraphPaperDesk>
            <MotionHold seed={117}>
              <SafeKicker label="WALGREENS 14% FOOTPRINT CUT & $10B TAKE-PRIVATE (AUG 2025)" tone="red" />
              <ThermalReceipt
                header="WALGREENS & RITE AID FALLOUT"
                subHeader="2024–2025 RESTRUCTURING TIMELINE"
                items={[
                  { label: "Oct 2024 — WBA Closure Plan", price: "1,200 STORES" },
                  { label: "Share of U.S. WBA Footprint", price: "14% SHUT" },
                  { label: "Aug 2025 — Sycamore Buyout", price: "$10B PRIVATE" },
                  { label: "May 2025 — Rite Aid 2nd Ch.11", price: "100% CLOSED!" },
                ]}
                highlightIndex={3}
                highlightStartFrame={6}
                printStartFrame={-38}
                x={160}
                y={206}
                width={640}
                rotationDeg={-1.4}
              />
              <div style={{ position: "absolute", right: 100, top: 278 }}>
                <HeroMetricCard tag="SYCAMORE PARTNERS DEAL" sub="Taken private for $10B in August 2025!" accent="ink">
                  $10B DEAL
                </HeroMetricCard>
              </div>
            </MotionHold>
          </GraphPaperDesk>
        </BeatTransitionWrap>
      </Sequence>

      <Sequence from={B3.startFrame + S3[3].startFrame} durationInFrames={S3[3].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={118}>
            <SafeKicker label="THIRD-WHEEL CASUALTY · RITE AID LIQUIDATES 100% OF STORES" tone="red" />
            <ComparisonScaleBoard
              leftEyebrow="RITE AID STORES WIPED OUT IN MAY 2025 CH. 11"
              leftValue={1200}
              leftSuffix="+"
              leftSub=">2,100 total storefronts closed across 2023 & May 2025 filings"
              unitCount={64}
              unitShape="box"
              rightEyebrow="REMAINING RITE AIDS"
              rightStat="0 STORES"
              rightSub="Three-pharmacy intersections proved mathematically fatal"
              rightCutoutSrc="media/ep16/blue_storefront_cutout.png"
              startFrame={-10}
              slamFrame={12}
              y={184}
              height={760}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[4].startFrame} durationInFrames={S3[4].durationFrames}>
        <AbsoluteFill>
          <SplitFootageDesk
            src="media/ep16/broll/broll_18_downtown_skyline.mp4"
            mode="fullbleed"
            kicker="FROM THREE PHARMACIES PER CORNER TO DARK STOREFRONTS"
            markerNote="Spatial game theory built the 20-year corner boom — and triggered the bust."
          />
          <ContrastPenTag text="Next: spot the exact same 1929 gravity on your phone & flights!" left={88} bottom={120} fontSize={42} tone="ink" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={B3.startFrame + S3[5].startFrame} durationInFrames={S3[5].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={120}>
            <SafeKicker label="WALGREENS FOOTPRINT SHRINKAGE" tone="ink" />
            <MarkerSplitBar
              title="Walgreens U.S. Store Footprint Reset (8,560 Locations)"
              subtitle="OCTOBER 2024 RESTRUCTURING PLAN · TARGETING UNPROFITABLE OVERLAPPING CORNERS"
              segments={[
                { label: "Slated for Closure (1,200 Stores)", value: 14, displayValue: "14% SHUT", isRed: true },
                { label: "Retained Core U.S. Footprint (~7,360)", value: 86, displayValue: "86% KEPT" },
              ]}
              x={120}
              y={270}
              width={1680}
              height={380}
              startFrame={-8}
            />
            <SourceBadge tag="SEC & M&A RECORD" text="WBA OCT 2024 1,200-STORE PLAN + AUG 2025 SYCAMORE TAKE-PRIVATE" left={120} bottom={72} />
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[6].startFrame} durationInFrames={S3[6].durationFrames}>
        <GraphPaperDesk>
          <MotionHold seed={121}>
            <SafeKicker label="HARD-CORNER RECKONING" tone="light" />
            <CutoutStage
              mode="peel-reveal"
              cutoutSrc="media/ep16/red_storefront_cutout.png"
              hiddenCutoutSrc="media/ep16/steel_clamp_cutout.png"
              revealFrame={14}
              x={88}
              y={170}
              width={1060}
              height={760}
              cutoutWidth={500}
            />
            <div style={{ position: "absolute", right: 88, top: 278 }}>
              <HeroMetricCard tag="TOTAL STORES SHUTTERED" sub="CVS + Walgreens + Rite Aid retreat!" accent="red">
                3,570+
              </HeroMetricCard>
            </div>
          </MotionHold>
        </GraphPaperDesk>
      </Sequence>

      <Sequence from={B3.startFrame + S3[7].startFrame} durationInFrames={S3[7].durationFrames}>
        <AbsoluteFill style={{ backgroundColor: NBE_COLORS.ink }}>
          <DarkLedgerGrid />
          <MotionHold seed={122}>
            <SafeKicker label="CHAPTER 06 VERDICT · SEC 10-K LEASE AUDIT" tone="red" />
            <ThermalReceipt
              header="SEC 10-K RECKONING SUMMARY"
              subHeader="AUDITED ASC 842 FILINGS"
              items={[
                { label: "CVS FY25 Lease Liabilities", price: "$15.38B" },
                { label: "WBA May 2025 Lease Liabilities", price: "$21.66B" },
                { label: "Combined Annual Lease Cost", price: "$5.87B / YR" },
                { label: "U.S. Closures (CVS/WBA/RAD)", price: "3,570+" },
              ]}
              circleIndex={3}
              circleStartFrame={8}
              printStartFrame={-38}
              x={170}
              y={210}
              width={630}
              rotationDeg={-1.3}
            />
            <ForensicStamp
              topLabel="SEC FORM 10-K & CH. 11 FILINGS"
              text="$37B LEASE TRAP"
              subLabel="3,570+ PHARMACIES SHUTTERED NATIONWIDE"
              startFrame={8}
              x={950}
              y={390}
              width={790}
              rotationDeg={-5}
            />
          </MotionHold>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
